/*
 * Mana Family AI — Sarvam AI integrations.
 *
 * Seven Sarvam products, real code paths, key supplied by the user at runtime
 * and kept only in browser localStorage (never committed to the repo):
 *
 *   1. Sarvam 105B  — POST https://api.sarvam.ai/v2/chat/completions
 *                     model "sarvam-105b-conversations"
 *   2. Saaras       — POST https://api.sarvam.ai/speech-to-text
 *                     model "saaras:v4", mode "codemix"
 *   3. Bulbul       — POST https://api.sarvam.ai/text-to-speech
 *                     model "bulbul:v3", speaker priya / neha
 *   4. Mayura       — POST https://api.sarvam.ai/translate, model "mayura:v1"
 *   5. Dictate      — POST https://api.sarvam.ai/v2/dictate, model "dictate-v1"
 *   6. Document AI  — POST https://api.sarvam.ai/doc-ai/v1/job/parse
 *                     model "sarvam-vision-v1" (scan a family letter)
 *   7. Voice Agents — POST https://apps.sarvam.ai/api/outbounds/v1/orgs/{org}/
 *                     workspaces/{ws}/outbounds (consented reminder call)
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
    return { "te-IN": "Telugu", "hi-IN": "Hindi", "ta-IN": "Tamil", "kn-IN": "Kannada",
      "ml-IN": "Malayalam", "mr-IN": "Marathi", "bn-IN": "Bengali", "gu-IN": "Gujarati",
      "pa-IN": "Punjabi", "or-IN": "Odia", "en-IN": "Indian English" }[code] || "Telugu";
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


  /* ------------------------------------------------------------------ */
  /* 4) Mayura / Sarvam Translate — message between family languages     */
  /* ------------------------------------------------------------------ */
  async function translateMessage(text, sourceCode, targetCode) {
    if (!hasKey()) {
      var demo = global.ManaLogic
        ? global.ManaLogic.fallbackStarter({ name: "Amma" }, String(targetCode).slice(0, 2), 0) : text;
      return { source: "demo", text: demo, note: "No API key saved — demo greeting in target language" };
    }
    try {
      var res = await fetch(API_BASE + "/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json", "api-subscription-key": getKey() },
        body: JSON.stringify({
          input: String(text || "").slice(0, 1000),
          source_language_code: sourceCode || "en-IN",
          target_language_code: targetCode || "te-IN",
          model: "mayura:v1", mode: "modern-colloquial"
        })
      });
      if (!res.ok) throw new Error(await readError(res));
      var data = await res.json();
      if (!data || !data.translated_text) throw new Error("Empty translation from Mayura");
      return { source: "sarvam", text: data.translated_text };
    } catch (err) {
      return { source: "demo", text: text, note: String(err.message || err) };
    }
  }

  /* ------------------------------------------------------------------ */
  /* 5) Dictate — spoken message cleaned into ready-to-send text         */
  /* ------------------------------------------------------------------ */
  async function dictateVoiceNote(file, languageCode, vocabulary) {
    if (!file) throw new Error("No audio file");
    if (!hasKey()) {
      return { source: "demo",
        text: "అమ్మ, రేపు సాయంత్రం నీకు call చేస్తాను. నీ ఆరోగ్యం ఎలా ఉంది?",
        note: "No API key saved — demo cleaned message" };
    }
    var form = new FormData();
    form.append("file", file, file.name || "voice-note.webm");
    form.append("model", "dictate-v1");
    form.append("language_code", languageCode || "te-IN");
    form.append("mode", "codemix");
    if (vocabulary && vocabulary.length) form.append("vocabulary", JSON.stringify(vocabulary));
    form.append("context", JSON.stringify({
      text: "A short family check-in message to send on WhatsApp. Keep names exact, remove fillers and false starts."
    }));
    try {
      var res = await fetch(API_BASE + "/v2/dictate", {
        method: "POST", headers: { "api-subscription-key": getKey() }, body: form
      });
      if (!res.ok) throw new Error(await readError(res));
      var data = await res.json();
      var text = data && (data.text || data.transcript || data.cleaned_text ||
        (data.data && (data.data.text || data.data.transcript)));
      if (!text) throw new Error("Empty response from Dictate");
      return { source: "sarvam", text: text };
    } catch (err) {
      return { source: "demo", text: "", note: String(err.message || err) };
    }
  }

  /* ------------------------------------------------------------------ */
  /* 6) Document AI — scan a family letter/note into readable text       */
  /* ------------------------------------------------------------------ */
  async function parseDocument(file, languageCode, onStatus) {
    if (!file) throw new Error("No file chosen");
    if (!hasKey()) {
      return { source: "demo",
        text: "ప్రియమైన అమ్మా, మేము బాగున్నాము. ఈ ఆదివారం call చేయండి. — మీ కుటుంబం",
        note: "No API key saved — demo letter text" };
    }
    var form = new FormData();
    form.append("file", file, file.name || "letter.jpg");
    form.append("language", languageCode || "te-IN");
    form.append("output_format", "md");
    form.append("model", "sarvam-vision-v1");
    form.append("content_type", "mixed");
    var res = await fetch(API_BASE + "/doc-ai/v1/job/parse", {
      method: "POST", headers: { "api-subscription-key": getKey() }, body: form
    });
    if (!res.ok) throw new Error(await readError(res));
    var job = await res.json();
    var jobId = job.job_id || job.id || (job.data && (job.data.job_id || job.data.id));
    if (!jobId) throw new Error("Document AI did not return a job id");
    if (onStatus) onStatus("Document AI job submitted…");
    var status = "";
    for (var attempt = 0; attempt < 60; attempt++) {
      var sres = await fetch(API_BASE + "/doc-ai/v1/job/" + encodeURIComponent(jobId) + "/status",
        { headers: { "api-subscription-key": getKey() } });
      if (!sres.ok) throw new Error(await readError(sres));
      var info = await sres.json();
      status = String(info.status || info.state ||
        (info.data && (info.data.status || info.data.state)) || "").toLowerCase();
      if (onStatus) onStatus("Document AI status: " + (status || "processing") + "…");
      if (["completed","complete","succeeded","success","done","finished"].indexOf(status) >= 0) break;
      if (["failed","failure","error","cancelled","canceled"].indexOf(status) >= 0)
        throw new Error(info.message || info.error || "Document AI job failed");
      await new Promise(function (r) { setTimeout(r, 3000); });
    }
    if (["completed","complete","succeeded","success","done","finished"].indexOf(status) < 0)
      throw new Error("Document AI job is still processing; try again shortly");
    var rres = await fetch(API_BASE + "/doc-ai/v1/job/" + encodeURIComponent(jobId) + "/results",
      { headers: { "api-subscription-key": getKey() } });
    if (!rres.ok) throw new Error(await readError(rres));
    var results = await rres.json();
    var text = extractDocText(results);
    return { source: "sarvam", text: text || JSON.stringify(results).slice(0, 2000), jobId: jobId };
  }

  function extractDocText(node) {
    if (!node) return "";
    if (typeof node === "string") return node;
    if (Array.isArray(node)) return node.map(extractDocText).filter(Boolean).join("\n");
    var keys = ["markdown", "text", "content", "output", "result", "pages", "data"];
    for (var i = 0; i < keys.length; i++) {
      if (node[keys[i]]) { var t = extractDocText(node[keys[i]]); if (t) return t; }
    }
    return "";
  }

  /* ------------------------------------------------------------------ */
  /* 7) Voice Agents — consented reminder/check-in instant call          */
  /*    Only ever called after explicit consent + confirm in the UI.     */
  /* ------------------------------------------------------------------ */
  function voiceAgentBlueprint(member, languageCode) {
    return {
      name: "Mana Family AI reminder call",
      purpose: "Gentle family check-in when the user cannot call themselves",
      member: (member && member.name) || "",
      language: langName(languageCode || (member && member.language) || "te-IN"),
      script: "Namaste, this is a reminder call from your family. They were thinking of you and will call soon. How is your health today?",
      rules: ["Only call with the family member's permission",
              "Never ask for money, OTPs or bank details",
              "End the call if they ask to stop"]
    };
  }

  async function placeVoiceAgentCall(config, payload) {
    if (!hasKey()) throw new Error("Save your Sarvam API key in Settings first");
    var url = "https://apps.sarvam.ai/api/outbounds/v1/orgs/" +
      encodeURIComponent(config.orgId) + "/workspaces/" +
      encodeURIComponent(config.workspaceId) + "/outbounds";
    var res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-API-Key": getKey() },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(await readError(res));
    return res.json();
  }

  global.ManaSarvam = {
    getKey: getKey,
    setKey: setKey,
    hasKey: hasKey,
    generateStarter: generateStarter,
    transcribeVoiceNote: transcribeVoiceNote,
    speak: speak,
    speakerFor: speakerFor,
    translateMessage: translateMessage,
    dictateVoiceNote: dictateVoiceNote,
    parseDocument: parseDocument,
    voiceAgentBlueprint: voiceAgentBlueprint,
    placeVoiceAgentCall: placeVoiceAgentCall
  };
})(typeof window !== "undefined" ? window : globalThis);
