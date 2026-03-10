/**
 * Synthesises responses from multiple specialist agents into a single,
 * coherent reply for the end user.
 */

import { RoutingResult, AgentResponse } from "./agentRouter";

/**
 * Compose a unified response from one or more agent replies.
 *
 * For single-domain queries the specialist response is returned directly.
 * For cross-domain queries the responses are merged with section headers.
 *
 * TODO: Use an LLM summarisation pass to produce more natural merged responses.
 */
export function composeResponse(
  routing: RoutingResult,
  agentResponses: AgentResponse[],
): string {
  if (agentResponses.length === 0) {
    return "I wasn't able to get a response from the specialist agents. Please try again.";
  }

  // Single domain -- return the response directly
  if (agentResponses.length === 1) {
    return agentResponses[0].content;
  }

  // Cross-domain -- merge with headers
  const sections = agentResponses.map((r) => {
    const domainLabel = r.domain.replace(/_/g, " ").toLowerCase();
    return `**${capitalise(domainLabel)}**\n${r.content}`;
  });

  return [
    "Here's what I found across multiple areas:\n",
    ...sections,
  ].join("\n\n");
}

function capitalise(text: string): string {
  return text.replace(/\b\w/g, (char) => char.toUpperCase());
}
