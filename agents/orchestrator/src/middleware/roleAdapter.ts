/**
 * Middleware that detects the user's role (e.g., STORE_MANAGER vs HQ_BUYER)
 * and filters available commands / agents accordingly.
 *
 * The role is resolved on each turn and stored in conversation state so that
 * downstream handlers can check permissions without repeating the lookup.
 */

import { TurnContext, TurnState } from "@microsoft/teams-ai";
import { UserRole } from "@copilot-retail/shared-types";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Resolved role information attached to conversation state. */
export interface UserRoleContext {
  role: UserRole;
  allowedDomains: string[];
  allowedCommands: string[];
}

/** Role-to-permission mapping. */
const ROLE_PERMISSIONS: Record<UserRole, Omit<UserRoleContext, "role">> = {
  [UserRole.STORE_MANAGER]: {
    allowedDomains: [
      "storeOps",
      "workforce",
      "customerEngagement",
      "merchandising",
      "pricingAnalytics",
      "supplyChain",
    ],
    allowedCommands: [
      "retail-help",
      "switch-domain",
      "escalate",
      "summarize-session",
      "retail-kpi",
    ],
  },
  [UserRole.HQ_BUYER]: {
    allowedDomains: [
      "merchandising",
      "supplyChain",
      "pricingAnalytics",
    ],
    allowedCommands: [
      "retail-help",
      "switch-domain",
      "summarize-session",
      "retail-kpi",
    ],
  },
  [UserRole.DISTRICT_MANAGER]: {
    allowedDomains: [
      "storeOps",
      "workforce",
      "pricingAnalytics",
      "customerEngagement",
      "merchandising",
      "supplyChain",
    ],
    allowedCommands: [
      "retail-help",
      "switch-domain",
      "escalate",
      "summarize-session",
      "retail-kpi",
    ],
  },
  [UserRole.MERCHANDISER]: {
    allowedDomains: [
      "merchandising",
      "pricingAnalytics",
      "supplyChain",
    ],
    allowedCommands: [
      "retail-help",
      "switch-domain",
      "summarize-session",
    ],
  },
  [UserRole.STORE_ASSOCIATE]: {
    allowedDomains: ["storeOps", "customerEngagement"],
    allowedCommands: ["retail-help", "summarize-session"],
  },
};

// ---------------------------------------------------------------------------
// Middleware
// ---------------------------------------------------------------------------

/**
 * beforeTurn middleware -- resolves the user's role and attaches it to state.
 *
 * TODO: Replace the stub role resolution with an actual lookup against
 * Azure AD / Entra ID group membership or D365 Commerce security roles.
 */
export async function roleAdapterMiddleware(
  context: TurnContext,
  state: TurnState,
): Promise<boolean> {
  const role = await resolveUserRole(context);
  const permissions = ROLE_PERMISSIONS[role];

  const roleContext: UserRoleContext = {
    role,
    ...permissions,
  };

  // Store in temp state so handlers can read it during this turn
  (state as any).temp ??= {};
  (state as any).temp.userRole = roleContext;

  return true; // continue processing
}

/**
 * Resolve the user's retail role.
 * TODO: Look up Azure AD groups or D365 role assignments.
 */
async function resolveUserRole(_context: TurnContext): Promise<UserRole> {
  // Placeholder: default to STORE_MANAGER
  return UserRole.STORE_MANAGER;
}
