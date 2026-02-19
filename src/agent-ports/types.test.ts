import { describe, expect, it } from "vitest";
import type {
  ContentBlock,
  ImageBlock,
  Message,
  TextBlock,
  ToolResult,
  ToolResultBlock,
  ToolUseBlock,
} from "./types.js";

describe("agent-ports/types", () => {
  it("TextBlock satisfies ContentBlock", () => {
    const block: TextBlock = { type: "text", text: "hello" };
    const content: ContentBlock = block;
    expect(content.type).toBe("text");
  });

  it("ToolUseBlock satisfies ContentBlock", () => {
    const block: ToolUseBlock = {
      type: "tool_use",
      id: "t1",
      name: "read",
      input: {},
    };
    const content: ContentBlock = block;
    expect(content.type).toBe("tool_use");
  });

  it("ToolResultBlock satisfies ContentBlock", () => {
    const block: ToolResultBlock = {
      type: "tool_result",
      toolUseId: "t1",
      content: "ok",
    };
    const content: ContentBlock = block;
    expect(content.type).toBe("tool_result");
  });

  it("ImageBlock satisfies ContentBlock", () => {
    const block: ImageBlock = {
      type: "image",
      mediaType: "image/png",
      data: "base64...",
    };
    const content: ContentBlock = block;
    expect(content.type).toBe("image");
  });

  it("Message holds content blocks", () => {
    const msg: Message = {
      role: "assistant",
      content: [{ type: "text", text: "hi" }],
    };
    expect(msg.role).toBe("assistant");
    expect(msg.content).toHaveLength(1);
  });

  it("Message supports optional metadata", () => {
    const msg: Message = {
      role: "assistant",
      content: [{ type: "text", text: "hi" }],
      timestamp: Date.now(),
      model: "claude-sonnet-4-5-20250929",
      stopReason: "stop",
    };
    expect(msg.timestamp).toBeDefined();
  });

  it("ToolResult has content and error flag", () => {
    const result: ToolResult = {
      content: [{ type: "text", text: "file contents" }],
      isError: false,
    };
    expect(result.isError).toBe(false);
  });

  it("ToolResult supports string content shorthand", () => {
    const result: ToolResult = { content: "done" };
    expect(result.content).toBe("done");
  });
});
