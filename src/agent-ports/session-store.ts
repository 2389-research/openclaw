import type { Message } from "./types.js";

export type SessionHeaderRecord = Record<string, unknown> | null;
export type SessionEntryRecord = Record<string, unknown>;

export interface SessionHandle {
  appendMessage(message: Message): string;
  getMessages(): Message[];
  getHeader(): SessionHeaderRecord;
  getEntries(): SessionEntryRecord[];
  getLeafId(): string | null;
  getSessionId(): string;
  getSessionFile(): string | undefined;
  getSessionDir(): string;
  getCwd(): string;
  createBranchedSession(leafId: string): string | undefined;
  branch(fromId: string): Promise<SessionHandle>;
  close(): void;
}

export interface SessionStore {
  open(path: string): SessionHandle;
  create(path: string): SessionHandle;
}
