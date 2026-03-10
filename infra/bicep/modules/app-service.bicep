// ---------------------------------------------------------------------------
// App Service Plan + Web Apps for Custom Engine Agents
// Deploys: orchestrator, customer-engagement, pricing-analytics
// ---------------------------------------------------------------------------

@description('Base name prefix for resources.')
param baseName string

@description('Target environment.')
@allowed(['dev', 'staging', 'prod'])
param environment string

@description('Azure region.')
param location string

@description('App Service Plan SKU name.')
param planSku string

@description('Application Insights instrumentation key.')
param appInsightsInstrumentationKey string

@description('Application Insights connection string.')
param appInsightsConnectionString string

@description('Key Vault URI for secret references.')
param keyVaultUri string

@description('Resource tags.')
param tags object

// ---------------------------------------------------------------------------
// App Service Plan
// ---------------------------------------------------------------------------
var planName = '${baseName}-plan-${environment}'

resource appServicePlan 'Microsoft.Web/serverfarms@2023-12-01' = {
  name: planName
  location: location
  tags: tags
  sku: {
    name: planSku
  }
  kind: 'linux'
  properties: {
    reserved: true // Linux
  }
}

// ---------------------------------------------------------------------------
// Web Apps — Custom Engine Agents
// ---------------------------------------------------------------------------
var agents = [
  {
    name: 'orchestrator'
    appName: '${baseName}-orchestrator-${environment}'
  }
  {
    name: 'customer-engagement'
    appName: '${baseName}-customer-engagement-${environment}'
  }
  {
    name: 'pricing-analytics'
    appName: '${baseName}-pricing-analytics-${environment}'
  }
]

resource webApps 'Microsoft.Web/sites@2023-12-01' = [
  for agent in agents: {
    name: agent.appName
    location: location
    tags: union(tags, { agent: agent.name })
    properties: {
      serverFarmId: appServicePlan.id
      httpsOnly: true
      siteConfig: {
        linuxFxVersion: 'NODE|20-lts'
        alwaysOn: planSku != 'F1'
        minTlsVersion: '1.2'
        ftpsState: 'Disabled'
        appSettings: [
          { name: 'APPINSIGHTS_INSTRUMENTATIONKEY', value: appInsightsInstrumentationKey }
          { name: 'APPLICATIONINSIGHTS_CONNECTION_STRING', value: appInsightsConnectionString }
          { name: 'KEYVAULT_URI', value: keyVaultUri }
          { name: 'NODE_ENV', value: environment == 'prod' ? 'production' : 'development' }
          { name: 'COPILOT_RETAIL_ENVIRONMENT', value: environment }
        ]
      }
    }
    identity: {
      type: 'SystemAssigned'
    }
  }
]

// ---------------------------------------------------------------------------
// Staging Slots (non-dev environments only)
// ---------------------------------------------------------------------------
resource stagingSlots 'Microsoft.Web/sites/slots@2023-12-01' = [
  for (agent, i) in agents: if (environment != 'dev') {
    name: 'staging'
    parent: webApps[i]
    location: location
    tags: union(tags, { agent: agent.name, slot: 'staging' })
    properties: {
      serverFarmId: appServicePlan.id
      httpsOnly: true
      siteConfig: {
        linuxFxVersion: 'NODE|20-lts'
        minTlsVersion: '1.2'
        ftpsState: 'Disabled'
        appSettings: [
          { name: 'APPINSIGHTS_INSTRUMENTATIONKEY', value: appInsightsInstrumentationKey }
          { name: 'APPLICATIONINSIGHTS_CONNECTION_STRING', value: appInsightsConnectionString }
          { name: 'KEYVAULT_URI', value: keyVaultUri }
          { name: 'NODE_ENV', value: 'development' }
          { name: 'COPILOT_RETAIL_ENVIRONMENT', value: '${environment}-staging' }
        ]
      }
    }
    identity: {
      type: 'SystemAssigned'
    }
  }
]

// ---------------------------------------------------------------------------
// Outputs
// ---------------------------------------------------------------------------
output appServicePlanId string = appServicePlan.id
output orchestratorUrl string = 'https://${webApps[0].properties.defaultHostName}'
output agentAppNames array = [for (agent, i) in agents: webApps[i].name]
