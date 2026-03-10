/**
 * Teams AI application setup for the Orchestrator agent.
 * Registers action handlers and turn-level middleware.
 */

import {
  Application,
  ActionPlanner,
  OpenAIModel,
  PromptManager,
  TurnState,
} from "@microsoft/teams-ai";
import { routeToAgent } from "./agents/agentRouter";
import { registerCommandHandlers } from "./handlers/commandHandler";
import { roleAdapterMiddleware } from "./middleware/roleAdapter";

// ---------------------------------------------------------------------------
// AI model & planner (configured via env vars at runtime)
// ---------------------------------------------------------------------------
const model = new OpenAIModel({
  azureApiKey: process.env.AZURE_OPENAI_API_KEY ?? "",
  azureDefaultDeployment: process.env.AZURE_OPENAI_DEPLOYMENT ?? "gpt-4o",
  azureEndpoint: process.env.AZURE_OPENAI_ENDPOINT ?? "",
  azureApiVersion: "2024-08-01-preview",
});

const prompts = new PromptManager({
  promptsFolder: `${__dirname}/../prompts`,
});

const planner = new ActionPlanner({
  model,
  prompts,
  defaultPrompt: "orchestrator",
});

// ---------------------------------------------------------------------------
// Teams AI Application
// ---------------------------------------------------------------------------
export const app = new Application<TurnState>({
  ai: { planner },
});

// Attach role-detection middleware
app.turn("beforeTurn", roleAdapterMiddleware);

// Register slash-command handlers
registerCommandHandlers(app);

// ---------------------------------------------------------------------------
// Default message handler -- classifies intent and routes to specialist agent
// ---------------------------------------------------------------------------
app.message(/.*/, async (context, state) => {
  const userMessage = context.activity.text?.trim() ?? "";
  if (!userMessage) return;

  const response = await routeToAgent(userMessage, state);
  await context.sendActivity(response);
});
