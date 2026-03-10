# CopilotRetail Deployment Guide

## Prerequisites

- **Node.js** 20.x LTS
- **npm** 10.x+
- **Azure CLI** 2.60+
- **Azure subscription** with permissions to create:
  - Resource Groups
  - App Service Plans + Web Apps
  - Container Apps Environment + Container Apps
  - Key Vault
  - Application Insights + Log Analytics
  - Azure Container Registry
- **Azure DevOps** project (for CI/CD pipeline) or equivalent
- **Dynamics 365 Commerce** environment with API access
- **Microsoft 365 tenant** with Teams admin access (for agent deployment)

## Environment Setup

### 1. Clone and install

```bash
git clone <repo-url> CopilotRetail
cd CopilotRetail
npm install
npm run build
```

### 2. Create Azure resource groups

```bash
az group create --name rg-copilot-retail-dev --location eastus2
az group create --name rg-copilot-retail-staging --location eastus2
az group create --name rg-copilot-retail-prod --location eastus2
```

### 3. Create Azure Container Registry

```bash
az acr create \
  --resource-group rg-copilot-retail-dev \
  --name copilotretailacr \
  --sku Standard
```

### 4. Register Dynamics 365 app credentials

Register an Azure AD application for Dynamics 365 API access and note:
- Client ID
- Client Secret
- Tenant ID
- Dynamics 365 environment URL

These will be stored in Key Vault after infrastructure deployment.

## Azure Deployment

### Deploy infrastructure with Bicep

```bash
# Dev environment
az deployment group create \
  --resource-group rg-copilot-retail-dev \
  --template-file infra/bicep/main.bicep \
  --parameters environment=dev \
               containerRegistryLoginServer=copilotretailacr.azurecr.io

# Staging environment
az deployment group create \
  --resource-group rg-copilot-retail-staging \
  --template-file infra/bicep/main.bicep \
  --parameters environment=staging \
               containerRegistryLoginServer=copilotretailacr.azurecr.io

# Production environment
az deployment group create \
  --resource-group rg-copilot-retail-prod \
  --template-file infra/bicep/main.bicep \
  --parameters environment=prod \
               containerRegistryLoginServer=copilotretailacr.azurecr.io
```

### Populate Key Vault secrets

After infrastructure is deployed, set the secrets:

```bash
VAULT_NAME="copilot-retail-kv-dev"

az keyvault secret set --vault-name $VAULT_NAME --name dynamics365-client-id --value "<your-client-id>"
az keyvault secret set --vault-name $VAULT_NAME --name dynamics365-client-secret --value "<your-client-secret>"
az keyvault secret set --vault-name $VAULT_NAME --name dynamics365-tenant-id --value "<your-tenant-id>"
az keyvault secret set --vault-name $VAULT_NAME --name dynamics365-environment-url --value "<your-d365-url>"
az keyvault secret set --vault-name $VAULT_NAME --name graph-api-client-id --value "<your-graph-client-id>"
az keyvault secret set --vault-name $VAULT_NAME --name graph-api-client-secret --value "<your-graph-client-secret>"
```

### Deploy Custom Engine Agents

```bash
# Build and deploy orchestrator
cd agents/orchestrator
az webapp deploy \
  --resource-group rg-copilot-retail-dev \
  --name copilot-retail-orchestrator-dev \
  --src-path .

# Repeat for customer-engagement-agent and pricing-analytics-agent
```

### Build and deploy MCP servers

```bash
# Build and push all MCP server images
MCP_SERVERS=(
  mcp-erp-pos mcp-product-catalog mcp-crm-loyalty
  mcp-wms-oms mcp-market-intel mcp-workforce
  mcp-m365-graph mcp-commerce mcp-external-data
)

for server in "${MCP_SERVERS[@]}"; do
  az acr build \
    --registry copilotretailacr \
    --image "${server}:latest" \
    --file "mcp-servers/${server}/Dockerfile" \
    "mcp-servers/${server}"
done
```

### Grant Key Vault access to deployed services

After deployment, grant each App Service and Container App managed identity access to Key Vault:

```bash
# Get the orchestrator's managed identity principal ID
PRINCIPAL_ID=$(az webapp identity show \
  --resource-group rg-copilot-retail-dev \
  --name copilot-retail-orchestrator-dev \
  --query principalId -o tsv)

az keyvault set-policy \
  --name copilot-retail-kv-dev \
  --object-id $PRINCIPAL_ID \
  --secret-permissions get list
```

Repeat for each agent and MCP server that needs secret access.

## CI/CD Pipeline

The Azure DevOps pipeline is defined at `infra/pipelines/azure-pipelines.yml`. To set it up:

1. Create a service connection named `CopilotRetail-ServiceConnection` in Azure DevOps pointing to your Azure subscription.
2. Create environments in Azure DevOps: `copilot-retail-dev`, `copilot-retail-staging`, `copilot-retail-prod`.
3. Add approval gates on the staging and production environments.
4. Import the pipeline YAML file.

The pipeline runs automatically on pushes to `main` (deploys through Dev and Staging) and `release/*` branches (deploys through Production).

## Running Tests

```bash
# All tests
npm run test

# Integration tests only
cd tests && npx vitest run --project integration

# E2E tests only
cd tests && npx vitest run --project e2e
```

## Verification

After deployment, verify the system is operational:

1. **Health checks:** Each App Service exposes a `/health` endpoint.
2. **MCP server connectivity:** Container Apps have internal FQDNs; verify agents can reach them.
3. **Key Vault access:** Confirm agents can read secrets via managed identity.
4. **Application Insights:** Check that telemetry is flowing in the Azure portal.
5. **Teams integration:** Deploy the agent app package to Teams and test a basic query.
