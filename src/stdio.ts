#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { container } from "./Container";

async function main() {
  const transport = new StdioServerTransport();
  await container.mcpServer.connect(transport);
}

main().catch(console.error);