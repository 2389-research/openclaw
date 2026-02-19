import { describe, expect, it } from "vitest";
import type { Message } from "../../types.js";
import { fromPiMessage, toPiMessage } from "./messages.js";

describe("pi-agent message converter", () => {
  it("toPiMessage converts OpenClaw Message to AgentMessage shape", () => {
    const msg: Message = {
      role: "user",
      content: [{ type: "text", text: "hello" }],
      timestamp: 1000,
    };

    const piMsg = toPiMessage(msg);
    const record = piMsg as unknown as Record<string, unknown>;
    expect(piMsg.role).toBe("user");
    expect(record.content).toEqual([{ type: "text", text: "hello" }]);
    expect(record.timestamp).toBe(1000);
  });

  it("toPiMessage handles string content", () => {
    const msg: Message = { role: "user", content: "hello" };
    const piMsg = toPiMessage(msg);
    const record = piMsg as unknown as Record<string, unknown>;
    expect(record.content).toBe("hello");
  });

  it("fromPiMessage converts AgentMessage shape to OpenClaw Message", () => {
    const piMsg = {
      role: "assistant",
      content: [{ type: "text", text: "hi" }],
      timestamp: 2000,
      model: "claude-sonnet-4-5-20250929",
      stopReason: "stop",
    };

    const msg = fromPiMessage(piMsg);
    expect(msg.role).toBe("assistant");
    expect(msg.content).toEqual([{ type: "text", text: "hi" }]);
    expect(msg.timestamp).toBe(2000);
    expect(msg.model).toBe("claude-sonnet-4-5-20250929");
  });

  it("fromPiMessage preserves unknown metadata fields", () => {
    const piMsg = {
      role: "assistant",
      content: [{ type: "text", text: "hi" }],
      api: "anthropic",
      provider: "openclaw",
      customField: "preserved",
    };

    const msg = fromPiMessage(piMsg);
    expect(msg.api).toBe("anthropic");
    expect(msg.provider).toBe("openclaw");
    expect(msg.customField).toBe("preserved");
  });

  it("roundtrip preserves data", () => {
    const original: Message = {
      role: "user",
      content: [{ type: "text", text: "test" }],
      timestamp: 999,
    };
    const roundtripped = fromPiMessage(toPiMessage(original));
    expect(roundtripped).toEqual(original);
  });
});
