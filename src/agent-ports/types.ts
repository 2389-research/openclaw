import type { AgentMessage as PiAgentMessage } from "@mariozechner/pi-agent-core";
import type { ImageContent, TextContent } from "@mariozechner/pi-ai";

// OpenClaw-native agent type primitives for framework-agnostic messaging and tool results.

export interface TextBlock {
  type: "text";
  text: string;
}

export interface ToolUseBlock {
  type: "tool_use";
  id: string;
  name: string;
  input: unknown;
}

export interface ToolResultBlock {
  type: "tool_result";
  toolUseId: string;
  content: string | ContentBlock[];
  isError?: boolean;
}

export interface ImageBlock {
  type: "image";
  mediaType: string;
  data: string;
}

export type ContentBlock = TextBlock | ToolUseBlock | ToolResultBlock | ImageBlock;

export interface Message {
  role: "user" | "assistant" | "system";
  content: ContentBlock[] | string;
  timestamp?: number;
  model?: string;
  stopReason?: string;
  usage?: Record<string, unknown>;
  [key: string]: unknown;
}

export type MessageRecord = PiAgentMessage;

export interface ToolResult {
  content: string | unknown[];
  isError?: boolean;
  details?: unknown;
  metadata?: Record<string, unknown>;
}

// Transitional strict tool-result shape for channel/action plumbing.
// Matches pi-agent AgentToolResult structurally so existing call sites stay assignable.
export interface ActionToolResult {
  content: Array<TextContent | ImageContent>;
  details: unknown;
}
