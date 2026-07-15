import { describe, expect, it } from "vitest";
import { MAX_AUDIO_BYTES, validateAudio } from "./audio-validation";

describe("validateAudio", () => {
  it("accepts a supported, non-empty recording below the limit", () => {
    expect(validateAudio(new File(["audio"], "review.webm", { type: "audio/webm" }))).toEqual({ valid: true });
  });
  it("rejects missing and empty recordings", () => {
    expect(validateAudio(null)).toMatchObject({ valid: false, status: 400 });
    expect(validateAudio(new File([], "review.webm", { type: "audio/webm" }))).toMatchObject({ valid: false, status: 400 });
  });
  it("rejects an oversized recording", () => {
    expect(validateAudio(new File([new Uint8Array(MAX_AUDIO_BYTES + 1)], "review.webm", { type: "audio/webm" }))).toMatchObject({ valid: false, status: 413 });
  });
  it("rejects unsupported file types", () => {
    expect(validateAudio(new File(["not audio"], "review.txt", { type: "text/plain" }))).toMatchObject({ valid: false, status: 400 });
  });
});
