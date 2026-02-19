import { describe, expect, it } from "vitest";
import { fromPiEvent } from "./events.js";

describe("pi-agent event converter", () => {
  it("converts message_start event", () => {
    const piEvent = { type: "message_start", messageId: "m1" };
    const event = fromPiEvent(piEvent);
    expect(event).not.toBeNull();
    expect(event?.type).toBe("message_start");
  });

  it("converts content_delta with text", () => {
    const piEvent = { type: "content_delta", text: "hello world" };
    const event = fromPiEvent(piEvent);
    expect(event).not.toBeNull();
    expect(event?.type).toBe("content_delta");
    if (event?.type === "content_delta") {
      expect(event.text).toBe("hello world");
    }
  });

  it("converts tool_use_start", () => {
    const piEvent = { type: "tool_use_start", toolName: "read", toolUseId: "t1" };
    const event = fromPiEvent(piEvent);
    expect(event).not.toBeNull();
    expect(event?.type).toBe("tool_use_start");
  });

  it("converts message_stop", () => {
    const piEvent = { type: "message_stop", stopReason: "end_turn" };
    const event = fromPiEvent(piEvent);
    expect(event).not.toBeNull();
    expect(event?.type).toBe("message_stop");
  });

  it("returns null for unknown event types", () => {
    const piEvent = { type: "unknown_internal_event", data: {} };
    const event = fromPiEvent(piEvent);
    expect(event).toBeNull();
  });
});
