export const MAX_AUDIO_BYTES = 4 * 1024 * 1024;

const ALLOWED_AUDIO_TYPES = new Set([
  "audio/webm",
  "audio/webm;codecs=opus",
  "audio/mp4",
  "audio/m4a",
  "audio/mpeg",
  "audio/ogg",
  "audio/ogg;codecs=opus",
  "audio/wav",
  "audio/x-wav",
]);

export type AudioValidationResult =
  | { valid: true }
  | { valid: false; status: 400 | 413; message: string };

export function validateAudio(audio: File | null): AudioValidationResult {
  if (!audio) return { valid: false, status: 400, message: "Please record an audio clip first." };
  if (audio.size === 0) return { valid: false, status: 400, message: "The recording was empty. Please try again." };
  if (audio.size > MAX_AUDIO_BYTES) return { valid: false, status: 413, message: "That recording is too large. Please keep it under 90 seconds." };
  if (!isSupportedAudioType(audio.type)) return { valid: false, status: 400, message: "This audio format is not supported. Please try recording again." };
  return { valid: true };
}

export function isSupportedAudioType(type: string) {
  return ALLOWED_AUDIO_TYPES.has(type.toLowerCase().split(";")[0]);
}
