import { describe, expect, it } from "vitest";
import { CLEANUP_SYSTEM_PROMPT, createCleanupMessages, reviewOrTranscript } from "./prompts";

describe("cleanup prompt", () => {
  it("requires meaning-preserving cleanup", () => {
    expect(CLEANUP_SYSTEM_PROMPT).toContain("Never add praise");
    expect(CLEANUP_SYSTEM_PROMPT).toContain("Never remove a negative opinion");
    expect(createCleanupMessages("  Great place  ")[1].content).toBe("Great place");
  });
  it("uses the raw transcript if cleanup is empty", () => {
    expect(reviewOrTranscript("  ", "Original words")).toBe("Original words");
  });
});
