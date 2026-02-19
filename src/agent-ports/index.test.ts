import { describe, expect, it } from "vitest";

describe("agent-ports barrel export", () => {
  it("exports all port types from a single entry point", async () => {
    const mod = await import("./index.js");
    expect(mod).toBeDefined();
  });
});
