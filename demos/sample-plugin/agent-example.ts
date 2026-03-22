/**
 * Demo: Agent SDK Application
 * ─────────────────────────────────────────────
 * This file demonstrates the structure of a Claude Agent SDK app
 * that the agent-sdk-dev plugin would scaffold and verify.
 *
 * The agent-sdk-verifier-ts agent would check:
 *   - SDK import correctness
 *   - Tool definition patterns
 *   - Error handling best practices
 *   - Environment variable usage
 *   - Type safety of tool parameters
 *
 * Try: /new-sdk-app to scaffold a new project
 * Then the verifier agent runs automatically to validate it.
 */

import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

// Define tools the agent can use
const tools: Anthropic.Messages.Tool[] = [
  {
    name: "get_weather",
    description:
      "Get current weather for a location. Returns temperature, conditions, and humidity.",
    input_schema: {
      type: "object" as const,
      properties: {
        location: {
          type: "string",
          description: 'City and state/country, e.g. "San Francisco, CA"',
        },
        units: {
          type: "string",
          enum: ["celsius", "fahrenheit"],
          description: "Temperature units (default: celsius)",
        },
      },
      required: ["location"],
    },
  },
  {
    name: "search_docs",
    description:
      "Search internal documentation for relevant information. Returns matching sections with page references.",
    input_schema: {
      type: "object" as const,
      properties: {
        query: {
          type: "string",
          description: "Search query",
        },
        max_results: {
          type: "number",
          description: "Maximum number of results to return (default: 5)",
        },
      },
      required: ["query"],
    },
  },
];

// Agentic loop — the core pattern for Agent SDK apps
async function runAgent(userMessage: string): Promise<string> {
  const messages: Anthropic.Messages.MessageParam[] = [
    { role: "user", content: userMessage },
  ];

  while (true) {
    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 4096,
      tools,
      messages,
    });

    // Check if we're done (no more tool calls)
    if (response.stop_reason === "end_turn") {
      const textBlock = response.content.find((b) => b.type === "text");
      return textBlock ? (textBlock as Anthropic.Messages.TextBlock).text : "";
    }

    // Process tool calls
    const toolUseBlocks = response.content.filter(
      (b) => b.type === "tool_use"
    );
    if (toolUseBlocks.length === 0) {
      const textBlock = response.content.find((b) => b.type === "text");
      return textBlock ? (textBlock as Anthropic.Messages.TextBlock).text : "";
    }

    // Add assistant response and tool results
    messages.push({ role: "assistant", content: response.content });

    const toolResults: Anthropic.Messages.ToolResultBlockParam[] =
      toolUseBlocks.map((block) => {
        const toolUse = block as Anthropic.Messages.ToolUseBlock;
        const result = executeToolCall(toolUse.name, toolUse.input as Record<string, unknown>);
        return {
          type: "tool_result" as const,
          tool_use_id: toolUse.id,
          content: JSON.stringify(result),
        };
      });

    messages.push({ role: "user", content: toolResults });
  }
}

function executeToolCall(
  name: string,
  input: Record<string, unknown>
): unknown {
  switch (name) {
    case "get_weather":
      return {
        location: input.location,
        temperature: 22,
        conditions: "Partly cloudy",
        humidity: 65,
      };
    case "search_docs":
      return {
        results: [
          { title: "Getting Started", page: 1, snippet: "Welcome to..." },
        ],
        total: 1,
      };
    default:
      return { error: `Unknown tool: ${name}` };
  }
}

// Entry point
async function main() {
  const result = await runAgent(
    "What's the weather in San Francisco and find docs about deployment?"
  );
  console.log("Agent response:", result);
}

main().catch(console.error);
