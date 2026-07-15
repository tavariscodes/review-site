import { validateAudio } from "@/lib/audio-validation";
import { cleanTranscript, ProviderError, transcribeAudio } from "@/lib/ai/groq";

export const runtime = "nodejs";
export const maxDuration = 60;

function error(message: string, status: number) {
  return Response.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.startsWith("multipart/form-data")) {
    return error("Please submit a recording.", 400);
  }

  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return error("This request is not allowed.", 400);
    } catch {
      return error("This request is not allowed.", 400);
    }
  }

  try {
    const formData = await request.formData();
    const possibleAudio = formData.get("audio");
    const audio = possibleAudio instanceof File ? possibleAudio : null;
    const validation = validateAudio(audio);
    if (!audio) return error("Please record an audio clip first.", 400);
    if (!validation.valid) return error(validation.message, validation.status);

    const transcript = await transcribeAudio(audio);
    const review = await cleanTranscript(transcript);
    return Response.json({ transcript, review }, { headers: { "Cache-Control": "no-store" } });
  } catch (caught) {
    if (caught instanceof ProviderError) return error(caught.message, 502);
    return error("Something unexpected happened. Please try again.", 500);
  }
}
