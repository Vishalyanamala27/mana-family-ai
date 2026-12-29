<div align="center">

# ☎️ Mana Family AI

### Call family more, with love — in their own language.

**Sarvam Year-End Hackathon · Track 6: Call Family More**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open%20Mana%20Family%20AI-0f766e?style=for-the-badge)](https://vishalyanamala27.github.io/mana-family-ai/)
[![GitHub](https://img.shields.io/badge/GitHub-mana--family--ai-111827?style=for-the-badge&logo=github)](https://github.com/Vishalyanamala27/mana-family-ai)
[![Languages](https://img.shields.io/badge/Indian%20Languages-10-f97316?style=for-the-badge)](#-10-indian-languages)
[![Sarvam Products](https://img.shields.io/badge/Sarvam%20Products-7-2563eb?style=for-the-badge)](#-seven-sarvam-products)

**[Live demo](https://vishalyanamala27.github.io/mana-family-ai/) · [GitHub repository](https://github.com/Vishalyanamala27/mana-family-ai)**

</div>

---

## Why Mana Family AI?

We all mean to call home more often. Then college, work and everyday life
happen — and suddenly it has been two weeks since speaking to Amma, or a
month since speaking to Ammamma.

The intention is there. The friction is remembering **who is due**, knowing
**what to say**, and saying it in **the language they actually speak**.

Mana Family AI removes that friction:

- **Remember** — keep a family circle with call frequency, preferred
  language and personal notes.
- **Nudge** — surface due and overdue calls first, with a gentle banner,
  streak and weekly call count.
- **Start** — generate a warm, personalised conversation opener instead of
  staring at a blank screen.
- **Talk** — call or open WhatsApp in one tap, with the starter already
  prepared.
- **Include elders** — use voice instead of typing, listen instead of
  reading, and switch on Day 2's **A+ Large Text** mode for bigger letters
  and comfortable tap targets.

> **Family ni marchipokunda, time ki call chese laga help chese AI website.**  
> An AI website that helps you not forget family — and call them on time.

---

## Screenshots & product visuals

### Day 2 — A+ Large Text for elders

![Mana Family AI Day 2 poster showing A+ Large Text, Call Family More and 10 Indian languages](assets/mana-day2-poster.webp)

### Experience blueprint

![Mana Family AI main-screen blueprint showing gentle reminders, family-first calling, AI starters, voice and 10 Indian languages](assets/mana-experience-blueprint.png)

---

## Highlights

- 👨‍👩‍👧 **Family circle** — add, edit and delete family members; data persists
  locally in the browser.
- ⏰ **Due-call intelligence** — last-called tracking, per-person frequency,
  overdue sorting and a clear due-call banner.
- 🔥 **Call streak** — daily streak plus calls-this-week statistics.
- 📞 **One-tap calling** — phone and WhatsApp links, with a pre-filled
  conversation starter for WhatsApp.
- 💬 **Personalised openers** — choose the person, language and tone; notes
  such as health, festivals or favourite topics make the message feel human.
- 🎙️ **Voice-first communication** — record or upload a voice note and turn
  it into text.
- 🔊 **Listen instead of reading** — hear starters and messages aloud,
  especially useful for elders.
- 🌐 **Translation and message clean-up** — move naturally between family
  languages and turn spoken thoughts into ready-to-send messages.
- 📄 **Family-letter scanning** — extract readable text from a scanned note
  or letter.
- 📞 **Consented reminder calls** — prepare a Voice Agents check-in only
  after explicit consent and confirmation.
- 🔤 **Day 2: A+ Large Text** — elder-friendly bigger text and 48px tap
  targets, remembered in the browser.
- 💛 **Day 3: Family Memory Timeline** — after a call, save one small
  story or note about a family member; memories are shown newest-first
  with the member's name and date, can be deleted, and stay in the
  browser's `localStorage`.
- 🧪 **Honest demo mode** — the complete core experience works without an API
  key, with clearly labelled demo fallbacks.
- 📱 **Responsive and accessible** — labels, visible focus states,
  `aria-live` updates, keyboard support and no build step.

---

## Seven Sarvam products

Mana Family AI's core submission uses **seven Sarvam products**, each mapped
to a real family-calling need:

| # | Sarvam product | Model / mode | Endpoint | What it does in Mana |
|---:|---|---|---|---|
| 1 | **Sarvam 105B** | `sarvam-105b-conversations` | `POST https://api.sarvam.ai/v2/chat/completions` | Creates warm, personalised conversation starters and check-in messages |
| 2 | **Saaras** | `saaras:v4`, codemix | `POST https://api.sarvam.ai/speech-to-text` | Transcribes recorded or uploaded voice notes, including code-mixed speech |
| 3 | **Bulbul** | `bulbul:v3` | `POST https://api.sarvam.ai/text-to-speech` | Speaks starters and messages aloud for elders and hands-free listening |
| 4 | **Mayura / Sarvam Translate** | `mayura:v1` | `POST https://api.sarvam.ai/translate` | Translates family messages between Indian languages and English |
| 5 | **Dictate** | `dictate-v1`, codemix | `POST https://api.sarvam.ai/v2/dictate` | Cleans a spoken note into a polished, ready-to-send message |
| 6 | **Document AI** | `sarvam-vision-v1` | `POST https://api.sarvam.ai/doc-ai/v1/job/parse` | Reads scanned family letters and notes into usable text |
| 7 | **Voice Agents** | Instant outbound call | `POST https://apps.sarvam.ai/api/outbounds/v1/orgs/{org}/workspaces/{ws}/outbounds` | Places a consented reminder/check-in call when the user cannot call personally |

Live results are labelled **“Sarvam AI · live.”** If no key is saved or a
request fails, the interface clearly labels the local result as a
**“Demo fallback”** instead of pretending it came from Sarvam.

---

## 10 Indian languages

Mana Family AI supports conversation starters, voice, translation and speech
across:

| Language | Native name |
|---|---|
| Telugu | తెలుగు |
| Hindi | हिन्दी |
| Tamil | தமிழ் |
| Kannada | ಕನ್ನಡ |
| Malayalam | മലയാളം |
| Marathi | मराठी |
| Bengali | বাংলা |
| Gujarati | ગુજરાતી |
| Punjabi | ਪੰਜਾਬੀ |
| Odia | ଓଡ଼ିଆ |

English is also supported, and the interface can be switched between
**English, తెలుగు and हिन्दी**.

---

## Day 2 improvement: A+ Large Text

The people we call most should find the product easiest to use.

On Day 2, Mana Family AI gained an elder-friendly **A+ Large Text** toggle:

- Larger, clearer typography across the interface
- Comfortable **48px minimum tap targets**
- English / తెలుగు / हिन्दी labelling
- Preference remembered in the browser
- Accessible pressed state for assistive technology

---

## Day 3 improvement: Family Memory Timeline

A good call should not be forgotten by the next one.

After speaking to a family member, save one small story or note about
them — a health update, a festival plan, a joke they told. Memories
appear newest-first in the **Family Memory Timeline** with the member's
name and the date, can be deleted at any time, and work with A+ Large
Text. They are stored only in the browser's `localStorage`
(`manaFamily.memories.v1`); nothing new is sent to any API, and the
seven-product Sarvam claim above is unchanged.

---

## Quick start

No installation or build step is required.

### Option A — Node.js

```bash
git clone https://github.com/Vishalyanamala27/mana-family-ai.git
cd mana-family-ai
node server.js
```

Open:

```text
http://localhost:8080
```

### Option B — Python

```bash
git clone https://github.com/Vishalyanamala27/mana-family-ai.git
cd mana-family-ai
python3 -m http.server 8080
```

Open:

```text
http://localhost:8080
```

> Microphone recording requires `http://localhost` or HTTPS. Opening
> `index.html` directly works for most non-microphone features.

### Run tests

```bash
npm test
```

Expected result: **9 tests passing**.

---

## Enable live Sarvam features

The app works in demo mode without a key. To enable live Sarvam calls:

1. Create or copy an API key from
   [Sarvam Indus Key Management](https://indus.sarvam.ai/key-management).
2. Open the [live demo](https://vishalyanamala27.github.io/mana-family-ai/).
3. Select **⚙ Settings**.
4. Paste the key and select **Save key**.
5. Confirm that the header changes from **Demo mode** to
   **Sarvam key saved**.
6. Generate a starter or use a voice tool and look for the
   **“Sarvam AI · live”** label.

The key is stored only in that browser's `localStorage` and sent only to
Sarvam API hosts. It is never hardcoded or committed to this repository.

> Never commit a real API key. If a key is exposed, revoke it in Indus and
> create a fresh one.

---

## How it works

```text
Family circle + call frequency
              │
              ▼
Due / overdue detection ──► gentle banner + streak
              │
              ▼
Personal notes + preferred language
              │
              ▼
Sarvam 105B conversation starter
              │
       ┌──────┴──────┐
       ▼             ▼
 One-tap call     WhatsApp
       │
       ▼
Last-called date + streak updated
```

Voice and document tools sit alongside this core loop: Saaras and Dictate
turn speech into text, Bulbul turns text into speech, Mayura translates,
Document AI reads letters, and Voice Agents supports a consented reminder
call.

---

## Project structure

```text
.
├── index.html                         # Page structure and AI tool panels
├── styles.css                         # Responsive, accessible styling
├── logic.js                           # Due dates, streaks, links, validation
├── sarvam.js                          # Sarvam API clients + demo fallbacks
├── app.js                             # UI state, rendering and interactions
├── server.js                          # Optional zero-dependency local server
├── assets/
│   ├── mana-day2-poster.webp          # Day 2 A+ Large Text poster
│   └── mana-experience-blueprint.png  # Product experience blueprint
├── tests/
│   └── logic.test.js                  # Node unit tests
├── package.json
└── README.md
```

The project intentionally uses plain HTML, CSS and JavaScript: no framework,
no bundler and no runtime dependencies.

---

## Privacy and safety

- Family names, numbers, notes, call history and saved memories stay in
  the browser's `localStorage`.
- There is no Mana Family AI backend, account system or analytics.
- Text, audio or documents are sent to Sarvam only when the user explicitly
  uses the corresponding AI feature.
- The API key remains in the user's browser and is never committed.
- Demo members use clearly fake `+91 900000000x` numbers and are badged as
  demo data.
- Call and WhatsApp actions open the user's own dialer or WhatsApp.
- Voice Agents calls require explicit consent and confirmation; the app does
  not silently place calls.

---

## Day 4 improvement: judge-ready README & sharing

On Day 4 the project was made easier to evaluate and share, without
changing the genuine seven-product claim:

- Screenshots section kept honest: Day 2 A+ Large Text poster and the
  experience blueprint already in `assets/` are the visuals shown here.
- The demo flow below now includes the Family Memory Timeline, so a
  judge can see the full loop: due call → starter → call → save a memory.
- Open Graph / Twitter card metadata added to `index.html`, so sharing
  the live link shows the Mana Family AI title, description and poster
  instead of a blank preview.

## Two-minute demo flow

1. Open the live demo and point to the due-call banner and streak.
2. Show the family cards sorted by who needs a call first.
3. Select **A+ Large Text** to demonstrate the Day 2 elder-friendly mode.
4. Generate a Telugu conversation starter for Amma.
5. Play it aloud with Bulbul.
6. Record or upload a short voice note and transcribe it with Saaras.
7. Translate or clean the message for WhatsApp.
8. Tap **Call** or **WhatsApp** and show the last-called/streak update.
9. Save one small story in the **Family Memory Timeline** (Day 3) so the
   next call starts where this one ended.
10. Set the daily call-home reminder at the bottom of the page.
11. Switch languages to show the 10-Indian-language experience.

---

## Final day (Dec 29): QA & submission readiness

Final QA pass before the Dec 30, 12:00 AM IST deadline:

- Daily call-home reminder polished: labelled time picker, save **and**
  clear actions, empty-time validation, `aria-live` status messages and
  48px tap targets; the time stays in the browser's `localStorage`.
- Full test suite re-run (9/9) and JavaScript syntax checked.
- Product claim rechecked and kept honest: exactly **7 Sarvam products**
  (105B, Saaras, Bulbul, Mayura, Dictate, Document AI, Voice Agents),
  10 Indian languages, live link and setup steps above.

## Roadmap

- [x] Family circle with due-call reminders and streaks
- [x] 10 Indian languages
- [x] Seven Sarvam products in the core experience
- [x] Day 2 elder-friendly A+ Large Text mode
- [x] Day 3 Family Memory Timeline (call-outcome notes, newest-first)
- [x] Day 4 judge-ready README and share-preview metadata
- [ ] Gentle follow-ups from saved memories
- [ ] Festival and birthday awareness
- [ ] Voice-first elder mode: Saaras → Sarvam 105B → Bulbul
- [x] Final QA: accessible daily call-home reminder (save/clear, browser-local)
- [ ] Installable PWA experience

---

## Built by

**Vishal Yanamala**  
Sarvam Year-End Hackathon — **Track 6: Call Family More**

- Live demo: https://vishalyanamala27.github.io/mana-family-ai/
- Repository: https://github.com/Vishalyanamala27/mana-family-ai

## License

MIT — see [LICENSE](LICENSE).
