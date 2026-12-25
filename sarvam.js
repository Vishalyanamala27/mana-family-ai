/*
 * Mana Family AI — Sarvam AI integrations.
 *
 * Three Sarvam products, real code paths, key supplied by the user at runtime
 * and kept only in browser localStorage (never committed to the repo):
 *
 *   1. Sarvam 105B  — POST https://api.sarvam.ai/v2/chat/completions
 *                     model "sarvam-105b-conversations"
 *   2. Saaras       — POST https://api.sarvam.ai/speech-to-text
 *                     model "saaras:v4", mode "codemix"
 *   3. Bulbul       — POST https://api.sarvam.ai/text-to-speech
 *                     model "bulbul:v3", speaker priya / neha
 *
 * Every function resolves to { source: "sarvam" | "demo", ... } so the UI can
 * label demo fallbacks honestly when no key is saved or an API call fails.
 */
(function (global) {
  "use strict";

  var KEY_STORAGE = "manaFamily.sarvamApiKey.v1";
  var API_BASE = "https://api.sarvam.ai";

  function getKey() {
    try { return localStorage.getItem(KEY_STORAGE) || ""; } catch (e) { return ""; }
  }
  function setKey(key) {
    try {
      if (key) localStorage.setItem(KEY_STORAGE, key.trim());
      else localStorage.removeItem(KEY_STORAGE);
    } catch (e) { /* storage unavailable; app still works in demo mode */ }
  }
  function hasKey() { return getKey().length > 8; }

  function langName(code) {
    return { "te-IN": "Telugu", "hi-IN": "Hindi", "en-IN": "Indian English" }[code] || "Telugu";
  }

  async function readError(res) {
    var detail = "";
    try {
      var body = await res.json();
      detail = (body && (body.error && body.error.message || body.message || body.detail)) || "";
    } catch (e) { /* non-JSON error body */ }
    return "Sarvam API " + res.status + (detail ? ": " + detail : "");
  }

  /* ------------------------------------------------------------------ */
  /* 1) Sarvam 105B — warm conversation starters / check-in messages     */
  /* ------------------------------------------------------------------ */
  async function generateStarter(opts) {
    opts = opts || {};
    var member = opts.member || {};
    var langCode = opts.languageCode || member.language || "te-IN";
    var tone = opts.tone || "warm";
    if (!hasKey()) {
      return { source: "demo", text: demoStarter(member, langCode, opts.seed), note: "No API key saved" };
    }
    var relation = member.relation || "family member";
    var notes = member.notes ? " Things to remember about them: " + member.notes + "." : "";
    var prompt =
      "Write ONE short, warm " + tone + " conversation-starter message I can send or say to my " +
      relation + " named " + (member.name || "them") + " to reconnect after a few days." + notes +
      " Write it in " + langName(langCode) + " (natural, spoken style; a little English code-mixing is fine)." +
      " Keep it under 45 words, ask one gentle open question, no emojis, no quotes around it, output only the message.";
    try {
      var res = await fetch(API_BASE + "/v2/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-subscription-key": getKey()
        },
        body: JSON.stringify({
          model: "sarvam-105b-conversations",
          messages: [
            { role: "system", content: "You help people stay close to family with warm, natural Indian-language messages." },
            { role: "user", content: prompt }
          ],
          temperature: 0.8,
          max_tokens: 220
        })
      });
      if (!res.ok) throw new Error(await readError(res));
      var data = await res.json();
      var text = data && data.choices && data.choices[0] &&
        data.choices[0].message && data.choices[0].message.content;
      if (!text) throw new Error("Empty response from Sarvam 105B");
      return { source: "sarvam", text: String(text).trim() };
    } catch (err) {
      return { source: "demo", text: demoStarter(member, langCode, opts.seed), note: String(err.message || err) };
    }
  }

  function demoStarter(member, langCode, seed) {
    var lang = String(langCode || "te-IN").slice(0, 2);
    if (global.ManaLogic) return global.ManaLogic.fallbackStarter(member, lang, seed);
    return "Hi " + ((member && member.name) || "there") + "! How has your week been?";
  }

  /* ------------------------------------------------------------------ */
  /* 2) Saaras — transcribe a recorded / uploaded voice note             */
  /* ------------------------------------------------------------------ */
  async function transcribeVoiceNote(file, languageCode) {
    if (!file) throw new Error("No audio file");
    if (!hasKey()) {
      return {
        source: "demo",
        transcript: "అమ్మ, ఈ వారం నేను ఊరికి వస్తాను. మీరు ఆరోగ్యం జాగ్రత్తగా చూసుకోండి, సాయంత్రం మళ్ళీ call చేస్తాను.",
        languageCode: languageCode || "te-IN",
        note: "No API key saved — demo transcript shown"
      };
    }
    var form = new FormData();
    form.append("file", file, file.name || "voice-note.webm");
    form.append("model", "saaras:v4");
    form.append("mode", "codemix");
    form.append("language_code", languageCode || "te-IN");
    try {
      var res = await fetch(API_BASE + "/speech-to-text", {
        method: "POST",
        headers: { "api-subscription-key": getKey() },
        body: form
      });
      if (!res.ok) throw new Error(await readError(res));
      var data = await res.json();
      if (!data || !data.transcript) throw new Error("Empty transcript from Saaras");
      return {
        source: "sarvam",
        transcript: data.transcript,
        languageCode: data.language_code || languageCode || "te-IN"
      };
    } catch (err) {
      return {
        source: "demo",
        transcript: "అమ్మ, ఈ వారం నేను ఊరికి వస్తాను. మీరు ఆరోగ్యం జాగ్రత్తగా చూసుకోండి, సాయంత్రం మళ్ళీ call చేస్తాను.",
        languageCode: languageCode || "te-IN",
        note: String(err.message || err)
      };
    }
  }

  /* ------------------------------------------------------------------ */
  /* 3) Bulbul — speak a message aloud                                   */
  /* ------------------------------------------------------------------ */
  function speakerFor(languageCode) {
    // Sarvam's Bulbul v3 guidance: neha/priya for Telugu, priya for Hindi.
    return languageCode === "te-IN" ? "neha" : "priya";
  }

  async function speak(text, languageCode) {
    var lang = languageCode || "te-IN";
    if (!hasKey()) return speakWithBrowser(text, lang, "No API key saved");
    try {
      var res = await fetch(API_BASE + "/text-to-speech", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-subscription-key": getKey()
        },
        body: JSON.stringify({
          text: String(text || "").slice(0, 2400),
          language_code: lang,
          target_language_code: lang,
          model: "bulbul:v3",
          speaker: speakerFor(lang),
          pace: 1.0,
          output_audio_codec: "mp3"
        })
      });
      if (!res.ok) throw new Error(await readError(res));
      var data = await res.json();
      var b64 = data && data.audios && data.audios[0];
      if (!b64) throw new Error("Empty audio response from Bulbul");
      var url = base64ToObjectUrl(b64, "audio/mpeg");
      await playUrl(url);
      return { source: "sarvam", speaker: speakerFor(lang) };
    } catch (err) {
      return speakWithBrowser(text, lang, String(err.message || err));
    }
  }

  function base64ToObjectUrl(b64, mime) {
    var binary = atob(b64);
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return URL.createObjectURL(new Blob([bytes], { type: mime }));
  }

  function playUrl(url) {
    return new Promise(function (resolve, reject) {
      var audio = new Audio(url);
      audio.onended = function () { URL.revokeObjectURL(url); resolve(); };
      audio.onerror = function () { URL.revokeObjectURL(url); reject(new Error("Audio playback failed")); };
      audio.play().catch(reject);
    });
  }

  function speakWithBrowser(text, lang, note) {
    return new Promise(function (resolve) {
      if (!("speechSynthesis" in global)) {
        resolve({ source: "demo", note: note + "; browser speech unavailable" });
        return;
      }
      var utter = new SpeechSynthesisUtterance(String(text || ""));
      utter.lang = lang;
      utter.rate = 0.95;
      utter.onend = function () { resolve({ source: "demo", note: note }); };
      utter.onerror = function () { resolve({ source: "demo", note: note }); };
      global.speechSynthesis.cancel();
      global.speechSynthesis.speak(utter);
    });
  }

  global.ManaSarvam = {
    getKey: getKey,
    setKey: setKey,
    hasKey: hasKey,
    generateStarter: generateStarter,
    transcribeVoiceNote: transcribeVoiceNote,
    speak: speak,
    speakerFor: speakerFor
  };
})(typeof window !== "undefined" ? window : globalThis);
