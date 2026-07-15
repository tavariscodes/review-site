# Voice-to-Google Review

A privacy-conscious, mobile-first app that records a customer's spoken review, transcribes it through Groq, lightly cleans the wording, then lets the customer edit and copy it before opening Google.

## Setup

1. Copy `.env.example` to `.env.local` and add the Groq credentials.
2. Replace the values in `src/config/site.ts` before deploying.
3. Run `npm install`, then `npm run dev`.

## Verification

Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` before deployment. Test recording and clipboard behavior on HTTPS in iOS Safari and Android Chrome.

The application does not store audio or review text. It only sends the selected recording to Groq for the duration of the request.
