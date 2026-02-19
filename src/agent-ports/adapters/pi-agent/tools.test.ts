import { describe, expect, it } from "vitest";
import type { ToolDefinition } from "../../tool.js";
import { fromPiToolResult, toPiTool } from "./tools.js";

describe("pi-agent tool converter", () => {
  it("toPiTool converts ToolDefinition to AgentTool shape", () => {
    const tool: ToolDefinition = {
      name: "read_file",
      description: "Read a file",
      schema: { type: "object", properties: { path: { type: "string" } } },
      execute: async (_input) => ({ content: "contents" }),
    };

    const piTool = toPiTool(tool);
    expect(piTool.name).toBe("read_file");
    expect(piTool.description).toBe("Read a file");
  });

  it("toPiTool preserves execute behavior", async () => {
    const tool: ToolDefinition = {
      name: "test",
      description: "test tool",
      schema: {},
      execute: async () => ({ content: "result" }),
    };

    const piTool = toPiTool(tool);
    const result = await piTool.execute("tool-call-1", {});
    expect(result.content).toBeDefined();
  });

  it("fromPiToolResult converts AgentToolResult to ToolResult", () => {
    const piResult = {
      content: [{ type: "text", text: "file contents here" }],
    };

    const result = fromPiToolResult(piResult);
    expect(result.content).toEqual([{ type: "text", text: "file contents here" }]);
  });

  it("fromPiToolResult handles error results", () => {
    const piResult = {
      content: [{ type: "text", text: "not found" }],
      isError: true,
    };

    const result = fromPiToolResult(piResult);
    expect(result.isError).toBe(true);
  });
});
