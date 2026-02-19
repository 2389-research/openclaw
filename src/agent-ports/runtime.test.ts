import { describe, expect, it } from "vitest";
import type { StreamEvent } from "./events.js";
import type { AgentRuntime, AgentSession, SessionConfig } from "./runtime.js";
import type { ToolDefinition } from "./tool.js";
import type { Message } from "./types.js";

describe("agent-ports/runtime", () => {
  it("AgentRuntime.createSession returns AgentSession", async () => {
    const mockRuntime: AgentRuntime = {
      createSession: async (_config: SessionConfig) => {
        const session: AgentSession = {
          async *run(_messages: Message[], _tools: ToolDefinition[]): AsyncGenerator<StreamEvent> {
            yield { type: "message_start" };
            yield { type: "content_delta", text: "hello" };
            yield { type: "message_stop", stopReason: "end_turn" };
          },
          abort() {},
        };
        return session;
      },
    };

    const session = await mockRuntime.createSession({
      model: "claude-sonnet-4-5-20250929",
      systemPrompt: "You are helpful.",
    });

    const events: StreamEvent[] = [];
    for await (const event of session.run([], [])) {
      events.push(event);
    }
    expect(events).toHaveLength(3);
    expect(events[0]?.type).toBe("message_start");
    expect(events[2]?.type).toBe("message_stop");
  });
});
