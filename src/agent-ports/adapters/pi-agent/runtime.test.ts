import { describe, expect, it } from "vitest";
import type { AgentRuntime } from "../../runtime.js";
import { PiAgentRuntime } from "./runtime.js";

describe("PiAgentRuntime", () => {
  it("implements AgentRuntime interface", async () => {
    const runtime: AgentRuntime = new PiAgentRuntime();
    const session = await runtime.createSession({
      model: "test-model",
      systemPrompt: "test",
    });
    expect(typeof session.run).toBe("function");
    expect(typeof session.abort).toBe("function");
  });
});
