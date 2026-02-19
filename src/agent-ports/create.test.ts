import { describe, expect, it } from "vitest";
import { createRuntime, createSessionStore } from "./create.js";
import type { AgentRuntime } from "./runtime.js";
import type { SessionStore } from "./session-store.js";

describe("agent-ports/create (composition root)", () => {
  it("createSessionStore returns a SessionStore", () => {
    const store: SessionStore = createSessionStore();
    expect(typeof store.open).toBe("function");
    expect(typeof store.create).toBe("function");
  });

  it("createRuntime returns an AgentRuntime", () => {
    const runtime: AgentRuntime = createRuntime();
    expect(typeof runtime.createSession).toBe("function");
  });
});
