import type { AgentTool, AgentToolResult } from "@mariozechner/pi-agent-core";
import type { TSchema } from "@sinclair/typebox";
import type { ToolDefinition } from "../../tool.js";
import type { ToolResult } from "../../types.js";

type AnyAgentTool = AgentTool<TSchema, unknown>;

// Convert an OpenClaw tool definition to a pi-agent tool.
export function toPiTool(tool: ToolDefinition): AnyAgentTool {
  return tool as unknown as AnyAgentTool;
}

// Convert a pi-agent tool result to an OpenClaw tool result.
export function fromPiToolResult(
  piResult: AgentToolResult<unknown> | Record<string, unknown>,
): ToolResult {
  return piResult as unknown as ToolResult;
}

// Convert an OpenClaw tool result into a pi-agent tool result.
export function toPiToolResult(result: ToolResult): AgentToolResult<unknown> {
  return result as unknown as AgentToolResult<unknown>;
}
