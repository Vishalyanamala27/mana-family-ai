# Mana Family AI ☎️❤️

**Call family more, with love.**

Built for the **Sarvam Year-End Hackathon — Track 6: Call Family More**
("Build something that keeps people close to family and friends").

🔗 Live demo: https://vishalyanamala27.github.io/mana-family-ai/
🎥 Demo video: _add link here_

---

## The problem

We all mean to call home more often. Then college, work and life happen —
and suddenly it's been two weeks since you spoke to Amma, a month since
Ammamma. The guilt is real, but so is the friction: *who* is overdue,
*what* do I even say, and saying it in the language they actually speak.

**Mana Family AI** removes that friction:

- **Remember** — your family circle, how often you want to call each person,
  their language, and little notes (favourite topics, health, festivals).
- **Nudge** — due calls rise to the top with a gentle banner, a streak to
  protect, and weekly call counts.
- **Start** — when words feel hard, **Sarvam 105B** drafts a warm opener in
  10 Indian languages, personalised with your notes.
- **Talk** — one tap to call (`tel:`) or WhatsApp with the message pre-filled.
  **Saaras** transcribes voice notes, **Dictate** cleans them into
  ready-to-send messages, **Bulbul** speaks messages aloud (handy for
  elders who prefer listening), **Mayura** translates between family
  languages, **Document AI** reads scanned family letters,
  **Voice Agents** can place a consented reminder check-in call,
  **Sarvam Prism** decides who to call first, **Token Factory** (Gemma 4)
  plans the week, **Content Studio** dubs family videos into other
  languages, and a **Cowork** agent plans with you.

## Features

- 👨‍👩‍👧 Family member cards — add / edit / delete, persisted in `localStorage`
- 📞 One-tap **Call** and **WhatsApp** (pre-filled starter message) links
- ⏰ Last-called tracking, per-person call frequency, due/overdue sorting
- 🔥 Daily call **streak** + calls-this-week stats + due-call banner
- 💬 AI conversation-starter generator (member, language, tone)
- 🎙 Voice-note recording (MediaRecorder) or audio upload → transcription
- 🔊 Text-to-speech playback for starters, transcripts and custom messages
- 🌐 **10 Indian languages** — Telugu, Hindi, Tamil, Kannada, Malayalam,
  Marathi, Bengali, Gujarati, Punjabi, Odia (+ English); interface in
  English / తెలుగు / हिन्दी
- 🌐 Mayura translation, ✨ Dictate clean-up, 📄 Document AI letter scan,
  📞 Voice Agents consented reminder call, 🧭 Prism who-first decision,
  🗓 Token Factory weekly plan, 🎬 Content Studio family-video dubbing,
  🤝 Cowork family-planner agent
- 🧪 Demo seed data + clearly labelled demo fallbacks — the whole app works
  with no API key; live Sarvam features switch on when you add your key
- 📱 Responsive, accessible (labels, focus states, aria-live, keyboard Esc),
  zero build step, zero dependencies

## Sarvam products used (11)

| Product | Model | Endpoint | Used for |
|---|---|---|---|
| **Sarvam 105B** | `sarvam-105b-conversations` | `POST https://api.sarvam.ai/v2/chat/completions` | Warm, personalised conversation starters / check-in messages in Telugu, Hindi, English |
| **Saaras** | `saaras:v4`, `mode: codemix` | `POST https://api.sarvam.ai/speech-to-text` (multipart) | Transcribing recorded/uploaded voice notes (code-mixed Telugu/Hindi/English) |
| **Bulbul** | `bulbul:v3`, speaker `neha` (te) / `priya` (others) | `POST https://api.sarvam.ai/text-to-speech` | Speaking starters/messages aloud in 10 Indian languages; base64 `audios[0]` decoded and played in-browser |
| **Mayura / Sarvam Translate** | `mayura:v1`, `modern-colloquial` | `POST https://api.sarvam.ai/translate` | Translating family messages between 10 Indian languages + English |
| **Dictate** | `dictate-v1`, `mode: codemix`, family-name vocabulary | `POST https://api.sarvam.ai/v2/dictate` (multipart) | Cleaning a spoken voice note into a ready-to-send WhatsApp message |
| **Document AI** | `sarvam-vision-v1` | `POST https://api.sarvam.ai/doc-ai/v1/job/parse` + status/results polling | Scanning a family letter/note (photo/PDF) into readable text |
| **Voice Agents** | Instant outbound call | `POST https://apps.sarvam.ai/api/outbounds/v1/orgs/{org}/workspaces/{ws}/outbounds` (`X-API-Key`) | Consented reminder/check-in call when you cannot call yourself; blueprint export + payload preview, explicit consent + confirm required |
| **Token Factory** | `gemma4` (fast open-weight) | `POST https://api.sarvam.ai/v2/chat/completions` | Gentle day-by-day weekly family call plan |
| **Sarvam Prism** | `sarvam-prism` | `POST https://api.sarvam.ai/v2/systemone` (Decisions API) | Who to call first today (choice + urgency score + call-today probability) |
| **Content Studio** | Dubbing API | `POST https://api.sarvam.ai/dubbing/jobs` → signed upload → `/start` → live/export status | Dub a family video/audio into another Indian language in the speaker's own voice, with subtitles; cost confirmed before credits are used |
| **Cowork** | Managed Agents | `POST https://chat.sarvamclaw.sarvam.ai/v1/conversations` + `/v1/responses` (`Authorization: Bearer`, `X-Panja-Origin: managed_agents`) | Ask your Cowork “Mana Family Planner” agent who to call; blueprint export included |

Auth uses the `api-subscription-key` header. The key is entered by the user
in **Settings** and stored **only in that browser's `localStorage`** — it is
never hardcoded, never committed, and only sent to Sarvam hosts (`api.sarvam.ai`, `apps.sarvam.ai`, `chat.sarvamclaw.sarvam.ai`).

**Graceful degradation:** with no key (or if an API call fails), every AI
feature falls back to a local demo behaviour and the UI labels it
**"Demo fallback"** — local starter templates, a sample transcript, and the
browser's built-in speech synthesis. Core family/reminder features never
depend on the network.

## Architecture

```
index.html   Page structure (hero, family grid, AI studio, modals)
styles.css   Warm, responsive, accessible styling — no framework
logic.js     Pure logic: phone/links, due status, streaks, validation,
             localized fallback starters (unit-tested, DOM-free)
sarvam.js    11 Sarvam product clients (105B, Saaras, Bulbul, Mayura,
             Dictate, Document AI, Voice Agents, Token Factory, Prism,
             Content Studio, Cowork) + demo fallbacks
app.js       UI wiring, rendering, localStorage state, i18n (en/te/hi)
server.js    Optional zero-dependency Node static server
tests/       node:test unit tests for logic.js
```

State (`localStorage` keys): `manaFamily.members.v1`,
`manaFamily.callLog.v1`, `manaFamily.uiLang.v1`,
`manaFamily.sarvamApiKey.v1`.

## Run locally

No build step, no install. Either:

```bash
# Option A — Node (included server)
node server.js
# → http://localhost:8080

# Option B — Python
python3 -m http.server 8080
# → http://localhost:8080
```

> Opening `index.html` directly as a file also works for most features,
> but microphone recording needs `http://localhost` or HTTPS.

Run the tests:

```bash
npm test        # or: node --test tests/logic.test.js
```

## Deploy on GitHub Pages

1. Push this folder to a GitHub repository (public, for leaderboard points).
2. Repo **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Branch: `main`, folder: `/ (root)` if this app is the repo root
   (or move these files to the repo root / `docs/`).
4. Your app goes live at `https://<username>.github.io/<repo>/`.
5. Add that link at the top of this README and in the repo description.

## API key setup

1. Get a key from Sarvam Indus: https://indus.sarvam.ai/key-management
   (hackathon participants receive credits on their Indus account).
2. Open the app → **⚙ Settings** → paste the key → **Save key**.
3. The pill in the header switches from *Demo mode* to *Sarvam key saved*,
   and AI results are tagged **"Sarvam AI · live"**.

⚠️ Never commit a real key. `.gitignore` already excludes `.env*`;
`.env.example` documents the variable name only. If a key ever leaks,
revoke it in Indus and create a fresh one.

## Privacy & safety

- Family data (names, numbers, notes, call log) never leaves the device —
  it lives in `localStorage` only. There is no backend and no analytics.
- The only network calls are the ones you trigger: starter/translate text, voice-note audio, letter scans and
  text-to-speech text sent to Sarvam's API with your own key. Voice Agent
  calls are placed only after explicit consent + confirm ticks.
- Demo seed members use clearly fake numbers (`+91 900000000x`) and are
  badged "demo"; delete or reset them anytime.
- Call/WhatsApp buttons simply open your phone's dialer/WhatsApp — the app
  itself places no calls and sends no messages.

## Demo script (2 minutes)

1. **Home** — point at the due banner: *"Ammamma has never been called,
   Amma is overdue."* Stats show streak and weekly calls.
2. **Add a member** — add "Pedananna", every 4 days, Telugu, note:
   *"ask about the farm and his blood pressure"*.
3. **AI starter** — pick Amma → Telugu → Warm → Generate. Show the
   **Sarvam AI · live** tag, then **Listen** (Bulbul speaks it) and
   **WhatsApp** (message pre-filled).
4. **Voice note** — record 5 seconds in Telugu, transcribe with Saaras
   (codemix keeps English words in English), then play it back via Bulbul.
5. **Call** — tap Call on Amma's card; back in the app she's marked called
   today and the streak updates.
6. **Language** — switch the UI to తెలుగు / हिन्दी to show localisation.
7. **Demo honesty** — remove the key in Settings and regenerate: the app
   still works, now labelled **Demo fallback**.

## Roadmap

- [ ] Scheduled reminders (Notification API / PWA install + push)
- [ ] Festival & birthday awareness with Sarvam-generated wishes
- [ ] Voice-first mode for elders: Saaras in → Sarvam 105B reply → Bulbul out
- [ ] Family tree view and shared family circle (opt-in sync)
- [x] 10 Indian languages across starters, voice, translate and speech
- [x] Elder-friendly large-text mode (A+ toggle, 48px tap targets, remembered per browser) — Day 2, 26 Dec
- [ ] Call outcome notes ("spoke 10 min, she's well") with gentle follow-ups

## License

MIT — see [LICENSE](LICENSE).
