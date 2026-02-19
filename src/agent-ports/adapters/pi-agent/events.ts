import type { StreamEvent } from "../../events.js";

const KNOWN_EVENT_TYPES = new Set([
  "message_start",
  "content_delta",
  "content_stop",
  "message_stop",
  "tool_use_start",
  "tool_input_delta",
]);

// Convert a pi-agent stream event to an OpenClaw stream event, dropping unknown events.
export function fromPiEvent(piEvent: { type: string; [k: string]: unknown }): StreamEvent | null {
  if (!KNOWN_EVENT_TYPES.has(piEvent.type)) {
    return null;
  }
  return piEvent as unknown as StreamEvent;
}
