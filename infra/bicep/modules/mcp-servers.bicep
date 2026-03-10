// ---------------------------------------------------------------------------
// Azure Container Apps for MCP Servers
// Creates a Container Apps Environment + one container app per MCP server.
// ---------------------------------------------------------------------------

@description('Base name prefix for resources.')
param baseName string

@description('Target environment.')
@allowed(['dev', 'staging', 'prod'])
param environment string

@description('Azure region.')
param location string

@description('MCP server definitions (name + port).')
param mcpServers array

@description('Container registry login server (e.g., myregistry.azurecr.io).')
param containerRegistryLoginServer string

@description('Container image tag.')
param imageTag string

@description('Log Analytics workspace resource ID for Container Apps Environment.')
param logAnalyticsWorkspaceId string

@description('Application Insights connection string.')
param appInsightsConnectionString string

@description('Resource tags.')
param tags object

// ---------------------------------------------------------------------------
// Container Apps Environment
// ---------------------------------------------------------------------------
var envName = '${baseName}-cae-${environment}'

resource containerAppEnv 'Microsoft.App/managedEnvironments@2024-03-01' = {
  name: envName
  location: location
  tags: tags
  properties: {
    appLogsConfiguration: {
      destination: 'log-analytics'
      logAnalyticsConfiguration: {
        customerId: reference(logAnalyticsWorkspaceId, '2023-09-01').customerId
        sharedKey: listKeys(logAnalyticsWorkspaceId, '2023-09-01').primarySharedKey
      }
    }
    zoneRedundant: environment == 'prod'
  }
}

// ---------------------------------------------------------------------------
// Container Apps — one per MCP server
// ---------------------------------------------------------------------------
resource mcpApps 'Microsoft.App/containerApps@2024-03-01' = [
  for server in mcpServers: {
    name: '${baseName}-${server.name}-${environment}'
    location: location
    tags: union(tags, { mcpServer: server.name })
    properties: {
      managedEnvironmentId: containerAppEnv.id
      configuration: {
        ingress: {
          external: false // internal-only; agents call via environment DNS
          targetPort: server.port
          transport: 'http'
          allowInsecure: false
        }
        registries: [
          {
            server: containerRegistryLoginServer
            identity: 'system'
          }
        ]
        secrets: [
          {
            name: 'appinsights-connection-string'
            value: appInsightsConnectionString
          }
        ]
      }
      template: {
        containers: [
          {
            name: server.name
            image: '${containerRegistryLoginServer}/${server.name}:${imageTag}'
            resources: {
              cpu: json(environment == 'prod' ? '1.0' : '0.5')
              memory: environment == 'prod' ? '2Gi' : '1Gi'
            }
            env: [
              { name: 'PORT', value: string(server.port) }
              { name: 'NODE_ENV', value: environment == 'prod' ? 'production' : 'development' }
              { name: 'APPLICATIONINSIGHTS_CONNECTION_STRING', secretRef: 'appinsights-connection-string' }
            ]
          }
        ]
        scale: {
          minReplicas: environment == 'prod' ? 2 : 0
          maxReplicas: environment == 'prod' ? 10 : 3
          rules: [
            {
              name: 'http-scaling'
              http: {
                metadata: {
                  concurrentRequests: '50'
                }
              }
            }
          ]
        }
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
output containerAppEnvironmentId string = containerAppEnv.id
output mcpServerFqdns array = [for (server, i) in mcpServers: {
  name: server.name
  fqdn: mcpApps[i].properties.configuration.ingress.fqdn
}]
