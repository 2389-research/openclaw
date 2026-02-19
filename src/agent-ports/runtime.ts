import type { StreamEvent } from "./events.js";
import type { ToolDefinition } from "./tool.js";
import type { Message } from "./types.js";

export interface SessionConfig {
  model: string;
  systemPrompt: string;
  maxTokens?: number;
  [key: string]: unknown;
}

export interface AgentSession {
  run(messages: Message[], tools: ToolDefinition[]): AsyncIterable<StreamEvent>;
  abort(): void;
}

export interface AgentRuntime {
  createSession(config: SessionConfig): Promise<AgentSession>;
}
