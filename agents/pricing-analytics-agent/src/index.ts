/**
 * Entry point for the Pricing & Analytics agent.
 */

import express from "express";
import {
  CloudAdapter,
  ConfigurationBotFrameworkAuthentication,
  ConfigurationBotFrameworkAuthenticationOptions,
} from "botbuilder";
import { app as teamsApp } from "./app";
import { SERVER_PORT, BOT_ID, BOT_PASSWORD } from "./config";

const botFrameworkAuth = new ConfigurationBotFrameworkAuthentication(
  {} as ConfigurationBotFrameworkAuthenticationOptions,
  {
    MicrosoftAppId: BOT_ID,
    MicrosoftAppPassword: BOT_PASSWORD,
    MicrosoftAppType: "MultiTenant",
  } as any,
);

const adapter = new CloudAdapter(botFrameworkAuth);

adapter.onTurnError = async (context, error) => {
  console.error(`[pricing-analytics] Unhandled error: ${error}`);
  await context.sendActivity("Sorry, an error occurred in the Pricing & Analytics agent.");
};

const server = express();
server.use(express.json());

server.post("/api/messages", async (req, res) => {
  await adapter.process(req, res, async (context) => {
    await teamsApp.run(context);
  });
});

server.get("/health", (_req, res) => {
  res.json({ status: "healthy", agent: "pricing-analytics" });
});

server.listen(SERVER_PORT, () => {
  console.log(
    `[pricing-analytics] Listening on http://localhost:${SERVER_PORT}/api/messages`,
  );
});
