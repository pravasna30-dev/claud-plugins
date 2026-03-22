/**
 * Demo: MCP Server (Model Context Protocol)
 * ─────────────────────────────────────────────
 * This file demonstrates the structure of an MCP server that
 * the mcp-server-dev plugin would help you build.
 *
 * The plugin offers 3 skills:
 *   - build-mcp-server: Entry point — asks about your use case,
 *     recommends deployment model (remote HTTP, local stdio, MCPB)
 *   - build-mcp-app: Adds interactive UI widgets to MCP tools
 *   - build-mcpb: Creates bundled servers for distribution
 *
 * This example shows a local stdio MCP server that provides
 * weather data tools to Claude.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "weather-server",
  version: "1.0.0",
});

// Tool: Get current weather
// MCP tools are how Claude interacts with external systems
server.tool(
  "get-weather",
  "Get current weather conditions for a city",
  {
    city: z.string().describe("City name, e.g. 'London'"),
    country: z.string().optional().describe("ISO country code, e.g. 'GB'"),
  },
  async ({ city, country }) => {
    // In a real server, this would call a weather API
    const weather = {
      city,
      country: country || "US",
      temperature: Math.round(15 + Math.random() * 20),
      conditions: ["Sunny", "Cloudy", "Rainy", "Partly Cloudy"][
        Math.floor(Math.random() * 4)
      ],
      humidity: Math.round(40 + Math.random() * 40),
      wind_speed: Math.round(5 + Math.random() * 30),
    };

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(weather, null, 2),
        },
      ],
    };
  }
);

// Tool: Get forecast
server.tool(
  "get-forecast",
  "Get 5-day weather forecast for a city",
  {
    city: z.string().describe("City name"),
    days: z
      .number()
      .min(1)
      .max(7)
      .default(5)
      .describe("Number of days (1-7)"),
  },
  async ({ city, days }) => {
    const forecast = Array.from({ length: days }, (_, i) => ({
      day: new Date(Date.now() + (i + 1) * 86400000)
        .toISOString()
        .split("T")[0],
      high: Math.round(20 + Math.random() * 15),
      low: Math.round(10 + Math.random() * 10),
      conditions: ["Sunny", "Cloudy", "Rainy"][Math.floor(Math.random() * 3)],
    }));

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify({ city, forecast }, null, 2),
        },
      ],
    };
  }
);

// Resource: Weather alerts
// MCP resources provide read-only data that Claude can reference
server.resource("weather-alerts", "weather://alerts", async () => ({
  contents: [
    {
      uri: "weather://alerts",
      mimeType: "application/json",
      text: JSON.stringify({
        alerts: [
          {
            type: "Heat Advisory",
            region: "Southwest US",
            expires: "2026-03-22T18:00:00Z",
          },
        ],
      }),
    },
  ],
}));

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Weather MCP server running on stdio");
}

main().catch(console.error);
