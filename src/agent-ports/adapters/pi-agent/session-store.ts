import { SessionManager } from "@mariozechner/pi-coding-agent";
import type { SessionHandle, SessionStore } from "../../session-store.js";
import type { Message } from "../../types.js";
import { toPiMessage } from "./messages.js";

class PiAgentSessionHandle implements SessionHandle {
  constructor(private readonly sessionManager: SessionManager) {}

  appendMessage(message: Message): string {
    const piMessage = toPiMessage(message);
    return this.sessionManager.appendMessage(
      piMessage as Parameters<SessionManager["appendMessage"]>[0],
    );
  }

  getMessages(): Message[] {
    return [];
  }

  getHeader(): Record<string, unknown> | null {
    return this.sessionManager.getHeader() as unknown as Record<string, unknown> | null;
  }

  getEntries(): Record<string, unknown>[] {
    return this.sessionManager.getEntries() as unknown as Record<string, unknown>[];
  }

  getLeafId(): string | null {
    return this.sessionManager.getLeafId();
  }

  getSessionId(): string {
    return this.sessionManager.getSessionId();
  }

  getSessionFile(): string | undefined {
    return this.sessionManager.getSessionFile();
  }

  getSessionDir(): string {
    return this.sessionManager.getSessionDir();
  }

  getCwd(): string {
    return this.sessionManager.getCwd();
  }

  createBranchedSession(leafId: string): string | undefined {
    return this.sessionManager.createBranchedSession(leafId);
  }

  async branch(fromId: string): Promise<SessionHandle> {
    const branchedPath = this.createBranchedSession(fromId);
    if (typeof branchedPath === "string" && branchedPath.length > 0) {
      return new PiAgentSessionHandle(SessionManager.open(branchedPath));
    }

    const sessionFile = this.sessionManager.getSessionFile();
    if (sessionFile) {
      return new PiAgentSessionHandle(SessionManager.open(sessionFile));
    }

    return new PiAgentSessionHandle(this.sessionManager);
  }

  close(): void {}
}

export class PiAgentSessionStore implements SessionStore {
  open(path: string): SessionHandle {
    return new PiAgentSessionHandle(SessionManager.open(path));
  }

  create(path: string): SessionHandle {
    return new PiAgentSessionHandle(SessionManager.open(path));
  }
}
