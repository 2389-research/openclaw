import { describe, expect, it } from "vitest";
import { createSessionStore } from "./create.js";
import type { SessionStore } from "./session-store.js";

describe("agent-ports/create (composition root)", () => {
  it("createSessionStore returns a SessionStore", () => {
    const store: SessionStore = createSessionStore();
    expect(typeof store.open).toBe("function");
    expect(typeof store.create).toBe("function");
  });
});
