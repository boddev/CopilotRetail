// ---------------------------------------------------------------------------
// Application Insights + Log Analytics Workspace
// Provides observability for agents and MCP servers.
// ---------------------------------------------------------------------------

@description('Base name prefix for resources.')
param baseName string

@description('Target environment.')
@allowed(['dev', 'staging', 'prod'])
param environment string

@description('Azure region.')
param location string

@description('Log retention in days.')
param retentionDays int

@description('Resource tags.')
param tags object

// ---------------------------------------------------------------------------
// Log Analytics Workspace
// ---------------------------------------------------------------------------
var workspaceName = '${baseName}-law-${environment}'

resource logAnalyticsWorkspace 'Microsoft.OperationalInsights/workspaces@2023-09-01' = {
  name: workspaceName
  location: location
  tags: tags
  properties: {
    sku: {
      name: 'PerGB2018'
    }
    retentionInDays: retentionDays
    features: {
      enableLogAccessUsingOnlyResourcePermissions: true
    }
    workspaceCapping: {
      dailyQuotaGb: environment == 'prod' ? -1 : 1 // unlimited in prod, 1 GB/day cap in non-prod
    }
  }
}

// ---------------------------------------------------------------------------
// Application Insights (workspace-based)
// ---------------------------------------------------------------------------
var appInsightsName = '${baseName}-ai-${environment}'

resource appInsights 'Microsoft.Insights/components@2020-02-02' = {
  name: appInsightsName
  location: location
  tags: tags
  kind: 'web'
  properties: {
    Application_Type: 'web'
    WorkspaceResourceId: logAnalyticsWorkspace.id
    IngestionMode: 'LogAnalytics'
    publicNetworkAccessForIngestion: 'Enabled'
    publicNetworkAccessForQuery: 'Enabled'
    RetentionInDays: retentionDays
  }
}

// ---------------------------------------------------------------------------
// Diagnostic settings — forward Activity Log to Log Analytics
// ---------------------------------------------------------------------------
// Note: Subscription-level diagnostic settings are typically deployed
// separately. Resource-level diagnostics are configured in each module.

// ---------------------------------------------------------------------------
// Outputs
// ---------------------------------------------------------------------------
output logAnalyticsWorkspaceId string = logAnalyticsWorkspace.id
output logAnalyticsWorkspaceName string = logAnalyticsWorkspace.name
output appInsightsInstrumentationKey string = appInsights.properties.InstrumentationKey
output appInsightsConnectionString string = appInsights.properties.ConnectionString
output appInsightsId string = appInsights.id
