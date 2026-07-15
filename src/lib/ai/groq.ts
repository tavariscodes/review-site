import { createCleanupMessages, reviewOrTranscript } from "@/lib/ai/prompts";

const GROQ_API_URL = "https://api.groq.com/openai/v1";

export class ProviderError extends Error {
  constructor(message = "We couldn't create your review right now. Please try again.") {
    super(message);
    this.name = "ProviderError";
  }
}

function apiKey() {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new ProviderError("The review service is not configured yet.");
  return key;
}

async function groqFetch(path: string, init: RequestInit) {
  let response: Response;
  try {
    response = await fetch(`${GROQ_API_URL}${path}`, {
      ...init,
      headers: { Authorization: `Bearer ${apiKey()}`, ...init.headers },
      signal: AbortSignal.timeout(50_000),
      cache: "no-store",
    });
  } catch {
    throw new ProviderError();
  }
  if (!response.ok) throw new ProviderError();
  return response;
}

export async function transcribeAudio(audio: File) {
  const body = new FormData();
  body.append("file", audio, audio.name || "review.webm");
  body.append("model", process.env.TRANSCRIPTION_MODEL || "whisper-large-v3-turbo");
  body.append("language", "en");
  body.append("response_format", "json");

  const response = await groqFetch("/audio/transcriptions", { method: "POST", body });
  const data = (await response.json()) as { text?: string };
  const transcript = data.text?.trim();
  if (!transcript) throw new ProviderError("We couldn't hear any speech in that recording. Please try again.");
  return transcript;
}

export async function cleanTranscript(transcript: string) {
  const model = process.env.TEXT_MODEL;
  if (!model) throw new ProviderError("The review service is not configured yet.");
  const response = await groqFetch("/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      temperature: 0,
      messages: createCleanupMessages(transcript),
    }),
  });
  const data = (await response.json()) as { choices?: Array<{ message?: { content?: string | null } }> };
  return reviewOrTranscript(data.choices?.[0]?.message?.content, transcript);
}
