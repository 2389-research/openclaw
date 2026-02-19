import type { AgentMessage } from "@mariozechner/pi-agent-core";
import type { Message } from "../../types.js";

// Convert an OpenClaw message shape into a pi-agent message.
export function toPiMessage(msg: Message): AgentMessage {
  return msg as unknown as AgentMessage;
}

// Convert a pi-agent message shape into an OpenClaw message.
export function fromPiMessage(piMsg: AgentMessage | Record<string, unknown>): Message {
  return piMsg as unknown as Message;
}
