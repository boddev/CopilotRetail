/**
 * Teams AI application setup for the Customer Engagement agent.
 */

import {
  Application,
  ActionPlanner,
  OpenAIModel,
  PromptManager,
  TurnState,
} from "@microsoft/teams-ai";
import { registerCommandHandlers } from "./handlers/commandHandler";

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
  defaultPrompt: "customerEngagement",
});

export const app = new Application<TurnState>({
  ai: { planner },
});

registerCommandHandlers(app);

app.message(/.*/, async (context, _state) => {
  const userMessage = context.activity.text?.trim() ?? "";
  if (!userMessage) return;

  // TODO: Process through recommendation / churn engines as needed
  await context.sendActivity(
    `[Customer Engagement] Received: "${userMessage}". Processing through engagement engines...`,
  );
});
