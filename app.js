/* Mana Family AI — UI wiring. Data lives in localStorage only. */
(function () {
  "use strict";
  var L = window.ManaLogic;
  var S = window.ManaSarvam;
  var DAY = L.DAY_MS;

  var LS = {
    members: "manaFamily.members.v1",
    log: "manaFamily.callLog.v1",
    memories: "manaFamily.memories.v1",
    uiLang: "manaFamily.uiLang.v1",
    largeText: "manaFamily.largeText.v1"
  };

  /* ---------------- i18n (UI chrome; content stays as entered) ---------------- */
  var I18N = {
    en: {
      tagline: "Call family more, with love", settings: "Settings", largeText: "Large text",
      heroTitle: "A small call can make their whole day.",
      heroBody: "Mana Family AI remembers who you meant to call, nudges you gently when someone is due, and helps you start the conversation in 10 Indian languages — powered by 7 Sarvam products: 105B, Saaras, Bulbul, Mayura, Dictate, Document AI and Voice Agents.",
      addMember: "Add family member", tryAi: "Try the AI studio",
      statDue: "due for a call", statStreak: "day streak", statWeek: "calls this week", statMembers: "family members",
      familyTitle: "Your family circle", resetDemo: "Reset demo data",
      emptyState: "No family members yet. Add your first loved one to begin.",
      memoryTitle: "Family Memory Timeline",
      memoryNote: "After a call, save one small story or note so the next call starts where this one ended. Memories stay in this browser.",
      memoryFor: "About whom?", memoryStory: "What do you want to remember?",
      memoryPlaceholder: "e.g. Amma said her knee is better and the curry-leaf plant has new leaves.",
      memorySave: "Save memory", memorySaved: "Memory saved",
      memoryEmpty: "No memories saved yet. After your next call, write one small thing here.",
      memoryDelete: "Delete", memoryDeleted: "Memory deleted",
      memoryError: "Choose a family member and write a short note (up to 500 characters).",
      aiTitle: "AI studio",
      aiNote: "Works in demo mode without a key. Add your Sarvam API key in Settings for live use of the 7 Sarvam products.",
      starterTitle: "Conversation starter", forWhom: "For whom?", language: "Language", tone: "Tone",
      generate: "Generate starter", copy: "Copy", listen: "Listen",
      voiceTitle: "Voice note → text", record: "Record", uploadAudio: "Upload audio", transcribe: "Transcribe with Saaras",
      speakTitle: "Hear it aloud", message: "Message", speak: "Speak with Bulbul",
      howTitle: "How it helps you call more",
      how1: "Add family once, choose how often you want to call each person.",
      how2: "Due calls rise to the top with a gentle reminder and a streak to protect.",
      how3: "Sarvam 105B drafts a warm opener in their language when words feel hard.",
      how4: "One tap to call or WhatsApp. Saaras transcribes voice notes, Bulbul speaks messages aloud.",
      privacyNote: "Your family list and API key stay in this browser's localStorage. Nothing is uploaded except the text/audio you send to Sarvam APIs.",
      name: "Name", relation: "Relation", phone: "Phone (with country code)", callEvery: "Call every (days)",
      notes: "Notes (favourite topics, health, festivals…)", cancel: "Cancel", save: "Save",
      keyHelp: "Paste your Sarvam API key to enable the 7 live Sarvam products. It is stored only in this browser (localStorage) and sent only to Sarvam APIs.",
      saveKey: "Save key", clearKey: "Remove key", close: "Close",
      call: "Call", whatsapp: "WhatsApp", markCalled: "Mark called", starter: "Starter", edit: "Edit", del: "Delete",
      dueNow: "Due now", neverCalled: "Not called yet", calledToday: "Called today",
      lastCalled: "Last called", daysAgo: "days ago", dayAgo: "day ago", nextIn: "next in", days: "days",
      every: "every", demo: "demo", demoMode: "Demo mode", liveMode: "Sarvam key saved"
    },
    te: {
      tagline: "ప్రేమతో కుటుంబానికి ఎక్కువగా call చేయండి", settings: "సెట్టింగ్స్", largeText: "పెద్ద అక్షరాలు",
      heroTitle: "ఒక చిన్న call వారి రోజునే మార్చగలదు.",
      heroBody: "ఎవరికి call చేయాలో Mana Family AI గుర్తుంచుకుంటుంది, సమయం వచ్చినప్పుడు మృదువుగా గుర్తుచేస్తుంది, తెలుగు/హిందీ/English లో మాట మొదలుపెట్టడానికి Sarvam 105B, Saaras, Bulbul తో సహాయం చేస్తుంది.",
      addMember: "కుటుంబ సభ్యుడిని చేర్చండి", tryAi: "AI studio చూడండి",
      statDue: "call చేయాల్సినవారు", statStreak: "రోజుల streak", statWeek: "ఈ వారం calls", statMembers: "కుటుంబ సభ్యులు",
      familyTitle: "మీ కుటుంబ వలయం", resetDemo: "Demo data reset",
      emptyState: "ఇంకా ఎవరూ లేరు. మీ మొదటి ప్రియమైన వ్యక్తిని చేర్చండి.",
      memoryTitle: "కుటుంబ జ్ఞాపకాల కాలరేఖ",
      memoryNote: "Call తర్వాత ఒక చిన్న కథ లేదా గమనిక save చేయండి, తదుపరి call అక్కడి నుంచే మొదలవుతుంది. జ్ఞాపకాలు ఈ browser లోనే ఉంటాయి.",
      memoryFor: "ఎవరి గురించి?", memoryStory: "ఏమి గుర్తుంచుకోవాలి?",
      memoryPlaceholder: "ఉదా. అమ్మ మోకాలి నొప్పి తగ్గిందని, కరివేపాకు మొక్కకు కొత్త ఆకులు వచ్చాయని చెప్పింది.",
      memorySave: "జ్ఞాపకం save చేయండి", memorySaved: "జ్ఞాపకం save అయింది",
      memoryEmpty: "ఇంకా జ్ఞాపకాలు లేవు. తదుపరి call తర్వాత ఒక చిన్న విషయం ఇక్కడ రాయండి.",
      memoryDelete: "Delete", memoryDeleted: "జ్ఞాపకం తొలగించబడింది",
      memoryError: "కుటుంబ సభ్యుడిని ఎంచుకుని చిన్న గమనిక రాయండి (500 అక్షరాల వరకు).",
      aiTitle: "AI studio",
      aiNote: "Key లేకుండా demo mode లో పనిచేస్తుంది. Live Sarvam కోసం Settings లో API key చేర్చండి.",
      starterTitle: "మాట మొదలుపెట్టే వాక్యం", forWhom: "ఎవరి కోసం?", language: "భాష", tone: "భావం",
      generate: "Starter తయారుచేయి", copy: "Copy", listen: "వినండి",
      voiceTitle: "Voice note → text", record: "Record", uploadAudio: "Audio upload", transcribe: "Saaras తో transcribe",
      speakTitle: "బిగ్గరగా వినండి", message: "సందేశం", speak: "Bulbul తో మాట్లాడించు",
      howTitle: "ఎక్కువగా call చేయడానికి ఎలా సహాయం చేస్తుంది",
      how1: "కుటుంబాన్ని ఒకసారి చేర్చి, ఒక్కొక్కరికి ఎన్ని రోజులకోసారి call చేయాలో ఎంచుకోండి.",
      how2: "Due calls పైకి వస్తాయి, streak కాపాడుకోవాలనే ప్రేరణ ఉంటుంది.",
      how3: "మాటలు రానప్పుడు Sarvam 105B వారి భాషలో వెచ్చని మొదటి వాక్యం రాస్తుంది.",
      how4: "ఒక tap తో call/WhatsApp. Saaras voice notes ని text గా మారుస్తుంది, Bulbul సందేశం చదువుతుంది.",
      privacyNote: "మీ కుటుంబ జాబితా, API key ఈ browser localStorage లోనే ఉంటాయి.",
      name: "పేరు", relation: "బంధుత్వం", phone: "Phone (country code తో)", callEvery: "ఎన్ని రోజులకోసారి call",
      notes: "గమనికలు", cancel: "రద్దు", save: "Save",
      keyHelp: "Live Sarvam కోసం API key paste చేయండి. ఇది ఈ browser లోనే ఉంటుంది.",
      saveKey: "Key save", clearKey: "Key తొలగించు", close: "మూసివేయి",
      call: "Call", whatsapp: "WhatsApp", markCalled: "Call చేశాను", starter: "Starter", edit: "Edit", del: "Delete",
      dueNow: "ఇప్పుడే call చేయండి", neverCalled: "ఇంకా call చేయలేదు", calledToday: "ఈరోజు call చేశారు",
      lastCalled: "చివరి call", daysAgo: "రోజుల క్రితం", dayAgo: "రోజు క్రితం", nextIn: "తదుపరి", days: "రోజుల్లో",
      every: "ప్రతి", demo: "demo", demoMode: "Demo mode", liveMode: "Sarvam key save అయింది"
    },
    hi: {
      tagline: "प्यार से परिवार को ज़्यादा call करें", settings: "सेटिंग्स", largeText: "बड़े अक्षर",
      heroTitle: "एक छोटी-सी call उनका पूरा दिन बना सकती है।",
      heroBody: "Mana Family AI याद रखता है कि आपको किसे call करना था, समय आने पर प्यार से याद दिलाता है, और Sarvam 105B, Saaras व Bulbul से तेलुगु/हिन्दी/English में बात शुरू करने में मदद करता है।",
      addMember: "परिवार सदस्य जोड़ें", tryAi: "AI studio आज़माएँ",
      statDue: "call के लिए due", statStreak: "दिन की streak", statWeek: "इस हफ़्ते calls", statMembers: "परिवार सदस्य",
      familyTitle: "आपका परिवार", resetDemo: "Demo data reset",
      emptyState: "अभी कोई नहीं है। अपने पहले प्रियजन को जोड़ें।",
      memoryTitle: "परिवार की यादों की समयरेखा",
      memoryNote: "Call के बाद एक छोटी कहानी या नोट save करें, ताकि अगली call वहीं से शुरू हो। यादें इसी browser में रहती हैं।",
      memoryFor: "किसके बारे में?", memoryStory: "क्या याद रखना चाहते हैं?",
      memoryPlaceholder: "जैसे: माँ ने कहा घुटने का दर्द कम है और करी-पत्ते के पौधे में नए पत्ते आए हैं।",
      memorySave: "याद save करें", memorySaved: "याद save हो गई",
      memoryEmpty: "अभी कोई याद save नहीं है। अगली call के बाद एक छोटी-सी बात यहाँ लिखें।",
      memoryDelete: "Delete", memoryDeleted: "याद हटा दी गई",
      memoryError: "परिवार सदस्य चुनें और छोटा नोट लिखें (500 अक्षर तक)।",
      aiTitle: "AI studio",
      aiNote: "बिना key के demo mode में चलता है। Live Sarvam के लिए Settings में API key जोड़ें।",
      starterTitle: "बातचीत की शुरुआत", forWhom: "किसके लिए?", language: "भाषा", tone: "भाव",
      generate: "Starter बनाएँ", copy: "Copy", listen: "सुनें",
      voiceTitle: "Voice note → text", record: "Record", uploadAudio: "Audio upload", transcribe: "Saaras से transcribe",
      speakTitle: "ज़ोर से सुनें", message: "संदेश", speak: "Bulbul से सुनाएँ",
      howTitle: "ज़्यादा call करने में कैसे मदद करता है",
      how1: "परिवार को एक बार जोड़ें और तय करें कि किसे कितने दिन में call करना है।",
      how2: "Due calls ऊपर आती हैं और streak बचाने की प्रेरणा मिलती है।",
      how3: "जब शब्द न मिलें, Sarvam 105B उनकी भाषा में गर्म शुरुआत लिखता है।",
      how4: "एक tap में call/WhatsApp। Saaras voice note को text बनाता है, Bulbul संदेश पढ़ता है।",
      privacyNote: "आपकी परिवार सूची और API key इसी browser के localStorage में रहती है।",
      name: "नाम", relation: "रिश्ता", phone: "Phone (country code सहित)", callEvery: "हर कितने दिन में call",
      notes: "नोट्स", cancel: "रद्द करें", save: "Save",
      keyHelp: "Live Sarvam के लिए API key paste करें। यह सिर्फ़ इसी browser में रहती है।",
      saveKey: "Key save", clearKey: "Key हटाएँ", close: "बंद करें",
      call: "Call", whatsapp: "WhatsApp", markCalled: "Call किया", starter: "Starter", edit: "Edit", del: "Delete",
      dueNow: "अभी call करें", neverCalled: "अभी call नहीं किया", calledToday: "आज call किया",
      lastCalled: "आखिरी call", daysAgo: "दिन पहले", dayAgo: "दिन पहले", nextIn: "अगली", days: "दिन में",
      every: "हर", demo: "demo", demoMode: "Demo mode", liveMode: "Sarvam key save है"
    }
  };

  var uiLang = localStorage.getItem(LS.uiLang) || "en";
  if (!I18N[uiLang]) uiLang = "en";
  function t(key) { return (I18N[uiLang] && I18N[uiLang][key]) || I18N.en[key] || key; }

  /* ---------------- state ---------------- */
  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }

  function seedMembers() {
    var now = Date.now();
    return [
      { id: "demo-amma", name: "Amma", relation: "Mother", phone: "+919000000001", callEveryDays: 2, language: "te-IN", notes: "Loves garden updates; ask about her knee and the curry-leaf plant.", lastCalledAt: now - 4 * DAY, demo: true },
      { id: "demo-nanna", name: "Nanna", relation: "Father", phone: "+919000000002", callEveryDays: 3, language: "te-IN", notes: "Ask about morning walk and cricket scores.", lastCalledAt: now - 1 * DAY, demo: true },
      { id: "demo-ammamma", name: "Ammamma", relation: "Grandmother", phone: "+919000000003", callEveryDays: 4, language: "te-IN", notes: "Speak slowly and loudly; she loves old songs and festival plans.", lastCalledAt: null, demo: true },
      { id: "demo-chelli", name: "Chelli", relation: "Sister", phone: "+919000000004", callEveryDays: 5, language: "en-IN", notes: "Preparing for exams; encourage, don't lecture.", lastCalledAt: now - 6 * DAY, demo: true }
    ];
  }
  function seedLog(members) {
    return members.filter(function (m) { return m.lastCalledAt; })
      .map(function (m) { return { memberId: m.id, at: m.lastCalledAt }; });
  }

  var members = load(LS.members, null);
  var callLog = load(LS.log, null);
  if (!Array.isArray(members)) {
    members = seedMembers();
    callLog = seedLog(members);
    persist();
  }
  if (!Array.isArray(callLog)) callLog = [];
  /* Day 3: Family Memory Timeline — newest first, invalid entries dropped. */
  var memories = L.sortMemories(load(LS.memories, []));
  function persistMemories() { save(LS.memories, memories); }

  function persist() { save(LS.members, members); save(LS.log, callLog); }

  /* ---------------- dom helpers ---------------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var toastTimer = null;
  function toast(msg) {
    var el = $("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 3400);
  }
  var AVATAR_COLORS = ["#0f766e", "#ea580c", "#be185d", "#1d4ed8", "#7c3aed", "#b45309"];
  function colorFor(id) {
    var h = 0;
    String(id).split("").forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) >>> 0; });
    return AVATAR_COLORS[h % AVATAR_COLORS.length];
  }
  function sourceTag(result) {
    if (result.source === "sarvam") return '<span class="source-tag source-sarvam">Sarvam AI · live</span><br>';
    return '<span class="source-tag source-demo">Demo fallback' +
      (result.note ? " · " + esc(result.note) : "") + "</span><br>";
  }

  /* ---------------- rendering ---------------- */
  function lastCalledText(m) {
    var since = L.daysSince(m.lastCalledAt);
    if (since === null) return t("neverCalled");
    if (since === 0) return t("calledToday");
    return t("lastCalled") + ": " + since + " " + (since === 1 ? t("dayAgo") : t("daysAgo"));
  }

  function render() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.documentElement.lang = uiLang;
    $("uiLang").value = uiLang;

    var pill = $("modePill");
    pill.textContent = S.hasKey() ? t("liveMode") : t("demoMode");
    pill.className = "pill " + (S.hasKey() ? "pill-live" : "pill-demo");

    var query = ($("searchInput").value || "").trim().toLowerCase();
    var sorted = L.sortByUrgency(members);
    var visible = sorted.filter(function (m) {
      return !query || (m.name + " " + (m.relation || "")).toLowerCase().indexOf(query) !== -1;
    });

    var due = members.filter(function (m) { return L.isDue(m); });
    $("statDue").textContent = due.length;
    $("statStreak").textContent = L.callStreak(callLog);
    $("statWeek").textContent = L.callsThisWeek(callLog);
    $("statMembers").textContent = members.length;

    var banner = $("dueBanner");
    if (due.length) {
      banner.hidden = false;
      banner.textContent = "📞 " + due.map(function (m) { return m.name; }).join(", ") +
        " — " + t("dueNow") + ".";
    } else {
      banner.hidden = true;
    }

    $("emptyState").hidden = visible.length > 0;
    $("memberGrid").innerHTML = visible.map(function (m) {
      var st = L.dueStatus(m);
      var isDue = st.state !== "ok";
      var badge = st.state === "never"
        ? '<span class="badge badge-due">' + esc(t("neverCalled")) + "</span>"
        : st.state === "due"
          ? '<span class="badge badge-due">' + esc(t("dueNow")) + "</span>"
          : '<span class="badge badge-ok">' + esc(t("nextIn")) + " " + st.dueIn + " " + esc(t("days")) + "</span>";
      var starterMsg = L.fallbackStarter(m, String(m.language || "te-IN").slice(0, 2), 0);
      return '<article class="card' + (isDue ? " due" : "") + '">' +
        '<div class="card-head">' +
          '<span class="avatar" style="background:' + colorFor(m.id) + '" aria-hidden="true">' + esc(L.initials(m.name)) + "</span>" +
          "<div><h3>" + esc(m.name) + (m.demo ? ' <span class="badge badge-demo">' + esc(t("demo")) + "</span>" : "") + "</h3>" +
          '<span class="relation">' + esc(m.relation || "") + "</span></div>" + badge +
        "</div>" +
        '<p class="meta">' + esc(lastCalledText(m)) + " · " + esc(t("every")) + " " + m.callEveryDays + " " + esc(t("days")) + "</p>" +
        (m.notes ? '<p class="notes">' + esc(m.notes) + "</p>" : "") +
        '<div class="card-actions">' +
          '<a class="btn btn-primary" href="' + esc(L.telLink(m.phone)) + '" data-call="' + esc(m.id) + '">📞 ' + esc(t("call")) + "</a>" +
          '<a class="btn btn-soft" href="' + esc(L.whatsappLink(m.phone, starterMsg)) + '" target="_blank" rel="noopener">💬 ' + esc(t("whatsapp")) + "</a>" +
          '<button class="btn btn-ghost wide" type="button" data-mark="' + esc(m.id) + '">✓ ' + esc(t("markCalled")) + "</button>" +
        "</div>" +
        '<div class="card-sub">' +
          '<button class="btn btn-ghost" type="button" data-starter="' + esc(m.id) + '">💬 ' + esc(t("starter")) + "</button>" +
          '<button class="btn btn-ghost" type="button" data-edit="' + esc(m.id) + '">' + esc(t("edit")) + "</button>" +
          '<button class="btn btn-ghost" type="button" data-delete="' + esc(m.id) + '">' + esc(t("del")) + "</button>" +
        "</div></article>";
    }).join("");

    var sel = $("starterMember");
    var prev = sel.value;
    sel.innerHTML = members.map(function (m) {
      return '<option value="' + esc(m.id) + '">' + esc(m.name) +
        (m.relation ? " (" + esc(m.relation) + ")" : "") + "</option>";
    }).join("");
    if (prev && members.some(function (m) { return m.id === prev; })) sel.value = prev;
    var agentSel = $("agentMember");
    if (agentSel) {
      var agentPrev = agentSel.value;
      agentSel.innerHTML = sel.innerHTML;
      if (agentPrev && members.some(function (m) { return m.id === agentPrev; })) agentSel.value = agentPrev;
    }
    updateStarterLinks();
    renderMemories();
  }

  /* ---------------- Family Memory Timeline (Day 3) ---------------- */
  function memoryDateText(ts) {
    try {
      return new Date(ts).toLocaleDateString(undefined, {
        day: "numeric", month: "short", year: "numeric"
      });
    } catch (e) { return ""; }
  }
  function renderMemories() {
    var sel = $("memoryMember");
    if (!sel) return;
    var prev = sel.value;
    sel.innerHTML = members.map(function (m) {
      return '<option value="' + esc(m.id) + '">' + esc(m.name) +
        (m.relation ? " (" + esc(m.relation) + ")" : "") + "</option>";
    }).join("");
    if (prev && members.some(function (m) { return m.id === prev; })) sel.value = prev;
    $("memoryText").placeholder = t("memoryPlaceholder");
    var sorted = L.sortMemories(memories);
    $("memoryEmpty").hidden = sorted.length > 0;
    $("memoryList").innerHTML = sorted.map(function (mem) {
      return '<article class="memory-card">' +
        '<p class="memory-meta"><strong>' + esc(mem.memberName) + "</strong> · " +
          esc(memoryDateText(mem.createdAt)) + "</p>" +
        '<p class="memory-text">' + esc(mem.text) + "</p>" +
        '<button class="btn btn-ghost" type="button" data-delete-memory="' + esc(mem.id) +
          '" aria-label="' + esc(t("memoryDelete")) + " · " + esc(mem.memberName) + '">' +
          esc(t("memoryDelete")) + "</button></article>";
    }).join("");
  }
  $("memoryForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var m = memberById($("memoryMember").value);
    var input = {
      memberId: m ? m.id : "",
      memberName: m ? m.name : "",
      text: $("memoryText").value
    };
    var mem = L.createMemory(input, Date.now(),
      "mem-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
    if (!mem) {
      var err = $("memoryError");
      err.hidden = false;
      err.textContent = t("memoryError");
      return;
    }
    $("memoryError").hidden = true;
    memories = L.sortMemories([mem].concat(memories));
    persistMemories();
    $("memoryText").value = "";
    renderMemories();
    toast("💛 " + t("memorySaved") + " · " + mem.memberName);
  });
  $("memoryList").addEventListener("click", function (ev) {
    var del = ev.target.closest("[data-delete-memory]");
    if (!del) return;
    var id = del.getAttribute("data-delete-memory");
    var target = memories.filter(function (m) { return String(m.id) === id; })[0];
    if (!target) return;
    if (!confirm(t("memoryDelete") + " · " + target.memberName + "?")) return;
    memories = L.removeMemory(memories, id);
    persistMemories();
    renderMemories();
    toast(t("memoryDeleted"));
  });

  function memberById(id) {
    return members.filter(function (m) { return m.id === id; })[0] || null;
  }

  function markCalled(id, silent) {
    var m = memberById(id);
    if (!m) return;
    m.lastCalledAt = Date.now();
    callLog.push({ memberId: id, at: m.lastCalledAt });
    persist();
    render();
    if (!silent) toast("✓ " + m.name + " · " + t("calledToday") + " · streak " + L.callStreak(callLog));
  }

  /* ---------------- member modal ---------------- */
  function openMemberModal(member) {
    $("memberModalTitle").textContent = member ? t("edit") + " · " + member.name : t("addMember");
    $("fId").value = member ? member.id : "";
    $("fName").value = member ? member.name : "";
    $("fRelation").value = member ? (member.relation || "") : "";
    $("fPhone").value = member ? member.phone : "";
    $("fEvery").value = member ? member.callEveryDays : 3;
    $("fLang").value = member ? (member.language || "te-IN") : "te-IN";
    $("fNotes").value = member ? (member.notes || "") : "";
    $("formError").hidden = true;
    $("memberModal").hidden = false;
    $("fName").focus();
  }
  function closeMemberModal() { $("memberModal").hidden = true; }

  $("memberForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var input = {
      name: $("fName").value.trim(),
      relation: $("fRelation").value.trim(),
      phone: $("fPhone").value.trim(),
      callEveryDays: Number($("fEvery").value),
      language: $("fLang").value,
      notes: $("fNotes").value.trim()
    };
    var check = L.validateMember(input);
    if (!check.ok) {
      var err = $("formError");
      err.hidden = false;
      err.textContent = "Please check: " + check.errors.join(", ") +
        " (name and a 10+ digit phone are required).";
      return;
    }
    var id = $("fId").value;
    if (id) {
      var existing = memberById(id);
      Object.assign(existing, input);
      delete existing.demo;
      toast("✓ " + input.name);
    } else {
      members.push(Object.assign({
        id: "m-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        lastCalledAt: null
      }, input));
      toast("✓ " + input.name + " · " + t("familyTitle"));
    }
    persist();
    closeMemberModal();
    render();
  });
  $("cancelMember").addEventListener("click", closeMemberModal);
  $("addMember").addEventListener("click", function () { openMemberModal(null); });
  $("heroAdd").addEventListener("click", function () { openMemberModal(null); });
  $("resetDemo").addEventListener("click", function () {
    if (!confirm("Reset to demo family data? Your current list will be replaced.")) return;
    members = seedMembers();
    callLog = seedLog(members);
    persist();
    render();
    toast("Demo data restored");
  });
  $("searchInput").addEventListener("input", render);

  $("memberGrid").addEventListener("click", function (ev) {
    var call = ev.target.closest("[data-call]");
    var mark = ev.target.closest("[data-mark]");
    var starter = ev.target.closest("[data-starter]");
    var edit = ev.target.closest("[data-edit]");
    var del = ev.target.closest("[data-delete]");
    if (call) markCalled(call.getAttribute("data-call"), true);
    if (mark) markCalled(mark.getAttribute("data-mark"));
    if (starter) {
      var m = memberById(starter.getAttribute("data-starter"));
      if (m) {
        $("starterMember").value = m.id;
        $("starterLang").value = m.language || "te-IN";
        document.getElementById("ai-studio").scrollIntoView({ behavior: "smooth" });
        generateStarter();
      }
    }
    if (edit) openMemberModal(memberById(edit.getAttribute("data-edit")));
    if (del) {
      var target = memberById(del.getAttribute("data-delete"));
      if (target && confirm("Delete " + target.name + " from your family circle?")) {
        members = members.filter(function (m) { return m.id !== target.id; });
        persist();
        render();
        toast("Deleted " + target.name);
      }
    }
  });

  /* ---------------- AI studio: starter ---------------- */
  var starterSeed = 0;
  var currentStarter = "";
  function updateStarterLinks() {
    var m = memberById($("starterMember").value);
    $("waStarter").href = m && currentStarter
      ? L.whatsappLink(m.phone, currentStarter) : "#";
  }
  async function generateStarter() {
    var m = memberById($("starterMember").value) || members[0];
    if (!m) { toast(t("emptyState")); return; }
    var btn = $("genStarter");
    btn.disabled = true;
    btn.textContent = "…";
    try {
      var result = await S.generateStarter({
        member: m,
        languageCode: $("starterLang").value,
        tone: $("starterTone").value,
        seed: starterSeed++
      });
      currentStarter = result.text;
      $("starterOut").innerHTML = sourceTag(result) + esc(result.text);
      updateStarterLinks();
    } finally {
      btn.disabled = false;
      btn.textContent = t("generate");
    }
  }
  $("genStarter").addEventListener("click", generateStarter);
  $("starterMember").addEventListener("change", function () {
    var m = memberById(this.value);
    if (m) $("starterLang").value = m.language || "te-IN";
    updateStarterLinks();
  });
  $("copyStarter").addEventListener("click", function () { copyText(currentStarter); });
  $("speakStarter").addEventListener("click", async function () {
    if (!currentStarter) await generateStarter();
    speakAndReport(currentStarter, $("starterLang").value, $("speakStatus"));
  });

  function copyText(text) {
    if (!text) return;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(function () { toast("Copied ✓"); });
    } else {
      toast(text);
    }
  }

  /* ---------------- AI studio: voice note (Saaras) ---------------- */
  var recordedBlob = null;
  var mediaRecorder = null;
  var recordChunks = [];
  var currentTranscript = "";

  $("recordBtn").addEventListener("click", async function () {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
      return;
    }
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      $("recordStatus").textContent = "Recording is not supported in this browser — upload an audio file instead.";
      return;
    }
    try {
      var stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = function (e) { if (e.data.size) recordChunks.push(e.data); };
      mediaRecorder.onstop = function () {
        stream.getTracks().forEach(function (tr) { tr.stop(); });
        recordedBlob = new Blob(recordChunks, { type: mediaRecorder.mimeType || "audio/webm" });
        recordedBlob.name = "voice-note.webm";
        showAudioPreview(recordedBlob);
        $("recordBtn").innerHTML = "● " + esc(t("record"));
        $("recordStatus").textContent = "Recorded ✓ — now transcribe.";
      };
      mediaRecorder.start();
      $("recordBtn").textContent = "■ Stop";
      $("recordStatus").textContent = "Recording… speak in any of 10 Indian languages (max ~30s for Saaras REST).";
      setTimeout(function () {
        if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop();
      }, 30000);
    } catch (err) {
      $("recordStatus").textContent = "Microphone permission denied — upload an audio file instead.";
    }
  });

  $("audioFile").addEventListener("change", function () {
    if (this.files && this.files[0]) {
      recordedBlob = this.files[0];
      showAudioPreview(recordedBlob);
      $("recordStatus").textContent = recordedBlob.name + " ✓ — now transcribe.";
    }
  });

  function showAudioPreview(blob) {
    var audio = $("voicePreview");
    audio.src = URL.createObjectURL(blob);
    audio.hidden = false;
    $("transcribeBtn").disabled = false;
    $("dictateBtn").disabled = false;
  }

  $("transcribeBtn").addEventListener("click", async function () {
    if (!recordedBlob) return;
    var btn = this;
    btn.disabled = true;
    btn.textContent = "…";
    try {
      var result = await S.transcribeVoiceNote(recordedBlob, $("voiceLang").value);
      currentTranscript = result.transcript;
      $("transcriptOut").innerHTML = sourceTag(result) + esc(result.transcript);
    } finally {
      btn.disabled = false;
      btn.textContent = t("transcribe");
    }
  });
  $("copyTranscript").addEventListener("click", function () { copyText(currentTranscript); });
  $("speakTranscript").addEventListener("click", function () {
    if (currentTranscript) speakAndReport(currentTranscript, $("voiceLang").value, $("recordStatus"));
  });

  /* ---------------- AI studio: speak (Bulbul) ---------------- */
  async function speakAndReport(text, lang, statusEl) {
    if (!text) return;
    if (statusEl) statusEl.textContent = "Speaking…";
    var result = await S.speak(text, lang);
    if (statusEl) {
      statusEl.textContent = result.source === "sarvam"
        ? "Bulbul (" + result.speaker + ") · live Sarvam voice ✓"
        : "Demo voice (browser speech)" + (result.note ? " · " + result.note : "");
    }
  }
  $("speakBtn").addEventListener("click", function () {
    speakAndReport($("speakText").value.trim(), $("speakLang").value, $("speakStatus"));
  });


  /* Dictate — clean the same voice note into a ready-to-send message */
  $("dictateBtn").addEventListener("click", async function () {
    if (!recordedBlob) return;
    var btn = this;
    btn.disabled = true;
    btn.textContent = "…";
    try {
      var vocab = members.map(function (m) { return m.name; });
      var result = await S.dictateVoiceNote(recordedBlob, $("voiceLang").value, vocab);
      currentTranscript = result.text || currentTranscript;
      $("transcriptOut").innerHTML = sourceTag(result) + esc(result.text || result.note || "");
    } finally {
      btn.disabled = false;
      btn.textContent = "✨ Clean message with Dictate";
    }
  });

  /* ---------------- AI studio: translate (Mayura) ---------------- */
  var currentTranslation = "";
  $("translateBtn").addEventListener("click", async function () {
    var btn = this;
    btn.disabled = true;
    btn.textContent = "…";
    try {
      var result = await S.translateMessage(
        $("translateText").value.trim(), $("translateFrom").value, $("translateTo").value);
      currentTranslation = result.text;
      $("translateOut").innerHTML = sourceTag(result) + esc(result.text) +
        (result.note ? '<p class="hint">' + esc(result.note) + "</p>" : "");
    } finally {
      btn.disabled = false;
      btn.textContent = "Translate with Mayura";
    }
  });
  $("copyTranslate").addEventListener("click", function () { copyText(currentTranslation); });
  $("speakTranslate").addEventListener("click", function () {
    if (currentTranslation) speakAndReport(currentTranslation, $("translateTo").value, $("speakStatus"));
  });

  /* ---------------- AI studio: Document AI ---------------- */
  var docBlob = null;
  var currentDocText = "";
  $("docFile").addEventListener("change", function () {
    if (this.files && this.files[0]) {
      docBlob = this.files[0];
      $("docStatus").textContent = docBlob.name + " ✓";
      $("docBtn").disabled = false;
    }
  });
  $("docBtn").addEventListener("click", async function () {
    if (!docBlob) return;
    var btn = this;
    btn.disabled = true;
    btn.textContent = "…";
    try {
      var result = await S.parseDocument(docBlob, $("docLang").value, function (msg) {
        $("docStatus").textContent = msg;
      });
      currentDocText = result.text;
      $("docOut").innerHTML = sourceTag(result) + esc(result.text) +
        (result.note ? '<p class="hint">' + esc(result.note) + "</p>" : "");
      $("docStatus").textContent = "Done ✓";
    } catch (err) {
      $("docStatus").textContent = String(err.message || err);
    } finally {
      btn.disabled = false;
      btn.textContent = "Read with Document AI";
    }
  });
  $("copyDoc").addEventListener("click", function () { copyText(currentDocText); });
  $("speakDoc").addEventListener("click", function () {
    if (currentDocText) speakAndReport(currentDocText.slice(0, 2400), $("docLang").value, $("docStatus"));
  });

  /* ---------------- AI studio: Voice Agents ---------------- */
  function agentPayload() {
    var m = memberById($("agentMember").value) || members[0] || {};
    return {
      app_id: $("agentApp").value.trim(),
      connection_id: $("agentConn").value.trim(),
      from_number: $("agentFrom").value.trim(),
      to_number: $("agentTo").value.trim() || m.phone || "",
      metadata: { source: "mana-family-ai", member_name: m.name || "" },
      blueprint: S.voiceAgentBlueprint(m, m.language || "te-IN")
    };
  }
  $("agentMember").addEventListener("change", function () {
    var m = memberById(this.value);
    if (m) $("agentTo").value = m.phone || "";
  });
  $("agentBlueprint").addEventListener("click", function () {
    var m = memberById($("agentMember").value) || members[0];
    var bp = S.voiceAgentBlueprint(m, m && m.language);
    $("agentOut").innerHTML = "<pre>" + esc(JSON.stringify(bp, null, 2)) + "</pre>";
    copyText(JSON.stringify(bp, null, 2));
  });
  $("agentPreview").addEventListener("click", function () {
    $("agentOut").innerHTML = "<pre>" + esc(JSON.stringify(agentPayload(), null, 2)) + "</pre>";
  });
  $("agentCall").addEventListener("click", async function () {
    if (!$("agentConsent").checked || !$("agentConfirm").checked) {
      $("agentOut").textContent = "Tick both consent and confirm boxes first — real calls are never placed without permission.";
      return;
    }
    var config = { orgId: $("agentOrg").value.trim(), workspaceId: $("agentWs").value.trim() };
    if (!config.orgId || !config.workspaceId || !$("agentApp").value.trim() ||
        !$("agentConn").value.trim() || !$("agentFrom").value.trim() || !$("agentTo").value.trim()) {
      $("agentOut").textContent = "Fill Organisation, Workspace, App, Connection, agent phone and family phone first.";
      return;
    }
    var btn = this;
    btn.disabled = true;
    btn.textContent = "Calling…";
    try {
      var result = await S.placeVoiceAgentCall(config, agentPayload());
      $("agentOut").innerHTML = '<span class="tag tag-live">Sarvam AI · live</span>' +
        esc("Reminder call requested ✓ " + JSON.stringify(result).slice(0, 300));
    } catch (err) {
      $("agentOut").textContent = String(err.message || err);
    } finally {
      btn.disabled = false;
      btn.textContent = "Place reminder call";
    }
  });

  /* ---------------- Prism / Token Factory / Content Studio / Cowork ---------------- */
  $("prismBtn").addEventListener("click", async function () {
    var btn = this; btn.disabled = true; btn.textContent = "…";
    try {
      var r = await S.prismWhoFirst(members);
      var conf = r.confidence != null ? " · confidence " + Math.round(r.confidence * 100) + "%" : "";
      var urg = r.urgency != null ? " · urgency " + Number(r.urgency).toFixed(1) + "/5" : "";
      var today = r.callToday != null ? " · call today: " + Math.round(r.callToday * 100) + "% yes" : "";
      $("prismOut").innerHTML = sourceTag(r) + "☎ Call <strong>" + esc(r.choice) +
        "</strong> first" + esc(conf + urg + today);
    } finally { btn.disabled = false; btn.textContent = "Decide with Prism"; }
  });

  var currentPlan = "";
  $("factoryBtn").addEventListener("click", async function () {
    var btn = this; btn.disabled = true; btn.textContent = "…";
    try {
      var r = await S.tokenFactoryPlan(members);
      currentPlan = r.text;
      $("factoryOut").innerHTML = sourceTag(r) + esc(r.text);
    } finally { btn.disabled = false; btn.textContent = "Plan my week"; }
  });
  $("copyFactory").addEventListener("click", function () { copyText(currentPlan); });

  var dubBlob = null;
  $("dubFile").addEventListener("change", function () {
    if (this.files && this.files[0]) {
      dubBlob = this.files[0];
      $("dubStatus").textContent = dubBlob.name + " ✓";
      $("dubBtn").disabled = false;
    }
  });
  $("dubBtn").addEventListener("click", async function () {
    if (!dubBlob) return;
    if (S.hasKey() && !$("dubConfirm").checked) {
      $("dubOut").textContent = "Tick the credits confirmation first — dubbing is billed per minute.";
      return;
    }
    var btn = this; btn.disabled = true; btn.textContent = "Dubbing…";
    try {
      var r = await S.dubFamilyMedia(dubBlob, $("dubFrom").value, $("dubTo").value,
        function (msg) { $("dubStatus").textContent = msg; });
      var links = (r.exports || []).map(function (e) {
        return '<br><a href="' + esc(e.url) + '" target="_blank" rel="noopener">⬇ ' +
          esc(e.language) + " " + esc(e.format) + "</a>";
      }).join("");
      $("dubOut").innerHTML = sourceTag(r) + esc(r.text) + links;
      $("dubStatus").textContent = "Done ✓";
    } catch (err) {
      $("dubStatus").textContent = String(err.message || err);
    } finally { btn.disabled = false; btn.textContent = "Dub with Content Studio"; }
  });

  $("coworkBlueprint").addEventListener("click", function () {
    var bp = S.coworkBlueprint();
    $("coworkOut").innerHTML = "<pre>" + esc(JSON.stringify(bp, null, 2)) + "</pre>";
    copyText(JSON.stringify(bp, null, 2));
  });
  $("coworkBtn").addEventListener("click", async function () {
    var btn = this; btn.disabled = true; btn.textContent = "Asking…";
    try {
      var r = await S.askCowork($("coworkAgent").value.trim(),
        $("coworkMsg").value.trim() || "Who should I call today?", members);
      $("coworkOut").innerHTML = sourceTag(r) + esc(r.text);
    } finally { btn.disabled = false; btn.textContent = "Ask Cowork"; }
  });

  /* ---------------- settings / API key ---------------- */
  function refreshKeyStatus() {
    $("keyStatus").textContent = S.hasKey()
      ? "✓ Key saved in this browser. Live Sarvam calls enabled."
      : "No key saved — demo fallbacks are active.";
    render();
  }
  $("openSettings").addEventListener("click", function () {
    $("apiKeyInput").value = S.getKey();
    refreshKeyStatus();
    $("settingsModal").hidden = false;
    $("apiKeyInput").focus();
  });
  $("closeSettings").addEventListener("click", function () { $("settingsModal").hidden = true; });
  $("saveKey").addEventListener("click", function () {
    S.setKey($("apiKeyInput").value);
    refreshKeyStatus();
    toast(S.hasKey() ? "Sarvam key saved ✓" : "Key cleared");
  });
  $("clearKey").addEventListener("click", function () {
    S.setKey("");
    $("apiKeyInput").value = "";
    refreshKeyStatus();
    toast("Key removed · demo mode");
  });

  /* ---------------- elder-friendly large text (Day 2 accessibility) ---------------- */
  function applyLargeText(on) {
    document.body.classList.toggle("large-text", !!on);
    $("largeTextToggle").setAttribute("aria-pressed", on ? "true" : "false");
  }
  applyLargeText(localStorage.getItem(LS.largeText) === "1");
  $("largeTextToggle").addEventListener("click", function () {
    var on = !document.body.classList.contains("large-text");
    localStorage.setItem(LS.largeText, on ? "1" : "0");
    applyLargeText(on);
    toast(on ? "A+ " + t("largeText") + " ✓" : "A " + t("largeText"));
  });

  /* ---------------- misc ---------------- */
  $("uiLang").addEventListener("change", function () {
    uiLang = this.value;
    localStorage.setItem(LS.uiLang, uiLang);
    render();
  });
  document.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
    backdrop.addEventListener("click", function (ev) {
      if (ev.target === backdrop) backdrop.hidden = true;
    });
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      $("memberModal").hidden = true;
      $("settingsModal").hidden = true;
    }
  });

  render();
})();
