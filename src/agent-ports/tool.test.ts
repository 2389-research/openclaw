import { describe, expect, it } from "vitest";
import type { ToolDefinition } from "./tool.js";

describe("agent-ports/tool", () => {
  it("ToolDefinition can be constructed with schema and execute", async () => {
    const tool: ToolDefinition = {
      name: "read_file",
      description: "Read a file from disk",
      schema: {
        type: "object",
        properties: { path: { type: "string" } },
        required: ["path"],
      },
      execute: async (input) => {
        const { path } = input as { path: string };
        return { content: `contents of ${path}` };
      },
    };

    expect(tool.name).toBe("read_file");
    const result = await tool.execute({ path: "/tmp/test.txt" });
    expect(result.content).toBe("contents of /tmp/test.txt");
  });

  it("ToolDefinition supports typed schema generic", () => {
    interface ReadSchema {
      type: "object";
      properties: { path: { type: "string" } };
    }

    const tool: ToolDefinition<ReadSchema> = {
      name: "read_file",
      description: "Read a file",
      schema: {
        type: "object",
        properties: { path: { type: "string" } },
      },
      execute: async () => ({ content: "ok" }),
    };

    expect(tool.schema.type).toBe("object");
  });

  it("ToolDefinition execute can return error results", async () => {
    const tool: ToolDefinition = {
      name: "fail_tool",
      description: "Always fails",
      schema: {},
      execute: async () => ({
        content: "something went wrong",
        isError: true,
      }),
    };

    const result = await tool.execute({});
    expect(result.isError).toBe(true);
  });
});
