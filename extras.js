// Nyaya Setu extras: languages, document AI, voice input, client-lawyer chat
const $ = id => document.getElementById(id);
let lang = localStorage.ns_lang || 'en';
const SPECS = ['Criminal Law','Family Law','Property Law','Civil Law','Cyber Law','Consumer Law','Labour Law','Corporate Law'];
// Sample lawyers (demo data) so every category has someone
mockLawyers.push(
 {id:'LW-105',name:'Adv. Lakshmi Gowda',spec:'Property Law',exp:11,success:89,budget:'₹5,000 - ₹20,000',location:'Mysuru',verified:true},
 {id:'LW-106',name:'Adv. Anita Desai',spec:'Property Law',exp:16,success:92,budget:'₹8,000 - ₹30,000',location:'Bangalore',verified:true},
 {id:'LW-107',name:'Adv. Ravi Naik',spec:'Labour Law',exp:9,success:85,budget:'₹3,000 - ₹12,000',location:'Hubballi',verified:true},
 {id:'LW-108',name:'Adv. Priya Nair',spec:'Consumer Law',exp:6,success:90,budget:'₹2,000 - ₹8,000',location:'Mysuru',verified:true},
 {id:'LW-109',name:'Adv. Mohan Das',spec:'Corporate Law',exp:20,success:90,budget:'₹20,000 - ₹80,000',location:'Bangalore',verified:true});
$('lawyer-type-filter').innerHTML = '<option value="" disabled selected>Select Category...</option>' + SPECS.map(s=>`<option>${s}</option>`).join('') + '<option value="All">Show All</option>';

// ---------- Languages ----------
const I18N = {
 hi:{home:'होम',login:'लॉगिन / साइन अप',start:'शुरू करें',hero:'सत्यापित वकीलों से तुरंत जुड़ें, AI से कानूनी जानकारी पाएँ और अपना मामला पारदर्शिता से दर्ज करें।',ai_title:'AI कानूनी सहायक',ai_sub:'अपनी समस्या बताएँ या कागज़ की फोटो डालें। हम बताएँगे कि कौन सा मामला है और किस वकील से मिलें।',ph:'अपनी समस्या अपने शब्दों में लिखें…',upload:'कानूनी कागज़ की फोटो डालें',analyze:'मामला जाँचें',findl:'उपयुक्त वकील खोजें',overview:'मुख्य पृष्ठ',cases:'मेरे मामले',info:'जानकारी',speak:'बोलकर लिखें',chat:'संदेश',det:'पहचाना गया'},
 kn:{home:'ಮುಖಪುಟ',login:'ಲಾಗಿನ್ / ಸೈನ್ ಅಪ್',start:'ಪ್ರಾರಂಭಿಸಿ',hero:'ಪರಿಶೀಲಿತ ವಕೀಲರೊಂದಿಗೆ ತಕ್ಷಣ ಸಂಪರ್ಕಿಸಿ, AI ಮೂಲಕ ಕಾನೂನು ಮಾಹಿತಿ ಪಡೆಯಿರಿ ಮತ್ತು ನಿಮ್ಮ ಪ್ರಕರಣವನ್ನು ಪಾರದರ್ಶಕವಾಗಿ ದಾಖಲಿಸಿ.',ai_title:'AI ಕಾನೂನು ಸಹಾಯಕ',ai_sub:'ನಿಮ್ಮ ಸಮಸ್ಯೆ ತಿಳಿಸಿ ಅಥವಾ ದಾಖಲೆಯ ಫೋಟೋ ಹಾಕಿ. ಇದು ಯಾವ ಪ್ರಕರಣ ಮತ್ತು ಯಾವ ವಕೀಲರನ್ನು ಭೇಟಿಯಾಗಬೇಕು ಎಂದು ಹೇಳುತ್ತೇವೆ.',ph:'ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ನಿಮ್ಮ ಮಾತಿನಲ್ಲಿ ಬರೆಯಿರಿ…',upload:'ಕಾನೂನು ದಾಖಲೆಯ ಫೋಟೋ ಹಾಕಿ',analyze:'ಪ್ರಕರಣ ವಿಶ್ಲೇಷಿಸಿ',findl:'ಸೂಕ್ತ ವಕೀಲರನ್ನು ಹುಡುಕಿ',overview:'ಮುಖ್ಯ ಪುಟ',cases:'ನನ್ನ ಪ್ರಕರಣಗಳು',info:'ಮಾಹಿತಿ',speak:'ಮಾತನಾಡಿ ಬರೆಯಿರಿ',chat:'ಸಂದೇಶಗಳು',det:'ಪತ್ತೆಯಾಗಿದೆ'},
 ta:{home:'முகப்பு',login:'உள்நுழை / பதிவு',start:'தொடங்குங்கள்',hero:'சரிபார்க்கப்பட்ட வழக்கறிஞர்களுடன் உடனே இணையுங்கள், AI மூலம் சட்டத் தகவல் பெறுங்கள், உங்கள் வழக்கை வெளிப்படையாகப் பதிவு செய்யுங்கள்.',ai_title:'AI சட்ட உதவியாளர்',ai_sub:'உங்கள் பிரச்சனையைச் சொல்லுங்கள் அல்லது ஆவணப் புகைப்படத்தை சேர்க்கவும். இது எந்த வழக்கு, எந்த வழக்கறிஞரை சந்திக்க வேண்டும் எனச் சொல்வோம்.',ph:'உங்கள் பிரச்சனையை உங்கள் வார்த்தைகளில் எழுதுங்கள்…',upload:'சட்ட ஆவணப் புகைப்படத்தை சேர்க்கவும்',analyze:'வழக்கை ஆராய்',findl:'பொருத்தமான வழக்கறிஞரைத் தேடுங்கள்',overview:'முதன்மை',cases:'என் வழக்குகள்',info:'தகவல்',speak:'பேசி எழுதுங்கள்',chat:'செய்திகள்',det:'கண்டறியப்பட்டது'},
 te:{home:'హోమ్',login:'లాగిన్ / సైన్ అప్',start:'ప్రారంభించండి',hero:'ధృవీకరించిన న్యాయవాదులతో వెంటనే కలవండి, AI ద్వారా న్యాయ సమాచారం పొందండి, మీ కేసును పారదర్శకంగా నమోదు చేయండి.',ai_title:'AI న్యాయ సహాయకుడు',ai_sub:'మీ సమస్య చెప్పండి లేదా పత్రం ఫోటో ఇవ్వండి. ఇది ఏ కేసో, ఏ న్యాయవాదిని కలవాలో చెబుతాము.',ph:'మీ సమస్యను మీ మాటల్లో రాయండి…',upload:'న్యాయ పత్రం ఫోటో ఇవ్వండి',analyze:'కేసును విశ్లేషించు',findl:'సరైన న్యాయవాదిని వెతకండి',overview:'ముఖ్య పేజీ',cases:'నా కేసులు',info:'సమాచారం',speak:'మాట్లాడి రాయండి',chat:'సందేశాలు',det:'గుర్తించబడింది'}};
const t = (k, d) => (I18N[lang] && I18N[lang][k]) || d;
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(e => { e.dataset.en = e.dataset.en || e.textContent; e.textContent = t(e.dataset.i18n, e.dataset.en); });
  document.querySelectorAll('[data-i18n-ph]').forEach(e => { e.dataset.en = e.dataset.en || e.placeholder; e.placeholder = t(e.dataset.i18nPh, e.dataset.en); });
}
$('lang-sel').value = lang;
$('lang-sel').onchange = e => { lang = e.target.value; localStorage.ns_lang = lang; applyLang(); };

// ---------- Document / text classifier (runs in the browser) ----------
const KW = {
 'Criminal Law':['fir','police','arrest','bail','theft','assault','murder','charge sheet','accused','पुलिस','जमानत','ಪೊಲೀಸ್','ಜಾಮೀನು','போலீஸ்','ஜாமீன்','పోలీసు','బెయిల్'],
 'Family Law':['divorce','marriage','custody','maintenance','alimony','dowry','talaq','husband','wife','तलाक','विवाह','पति','ವಿಚ್ಛೇದನ','ಮದುವೆ','விவாகரத்து','திருமணம்','విడాకులు','పెళ్లి'],
 'Property Law':['property','sale deed','land','plot','survey no','khata','patta','encumbrance','registration','title deed','landlord','tenant','rent','lease','deposit','जमीन','संपत्ति','मकान','ಜಮೀನು','ಆಸ್ತಿ','ಖಾತಾ','நிலம்','சொத்து','பட்டா','భూమి','ఆస్తి','పట్టా'],
 'Civil Law':['injunction','recovery','suit','damages','summons','decree','defamation','money owed','loan','कर्ज','ಸಾಲ','கடன்','అప్పు'],
 'Cyber Law':['online fraud','hacked','upi','phishing','cyber','otp','scam','social media','साइबर','धोखाधड़ी','ಸೈಬರ್','சைபர்','సైబర్'],
 'Consumer Law':['refund','warranty','defective','consumer','invoice','delivery','insurance claim','उपभोक्ता','ಗ್ರಾಹಕ','நுகர்வோர்','వినియోగదారు'],
 'Labour Law':['salary','employer','termination','provident fund','gratuity','wages','appointment letter','dismissed','layoff','वेतन','नौकरी','ಸಂಬಳ','ಕೆಲಸ','சம்பளம்','வேலை','జీతం','ఉద్యోగం'],
 'Corporate Law':['company','gst','partnership','shareholder','incorporation','trademark','llp','business','कंपनी','व्यापार','ವ್ಯಾಪಾರ','வணிகம்','వ్యాపారం']};
const GUIDE = {
 'Criminal Law':'Do not sign blank papers. Note the FIR number and speak to a lawyer before giving a written statement.',
 'Family Law':'Keep communication calm and in writing. Ask a lawyer about mediation, maintenance and custody rights.',
 'Property Law':'Do not pay in full before title is checked. Keep the sale deed, khata/patta and encumbrance certificate ready.',
 'Civil Law':'Send a written notice first and keep proof of every payment or promise.',
 'Cyber Law':'Call 1930 (cyber fraud helpline) quickly, report at cybercrime.gov.in and inform your bank at once.',
 'Consumer Law':'Complain to the seller in writing, then file on the e-Daakhil consumer portal. Keep the invoice and photos.',
 'Labour Law':'Ask for the termination reason in writing. Unpaid wages or PF can be taken to the labour office.',
 'Corporate Law':'Get contracts reviewed before signing and keep registration and GST papers in order.'};
function detect(txt) {
  txt = (txt || '').toLowerCase();
  const s = SPECS.map(k => ({ spec: k, n: KW[k].filter(w => txt.includes(w)).length })).filter(x => x.n);
  const tot = s.reduce((a, x) => a + x.n, 0);
  return s.sort((a, b) => b.n - a.n).map(x => ({ spec: x.spec, p: Math.round(x.n / tot * 100) }));
}
const best = s => mockLawyers.filter(l => l.spec === s).sort((a, b) => b.exp - a.exp).slice(0, 3);
function advice(txt) {
  const r = detect(txt);
  if (!r.length) return 'Please tell me a little more about your problem.\nकृपया अपनी समस्या थोड़ा विस्तार से बताएँ।';
  const s = r[0].spec;
  return `${t('det','Detected')}: ${s}\n\n${GUIDE[s]}\n\n⚖ ` + best(s).map(l => `${l.name} (${l.exp} yrs, ${l.location})`).join(', ');
}

// Improve "Analyze Case": detect category in any language and open matching lawyers
const _analyze = analyzeIssue;
window.analyzeIssue = e => {
  _analyze(e);
  const r = detect($('ai-issue-desc').value);
  setTimeout(() => {
    if (!r.length) return;
    if ($('rep-type').innerText.startsWith('Undetermined')) $('rep-type').innerText = r[0].spec;
    $('lawyer-recs').classList.remove('hidden');
    $('lawyer-type-filter').value = r[0].spec;
    filterLawyers();
  }, 1700);
};

// Upload a photo (OCR) or .txt of any legal paper -> read it -> categorize
const OCR = { en: 'eng', hi: 'hin', kn: 'kan', ta: 'tam', te: 'tel' };
const loadOCR = () => window.Tesseract ? Promise.resolve() : new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
$('ai-docs').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return; const st = $('doc-status'); let txt = '';
  st.textContent = '⏳ Reading document…';
  try {
    if (f.type.startsWith('text') || /\.txt$/i.test(f.name)) txt = await f.text();
    else if (f.type.startsWith('image')) { await loadOCR(); txt = (await Tesseract.recognize(f, OCR[lang] + '+eng')).data.text; }
    else { st.textContent = 'Please upload a photo (JPG/PNG) or a .txt file.'; return; }
  } catch (x) { st.textContent = 'Could not read the file. Please type your problem instead.'; return; }
  const ta = $('ai-issue-desc'); ta.value = (ta.value + ' ' + txt).trim().slice(0, 3000);
  const r = detect(txt);
  st.textContent = r.length ? `✔ ${t('det','Detected')}: ${r[0].spec} (${r[0].p}%)` : 'Could not recognise the document type. Please describe the problem.';
});

// Voice typing for people who find typing hard
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SR) $('mic').hidden = true;
else $('mic').onclick = () => {
  const r = new SR(); r.lang = { en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN', ta: 'ta-IN', te: 'te-IN' }[lang];
  r.onresult = e => { $('ai-issue-desc').value += ' ' + e.results[0][0].transcript; }; r.start();
};

// ---------- Chat: client <-> lawyer (+ Nyaya Mitra helper) ----------
async function api(path, opt) { try { const r = await fetch(API + path, opt); if (!r.ok) throw 0; return await r.json(); } catch { return null; } }
const lget = k => JSON.parse(localStorage[k] || '[]');
async function getMsgs(th) {
  const r = th === 'mitra' ? null : await api('/api/messages?thread=' + encodeURIComponent(th));
  return r || lget('ns_m_' + th);
}
async function putMsg(th, sender, text) {
  const m = { thread: th, sender, text };
  const ok = th !== 'mitra' && await api('/api/messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(m) });
  if (ok) return;
  localStorage['ns_m_' + th] = JSON.stringify([...lget('ns_m_' + th), m]);  // offline / demo mode
  const ts = lget('ns_threads'); if (!ts.includes(th)) localStorage.ns_threads = JSON.stringify([...ts, th]);
  if (th !== 'mitra' && sender === 'citizen') setTimeout(async () => { await putMsg(th, 'lawyer', 'Thank you for your message. I will review it and reply shortly. (demo auto-reply)'); draw(); }, 1500);
}
const W = document.createElement('div'); W.id = 'chatw'; W.className = 'hidden';
W.innerHTML = '<div id="chatp" class="hidden"><select id="chatth"></select><div id="chatm"></div><div id="chatrow"><input id="chati" placeholder="…"><button class="btn btn-outline btn-small" id="chatbot" title="Ask Nyaya Mitra">🤖</button><button class="btn btn-primary btn-small" id="chats">➤</button></div></div><button id="chatb" class="btn btn-primary">💬 <span data-i18n="chat">Messages</span></button>';
document.body.appendChild(W); applyLang();
const label = th => th === 'mitra' ? '🤖 Nyaya Mitra' : '⚖ ' + th.split('__').filter(x => x !== currentUser.id).map(id => (mockLawyers.find(l => l.id === id) || { name: id }).name).join('');
async function threads() {
  const r = await api('/api/threads?user_id=' + encodeURIComponent(currentUser.id));
  const all = ['mitra', ...new Set([...(r || []), ...lget('ns_threads').filter(x => x.includes(currentUser.id))])];
  const cur = $('chatth').value || 'mitra';
  $('chatth').innerHTML = all.map(x => `<option value="${x}">${label(x)}</option>`).join(''); $('chatth').value = all.includes(cur) ? cur : 'mitra';
}
async function draw() {
  if (!currentUser || $('chatp').classList.contains('hidden')) return;
  const th = $('chatth').value || 'mitra'; const ms = await getMsgs(th);
  if (th === 'mitra' && !ms.length) ms.push({ sender: 'bot', text: 'Namaste! I am Nyaya Mitra. Tell me your problem in your own words (any language) and I will suggest the type of lawyer you need.' });
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  $('chatm').innerHTML = ms.map(m => `<div class="cm ${m.sender === 'bot' ? 'bot' : m.sender === currentUser.role ? 'me' : ''}">${esc(m.text)}</div>`).join('');
  $('chatm').scrollTop = 1e6;
}
async function sendChat(botOnly) {
  const th = $('chatth').value || 'mitra'; const v = $('chati').value.trim(); $('chati').value = '';
  if (botOnly) { const all = (await getMsgs(th)).filter(m => m.sender === 'citizen').map(m => m.text).join(' '); await putMsg(th, 'bot', advice(all)); }
  else if (v) { await putMsg(th, th === 'mitra' ? currentUser.role : currentUser.role, v); if (th === 'mitra') await putMsg('mitra', 'bot', advice(v)); }
  draw();
}
async function openChat(th) { $('chatp').classList.remove('hidden'); await threads(); if (th) $('chatth').value = th; draw(); }
$('chatb').onclick = () => $('chatp').classList.contains('hidden') ? openChat() : $('chatp').classList.add('hidden');
$('chats').onclick = () => sendChat(false); $('chatbot').onclick = () => sendChat(true);
$('chati').onkeydown = e => { if (e.key === 'Enter') sendChat(false); }; $('chatth').onchange = draw;
setInterval(() => { W.classList.toggle('hidden', !currentUser); draw(); }, 3000);
setInterval(() => W.classList.toggle('hidden', !currentUser), 700);

// Booking a lawyer also opens a chat thread with them
let picked = null; const _ob = openBookingModal, _sb = submitBooking;
window.openBookingModal = (n, s) => { picked = mockLawyers.find(l => l.name === n); _ob(n, s); };
window.submitBooking = async e => {
  const msg = document.querySelector('#booking-modal textarea').value; _sb(e);
  if (picked && currentUser) { const th = currentUser.id + '__' + picked.id; await putMsg(th, currentUser.role, '📅 ' + msg); openChat(th); }
};
