// Nyaya Setu extras (loaded on every page): languages, Nyaya Mitra AI helper, document reader, voice input.
(function () {
  const LANGS = { en: "English", hi: "हिन्दी", kn: "ಕನ್ನಡ", ta: "தமிழ்", te: "తెలుగు" };
  const IDX = { hi: 0, kn: 1, ta: 2, te: 3 };
  let lang = localStorage.ns_lang || "en";

  // English text on the page -> [Hindi, Kannada, Tamil, Telugu]
  const D = {
    "Home": ["होम", "ಮುಖಪುಟ", "முகப்பு", "హోమ్"],
    "Find a Lawyer": ["वकील खोजें", "ವಕೀಲರನ್ನು ಹುಡುಕಿ", "வழக்கறிஞரைத் தேடுங்கள்", "న్యాయవాదిని వెతకండి"],
    "How it Works": ["यह कैसे काम करता है", "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ", "இது எப்படி செயல்படுகிறது", "ఇది ఎలా పనిచేస్తుంది"],
    "Legal Areas": ["कानूनी क्षेत्र", "ಕಾನೂನು ಕ್ಷೇತ್ರಗಳು", "சட்டப் பிரிவுகள்", "న్యాయ రంగాలు"],
    "Login": ["लॉगिन", "ಲಾಗಿನ್", "உள்நுழை", "లాగిన్"],
    "Register": ["पंजीकरण", "ನೋಂದಣಿ", "பதிவு", "నమోదు"],
    "Logout": ["लॉगआउट", "ಲಾಗ್ ಔಟ್", "வெளியேறு", "లాగ్ అవుట్"],
    "My Appointments": ["मेरी अपॉइंटमेंट", "ನನ್ನ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು", "என் சந்திப்புகள்", "నా అపాయింట్‌మెంట్లు"],
    "Dashboard": ["डैशबोर्ड", "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", "டாஷ்போர்டு", "డాష్‌బోర్డ్"],
    "Find the right lawyer, without the guesswork.": ["सही वकील खोजें, बिना अंदाज़े के।", "ಸರಿಯಾದ ವಕೀಲರನ್ನು ಊಹೆ ಇಲ್ಲದೆ ಹುಡುಕಿ.", "சரியான வழக்கறிஞரை, ஊகம் இல்லாமல் கண்டுபிடியுங்கள்.", "సరైన న్యాయవాదిని, ఊహ లేకుండా కనుగొనండి."],
    "Search Lawyers": ["वकील खोजें", "ವಕೀಲರನ್ನು ಹುಡುಕಿ", "வழக்கறிஞர்களைத் தேடு", "న్యాయవాదులను వెతకండి"],
    "Type of legal issue": ["कानूनी समस्या का प्रकार", "ಕಾನೂನು ಸಮಸ್ಯೆಯ ಪ್ರಕಾರ", "சட்டப் பிரச்சனையின் வகை", "న్యాయ సమస్య రకం"],
    "City": ["शहर", "ನಗರ", "நகரம்", "నగరం"],
    "All specializations": ["सभी विशेषज्ञताएँ", "ಎಲ್ಲಾ ಪರಿಣತಿಗಳು", "அனைத்து சிறப்புகள்", "అన్ని ప్రత్యేకతలు"],
    "Criminal": ["आपराधिक", "ಕ್ರಿಮಿನಲ್", "குற்றவியல்", "క్రిమినల్"],
    "Family and Divorce": ["परिवार और तलाक", "ಕುಟುಂಬ ಮತ್ತು ವಿಚ್ಛೇದನ", "குடும்பம் மற்றும் விவாகரத்து", "కుటుంబం మరియు విడాకులు"],
    "Property and Land": ["संपत्ति और ज़मीन", "ಆಸ್ತಿ ಮತ್ತು ಜಮೀನು", "சொத்து மற்றும் நிலம்", "ఆస్తి మరియు భూమి"],
    "Civil": ["दीवानी", "ಸಿವಿಲ್", "சிவில்", "సివిల్"],
    "Corporate and Business": ["कॉर्पोरेट और व्यापार", "ಕಾರ್ಪೊರೇಟ್ ಮತ್ತು ವ್ಯಾಪಾರ", "நிறுவனம் மற்றும் வணிகம்", "కార్పొరేట్ మరియు వ్యాపారం"],
    "Labour and Employment": ["श्रम और रोज़गार", "ಕಾರ್ಮಿಕ ಮತ್ತು ಉದ್ಯೋಗ", "தொழிலாளர் மற்றும் வேலை", "కార్మిక మరియు ఉపాధి"],
    "Consumer Protection": ["उपभोक्ता संरक्षण", "ಗ್ರಾಹಕ ರಕ್ಷಣೆ", "நுகர்வோர் பாதுகாப்பு", "వినియోగదారు రక్షణ"],
    "Cybercrime and IT": ["साइबर अपराध और आईटी", "ಸೈಬರ್ ಅಪರಾಧ ಮತ್ತು ಐಟಿ", "சைபர் குற்றம் மற்றும் ஐடி", "సైబర్ నేరం మరియు ఐటీ"],
    "Browse by legal area": ["कानूनी क्षेत्र के अनुसार देखें", "ಕಾನೂನು ಕ್ಷೇತ್ರದ ಪ್ರಕಾರ ನೋಡಿ", "சட்டப் பிரிவு வாரியாகப் பாருங்கள்", "న్యాయ రంగం వారీగా చూడండి"],
    "Welcome back": ["वापसी पर स्वागत है", "ಮರಳಿ ಸ್ವಾಗತ", "மீண்டும் வருக", "తిరిగి స్వాగతం"],
    "Email": ["ईमेल", "ಇಮೇಲ್", "மின்னஞ்சல்", "ఇమెయిల్"],
    "Password": ["पासवर्ड", "ಪಾಸ್‌ವರ್ಡ್", "கடவுச்சொல்", "పాస్‌వర్డ్"],
    "Create your account": ["अपना खाता बनाएँ", "ನಿಮ್ಮ ಖಾತೆ ರಚಿಸಿ", "உங்கள் கணக்கை உருவாக்குங்கள்", "మీ ఖాతాను సృష్టించండి"],
    "Full name": ["पूरा नाम", "ಪೂರ್ಣ ಹೆಸರು", "முழுப் பெயர்", "పూర్తి పేరు"],
    "Mobile number": ["मोबाइल नंबर", "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ", "கைபேசி எண்", "మొబైల్ నంబర్"],
    "Create account": ["खाता बनाएँ", "ಖಾತೆ ರಚಿಸಿ", "கணக்கை உருவாக்கு", "ఖాతా సృష్టించు"],
    "Filters": ["फ़िल्टर", "ಫಿಲ್ಟರ್‌ಗಳು", "வடிகட்டிகள்", "ఫిల్టర్లు"],
    "Specialization": ["विशेषज्ञता", "ಪರಿಣತಿ", "சிறப்பு", "ప్రత్యేకత"],
    "Apply filters": ["फ़िल्टर लगाएँ", "ಫಿಲ್ಟರ್ ಅನ್ವಯಿಸಿ", "வடிகட்டு", "ఫిల్టర్ వర్తింపజేయండి"],
    "Reset": ["रीसेट", "ರೀಸೆಟ್", "மீட்டமை", "రీసెట్"],
    "View profile": ["प्रोफ़ाइल देखें", "ಪ್ರೊಫೈಲ್ ನೋಡಿ", "சுயவிவரம் பார்", "ప్రొఫైల్ చూడండి"],
    "per consultation": ["प्रति परामर्श", "ಪ್ರತಿ ಸಮಾಲೋಚನೆಗೆ", "ஒரு ஆலோசனைக்கு", "ఒక సంప్రదింపుకు"],
    "✓ Verified": ["✓ सत्यापित", "✓ ಪರಿಶೀಲಿತ", "✓ சரிபார்க்கப்பட்டது", "✓ ధృవీకరించబడింది"],
    "Available": ["उपलब्ध", "ಲಭ್ಯವಿದೆ", "கிடைக்கும்", "అందుబాటులో ఉంది"],
    "Ask Nyaya Mitra": ["न्याय मित्र से पूछें", "ನ್ಯಾಯ ಮಿತ್ರನನ್ನು ಕೇಳಿ", "நியாய மித்ராவைக் கேளுங்கள்", "న్యాయ మిత్రను అడగండి"],
    "Not sure which lawyer you need? Ask Nyaya Mitra": ["पता नहीं कौन सा वकील चाहिए? न्याय मित्र से पूछें", "ಯಾವ ವಕೀಲರು ಬೇಕು ಗೊತ್ತಿಲ್ಲವೇ? ನ್ಯಾಯ ಮಿತ್ರನನ್ನು ಕೇಳಿ", "எந்த வழக்கறிஞர் தேவை எனத் தெரியவில்லையா? நியாய மித்ராவைக் கேளுங்கள்", "ఏ న్యాయవాది కావాలో తెలియదా? న్యాయ మిత్రను అడగండి"],
  };
  const UI = { // widget texts
    hello: ["Namaste! I am Nyaya Mitra. Describe your problem in your own words (any language), type it, speak it, or attach a photo of a legal paper.", "नमस्ते! मैं न्याय मित्र हूँ। अपनी समस्या अपने शब्दों में बताइए, बोलिए, या कानूनी कागज़ की फोटो जोड़िए।", "ನಮಸ್ಕಾರ! ನಾನು ನ್ಯಾಯ ಮಿತ್ರ. ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ನಿಮ್ಮ ಮಾತಿನಲ್ಲಿ ಬರೆಯಿರಿ, ಹೇಳಿ, ಅಥವಾ ಕಾನೂನು ದಾಖಲೆಯ ಫೋಟೋ ಸೇರಿಸಿ.", "வணக்கம்! நான் நியாய மித்ரா. உங்கள் பிரச்சனையை உங்கள் வார்த்தைகளில் எழுதுங்கள், பேசுங்கள் அல்லது சட்ட ஆவணப் புகைப்படத்தை இணையுங்கள்.", "నమస్కారం! నేను న్యాయ మిత్రను. మీ సమస్యను మీ మాటల్లో రాయండి, చెప్పండి లేదా న్యాయ పత్రం ఫోటో జోడించండి."],
    ph: ["Type your problem…", "अपनी समस्या लिखें…", "ನಿಮ್ಮ ಸಮಸ್ಯೆ ಬರೆಯಿರಿ…", "உங்கள் பிரச்சனையை எழுதுங்கள்…", "మీ సమస్య రాయండి…"],
    found: ["This looks like", "यह लगता है", "ಇದು ಹೀಗೆ ಕಾಣುತ್ತದೆ", "இது போல் தெரிகிறது", "ఇది ఇలా కనిపిస్తోంది"],
    show: ["Show lawyers →", "वकील देखें →", "ವಕೀಲರನ್ನು ನೋಡಿ →", "வழக்கறிஞர்களைப் பார் →", "న్యాయవాదులను చూడండి →"],
    none: ["I could not recognise the topic. Please add a few more details.", "विषय पहचान नहीं पाया। कृपया थोड़ा और विवरण दें।", "ವಿಷಯ ಗುರುತಿಸಲಾಗಲಿಲ್ಲ. ಇನ್ನಷ್ಟು ವಿವರ ನೀಡಿ.", "தலைப்பை அடையாளம் காண முடியவில்லை. மேலும் விவரம் தாருங்கள்.", "అంశం గుర్తించలేకపోయాను. మరిన్ని వివరాలు ఇవ్వండి."],
    read: ["Reading document…", "दस्तावेज़ पढ़ रहा हूँ…", "ದಾಖಲೆ ಓದುತ್ತಿದ್ದೇನೆ…", "ஆவணத்தைப் படிக்கிறேன்…", "పత్రం చదువుతున్నాను…"],
    disc: ["General legal information, not legal advice.", "सामान्य कानूनी जानकारी, कानूनी सलाह नहीं।", "ಸಾಮಾನ್ಯ ಕಾನೂನು ಮಾಹಿತಿ, ಕಾನೂನು ಸಲಹೆಯಲ್ಲ.", "பொதுவான சட்டத் தகவல், சட்ட ஆலோசனை அல்ல.", "సాధారణ న్యాయ సమాచారం, న్యాయ సలహా కాదు."],
  };
  const L = (k) => UI[k][lang === "en" ? 0 : IDX[lang] + 1];

  // ---------- translate page text ----------
  const seen = new WeakMap();
  function translate(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      if (n.parentElement && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentElement.tagName)) continue;
      let rec = seen.get(n);
      if (rec && n.nodeValue !== rec.t && n.nodeValue !== rec.o) rec = null; // page changed it itself
      const orig = rec ? rec.o : n.nodeValue;
      const key = orig.trim();
      if (!D[key]) { seen.delete(n); continue; }
      const par = n.parentElement; // dropdown options without a value would otherwise submit the translated text
      if (par && par.tagName === "OPTION" && !par.hasAttribute("value")) par.setAttribute("value", key);
      const out = lang === "en" ? orig : orig.replace(key, D[key][IDX[lang]]);
      seen.set(n, { o: orig, t: out });
      if (n.nodeValue !== out) n.nodeValue = out;
    }
  }
  let busy = false;
  const obs = new MutationObserver(() => { if (busy) return; busy = true; setTimeout(() => { translate(document.body); busy = false; }, 60); });
  function applyLang() {
    document.documentElement.lang = lang;
    translate(document.body);
    const ta = document.getElementById("mitra-in"); if (ta) ta.placeholder = L("ph");
    const d = document.getElementById("mitra-disc"); if (d) d.textContent = L("disc");
  }
  const nav = document.querySelector(".nav");
  if (nav) {
    const sel = document.createElement("select"); sel.id = "lang-sel"; sel.setAttribute("aria-label", "Language");
    sel.innerHTML = Object.entries(LANGS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("");
    sel.value = lang; sel.onchange = () => { lang = sel.value; localStorage.ns_lang = lang; applyLang(); };
    nav.appendChild(sel);
  }

  // ---------- Document / text classifier (runs in the browser) ----------
  const KW = {
    "Criminal": ["fir", "police", "arrest", "bail", "theft", "assault", "murder", "charge sheet", "accused", "पुलिस", "जमानत", "ಪೊಲೀಸ್", "ಜಾಮೀನು", "போலீஸ்", "ஜாமீன்", "పోలీసు", "బెయిల్"],
    "Family and Divorce": ["divorce", "marriage", "custody", "maintenance", "alimony", "dowry", "talaq", "husband", "wife", "तलाक", "विवाह", "पति", "ವಿಚ್ಛೇದನ", "ಮದುವೆ", "விவாகரத்து", "திருமணம்", "విడాకులు", "పెళ్లి"],
    "Property and Land": ["property", "sale deed", "land", "plot", "survey no", "khata", "patta", "encumbrance", "registration", "title deed", "landlord", "tenant", "rent", "lease", "deposit", "जमीन", "संपत्ति", "मकान", "ಜಮೀನು", "ಆಸ್ತಿ", "ಖಾತಾ", "நிலம்", "சொத்து", "பட்டா", "భూమి", "ఆస్తి", "పట్టా"],
    "Civil": ["injunction", "recovery", "suit", "damages", "summons", "decree", "defamation", "money owed", "loan", "कर्ज", "ಸಾಲ", "கடன்", "అప్పు"],
    "Corporate and Business": ["company", "gst", "partnership", "shareholder", "incorporation", "trademark", "llp", "business", "कंपनी", "व्यापार", "ವ್ಯಾಪಾರ", "வணிகம்", "వ్యాపారం"],
    "Labour and Employment": ["salary", "employer", "termination", "provident fund", "gratuity", "wages", "appointment letter", "dismissed", "layoff", "वेतन", "नौकरी", "ಸಂಬಳ", "ಕೆಲಸ", "சம்பளம்", "வேலை", "జీతం", "ఉద్యోగం"],
    "Consumer Protection": ["refund", "warranty", "defective", "consumer", "invoice", "delivery", "insurance claim", "उपभोक्ता", "ಗ್ರಾಹಕ", "நுகர்வோர்", "వినియోగదారు"],
    "Cybercrime and IT": ["online fraud", "hacked", "upi", "phishing", "cyber", "otp", "scam", "social media", "साइबर", "धोखाधड़ी", "ಸೈಬರ್", "சைபர்", "సైబర్"],
  };
  const GUIDE = {
    "Criminal": "Do not sign blank papers. Note the FIR number and speak to a lawyer before giving a written statement.",
    "Family and Divorce": "Keep communication calm and in writing. Ask a lawyer about mediation, maintenance and custody rights.",
    "Property and Land": "Do not pay in full before the title is checked. Keep the sale deed, khata/patta and encumbrance certificate ready.",
    "Civil": "Send a written notice first and keep proof of every payment or promise.",
    "Corporate and Business": "Get contracts reviewed before signing and keep registration and GST papers in order.",
    "Labour and Employment": "Ask for the termination reason in writing. Unpaid wages or PF can be taken to the labour office.",
    "Consumer Protection": "Complain to the seller in writing, then file on the e-Daakhil consumer portal. Keep the invoice and photos.",
    "Cybercrime and IT": "Call 1930 (cyber fraud helpline) quickly, report at cybercrime.gov.in and inform your bank at once.",
  };
  function detect(txt) {
    txt = (txt || "").toLowerCase();
    const s = Object.keys(KW).map((k) => ({ k, n: KW[k].filter((w) => txt.includes(w)).length })).filter((x) => x.n);
    return s.sort((a, b) => b.n - a.n).map((x) => x.k);
  }
  const catName = (k) => (lang === "en" ? k : D[k][IDX[lang]]);

  // ---------- Nyaya Mitra widget ----------
  const box = document.createElement("div"); box.id = "mitra";
  box.innerHTML = `<div id="mitra-panel" hidden><div id="mitra-msgs" aria-live="polite"></div>
    <div id="mitra-disc" class="mitra-disc"></div>
    <div class="mitra-row"><textarea id="mitra-in" rows="2"></textarea>
    <div class="mitra-btns"><button type="button" id="mitra-mic" title="Speak">🎤</button><label title="Attach photo or .txt" class="mitra-attach">📎<input type="file" id="mitra-file" accept="image/*,.txt" hidden></label><button type="button" id="mitra-send" class="btn btn-primary">➤</button></div></div></div>
    <button type="button" id="mitra-open" class="btn btn-primary">🤖 <span>Ask Nyaya Mitra</span></button>`;
  document.body.appendChild(box);
  const $ = (id) => document.getElementById(id);
  const say = (who, node) => { const m = document.createElement("div"); m.className = "mm " + who; typeof node === "string" ? (m.textContent = node) : m.appendChild(node); $("mitra-msgs").appendChild(m); $("mitra-msgs").scrollTop = 1e6; return m; };
  // Find a lawyer the person named, e.g. "I need to speak to Priya Sharma".
  async function namedLawyers(txt) {
    const words = new Set(txt.toLowerCase().split(/[^\p{L}]+/u));
    const res = await fetch(API_ORIGIN + "/api/lawyers");
    if (!res.ok) throw new Error("Server error");
    const scored = (await res.json()).map((l) => ({ l, n: l.name.toLowerCase().replace(/^adv\.?\s*/, "").split(/\s+/).filter((w) => w.length > 2 && words.has(w)).length }));
    const best = Math.max(0, ...scored.map((x) => x.n));
    return best ? scored.filter((x) => x.n === best).map((x) => x.l).slice(0, 3) : [];
  }
  async function lawyerCard(lw) {
    const wrap = document.createElement("div");
    const add = (tag, text) => { const n = document.createElement(tag); n.textContent = text; wrap.appendChild(n); return n; };
    add("strong", lw.name);
    add("p", `${lw.specialization}, ${lw.city}. ${lw.experience} years. Fee ₹${lw.fee}. Languages: ${lw.languages.join(", ")}. ${lw.verified ? "Verified" : "Not yet verified"}.`);
    let chat = null;
    const token = typeof Auth !== "undefined" && Auth.getToken();
    if (token && Auth.getUser().role === "client") {
      const res = await fetch(API_ORIGIN + "/api/appointments/mine", { headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) chat = (await res.json()).find((a) => a.lawyer_id === lw.id && a.status === "Confirmed");
    }
    if (!chat) add("p", token ? "Chat opens after this lawyer accepts your appointment." : "Log in as a client and book an appointment to chat.");
    const link = add("a", chat ? "Open chat" : "View and book");
    link.className = "btn btn-primary";
    link.href = chat ? `messages.html?appointment=${chat.id}` : `lawyer-profile.html?id=${lw.id}`;
    say("bot", wrap);
  }
  async function reply(txt) {
    try {
      const found = await namedLawyers(txt);
      if (found.length) { for (const lw of found) await lawyerCard(lw); return; }
    } catch (err) {
      say("bot", "I could not reach the server to look up lawyers. Please try again in a minute.");
    }
    const r = detect(txt);
    if (!r.length) return say("bot", L("none"));
    const wrap = document.createElement("div");
    const h = document.createElement("strong"); h.textContent = `${L("found")}: ${catName(r[0])}`; wrap.appendChild(h);
    const p = document.createElement("p"); p.textContent = GUIDE[r[0]]; wrap.appendChild(p);
    const a = document.createElement("a"); a.className = "btn btn-primary"; a.textContent = L("show");
    a.href = "lawyers.html?specialization=" + encodeURIComponent(r[0]); wrap.appendChild(a);
    if (r[1]) { const o = document.createElement("p"); o.className = "mitra-alt"; o.textContent = "+ " + catName(r[1]); wrap.appendChild(o); }
    say("bot", wrap);
  }
  function openMitra() { $("mitra-panel").hidden = false; if (!$("mitra-msgs").children.length) say("bot", L("hello")); $("mitra-in").focus(); }
  window.openMitra = openMitra;
  $("mitra-open").onclick = () => ($("mitra-panel").hidden ? openMitra() : ($("mitra-panel").hidden = true));
  function send() { const v = $("mitra-in").value.trim(); if (!v) return; $("mitra-in").value = ""; say("me", v); reply(v); }
  $("mitra-send").onclick = send;
  $("mitra-in").onkeydown = (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } };
  const OCR = { en: "eng", hi: "hin", kn: "kan", ta: "tam", te: "tel" };
  const loadOCR = () => window.Tesseract ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js"; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  $("mitra-file").onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return; say("me", "📎 " + f.name); const wait = say("bot", L("read")); let txt = "";
    try {
      if (f.type.startsWith("text") || /\.txt$/i.test(f.name)) txt = await f.text();
      else if (f.type.startsWith("image")) { await loadOCR(); txt = (await Tesseract.recognize(f, OCR[lang] + "+eng")).data.text; }
    } catch (x) { /* falls through to "none" */ }
    wait.remove(); reply(txt); e.target.value = "";
  };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) $("mitra-mic").hidden = true;
  else $("mitra-mic").onclick = () => { const r = new SR(); r.lang = { en: "en-IN", hi: "hi-IN", kn: "kn-IN", ta: "ta-IN", te: "te-IN" }[lang]; r.onresult = (e) => { $("mitra-in").value += " " + e.results[0][0].transcript; }; r.start(); };

  // Button on the Find a Lawyer page
  const ph = document.querySelector(".page-head .container");
  if (ph && /lawyers\.html$/.test(location.pathname)) {
    const b = document.createElement("button"); b.type = "button"; b.className = "btn btn-outline"; b.style.marginTop = "12px";
    b.textContent = "Not sure which lawyer you need? Ask Nyaya Mitra"; b.onclick = openMitra; ph.appendChild(b);
  }
  applyLang(); obs.observe(document.body, { childList: true, subtree: true });
})();
