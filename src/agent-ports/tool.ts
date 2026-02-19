import type { ToolResult } from "./types.js";

// Framework-agnostic tool definition used by agent runtime adapters.
export interface ToolDefinition<TSchema = unknown> {
  name: string;
  description: string;
  schema: TSchema;
  execute: (input: unknown) => Promise<ToolResult>;
}
