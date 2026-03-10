// ---------------------------------------------------------------------------
// CopilotRetail — Main Deployment Template
// Deploys all infrastructure for the multi-agent retail copilot.
// ---------------------------------------------------------------------------

@description('Target environment (dev, staging, prod).')
@allowed(['dev', 'staging', 'prod'])
param environment string

@description('Primary Azure region for all resources.')
param location string = resourceGroup().location

@description('Base name prefix used for resource naming.')
param baseName string = 'copilot-retail'

@description('SKU for the App Service Plan.')
param appServicePlanSku string = environment == 'prod' ? 'P1v3' : 'B1'

@description('Container image tag for MCP servers.')
param mcpImageTag string = 'latest'

@description('Azure Container Registry login server.')
param containerRegistryLoginServer string

@description('Log Analytics workspace retention in days.')
param logRetentionDays int = environment == 'prod' ? 90 : 30

// ---------------------------------------------------------------------------
// Tags applied to every resource
// ---------------------------------------------------------------------------
var commonTags = {
  project: 'CopilotRetail'
  environment: environment
  managedBy: 'bicep'
}

// ---------------------------------------------------------------------------
// Module: Monitoring (deploy first — other modules reference the workspace)
// ---------------------------------------------------------------------------
module monitoring 'modules/monitoring.bicep' = {
  name: 'monitoring-${environment}'
  params: {
    baseName: baseName
    environment: environment
    location: location
    retentionDays: logRetentionDays
    tags: commonTags
  }
}

// ---------------------------------------------------------------------------
// Module: Key Vault
// ---------------------------------------------------------------------------
module keyVault 'modules/key-vault.bicep' = {
  name: 'keyvault-${environment}'
  params: {
    baseName: baseName
    environment: environment
    location: location
    tags: commonTags
  }
}

// ---------------------------------------------------------------------------
// Module: App Service (orchestrator + custom engine agents)
// ---------------------------------------------------------------------------
module appService 'modules/app-service.bicep' = {
  name: 'appservice-${environment}'
  params: {
    baseName: baseName
    environment: environment
    location: location
    planSku: appServicePlanSku
    appInsightsInstrumentationKey: monitoring.outputs.appInsightsInstrumentationKey
    appInsightsConnectionString: monitoring.outputs.appInsightsConnectionString
    keyVaultUri: keyVault.outputs.keyVaultUri
    tags: commonTags
  }
}

// ---------------------------------------------------------------------------
// Module: MCP Servers (Azure Container Apps)
// ---------------------------------------------------------------------------
var mcpServers = [
  { name: 'mcp-erp-pos',         port: 3100 }
  { name: 'mcp-product-catalog', port: 3101 }
  { name: 'mcp-crm-loyalty',     port: 3102 }
  { name: 'mcp-wms-oms',         port: 3103 }
  { name: 'mcp-market-intel',    port: 3104 }
  { name: 'mcp-workforce',       port: 3105 }
  { name: 'mcp-m365-graph',      port: 3106 }
  { name: 'mcp-commerce',        port: 3107 }
  { name: 'mcp-external-data',   port: 3108 }
]

module mcpServerApps 'modules/mcp-servers.bicep' = {
  name: 'mcp-servers-${environment}'
  params: {
    baseName: baseName
    environment: environment
    location: location
    mcpServers: mcpServers
    containerRegistryLoginServer: containerRegistryLoginServer
    imageTag: mcpImageTag
    logAnalyticsWorkspaceId: monitoring.outputs.logAnalyticsWorkspaceId
    appInsightsConnectionString: monitoring.outputs.appInsightsConnectionString
    tags: commonTags
  }
}

// ---------------------------------------------------------------------------
// Outputs
// ---------------------------------------------------------------------------
output appServicePlanId string = appService.outputs.appServicePlanId
output orchestratorUrl string = appService.outputs.orchestratorUrl
output keyVaultUri string = keyVault.outputs.keyVaultUri
output appInsightsInstrumentationKey string = monitoring.outputs.appInsightsInstrumentationKey
output logAnalyticsWorkspaceId string = monitoring.outputs.logAnalyticsWorkspaceId
