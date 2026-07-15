"use client";

import { useEffect, useState } from "react";
import { Recorder } from "@/components/recorder";
import { ReviewEditor } from "@/components/review-editor";

type FlowState = "idle" | "recording" | "processing" | "editing";

export function ReviewFlow({ googleReviewUrl }: { googleReviewUrl: string }) {
  const [state, setState] = useState<FlowState>("idle");
  const [review, setReview] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [message, setMessage] = useState("");

  async function sendRecording(audio: File) {
    setAudioUrl(URL.createObjectURL(audio));
    setState("processing");
    setMessage("");
    try {
      const data = new FormData();
      data.append("audio", audio);
      const response = await fetch("/api/review", { method: "POST", body: data });
      const body = (await response.json()) as { review?: string; error?: string };
      if (!response.ok || !body.review) throw new Error(body.error || "We couldn't create your review. Please try again.");
      setReview(body.review);
      setState("editing");
    } catch (caught) {
      setState("idle");
      setMessage(caught instanceof Error ? caught.message : "We couldn't create your review. Please try again.");
    }
  }

  useEffect(() => () => { if (audioUrl) URL.revokeObjectURL(audioUrl); }, [audioUrl]);
  if (state === "editing") return <ReviewEditor initialReview={review} audioUrl={audioUrl} googleReviewUrl={googleReviewUrl} onStartOver={() => { setReview(""); setAudioUrl(""); setMessage(""); setState("idle"); }} />;
  if (state === "processing") return <section className="rounded-3xl border border-indigo-100 bg-indigo-50 px-6 py-10 text-center" aria-live="polite"><div className="mx-auto size-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600 motion-reduce:animate-none" /><h2 className="mt-6 text-xl font-bold text-slate-950">Creating your editable review…</h2><p className="mt-2 text-sm leading-6 text-slate-600">This usually takes just a moment. Please keep this page open.</p></section>;
  return <section>{message && <p className="mb-6 rounded-2xl border border-[#dfc8c0] bg-[#fffefa] px-4 py-3 text-sm leading-6 text-[#71463f]" role="alert">{message}</p>}<Recorder onRecordingStarted={() => { setMessage(""); setState("recording"); }} onError={(error) => { setState("idle"); setMessage(error); }} onRecordingReady={sendRecording} /></section>;
}
