import { describe, expect, it } from "vitest";
import type { SessionStore } from "../../session-store.js";
import { PiAgentSessionStore } from "./session-store.js";

describe("PiAgentSessionStore", () => {
  it("implements SessionStore interface", () => {
    const store: SessionStore = new PiAgentSessionStore();
    expect(typeof store.open).toBe("function");
    expect(typeof store.create).toBe("function");
  });
});
