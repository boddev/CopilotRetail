/**
 * Entry point for the CopilotRetail Orchestrator agent.
 * Sets up Express server and Teams Bot adapter.
 */

import express from "express";
import {
  CloudAdapter,
  ConfigurationBotFrameworkAuthentication,
  ConfigurationBotFrameworkAuthenticationOptions,
} from "botbuilder";
import { app as teamsApp } from "./app";
import { SERVER_PORT, BOT_ID, BOT_PASSWORD } from "./config";

// ---------------------------------------------------------------------------
// Bot Framework authentication
// ---------------------------------------------------------------------------
const botFrameworkAuth = new ConfigurationBotFrameworkAuthentication(
  {} as ConfigurationBotFrameworkAuthenticationOptions,
  {
    MicrosoftAppId: BOT_ID,
    MicrosoftAppPassword: BOT_PASSWORD,
    MicrosoftAppType: "MultiTenant",
  } as any,
);

const adapter = new CloudAdapter(botFrameworkAuth);

// Catch-all error handler
adapter.onTurnError = async (context, error) => {
  console.error(`[orchestrator] Unhandled error: ${error}`);
  await context.sendActivity("Sorry, an internal error occurred. Please try again.");
};

// ---------------------------------------------------------------------------
// Express server
// ---------------------------------------------------------------------------
const server = express();
server.use(express.json());

server.post("/api/messages", async (req, res) => {
  await adapter.process(req, res, async (context) => {
    await teamsApp.run(context);
  });
});

server.get("/health", (_req, res) => {
  res.json({ status: "healthy", agent: "orchestrator" });
});

server.listen(SERVER_PORT, () => {
  console.log(`[orchestrator] Listening on http://localhost:${SERVER_PORT}/api/messages`);
});
