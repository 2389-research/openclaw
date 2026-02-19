import type { StreamEvent } from "../../events.js";
import type { AgentRuntime, AgentSession, SessionConfig } from "../../runtime.js";
import type { ToolDefinition } from "../../tool.js";
import type { Message } from "../../types.js";

class PiAgentSession implements AgentSession {
  run(_messages: Message[], _tools: ToolDefinition[]): AsyncIterable<StreamEvent> {
    return (async function* (): AsyncIterable<StreamEvent> {
      yield* [];
    })();
  }

  abort(): void {}
}

export class PiAgentRuntime implements AgentRuntime {
  async createSession(_config: SessionConfig): Promise<AgentSession> {
    return new PiAgentSession();
  }
}
