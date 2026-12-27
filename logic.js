/*
 * Mana Family AI — pure logic helpers.
 * No DOM, no network: unit-testable in Node and reusable in the browser.
 */
(function (global) {
  "use strict";

  var DAY_MS = 24 * 60 * 60 * 1000;

  function normalizePhone(raw) {
    var digits = String(raw || "").replace(/[^\d+]/g, "");
    if (digits.indexOf("+") > 0) digits = digits.replace(/\+/g, "");
    return digits;
  }

  function phoneDigits(raw) {
    var d = normalizePhone(raw).replace(/\D/g, "");
    // Indian numbers entered as 10 digits get the country code for wa.me.
    if (d.length === 10) return "91" + d;
    if (d.length === 11 && d.charAt(0) === "0") return "91" + d.slice(1);
    return d;
  }

  function telLink(raw) {
    var p = normalizePhone(raw);
    return p ? "tel:" + p : "#";
  }

  function whatsappLink(raw, message) {
    var d = phoneDigits(raw);
    if (!d) return "#";
    var url = "https://wa.me/" + d;
    if (message) url += "?text=" + encodeURIComponent(message);
    return url;
  }

  function startOfDay(ts) {
    var d = new Date(ts);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  function daysSince(ts, now) {
    if (!ts) return null;
    var diff = startOfDay(now || Date.now()) - startOfDay(ts);
    return Math.max(0, Math.round(diff / DAY_MS));
  }

  function dueStatus(member, now) {
    var every = Math.max(1, Number(member.callEveryDays) || 3);
    var since = daysSince(member.lastCalledAt, now);
    if (since === null) {
      return { state: "never", daysSince: null, overdueBy: every, dueIn: 0 };
    }
    if (since >= every) {
      return { state: "due", daysSince: since, overdueBy: since - every, dueIn: 0 };
    }
    return { state: "ok", daysSince: since, overdueBy: 0, dueIn: every - since };
  }

  function isDue(member, now) {
    var s = dueStatus(member, now).state;
    return s === "due" || s === "never";
  }

  function sortByUrgency(members, now) {
    return members.slice().sort(function (a, b) {
      var sa = dueStatus(a, now);
      var sb = dueStatus(b, now);
      var rank = { never: 0, due: 1, ok: 2 };
      if (rank[sa.state] !== rank[sb.state]) return rank[sa.state] - rank[sb.state];
      if (sb.overdueBy !== sa.overdueBy) return sb.overdueBy - sa.overdueBy;
      return String(a.name).localeCompare(String(b.name));
    });
  }

  function callStreak(callLog, now) {
    if (!Array.isArray(callLog) || callLog.length === 0) return 0;
    var days = {};
    callLog.forEach(function (entry) {
      if (entry && entry.at) days[startOfDay(entry.at)] = true;
    });
    var cursor = startOfDay(now || Date.now());
    if (!days[cursor]) cursor -= DAY_MS; // streak survives until end of today
    var streak = 0;
    while (days[cursor]) {
      streak += 1;
      cursor -= DAY_MS;
    }
    return streak;
  }

  function callsThisWeek(callLog, now) {
    var start = startOfDay(now || Date.now()) - 6 * DAY_MS;
    return (callLog || []).filter(function (e) { return e && e.at >= start; }).length;
  }

  function validateMember(input) {
    var errors = [];
    var name = String((input && input.name) || "").trim();
    var phone = normalizePhone(input && input.phone);
    if (!name) errors.push("name");
    if (phone.replace(/\D/g, "").length < 10) errors.push("phone");
    var every = Number(input && input.callEveryDays);
    if (!every || every < 1 || every > 60) errors.push("callEveryDays");
    return { ok: errors.length === 0, errors: errors };
  }

  var LANGUAGES = [
    { code: "te-IN", name: "Telugu", native: "తెలుగు" },
    { code: "hi-IN", name: "Hindi", native: "हिन्दी" },
    { code: "ta-IN", name: "Tamil", native: "தமிழ்" },
    { code: "kn-IN", name: "Kannada", native: "ಕನ್ನಡ" },
    { code: "ml-IN", name: "Malayalam", native: "മലയാളം" },
    { code: "mr-IN", name: "Marathi", native: "मराठी" },
    { code: "bn-IN", name: "Bengali", native: "বাংলা" },
    { code: "gu-IN", name: "Gujarati", native: "ગુજરાતી" },
    { code: "pa-IN", name: "Punjabi", native: "ਪੰਜਾਬੀ" },
    { code: "or-IN", name: "Odia", native: "ଓଡ଼ିଆ" },
    { code: "en-IN", name: "English", native: "English" }
  ];

  var STARTERS = {
    en: [
      "Hi {name}! I was just thinking of you. How has your week been — anything new at home?",
      "Hello {name}, it's been a while since we spoke properly. What made you smile recently?",
      "Hi {name}! I wanted to hear your voice today. How is your health, and are you eating well?",
      "Namaste {name}. Tell me one small story from your day — I have time to listen.",
      "Hi {name}, I miss our talks. Shall we catch up properly this evening?"
    ],
    te: [
      "హాయ్ {name}! మీ గురించే ఆలోచిస్తున్నాను. ఈ వారం ఎలా గడిచింది? ఇంట్లో ఏమైనా కొత్త విశేషాలు ఉన్నాయా?",
      "నమస్కారం {name}, చాలా రోజులైంది మనం సరిగ్గా మాట్లాడుకుని. ఇటీవల మిమ్మల్ని నవ్వించిన విషయం ఏంటి?",
      "హాయ్ {name}! ఈరోజు మీ గొంతు వినాలనిపించింది. మీ ఆరోగ్యం ఎలా ఉంది? సరిగ్గా తింటున్నారా?",
      "నమస్కారం {name}. మీ రోజు గురించి ఒక చిన్న కథ చెప్పండి — వినడానికి నాకు సమయం ఉంది.",
      "హాయ్ {name}, మన మాటలు గుర్తొస్తున్నాయి. ఈ సాయంత్రం ప్రశాంతంగా మాట్లాడుకుందామా?"
    ],
    hi: [
      "हाय {name}! बस आपके बारे में सोच रहा था। आपका हफ़्ता कैसा रहा — घर पर कुछ नया?",
      "नमस्ते {name}, बहुत दिन हो गए ठीक से बात किए। हाल में आपको किस बात पर हँसी आई?",
      "हाय {name}! आज आपकी आवाज़ सुनने का मन किया। आपकी तबीयत कैसी है, खाना ठीक से खा रहे हैं?",
      "नमस्ते {name}। अपने दिन की एक छोटी-सी कहानी सुनाइए — मेरे पास सुनने का समय है।",
      "हाय {name}, आपकी बातें याद आती हैं। क्या आज शाम आराम से बात करें?"
    ]
    ,
    ta: ["வணக்கம் {name}! உங்களைப் பற்றித்தான் நினைத்துக் கொண்டிருந்தேன். இந்த வாரம் எப்படி இருந்தது? உடல்நலம் எப்படி இருக்கிறது?"],
    kn: ["ನಮಸ್ಕಾರ {name}! ನಿಮ್ಮ ಬಗ್ಗೆಯೇ ಯೋಚಿಸುತ್ತಿದ್ದೆ. ಈ ವಾರ ಹೇಗಿತ್ತು? ನಿಮ್ಮ ಆರೋಗ್ಯ ಹೇಗಿದೆ?"],
    ml: ["നമസ്കാരം {name}! നിങ്ങളെക്കുറിച്ച് തന്നെ ചിന്തിക്കുകയായിരുന്നു. ഈ ആഴ്ച എങ്ങനെയുണ്ടായിരുന്നു? ആരോഗ്യം എങ്ങനെയുണ്ട്?"],
    mr: ["नमस्कार {name}! तुमचाच विचार करत होतो. हा आठवडा कसा गेला? तुमची तब्येत कशी आहे?"],
    bn: ["নমস্কার {name}! আপনার কথাই ভাবছিলাম। এই সপ্তাহটা কেমন গেল? আপনার শরীর কেমন আছে?"],
    gu: ["નમસ્તે {name}! તમારા વિશે જ વિચારતો હતો. આ અઠવાડિયું કેવું રહ્યું? તમારી તબિયત કેવી છે?"],
    pa: ["ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ {name}! ਤੁਹਾਡੇ ਬਾਰੇ ਹੀ ਸੋਚ ਰਿਹਾ ਸੀ। ਇਹ ਹਫ਼ਤਾ ਕਿਵੇਂ ਰਿਹਾ? ਤੁਹਾਡੀ ਸਿਹਤ ਕਿਵੇਂ ਹੈ?"],
    or: ["ନମସ୍କାର {name}! ତୁମ କଥା ହିଁ ଭାବୁଥିଲି। ଏ ସପ୍ତାହ କେମିତି ଗଲା? ତୁମ ସ୍ୱାସ୍ଥ୍ୟ କେମିତି ଅଛି?"]
  };

  function fallbackStarter(member, lang, seed) {
    var key = String(lang || "en").slice(0, 2);
    var list = STARTERS[key] || STARTERS.en;
    var idx = Math.abs(Number(seed) || 0) % list.length;
    var name = (member && member.name) || "there";
    return list[idx].replace(/\{name\}/g, name);
  }

  /* ---- Family Memory Timeline (Day 3) ----
   * A memory is a small story/note saved after a call:
   * { id, memberId, memberName, text, createdAt }. The member name is
   * snapshotted so the note still reads correctly if that member is
   * later renamed or removed from the family circle. Pure helpers only;
   * persistence (localStorage) lives in app.js. */
  var MEMORY_MAX_NAME = 60;
  var MEMORY_MAX_TEXT = 500;

  function validateMemory(input) {
    var errors = [];
    var memberName = String((input && input.memberName) || "").trim();
    var text = String((input && input.text) || "").trim();
    if (!memberName || memberName.length > MEMORY_MAX_NAME) errors.push("memberName");
    if (!text || text.length > MEMORY_MAX_TEXT) errors.push("text");
    return { ok: errors.length === 0, errors: errors };
  }

  function createMemory(input, now, id) {
    if (!validateMemory(input).ok) return null;
    var createdAt = Number(now) || Date.now();
    return {
      id: String(id || ("mem-" + createdAt.toString(36))),
      memberId: String((input && input.memberId) || ""),
      memberName: String(input.memberName).trim(),
      text: String(input.text).trim(),
      createdAt: createdAt
    };
  }

  function isMemory(entry) {
    return !!entry && validateMemory(entry).ok &&
      isFinite(Number(entry.createdAt)) && Number(entry.createdAt) > 0;
  }

  /* Newest first; invalid entries dropped; input array is not mutated. */
  function sortMemories(memories) {
    return (Array.isArray(memories) ? memories : [])
      .filter(isMemory)
      .slice()
      .sort(function (a, b) {
        if (Number(b.createdAt) !== Number(a.createdAt)) {
          return Number(b.createdAt) - Number(a.createdAt);
        }
        return String(b.id || "").localeCompare(String(a.id || ""));
      });
  }

  function removeMemory(memories, id) {
    return (Array.isArray(memories) ? memories : [])
      .filter(function (m) { return m && String(m.id) !== String(id); });
  }

  function initials(name) {
    var parts = String(name || "?").trim().split(/\s+/);
    var first = parts[0] ? parts[0].charAt(0) : "?";
    var last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : "";
    return (first + last).toUpperCase();
  }

  var api = {
    DAY_MS: DAY_MS,
    normalizePhone: normalizePhone,
    phoneDigits: phoneDigits,
    telLink: telLink,
    whatsappLink: whatsappLink,
    daysSince: daysSince,
    dueStatus: dueStatus,
    isDue: isDue,
    sortByUrgency: sortByUrgency,
    callStreak: callStreak,
    callsThisWeek: callsThisWeek,
    validateMember: validateMember,
    MEMORY_MAX_NAME: MEMORY_MAX_NAME,
    MEMORY_MAX_TEXT: MEMORY_MAX_TEXT,
    validateMemory: validateMemory,
    createMemory: createMemory,
    sortMemories: sortMemories,
    removeMemory: removeMemory,
    fallbackStarter: fallbackStarter,
    initials: initials,
    STARTERS: STARTERS,
    LANGUAGES: LANGUAGES
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.ManaLogic = api;
})(typeof window !== "undefined" ? window : globalThis);
