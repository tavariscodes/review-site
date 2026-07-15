export const CLEANUP_SYSTEM_PROMPT = `You lightly edit a customer's spoken review for publication. Return only the edited review text, with no preamble, title, quotation marks, or explanation.

Correct punctuation, capitalization, grammar, and obvious filler words. Preserve the customer's original meaning, sentiment, uncertainty, tone, named people and places, property details, and specific claims exactly as spoken unless correcting an obvious transcription artifact. Never add praise, incentives, employee names, facts, or details not present in the transcript. Never remove a negative opinion. Never change or infer a star rating.`;

export function createCleanupMessages(transcript: string) {
  return [
    { role: "system" as const, content: CLEANUP_SYSTEM_PROMPT },
    { role: "user" as const, content: transcript.trim() },
  ];
}

export function reviewOrTranscript(review: string | null | undefined, transcript: string) {
  const cleaned = review?.trim();
  return cleaned || transcript.trim();
}
