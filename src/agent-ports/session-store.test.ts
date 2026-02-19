import { describe, expect, it } from "vitest";
import type { SessionHandle, SessionStore } from "./session-store.js";
import type { Message } from "./types.js";

describe("agent-ports/session-store", () => {
  it("SessionStore and SessionHandle types are implementable", async () => {
    const messages: Message[] = [];

    const mockStore: SessionStore = {
      open: (_path: string) => createMockHandle(messages),
      create: (_path: string) => createMockHandle(messages),
    };

    const handle = mockStore.create("/tmp/test-session");
    const id = handle.appendMessage({
      role: "user",
      content: [{ type: "text", text: "hello" }],
    });

    expect(id).toBeDefined();
    expect(handle.getMessages()).toHaveLength(1);
    handle.close();
  });

  it("SessionHandle.branch creates a new handle", async () => {
    const messages: Message[] = [];
    const mockStore: SessionStore = {
      open: () => createMockHandle(messages),
      create: () => createMockHandle(messages),
    };

    const handle = mockStore.create("/tmp/test");
    const id = handle.appendMessage({
      role: "user",
      content: "hi",
    });
    const branch = await handle.branch(id);
    expect(branch.getMessages()).toHaveLength(1);
  });
});

function createMockHandle(messages: Message[]): SessionHandle {
  let counter = 0;
  return {
    appendMessage(msg: Message): string {
      messages.push(msg);
      counter += 1;
      return `msg-${counter}`;
    },
    getMessages: () => [...messages],
    getHeader: () => ({ type: "session", id: "s1" }),
    getEntries: () => [],
    getLeafId: () => `msg-${counter}`,
    getSessionId: () => "s1",
    getSessionFile: () => "/tmp/s1.jsonl",
    getSessionDir: () => "/tmp",
    getCwd: () => "/tmp",
    createBranchedSession: (_leafId: string) => "/tmp/s1-branch.jsonl",
    branch: async (_fromId: string) => createMockHandle([...messages]),
    close: () => {},
  };
}
