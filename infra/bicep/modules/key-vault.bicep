// ---------------------------------------------------------------------------
// Azure Key Vault for CopilotRetail secrets
// Stores Dynamics 365 credentials, API keys, and connection strings.
// ---------------------------------------------------------------------------

@description('Base name prefix for resources.')
param baseName string

@description('Target environment.')
@allowed(['dev', 'staging', 'prod'])
param environment string

@description('Azure region.')
param location string

@description('Resource tags.')
param tags object

@description('Object IDs of AAD principals granted secret access (e.g., dev team, service principals).')
param accessPolicyObjectIds array = []

// ---------------------------------------------------------------------------
// Key Vault
// ---------------------------------------------------------------------------
// Key Vault names must be globally unique, 3-24 chars, alphanumeric + hyphens
var vaultName = '${baseName}-kv-${environment}'

resource keyVault 'Microsoft.KeyVault/vaults@2023-07-01' = {
  name: vaultName
  location: location
  tags: tags
  properties: {
    tenantId: subscription().tenantId
    sku: {
      family: 'A'
      name: 'standard'
    }
    enabledForDeployment: false
    enabledForTemplateDeployment: true
    enabledForDiskEncryption: false
    enableSoftDelete: true
    softDeleteRetentionInDays: environment == 'prod' ? 90 : 7
    enablePurgeProtection: environment == 'prod' ? true : false
    enableRbacAuthorization: false // use access policies
    accessPolicies: [
      for objectId in accessPolicyObjectIds: {
        tenantId: subscription().tenantId
        objectId: objectId
        permissions: {
          secrets: ['get', 'list']
        }
      }
    ]
    networkAcls: {
      defaultAction: environment == 'prod' ? 'Deny' : 'Allow'
      bypass: 'AzureServices'
      ipRules: []
      virtualNetworkRules: []
    }
  }
}

// ---------------------------------------------------------------------------
// Seed secret placeholders (values set post-deployment via CLI / pipeline)
// ---------------------------------------------------------------------------
var secretNames = [
  'dynamics365-client-id'
  'dynamics365-client-secret'
  'dynamics365-tenant-id'
  'dynamics365-environment-url'
  'graph-api-client-id'
  'graph-api-client-secret'
  'market-intel-api-key'
  'external-data-api-key'
  'app-insights-instrumentation-key'
]

resource secrets 'Microsoft.KeyVault/vaults/secrets@2023-07-01' = [
  for secretName in secretNames: {
    parent: keyVault
    name: secretName
    properties: {
      value: '' // placeholder — populate via pipeline or az keyvault secret set
      contentType: 'text/plain'
      attributes: {
        enabled: true
      }
    }
  }
]

// ---------------------------------------------------------------------------
// Outputs
// ---------------------------------------------------------------------------
output keyVaultUri string = keyVault.properties.vaultUri
output keyVaultName string = keyVault.name
output keyVaultId string = keyVault.id
