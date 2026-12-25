# Anvaya Family AI ☎️❤️

**Don't forget family. Call on time.**

Built by **Rohith Yalla · Team Anvaya** for the **Sarvam Year-End Hackathon — Call Family More**.

Simple idea: family ni marchipokunda, time ki call cheyyadam. Add your family once,
choose how often to call each person, and Anvaya nudges you when someone is due —
with a warm opener in their language and one-tap call/WhatsApp.

## Core features

- 👨‍👩‍👧 Family cards — add / edit / delete, saved in `localStorage`
- ⏰ Call-every-N-days, last-called tracking, due/overdue sorting + banner
- 🔥 Streak + calls-this-week stats
- 📞 One-tap **Call** (`tel:`) and **WhatsApp** with a pre-filled starter
- 🔎 Search, demo seed data (fake `+91 900000000x` numbers, badged demo)
- 🌐 10 Indian languages + English: Telugu, Hindi, Tamil, Kannada, Malayalam,
  Marathi, Bengali, Gujarati, Punjabi, Odia
- 🧪 Demo fallbacks clearly labelled — everything works with no API key.
  **Credits are used only when you save a key and click a tool.**

## Sarvam products used (7) — each as a simple optional tool

| Product | Used for | Endpoint |
|---|---|---|
| **Sarvam 105B** | Personalised conversation starter | `POST /v2/chat/completions` (`sarvam-105b-conversations`) |
| **Saaras** | Voice note → text | `POST /speech-to-text` (`saaras:v4`, codemix) |
| **Bulbul** | Hear a message aloud | `POST /text-to-speech` (`bulbul:v3`) |
| **Dictate** | Spoken message → clean ready-to-send text | `POST /v2/dictate` (`dictate-v1`) |
| **Mayura / Sarvam Translate** | Translate between family languages | `POST /translate` (`mayura:v1`) |
| **Document AI** | Scan a family letter/note → text | `POST /doc-ai/v1/job/parse` (`sarvam-vision-v1`) → status → results |
| **Voice Agents** | Reminder/check-in call when you cannot call | `POST apps.sarvam.ai/api/outbounds/v1/orgs/{org}/workspaces/{ws}/outbounds` (`X-API-Key`) |

Voice Agents calls need your dashboard org/workspace/app/connection IDs, the
family member's permission, and an explicit confirm tick. No call is ever faked.
Document AI turns a scanned family letter/note into a message/memory you can
read aloud or translate.

Auth: `api-subscription-key` header (Voice Agents: `X-API-Key`). The key is
entered in **Settings**, stored only in that browser's `localStorage`, never
hardcoded or committed, and sent only to Sarvam APIs.

## Run locally

No build step, no install:

```bash
python3 -m http.server 8080
# → http://localhost:8080
npm test   # logic unit tests
```

Microphone recording needs `http://localhost` or HTTPS (e.g. GitHub Pages).

## API key setup

1. Get a key from Sarvam Indus: https://indus.sarvam.ai/key-management
2. Open the app → **⚙ Settings** → paste key → **Save key**.
3. Header pill switches to *Sarvam key saved*; live results are tagged
   **"Sarvam AI · live"**, fallbacks **"Demo fallback"**.

## Demo script (2 minutes)

1. **Home** — due banner: Ammamma never called, Amma overdue. Streak/weekly stats.
2. **Due banner** — most overdue member is on top of the family grid.
3. **Starter** — Amma → Telugu → Generate (105B),
   Listen (Bulbul), WhatsApp pre-filled.
4. **Voice note** — record Telugu, Transcribe (Saaras), Clean message (Dictate).
5. **Translate** — English check-in → Telugu (Mayura), listen aloud.
6. **Letter scan** — photo of a family letter → text (Document AI).
7. **Call** — tap Call on Amma; she is marked called today, streak updates.
8. **Reminder agent** — export the Voice Agent blueprint for a check-in call.

## Privacy & safety

- Family data and API key never leave the device except the text/audio/files
  you explicitly send to Sarvam APIs. No backend, no analytics.
- Demo members use fake numbers and are badged "demo".
- Call/WhatsApp buttons open your dialer/WhatsApp; the app itself places no
  calls except a Voice Agent reminder you explicitly confirm with consent.

## Architecture

```
index.html  Page: hero, family grid, AI tools, modals
styles.css  Warm, responsive, accessible styling
logic.js    Pure logic: due/streak, starters, Voice Agent payloads (tested)
sarvam.js   Clients for the 7 Sarvam products + demo-fallback contract
app.js      UI wiring, localStorage state
tests/      node:test unit tests for logic.js
```

## License

MIT
