import {
  PI_CURRENT_SESSION_VERSION,
  PiAgentRuntime,
  PiAgentSessionStore,
} from "./adapters/pi-agent/index.js";
import type { AgentRuntime } from "./runtime.js";
import type { SessionStore } from "./session-store.js";

// Composition root for selecting the active agent adapter.
export function createSessionStore(): SessionStore {
  return new PiAgentSessionStore();
}

export function createRuntime(): AgentRuntime {
  return new PiAgentRuntime();
}

export function getCurrentSessionVersion(): number {
  return PI_CURRENT_SESSION_VERSION;
}
