import { describe, expect, it } from "vitest";
import type {
  ContentDeltaEvent,
  ContentStopEvent,
  MessageStartEvent,
  MessageStopEvent,
  StreamEvent,
  ToolInputDeltaEvent,
  ToolUseStartEvent,
} from "./events.js";

describe("agent-ports/events", () => {
  it("MessageStartEvent satisfies StreamEvent", () => {
    const evt: MessageStartEvent = { type: "message_start", messageId: "m1" };
    const stream: StreamEvent = evt;
    expect(stream.type).toBe("message_start");
  });

  it("ContentDeltaEvent carries text", () => {
    const evt: ContentDeltaEvent = { type: "content_delta", text: "hello" };
    const stream: StreamEvent = evt;
    expect(stream.type).toBe("content_delta");
  });

  it("ToolUseStartEvent carries tool info", () => {
    const evt: ToolUseStartEvent = {
      type: "tool_use_start",
      toolName: "read",
      toolUseId: "t1",
    };
    const stream: StreamEvent = evt;
    expect(stream.type).toBe("tool_use_start");
  });

  it("ToolInputDeltaEvent carries partial JSON", () => {
    const evt: ToolInputDeltaEvent = {
      type: "tool_input_delta",
      partialJson: '{"path":',
    };
    const stream: StreamEvent = evt;
    expect(stream.type).toBe("tool_input_delta");
  });

  it("ContentStopEvent and MessageStopEvent are valid", () => {
    const stop: ContentStopEvent = { type: "content_stop" };
    const msgStop: MessageStopEvent = { type: "message_stop", stopReason: "end_turn" };
    const events: StreamEvent[] = [stop, msgStop];
    expect(events).toHaveLength(2);
  });
});
