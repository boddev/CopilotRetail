#Requires -Version 7.0
<#
.SYNOPSIS
    Uninstalls the Retail Copilot agent suite from a Microsoft 365 tenant.
.DESCRIPTION
    Removes all provisioned Retail Copilot agents from the M365 tenant.
    Reads agent-manifest.json for the full agent list and removes each
    by title ID (preferred) or manifest ID (fallback).
.PARAMETER DryRun
    Simulates the uninstall without removing any agents.
.PARAMETER Environment
    The atk environment name to use (default: "prod").
.EXAMPLE
    .\Uninstall-RetailCopilot.ps1
    .\Uninstall-RetailCopilot.ps1 -DryRun
#>
[CmdletBinding()]
param(
    [switch]$DryRun,
    [string]$Environment = "prod"
)

$ErrorActionPreference = 'Stop'
$ProjectRoot = Split-Path $PSScriptRoot -Parent
$ConfigPath  = Join-Path $PSScriptRoot "config"

$InstallerVersion = "1.0"

# ─────────────────────────────────────────────────────────────────────
# Banner
# ─────────────────────────────────────────────────────────────────────
Write-Host ""
Write-Host " ╔═══════════════════════════════════════════════════════════════════════════════╗" -ForegroundColor Red
Write-Host " ║                                                                               ║" -ForegroundColor Red
Write-Host " ║                   Retail Copilot — Uninstaller v$InstallerVersion                            ║" -ForegroundColor Red
Write-Host " ║                                                                               ║" -ForegroundColor Red
Write-Host " ╚═══════════════════════════════════════════════════════════════════════════════╝" -ForegroundColor Red
Write-Host ""

if ($DryRun) {
    Write-Host "  ⚠️  DRY RUN MODE — no changes will be made" -ForegroundColor Yellow
    Write-Host ""
}

# ─────────────────────────────────────────────────────────────────────
# Load manifest
# ─────────────────────────────────────────────────────────────────────
$manifestPath = Join-Path $ConfigPath "agent-manifest.json"
if (-not (Test-Path $manifestPath)) {
    Write-Host "  ❌ agent-manifest.json not found at $manifestPath" -ForegroundColor Red
    exit 1
}

$manifest = Get-Content $manifestPath -Raw | ConvertFrom-Json -Depth 10
$agents = $manifest.agents | Sort-Object { [int]$_.tier } -Descending

Write-Host "  Found $($agents.Count) agents to remove" -ForegroundColor White
Write-Host ""

# ─────────────────────────────────────────────────────────────────────
# Authenticate
# ─────────────────────────────────────────────────────────────────────
Write-Host "📋 Checking M365 authentication..." -ForegroundColor Cyan

try {
    $authCheck = & atk auth list 2>&1
    $authText = ($authCheck | Out-String).Trim()

    if ($authText -match "No account" -or $authText -match "not logged in") {
        Write-Host "  Launching M365 login..." -ForegroundColor Yellow
        if (-not $DryRun) {
            & atk auth login
            if ($LASTEXITCODE -ne 0) {
                Write-Host "  ❌ Authentication failed." -ForegroundColor Red
                exit 1
            }
        }
    }
    Write-Host "  ✅ Authenticated" -ForegroundColor Green
}
catch {
    if ($DryRun) {
        Write-Host "  [DRY RUN] Would authenticate (atk not available)" -ForegroundColor Yellow
    }
    else {
        Write-Host "  ❌ Authentication error: $_" -ForegroundColor Red
        exit 1
    }
}

# ─────────────────────────────────────────────────────────────────────
# Remove agents (reverse tier order — orchestrator first)
# ─────────────────────────────────────────────────────────────────────
Write-Host "`n📋 Removing agents..." -ForegroundColor Cyan
Write-Host ("═" * 50)

$succeeded = 0
$failed = 0
$skipped = 0

foreach ($agent in $agents) {
    $agentPath = Join-Path $ProjectRoot $agent.path
    $envPath = Join-Path $agentPath $agent.envFile

    Write-Host "  🗑️  $($agent.name) (tier $($agent.tier))..." -NoNewline

    # Try to read title ID from env file
    $titleId = $null
    $teamsAppId = $null

    if (Test-Path $envPath) {
        $envContent = Get-Content $envPath -Raw
        if ($envContent -match "M365_TITLE_ID=(.+)") {
            $titleId = $Matches[1].Trim()
        }
        if ($envContent -match "TEAMS_APP_ID=(.+)") {
            $teamsAppId = $Matches[1].Trim()
        }
    }

    if ([string]::IsNullOrWhiteSpace($titleId) -and [string]::IsNullOrWhiteSpace($teamsAppId)) {
        Write-Host " skipped (no IDs found)" -ForegroundColor DarkGray
        $skipped++
        continue
    }

    if ($DryRun) {
        $removeTarget = if ($titleId) { "title:$titleId" } else { "app:$teamsAppId" }
        Write-Host " [DRY RUN] would remove ($removeTarget)" -ForegroundColor Yellow
        $succeeded++
        continue
    }

    # Try title-id first, then fallback to teams app id
    $removed = $false

    if (-not [string]::IsNullOrWhiteSpace($titleId)) {
        try {
            $result = & atk uninstall --title-id $titleId 2>&1
            if ($LASTEXITCODE -eq 0) {
                $removed = $true
            }
        }
        catch { }
    }

    if (-not $removed -and -not [string]::IsNullOrWhiteSpace($teamsAppId)) {
        try {
            $result = & atk uninstall --manifest-id $teamsAppId 2>&1
            if ($LASTEXITCODE -eq 0) {
                $removed = $true
            }
        }
        catch { }
    }

    if ($removed) {
        # Clear the env file IDs
        if (Test-Path $envPath) {
            $content = Get-Content $envPath -Raw
            $content = $content -replace 'M365_TITLE_ID=.+', 'M365_TITLE_ID='
            $content = $content -replace 'M365_APP_ID=.+', 'M365_APP_ID='
            $content = $content -replace 'TEAMS_APP_ID=.+', 'TEAMS_APP_ID='
            Set-Content $envPath $content -NoNewline
        }
        Write-Host " ✅" -ForegroundColor Green
        $succeeded++
    }
    else {
        Write-Host " ❌" -ForegroundColor Red
        $failed++
    }
}

# ─────────────────────────────────────────────────────────────────────
# Summary
# ─────────────────────────────────────────────────────────────────────
Write-Host ""
Write-Host ("═" * 50)
Write-Host "  Uninstall Summary:" -ForegroundColor Cyan
Write-Host "    ✅ Removed: $succeeded" -ForegroundColor Green
if ($failed -gt 0) {
    Write-Host "    ❌ Failed:  $failed" -ForegroundColor Red
}
if ($skipped -gt 0) {
    Write-Host "    ⏭️  Skipped: $skipped (not provisioned)" -ForegroundColor DarkGray
}
Write-Host ""
