import { PI_CURRENT_SESSION_VERSION, PiAgentSessionStore } from "./adapters/pi-agent/index.js";
import type { SessionStore } from "./session-store.js";

// Composition root for selecting the active agent adapter.
export function createSessionStore(): SessionStore {
  return new PiAgentSessionStore();
}

export function getCurrentSessionVersion(): number {
  return PI_CURRENT_SESSION_VERSION;
}
