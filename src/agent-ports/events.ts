// Framework-agnostic streaming event types for the agent ports layer.

export interface MessageStartEvent {
  type: "message_start";
  messageId?: string;
}

export interface ContentDeltaEvent {
  type: "content_delta";
  text?: string;
}

export interface ContentStopEvent {
  type: "content_stop";
}

export interface MessageStopEvent {
  type: "message_stop";
  stopReason?: string;
}

export interface ToolUseStartEvent {
  type: "tool_use_start";
  toolName: string;
  toolUseId: string;
}

export interface ToolInputDeltaEvent {
  type: "tool_input_delta";
  partialJson: string;
}

export type StreamEvent =
  | MessageStartEvent
  | ContentDeltaEvent
  | ContentStopEvent
  | MessageStopEvent
  | ToolUseStartEvent
  | ToolInputDeltaEvent;
