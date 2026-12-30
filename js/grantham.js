/* ==========================================================================
 * PanchTattva — Pan-India Devotional Grantham Reader & Digital Japa Mala
 * Phase A (v1.3.113):
 *   - Single-source lazy loader for ./data/grantham/<deityId>.json
 *   - Zero-dependency offline Indic script converter (TE / SA / KN / TA / ML / EN)
 *   - Full-screen serene reader modal (Cosmic / Sepia / Daylight, Wake Lock,
 *     verse jump chips, meanings toggle, bookmarks & last-read memory)
 *   - Built-in 108-bead Digital Japa Mala (haptic + temple bell + Om drone + streak)
 *   - Today's Recommended Devotional Path (weekday + live tithi aware)
 * ========================================================================== */
(function () {
  'use strict';

  const STORAGE_SCRIPT = 'pt_grantham_script';
  const STORAGE_THEME = 'pt_grantham_theme';
  const STORAGE_FONT = 'pt_grantham_font';
  const STORAGE_MEANING = 'pt_grantham_meaning';
  const STORAGE_BOOKMARKS = 'pt_grantham_bookmarks';
  const STORAGE_LAST_READ = 'pt_grantham_last_read';
  const STORAGE_JAPA = 'pt_japa_stats_v1';
  const STORAGE_ARCHANA = 'pt_grantham_archana_v1';

  const SCRIPT_OPTIONS = [
    { id: 'te', label: 'తెలుగు', short: 'TE' },
    { id: 'sa', label: 'देवनागरी', short: 'SA' },
    { id: 'en', label: 'English', short: 'EN' },
    { id: 'kn', label: 'ಕನ್ನಡ', short: 'KN' },
    { id: 'ta', label: 'தமிழ்', short: 'TA' },
    { id: 'ml', label: 'മലയാളം', short: 'ML' }
  ];

  const DEITY_ICONS = {
    venkateswara: './assets/icons/deity-vishnu.svg',
    narasimha: './assets/icons/deity-narasimha.svg',
    rama: './assets/icons/deity-rama.svg',
    krishna: './assets/icons/deity-krishna.svg',
    shiva: './assets/icons/deity-shiva.svg',
    kanaka_durga_lalitha: './assets/icons/deity-durga.svg',
    mahalakshmi_padmavathi: './assets/icons/deity-lakshmi.svg',
    saraswati: './assets/icons/deity-saraswati.svg',
    grama_devatas: './assets/icons/deity-gramadevata.svg',
    ganesha: './assets/icons/deity-ganesha.svg',
    subramanya: './assets/icons/deity-subrahmanya.svg',
    ayyappa: './assets/icons/deity-ayyappa.svg',
    hanuman: './assets/icons/deity-hanuman.svg',
    navagrahas: './assets/icons/deity-surya.svg',
    raghavendra_datta: './assets/icons/deity-dattatreya.svg',
    sai_baba: './assets/icons/deity-saibaba.svg',
    sacred_rivers_tulasi: './assets/icons/deity-rivers-tulasi.svg'
  };

  window.PT_DEITY_CATALOG = [
    { id: 'venkateswara', nameEn: 'Venkateswara & Vishnu', nameTe: 'శ్రీ వేంకటేశ్వర & విష్ణువు', emoji: '🪷' },
    { id: 'hanuman', nameEn: 'Sri Anjaneya (Hanuman)', nameTe: 'శ్రీ ఆంజనేయ స్వామి (హనుమంతుడు)', emoji: '🙏' },
    { id: 'shiva', nameEn: 'Lord Shiva & Mallikarjuna', nameTe: 'శ్రీ పరమశివుడు & మల్లికార్జున స్వామి', emoji: '🔱' },
    { id: 'ganesha', nameEn: 'Lord Ganesha (Vinayaka)', nameTe: 'శ్రీ మహాగణపతి (వినాయకుడు)', emoji: '🪔' },
    { id: 'rama', nameEn: 'Sri Kodanda Rama', nameTe: 'శ్రీ సీతారామచంద్ర స్వామి', emoji: '🏹' },
    { id: 'krishna', nameEn: 'Sri Krishna & Guruvayurappan', nameTe: 'శ్రీ కృష్ణుడు & గురువాయూరప్పన్', emoji: '🦚' },
    { id: 'narasimha', nameEn: 'Sri Lakshmi Narasimha', nameTe: 'శ్రీ లక్ష్మీ నృసింహ స్వామి', emoji: '🦁' },
    { id: 'kanaka_durga_lalitha', nameEn: 'Kanaka Durga & Lalitha', nameTe: 'శ్రీ కనకదుర్గ & లలితా దేవి', emoji: '🌺' },
    { id: 'mahalakshmi_padmavathi', nameEn: 'Mahalakshmi & Padmavathi', nameTe: 'శ్రీ మహాలక్ష్మి & పద్మావతి అమ్మవారు', emoji: '🪷' },
    { id: 'saraswati', nameEn: 'Sri Gnana Saraswati', nameTe: 'శ్రీ జ్ఞాన సరస్వతి దేవి', emoji: '📖' },
    { id: 'subramanya', nameEn: 'Subramanya / Murugan', nameTe: 'శ్రీ సుబ్రహ్మణ్య స్వామి (మురుగన్)', emoji: '🦚' },
    { id: 'ayyappa', nameEn: 'Sri Ayyappa Swamy', nameTe: 'శ్రీ అయ్యప్ప స్వామి (ధర్మశాస్తా)', emoji: '🏔️' },
    { id: 'navagrahas', nameEn: 'All 9 Navagrahas', nameTe: 'నవగ్రహాలు (సూర్యుడు నుండి కేతువు వరకు)', emoji: '🪐' },
    { id: 'raghavendra_datta', nameEn: 'Raghavendra & Dattatreya', nameTe: 'శ్రీ రాఘవేంద్ర & దత్తాత్రేయ స్వామి', emoji: '🙏' },
    { id: 'sai_baba', nameEn: 'Shirdi Sai Baba', nameTe: 'శిరిడీ సాయిబాబా', emoji: '🪔' },
    { id: 'grama_devatas', nameEn: 'Grama Devatas & Sammakka', nameTe: 'తెలంగాణ-ఆంధ్ర గ్రామదేవతలు & సమ్మక్క-సారక్క', emoji: '🪔' },
    { id: 'sacred_rivers_tulasi', nameEn: 'Sacred Rivers, Tulasi & Govu', nameTe: 'పుణ్యనదులు, తులసీమాత & గోమాత', emoji: '🌊' }
  ];

  // Runtime state
  let _deityCache = {}; // deityId -> full JSON
  let _localLoaded = {}; // deityId -> true once bundled ./data/grantham/<id>.json resolved
  let _deityInFlight = {};
  let _allLoaded = false;
  let _selectedDeityId = 'venkateswara';
  let _selectedCat = 'ALL';
  let _activeScript = loadStr(STORAGE_SCRIPT, '');
  let _readerTheme = loadStr(STORAGE_THEME, 'cosmic'); // cosmic | sepia | daylight
  let _readerFontScale = loadInt(STORAGE_FONT, 1, -1, 4);
  let _showMeanings = loadStr(STORAGE_MEANING, '1') !== '0';
  let _bookmarks = loadJson(STORAGE_BOOKMARKS, []);
  let _lastRead = loadJson(STORAGE_LAST_READ, null);
  let _readerState = null; // { deityId, itemIdx, chunk }
  let _wakeLock = null;
  let _wakeWanted = false;

  // Japa Mala state
  let _japaPresets = [
    { label: 'Om Namo Venkatesaya', te: 'ఓం నమో వేంకటేశాయ', sa: 'ॐ नमो वेंकटेशाय' },
    { label: 'Om Sri Hanumate Namah', te: 'ఓం శ్రీ హనుమతే నమః', sa: 'ॐ श्री हनुमते नमः' },
    { label: 'Om Namah Shivaya', te: 'ఓం నమః శివాయ', sa: 'ॐ नमः शिवाय' },
    { label: 'Sri Rama Jayam', te: 'శ్రీ రామ జయం', sa: 'श्री राम जयम्' },
    { label: 'Om Gam Ganapataye Namah', te: 'ఓం గం గణపతయే నమః', sa: 'ॐ गं गणपतये नमः' },
    { label: 'Hare Krishna Maha Mantra', te: 'హరే కృష్ణ హరే కృష్ణ కృష్ణ కృష్ణ హరే హరే', sa: 'हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे' },
    { label: 'Om Shreem Mahalakshmyai Namah', te: 'ఓం శ్రీం మహాలక్ష్మ్యై నమః', sa: 'ॐ श्रीं महालक्ष्म्यै नमः' },
    { label: 'Gayatri Mantra', te: 'ఓం భూర్భువస్సువః తత్సవితుర్వరేణ్యం...', sa: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं...' },
    { label: 'Om Sai Ram', te: 'ఓం సాయి రామ్', sa: 'ॐ साईं राम' }
  ];
  let _japaCount = 0;
  let _japaTarget = 108;
  let _japaActiveText = _japaPresets[0].label;
  let _japaBellOn = true;
  let _droneNodes = null;
  let _audioCtx = null;

  function loadStr(k, fallback) {
    try { const v = localStorage.getItem(k); return v === null ? fallback : v; } catch (e) { return fallback; }
  }
  function saveStr(k, v) {
    try { localStorage.setItem(k, String(v)); } catch (e) {}
  }
  function loadInt(k, fallback, min, max) {
    const n = parseInt(loadStr(k, String(fallback)), 10);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
  }
  function loadJson(k, fallback) {
    try { const raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function saveJson(k, val) {
    try { localStorage.setItem(k, JSON.stringify(val)); } catch (e) {}
  }
  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function getActiveScript() {
    if (_activeScript && SCRIPT_OPTIONS.some(s => s.id === _activeScript)) return _activeScript;
    return (typeof currentLang !== 'undefined' && currentLang === 'te') ? 'te' : 'te';
  }
  function isAppTelugu() {
    return typeof currentLang !== 'undefined' && currentLang === 'te';
  }

  /* =========================================================================
   * 1. ZERO-DEPENDENCY OFFLINE INDIC SCRIPT CONVERTER
   *    Handles Devanagari (0x0900) <-> Telugu (0x0C00) <-> Kannada (0x0C80)
   *    <-> Malayalam (0x0D00) <-> Tamil (0x0B80) <-> IAST-style Latin (en)
   * ========================================================================= */
  const SCRIPT_BASES = { sa: 0x0900, ta: 0x0B80, te: 0x0C00, kn: 0x0C80, ml: 0x0D00 };

  // Tamil phonetic folding for offsets not present in Tamil Unicode block
  const TA_OFFSET_FALLBACK = {
    0x01: 0x02, // chandrabindu -> anusvara
    0x0B: 0x05, // vocalic R -> a
    0x0D: 0x0F, 0x11: 0x13, // candra e/o
    0x16: 0x15, 0x17: 0x15, 0x18: 0x15, // kha/ga/gha -> ka
    0x1B: 0x1A, 0x1D: 0x1A, // cha/jha -> ca/ja
    0x20: 0x1F, 0x21: 0x1F, 0x22: 0x1F, // TTa/DDa/DDha -> Ta
    0x25: 0x24, 0x26: 0x24, 0x27: 0x24, // tha/da/dha -> ta
    0x2B: 0x2A, 0x2C: 0x2A, 0x2D: 0x2A, // pha/ba/bha -> pa
    0x36: 0x38, // sha -> sa (keep 0x37 Sha, 0x38 sa)
    0x3D: -1, // avagraha omitted
    0x43: 0x41, 0x44: 0x42, // vocalic R matras -> u/uu
    0x45: 0x46, 0x49: 0x4A,
    0x02: 0x2E // anusvara roughly 'm' (handled cleanly below with virama)
  };
  const LATIN_VOWELS = {
    0x05:'a', 0x06:'aa', 0x07:'i', 0x08:'ee', 0x09:'u', 0x0A:'oo', 0x0B:'ri', 0x0C:'li',
    0x0D:'e', 0x0E:'e', 0x0F:'e', 0x10:'ai', 0x11:'o', 0x12:'o', 0x13:'o', 0x14:'au'
  };
  const LATIN_MATRAS = {
    0x3E:'aa', 0x3F:'i', 0x40:'ee', 0x41:'u', 0x42:'oo', 0x43:'ri', 0x44:'ri',
    0x45:'e', 0x46:'e', 0x47:'e', 0x48:'ai', 0x49:'o', 0x4A:'o', 0x4B:'o', 0x4C:'au'
  };
  const LATIN_CONS = {
    0x15:'k', 0x16:'kh', 0x17:'g', 0x18:'gh', 0x19:'ng',
    0x1A:'ch', 0x1B:'chh', 0x1C:'j', 0x1D:'jh', 0x1E:'ny',
    0x1F:'t', 0x20:'th', 0x21:'d', 0x22:'dh', 0x23:'n',
    0x24:'t', 0x25:'th', 0x26:'d', 0x27:'dh', 0x28:'n', 0x29:'n',
    0x2A:'p', 0x2B:'ph', 0x2C:'b', 0x2D:'bh', 0x2E:'m',
    0x2F:'y', 0x30:'r', 0x31:'r', 0x32:'l', 0x33:'l', 0x34:'zh',
    0x35:'v', 0x36:'sh', 0x37:'sh', 0x38:'s', 0x39:'h'
  };
  // Normalize short-e/o differences between Devanagari (long E=0x0F/0x47, O=0x13/0x4B)
  // and South Indic blocks (short E=0x0E/0x46, long EE=0x0F/0x47)
  function isConsonantOffset(off) { return off >= 0x15 && off <= 0x39; }
  function isMatraOffset(off) { return off >= 0x3E && off <= 0x4C; }

  function detectSourceBase(text) {
    for (let i = 0; i < text.length; i++) {
      const c = text.charCodeAt(i);
      if (c === 0x0964 || c === 0x0965) continue;
      if (c >= 0x0900 && c <= 0x097F) return 0x0900;
      if (c >= 0x0C00 && c <= 0x0C7F) return 0x0C00;
      if (c >= 0x0C80 && c <= 0x0CFF) return 0x0C80;
      if (c >= 0x0D00 && c <= 0x0D7F) return 0x0D00;
      if (c >= 0x0B80 && c <= 0x0BFF) return 0x0B80;
    }
    return 0;
  }

  function convertToLatin(text, srcBase) {
    let out = '';
    const n = text.length;
    for (let i = 0; i < n; i++) {
      const ch = text[i];
      const code = text.charCodeAt(i);
      if (ch === 'ॐ' || ch === 'ఓ' && text[i+1] === 'ం' && (i === 0 || /\s/.test(text[i-1]))) {
        if (ch === 'ॐ') { out += 'Om'; continue; }
      }
      if (code === 0x0964) { out += '|'; continue; }
      if (code === 0x0965) { out += '||'; continue; }
      if (code >= 0x0966 && code <= 0x096F) { out += String(code - 0x0966); continue; }
      if (code >= 0x0C66 && code <= 0x0C6F) { out += String(code - 0x0C66); continue; }
      if (code < srcBase || code > srcBase + 0x7F) { out += ch; continue; }
      const off = code - srcBase;
      if (off === 0x01 || off === 0x02) { out += 'm'; continue; }
      if (off === 0x03) { out += 'h'; continue; }
      if (off === 0x3D) { out += "'"; continue; }
      if (off === 0x4D) { continue; } // virama
      if (LATIN_VOWELS[off]) { out += LATIN_VOWELS[off]; continue; }
      if (isConsonantOffset(off)) {
        const cStr = LATIN_CONS[off] || '';
        const nextCode = i + 1 < n ? text.charCodeAt(i + 1) : -1;
        const nextOff = (nextCode >= srcBase && nextCode <= srcBase + 0x7F) ? nextCode - srcBase : -1;
        out += cStr;
        if (nextOff === 0x4D) {
          i++; // skip virama
        } else if (isMatraOffset(nextOff)) {
          out += LATIN_MATRAS[nextOff] || '';
          i++;
        } else {
          out += 'a';
        }
        continue;
      }
      if (isMatraOffset(off)) { out += LATIN_MATRAS[off] || ''; continue; }
    }
    return out;
  }

  window.ptTransliterateIndic = function (text, targetScript) {
    if (!text) return '';
    const srcBase = detectSourceBase(text);
    if (!srcBase) return text;
    if (targetScript === 'en') return convertToLatin(text, srcBase);
    const dstBase = SCRIPT_BASES[targetScript];
    if (!dstBase || dstBase === srcBase) return text;

    let out = '';
    const n = text.length;
    for (let i = 0; i < n; i++) {
      const ch = text[i];
      const code = text.charCodeAt(i);
      if (ch === 'ॐ') {
        out += targetScript === 'te' ? 'ఓం' : targetScript === 'kn' ? 'ಓಂ' : targetScript === 'ml' ? 'ഓം' : targetScript === 'ta' ? 'ஓம்' : 'ॐ';
        continue;
      }
      if (ch === 'ఓ' && text[i+1] === 'ం' && targetScript === 'sa') {
        out += 'ॐ'; i++; continue;
      }
      if (code === 0x0964) { out += targetScript === 'sa' ? '।' : '|'; continue; }
      if (code === 0x0965) { out += targetScript === 'sa' ? '॥' : '||'; continue; }
      if (code >= 0x0966 && code <= 0x096F) { out += String(code - 0x0966); continue; }
      if (code >= 0x0C66 && code <= 0x0C6F) { out += String(code - 0x0C66); continue; }
      if (code >= srcBase && code <= srcBase + 0x7F) {
        let off = code - srcBase;
        // Map common special codepoints cleanly
        if (off === 0x3D) { // avagraha
          if (targetScript === 'sa') { out += 'ऽ'; continue; }
          if (targetScript === 'te') { out += 'ఽ'; continue; }
          if (targetScript === 'kn') { out += 'ಽ'; continue; }
          if (targetScript === 'ml') { out += 'ഽ'; continue; }
          continue;
        }
        if (off === 0x50) { // OM sign in Devanagari
          out += targetScript === 'te' ? 'ఓం' : targetScript === 'kn' ? 'ಓಂ' : targetScript === 'ml' ? 'ഓം' : targetScript === 'ta' ? 'ஓம்' : 'ॐ';
          continue;
        }
        if (off === 0x01 && targetScript !== 'sa') off = 0x02; // chandrabindu -> anusvara
        if (targetScript === 'sa') {
          if (off === 0x0E) off = 0x0F;
          if (off === 0x12) off = 0x13;
          if (off === 0x46) off = 0x47;
          if (off === 0x4A) off = 0x4B;
        }
        if (targetScript === 'ta') {
          if (off === 0x02) {
            const nc = i + 1 < n ? text.charCodeAt(i + 1) - srcBase : -1;
            if (nc >= 0x15 && nc <= 0x19) out += 'ங்';
            else if (nc >= 0x1A && nc <= 0x1E) out += 'ஞ்';
            else if (nc >= 0x1F && nc <= 0x23) out += 'ண்';
            else if (nc >= 0x24 && nc <= 0x28) out += 'ந்';
            else out += 'ம்';
            continue;
          }
          if (off === 0x03) { out += 'ః'; continue; }
          if (Object.prototype.hasOwnProperty.call(TA_OFFSET_FALLBACK, off)) {
            const mapped = TA_OFFSET_FALLBACK[off];
            if (mapped < 0) continue;
            off = mapped;
          }
        }
        if (off === 0x02 && targetScript === 'ml') { out += 'ം'; continue; }
        if (off === 0x03 && targetScript === 'ml') { out += 'ഃ'; continue; }
        if (targetScript === 'ml' && off === 0x30 && i + 2 < n && text.charCodeAt(i + 1) - srcBase === 0x4D) {
          const nc = text.charCodeAt(i + 2) - srcBase;
          if (nc >= 0x15 && nc <= 0x39 && nc !== 0x30 && nc !== 0x2F) { out += 'ർ'; i++; continue; }
        }
        if (off === 0x33 && srcBase === 0x0C00 && targetScript === 'sa') { out += 'ळ'; continue; }
        if (off === 0x33 && targetScript === 'te') { out += 'ళ'; continue; }
        if (off === 0x33 && targetScript === 'kn') { out += 'ಳ'; continue; }
        if (off === 0x33 && targetScript === 'ml') { out += 'ള'; continue; }
        if (off === 0x33 && targetScript === 'ta') { out += 'ள'; continue; }
        if (off <= 0x4D) {
          out += String.fromCharCode(dstBase + off);
          continue;
        }
        continue;
      }
      out += ch;
    }
    return out;
  };

  function getEntryTextForScript(entry, script) {
    if (!entry) return '';
    if (script === 'sa' && entry.sa) return entry.sa;
    if (script === 'te' && entry.te) return entry.te;
    if (script === 'en' && entry.en) return entry.en;
    if (script === 'kn' && entry.kn) return entry.kn;
    if (script === 'ta' && entry.ta) return entry.ta;
    if (script === 'ml' && entry.ml) return entry.ml;
    // Prefer Devanagari as cleanest base for Indic conversion, else Telugu
    const src = entry.sa || entry.te || '';
    if (src) return window.ptTransliterateIndic(src, script);
    return entry.en || '';
  }

  /* =========================================================================
   * 2. SINGLE-SOURCE LAZY LOADER (./data/grantham/<deityId>.json)
   * ========================================================================= */
  function countCompleteWorks(d) {
    return (d && Array.isArray(d.items)) ? d.items.filter(x => x && x.complete).length : 0;
  }
  function countTotalVerses(d) {
    return (d && Array.isArray(d.items)) ? d.items.reduce((s, x) => s + ((x && x.entries) ? x.entries.length : 0), 0) : 0;
  }
  function shouldPreferCandidate(existing, candidate) {
    if (!candidate || !Array.isArray(candidate.items)) return false;
    if (!existing || !Array.isArray(existing.items)) return true;
    const exComplete = countCompleteWorks(existing);
    const caComplete = countCompleteWorks(candidate);
    if (caComplete !== exComplete) return caComplete > exComplete;
    return countTotalVerses(candidate) > countTotalVerses(existing);
  }

  window.ptLoadDeityGrantham = async function (deityId, forceRender) {
    if (_localLoaded[deityId] && _deityCache[deityId]) return _deityCache[deityId];
    if (_deityInFlight[deityId]) return _deityInFlight[deityId];
    const p = fetch(`./data/grantham/${deityId}.json`)
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.id && Array.isArray(data.items)) {
          _localLoaded[deityId] = true;
          const prev = _deityCache[deityId];
          if (!prev || !shouldPreferCandidate(data, prev)) {
            _deityCache[deityId] = data;
          }
          syncLegacyArray();
          if (forceRender) window.renderDeityMantrasTab();
        }
        return _deityCache[deityId] || data;
      })
      .catch(() => _deityCache[deityId] || null)
      .finally(() => { delete _deityInFlight[deityId]; });
    _deityInFlight[deityId] = p;
    return p;
  };

  async function loadAllDeitiesInBackground() {
    if (_allLoaded) return;
    _allLoaded = true;
    await Promise.all(window.PT_DEITY_CATALOG.map(d => window.ptLoadDeityGrantham(d.id, false)));
    if (document.getElementById('tab-mantras') && !document.getElementById('tab-mantras').classList.contains('hidden')) {
      window.renderDeityMantrasTab();
    }
  }

  function syncLegacyArray() {
    const arr = window.PT_DEITY_CATALOG.map(cat => _deityCache[cat.id] || { ...cat, items: [] });
    window.DEITY_MANTRAS_LIBRARY = arr;
  }

  // Safely merge remote Firebase updates WITHOUT ever blocking or downgrading bundled local texts
  window.ptMergeRemoteDeity = function (rd) {
    if (!rd || !rd.id || !Array.isArray(rd.items)) return;
    const applyIfBetter = (local) => {
      if (shouldPreferCandidate(local, rd)) {
        _deityCache[rd.id] = rd;
        syncLegacyArray();
        if (document.getElementById('tab-mantras') && !document.getElementById('tab-mantras').classList.contains('hidden')) {
          window.renderDeityMantrasTab();
        }
      }
    };
    if (_localLoaded[rd.id]) {
      applyIfBetter(_deityCache[rd.id]);
    } else {
      window.ptLoadDeityGrantham(rd.id, false).then(local => applyIfBetter(local));
    }
  };

  /* =========================================================================
   * 3. TODAY'S RECOMMENDED DEVOTIONAL PATH (Weekday + Tithi aware)
   * ========================================================================= */
  function getTodayRecommendation() {
    const now = new Date();
    const day = now.getDay(); // 0=Sun..6=Sat
    let tithiName = '';
    try {
      if (typeof getPanchangam === 'function') {
        const p = getPanchangam(now, 'Asia/Kolkata');
        if (p && p.tithi) tithiName = String(p.tithi);
      }
    } catch (e) {}

    if (/ekadashi|ఏకాదశి/i.test(tithiName)) {
      return { deityId: 'venkateswara', badge: 'Ekadashi Special', titleEn: 'Ekadashi — Sri Venkateswara Suprabhatham & Vishnu Stuti', titleTe: 'ఏకాదశి ప్రత్యేకం — శ్రీ వేంకటేశ్వర సుప్రభాతం' };
    }
    if (/trayodashi|త్రయోదశి/i.test(tithiName)) {
      return { deityId: 'shiva', badge: 'Pradosham Path', titleEn: 'Pradosham — Shiva Panchakshari & Lingashtakam', titleTe: 'ప్రదోషం — శివ పంచాక్షరి & లింగాష్టకం' };
    }
    if (/chaturthi|చవితి/i.test(tithiName)) {
      return { deityId: 'ganesha', badge: 'Chaturthi Path', titleEn: 'Chaturthi — Sankata Nashana Ganesha Stotram', titleTe: 'చవితి — సంకట నాశన గణేశ స్తోత్రం' };
    }
    const BY_DAY = [
      { deityId: 'navagrahas', badge: 'Sunday • Surya', titleEn: 'Sunday — Complete Aditya Hrudayam & Navagraha Stotrams', titleTe: 'ఆదివారం — సంపూర్ణ ఆదిత్య హృదయం & నవగ్రహ స్తోత్రాలు' },
      { deityId: 'shiva', badge: 'Monday • Shiva', titleEn: 'Monday — Shiva Tandava, Lingashtakam & Panchakshari', titleTe: 'సోమవారం — శివ తాండవం, లింగాష్టకం & పంచాక్షరి' },
      { deityId: 'hanuman', badge: 'Tuesday • Hanuman', titleEn: 'Tuesday — Complete Sri Hanuman Chalisa', titleTe: 'మంగళవారం — సంపూర్ణ హనుమాన్ చాలీసా' },
      { deityId: 'ganesha', badge: 'Wednesday • Ganesha', titleEn: 'Wednesday — Ganesha Pancharatnam & Sankata Nashana', titleTe: 'బుధవారం — గణేశ పంచరత్నం & సంకట నాశనం' },
      { deityId: 'raghavendra_datta', badge: 'Thursday • Guru', titleEn: 'Thursday — Guru Raghavendra, Datta & Sai Baba', titleTe: 'గురువారం — గురు రాఘవేంద్ర, దత్త & సాయిబాబా' },
      { deityId: 'mahalakshmi_padmavathi', badge: 'Friday • Devi', titleEn: 'Friday — Kanakadhara, Mahalakshmi & Aigiri Nandini', titleTe: 'శుక్రవారం — కనకధారా, మహాలక్ష్మి & మహిషాసుర మర్దిని' },
      { deityId: 'venkateswara', badge: 'Saturday • Srinivasa', titleEn: 'Saturday — Sri Venkateswara Suprabhatham & Hanuman Chalisa', titleTe: 'శనివారం — శ్రీ వేంకటేశ్వర సుప్రభాతం & హనుమాన్ చాలీసా' }
    ];
    return BY_DAY[day] || BY_DAY[6];
  }

  /* =========================================================================
   * 4. BOOKMARKS & PUBLIC FILTER ACTIONS
   * ========================================================================= */
  function bmKey(deityId, itemIdx) { return `${deityId}::${itemIdx}`; }
  function isBookmarked(deityId, itemIdx) { return _bookmarks.includes(bmKey(deityId, itemIdx)); }

  window.toggleGranthamBookmark = function (deityId, itemIdx, ev) {
    if (ev) ev.stopPropagation();
    const k = bmKey(deityId, itemIdx);
    if (_bookmarks.includes(k)) _bookmarks = _bookmarks.filter(x => x !== k);
    else _bookmarks.push(k);
    saveJson(STORAGE_BOOKMARKS, _bookmarks);
    if (_readerState && _readerState.deityId === deityId && _readerState.itemIdx === itemIdx) {
      updateReaderBookmarkBtn();
    }
    window.renderDeityMantrasTab();
  };

  window.setGranthamScript = function (scriptId) {
    if (!SCRIPT_OPTIONS.some(s => s.id === scriptId)) return;
    _activeScript = scriptId;
    saveStr(STORAGE_SCRIPT, scriptId);
    renderScriptPills();
    if (_readerState) renderReaderBody();
    window.renderDeityMantrasTab();
  };

  window.setReaderTheme = function (theme) {
    _readerTheme = theme;
    saveStr(STORAGE_THEME, theme);
    applyReaderTheme();
  };

  window.toggleReaderMeanings = function () {
    _showMeanings = !_showMeanings;
    saveStr(STORAGE_MEANING, _showMeanings ? '1' : '0');
    const btn = document.getElementById('grMeaningToggleBtn');
    if (btn) btn.classList.toggle('bg-amber-500', _showMeanings);
    if (btn) btn.classList.toggle('text-slate-950', _showMeanings);
    if (_readerState) renderReaderBody();
  };

  window.adjustMantraFontSize = function (delta) {
    _readerFontScale = Math.max(-1, Math.min(4, _readerFontScale + delta));
    saveStr(STORAGE_FONT, String(_readerFontScale));
    if (_readerState) renderReaderBody();
  };

  window.selectDeityGroup = function (deityId) {
    _selectedDeityId = deityId;
    if (_selectedCat === 'SAVED') _selectedCat = 'ALL';
    syncCatPills();
    window.renderDeityMantrasTab();
    if (!_localLoaded[deityId]) {
      window.ptLoadDeityGrantham(deityId, true);
    }
  };

  window.setMantraSubCategory = function (cat) {
    _selectedCat = cat;
    syncCatPills();
    if (cat === 'SAVED') loadAllDeitiesInBackground();
    window.renderDeityMantrasTab();
  };

  function syncCatPills() {
    document.querySelectorAll('.mcat-pill').forEach(btn => {
      const active = btn.dataset.mcat === _selectedCat;
      btn.className = `mcat-pill pt-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] shrink-0 whitespace-nowrap border transition ${active ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 border-amber-200 font-extrabold shadow-sm' : 'bg-white/5 hover:bg-white/10 text-slate-200 border-white/10 font-semibold'}`;
    });
  }

  function renderScriptPills() {
    const active = getActiveScript();
    document.querySelectorAll('.gr-script-btn').forEach(btn => {
      const isOn = btn.dataset.script === active;
      btn.className = `gr-script-btn pt-press px-2.5 py-1 rounded-full text-[10.5px] font-bold border transition whitespace-nowrap shrink-0 ${isOn ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-sm' : 'bg-white/5 text-slate-200 border-white/15 hover:bg-white/10'}`;
    });
  }

  /* =========================================================================
   * 5. FULL-SCREEN GRANTHAM READER MODAL
   * ========================================================================= */
  function applyReaderTheme() {
    const modal = document.getElementById('granthamReaderModal');
    if (!modal) return;
    modal.classList.remove('gr-theme-cosmic', 'gr-theme-sepia', 'gr-theme-daylight');
    modal.classList.add(`gr-theme-${_readerTheme}`);
    document.querySelectorAll('.gr-theme-btn').forEach(b => {
      const active = b.dataset.grtheme === _readerTheme;
      b.classList.toggle('ring-2', active);
      b.classList.toggle('ring-amber-400', active);
    });
  }

  function updateReaderBookmarkBtn() {
    const btn = document.getElementById('grBookmarkBtn');
    if (!btn || !_readerState) return;
    const saved = isBookmarked(_readerState.deityId, _readerState.itemIdx);
    btn.textContent = saved ? '★' : '☆';
    btn.title = saved ? 'Remove Bookmark' : 'Save Bookmark';
    btn.classList.toggle('text-amber-400', saved);
  }

  window.toggleGranthamWakeLock = async function () {
    const btn = document.getElementById('grWakeBtn');
    if (_wakeLock) {
      _wakeWanted = false;
      try { await _wakeLock.release(); } catch (e) {}
      _wakeLock = null;
      if (btn) { btn.classList.remove('bg-emerald-500/25', 'text-emerald-200', 'border-emerald-400/50'); btn.textContent = '☀ Awake'; }
      return;
    }
    if (!('wakeLock' in navigator)) {
      if (btn) btn.textContent = 'N/A';
      return;
    }
    try {
      _wakeWanted = true;
      _wakeLock = await navigator.wakeLock.request('screen');
      _wakeLock.addEventListener('release', () => { _wakeLock = null; });
      if (btn) { btn.classList.add('bg-emerald-500/25', 'text-emerald-200', 'border-emerald-400/50'); btn.textContent = '● Awake'; }
    } catch (e) {
      if (btn) btn.textContent = '☀ Awake';
    }
  };

  window.openGranthamReader = async function (deityId, itemIdx) {
    const modal = document.getElementById('granthamReaderModal');
    if (!modal) return;
    const deity = await window.ptLoadDeityGrantham(deityId, false);
    if (!deity || !deity.items || !deity.items[itemIdx]) return;
    _readerState = { deityId, itemIdx, chunk: 'ALL' };
    _lastRead = { deityId, itemIdx, titleEn: deity.items[itemIdx].titleEn, titleTe: deity.items[itemIdx].titleTe, ts: Date.now() };
    saveJson(STORAGE_LAST_READ, _lastRead);

    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    applyReaderTheme();
    renderScriptPills();
    updateReaderBookmarkBtn();
    const mBtn = document.getElementById('grMeaningToggleBtn');
    if (mBtn) {
      mBtn.classList.toggle('bg-amber-500', _showMeanings);
      mBtn.classList.toggle('text-slate-950', _showMeanings);
    }
    renderReaderBody();
    const scroller = document.getElementById('grReaderScroll');
    if (scroller) scroller.scrollTop = 0;
  };

  window.closeGranthamReader = function () {
    const modal = document.getElementById('granthamReaderModal');
    if (modal) modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    if (_wakeLock) {
      try { _wakeLock.release(); } catch (e) {}
      _wakeLock = null;
    }
    _readerState = null;
    window.renderDeityMantrasTab();
  };

  window.setGranthamChunk = function (chunkKey) {
    if (!_readerState) return;
    _readerState.chunk = chunkKey;
    renderReaderBody();
    const scroller = document.getElementById('grReaderScroll');
    if (scroller) scroller.scrollTop = 0;
  };

  function getReaderPlainText() {
    if (!_readerState) return '';
    const deity = _deityCache[_readerState.deityId];
    const it = deity?.items?.[_readerState.itemIdx];
    if (!it) return '';
    const script = getActiveScript();
    const lines = [`${it.titleEn} / ${it.titleTe}`];
    if (it.meaningEn) lines.push(it.meaningEn);
    lines.push('');
    (it.entries || []).forEach(e => {
      if (e.label) lines.push(`[${e.label}]`);
      lines.push(getEntryTextForScript(e, script));
      if (script !== 'en' && e.en) lines.push(e.en);
      lines.push('');
    });
    return lines.join('\n').trim();
  }

  window.copyGranthamCurrent = async function () {
    try {
      const txt = getReaderPlainText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(txt);
        const b = document.getElementById('grCopyBtn');
        if (b) { const old = b.textContent; b.textContent = '✓ Copied'; setTimeout(() => { b.textContent = old; }, 1400); }
      }
    } catch (e) {}
  };

  window.shareGranthamCurrent = async function () {
    try {
      const deity = _deityCache[_readerState?.deityId];
      const it = deity?.items?.[_readerState?.itemIdx];
      const txt = getReaderPlainText();
      if (navigator.share) {
        await navigator.share({ title: it?.titleEn || 'PanchTattva Grantham', text: txt });
      } else {
        await window.copyGranthamCurrent();
      }
    } catch (e) {}
  };

  window.openJapaFromReader = function () {
    if (!_readerState) return;
    const deity = _deityCache[_readerState.deityId];
    const it = deity?.items?.[_readerState.itemIdx];
    const first = (it?.entries || [])[0];
    const preset = (it?.cat === 'HUMMING' && first)
      ? getEntryTextForScript(first, getActiveScript()).split('•')[0].trim()
      : (deity?.nameEn || 'Om Namah Shivaya');
    window.closeGranthamReader();
    window.openJapaMala(preset);
  };

  function getArchanaStore() {
    const obj = loadJson(STORAGE_ARCHANA, {});
    return (obj && typeof obj === 'object') ? obj : {};
  }
  function getArchanaKey(deityId, itemIdx) { return `${deityId}::${itemIdx}`; }
  function getArchanaTicks(deityId, itemIdx) {
    const arr = getArchanaStore()[getArchanaKey(deityId, itemIdx)];
    return Array.isArray(arr) ? arr : [];
  }
  function saveArchanaTicks(deityId, itemIdx, ticks) {
    const st = getArchanaStore();
    st[getArchanaKey(deityId, itemIdx)] = ticks;
    saveJson(STORAGE_ARCHANA, st);
  }
  function isArchanaWork(it) {
    return !!it && (it.cat === 'ASHTOTTARA' || ((it.entries || []).length >= 100 && /ashtottara|namavali/i.test(it.titleEn || '')));
  }
  function playSoftArchanaTick() {
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1046.5, now);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.27);
    } catch (e) {}
  }

  window.toggleGranthamArchanaTick = function (idx) {
    if (!_readerState) return;
    const deity = _deityCache[_readerState.deityId];
    const it = deity?.items?.[_readerState.itemIdx];
    if (!it) return;
    const total = (it.entries || []).length;
    const ticks = new Set(getArchanaTicks(_readerState.deityId, _readerState.itemIdx));
    const wasDone = ticks.has(idx);
    if (wasDone) {
      ticks.delete(idx);
    } else {
      ticks.add(idx);
      if (navigator.vibrate) try { navigator.vibrate(14); } catch (e) {}
      if (ticks.size >= total) {
        if (typeof playBellChime === 'function') playBellChime();
      } else {
        playSoftArchanaTick();
      }
    }
    saveArchanaTicks(_readerState.deityId, _readerState.itemIdx, Array.from(ticks).sort((a, b) => a - b));
    renderReaderBody();
    // Auto-scroll smoothly to next unticked card in visible view
    if (!wasDone) {
      setTimeout(() => {
        const nextEl = document.querySelector(`#grReaderBody [data-archana-idx="${idx + 1}"]`);
        if (nextEl && typeof nextEl.scrollIntoView === 'function') {
          nextEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 90);
    }
  };

  window.resetGranthamArchana = function () {
    if (!_readerState) return;
    saveArchanaTicks(_readerState.deityId, _readerState.itemIdx, []);
    renderReaderBody();
  };

  function renderReaderBody() {
    if (!_readerState) return;
    const deity = _deityCache[_readerState.deityId];
    const it = deity?.items?.[_readerState.itemIdx];
    if (!it) return;
    const script = getActiveScript();
    const isTe = isAppTelugu();

    const deityEl = document.getElementById('grReaderDeity');
    const titleEl = document.getElementById('grReaderTitle');
    const subEl = document.getElementById('grReaderSub');
    const badgeEl = document.getElementById('grReaderCompleteBadge');
    const introEl = document.getElementById('grReaderIntro');
    const archanaBarEl = document.getElementById('grReaderArchanaBar');
    const chunksEl = document.getElementById('grReaderChunks');
    const bodyEl = document.getElementById('grReaderBody');
    const progEl = document.getElementById('grReaderProgress');
    const bmBtn = document.getElementById('grBookmarkBtn');
    if (bmBtn) bmBtn.onclick = (ev) => window.toggleGranthamBookmark(_readerState.deityId, _readerState.itemIdx, ev);

    const archanaMode = isArchanaWork(it);
    const catLabel = it.cat === 'ASHTOTTARA' ? '108 Ashtottara Archana' : it.cat === 'SLOKA' ? 'Sloka / Stotram' : it.cat === 'POEM' ? 'Hymn / Chalisa / Keertana' : it.cat === 'STORY' ? 'Sacred History' : it.cat === 'HUMMING' ? 'Nama Japa' : 'Mangala Harathi';
    if (deityEl) deityEl.textContent = `${deity.nameEn} • ${catLabel}`;
    if (titleEl) titleEl.textContent = isTe ? (it.titleTe || it.titleEn) : it.titleEn;
    if (subEl) subEl.textContent = isTe ? it.titleEn : (it.titleTe || '');

    const entries = it.entries || [];
    const offeredSet = archanaMode ? new Set(getArchanaTicks(_readerState.deityId, _readerState.itemIdx)) : null;

    if (badgeEl) {
      if (it.complete) {
        badgeEl.textContent = archanaMode
          ? `✓ Unabridged • ${entries.length} Sacred Names`
          : `✓ Unabridged • ${entries.length} ${entries.length === 1 ? 'part' : 'verses'}`;
        badgeEl.className = 'text-[9.5px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 whitespace-nowrap';
      } else {
        badgeEl.textContent = `${entries.length} ${entries.length === 1 ? 'part' : 'verses'} • Core Selection`;
        badgeEl.className = 'text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-200 whitespace-nowrap';
      }
    }

    if (introEl) {
      const mText = isTe ? (it.meaningTe || it.meaningEn) : (it.meaningEn || it.meaningTe);
      const authorLine = it.author ? `<span class="opacity-80">✍️ ${escapeHtml(it.author)}</span>` : '';
      const langLine = it.sourceLang ? `<span class="opacity-80">• ${escapeHtml(it.sourceLang)}</span>` : '';
      introEl.innerHTML = `${mText ? `<p>${escapeHtml(mText)}</p>` : ''}${(authorLine || langLine) ? `<div class="text-[10.5px] mt-1">${authorLine} ${langLine}</div>` : ''}`;
    }

    if (archanaBarEl) {
      if (archanaMode && entries.length) {
        const doneCount = offeredSet.size;
        const pct = Math.min(100, Math.round((doneCount / entries.length) * 100));
        const allDone = doneCount >= entries.length;
        archanaBarEl.classList.remove('hidden');
        archanaBarEl.innerHTML = `
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div class="text-[11.5px] font-extrabold">
              ${allDone ? '🎉 Archana Complete! Subham Bhavatu!' : `🌸 Pushpa Archana: ${doneCount} / ${entries.length}`}
            </div>
            <button type="button" onclick="window.resetGranthamArchana()" class="px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-[10px] font-bold">↺ Reset</button>
          </div>
          <div class="w-full h-2 rounded-full bg-black/25 overflow-hidden">
            <div class="h-full rounded-full transition-all duration-300" style="width:${pct}%; background: linear-gradient(90deg, #fb7185, #fbbf24, #34d399);"></div>
          </div>
          <div class="text-[10px] opacity-80">${allDone ? 'All sacred names offered. Tap Reset anytime to begin a fresh Archana.' : 'Tap any name card below to offer a flower & auto-advance to the next name.'}</div>
        `;
      } else {
        archanaBarEl.classList.add('hidden');
        archanaBarEl.innerHTML = '';
      }
    }

    // Build jump chunks for long works (e.g., 29 Suprabhatham verses, 43 Chalisa entries, or 108 Ashtottara names)
    let visible = entries.map((e, idx) => ({ e, idx }));
    if (entries.length > 10 && chunksEl) {
      const step = entries.length >= 140 ? 25 : entries.length >= 90 ? 18 : 10;
      const ranges = [{ key: 'ALL', label: `All (${entries.length})` }];
      for (let s = 0; s < entries.length; s += step) {
        const end = Math.min(entries.length, s + step);
        ranges.push({ key: `${s}-${end}`, label: `${s + 1}–${end}` });
      }
      chunksEl.classList.remove('hidden');
      chunksEl.innerHTML = ranges.map(r => {
        const on = _readerState.chunk === r.key;
        return `<button type="button" onclick="window.setGranthamChunk('${r.key}')" class="px-2.5 py-1 rounded-full text-[10px] font-bold border shrink-0 whitespace-nowrap transition ${on ? 'bg-amber-400 text-slate-950 border-amber-300' : 'bg-white/5 border-white/15 opacity-80 hover:opacity-100'}">${r.label}</button>`;
      }).join('');
      if (_readerState.chunk && _readerState.chunk !== 'ALL') {
        const [a, b] = _readerState.chunk.split('-').map(Number);
        visible = visible.slice(a, b);
      }
    } else if (chunksEl) {
      chunksEl.classList.add('hidden');
      chunksEl.innerHTML = '';
    }

    if (progEl) {
      progEl.textContent = `Showing ${visible.length} of ${entries.length}`;
    }

    const fontSizes = ['text-[13px]', 'text-[15px]', 'text-[17px]', 'text-[19px]', 'text-[22px]', 'text-[25px]'];
    const meaningSizes = ['text-[10.5px]', 'text-[11.5px]', 'text-[12.5px]', 'text-[13.5px]', 'text-[14.5px]', 'text-[15.5px]'];
    const fIdx = Math.max(0, Math.min(fontSizes.length - 1, _readerFontScale + 1));
    const vCls = fontSizes[fIdx];
    const mCls = meaningSizes[fIdx];

    if (bodyEl) {
      bodyEl.innerHTML = visible.map(({ e, idx }) => {
        const primary = getEntryTextForScript(e, script);
        const label = e.label || `${it.cat === 'STORY' ? 'Part' : archanaMode ? 'Nama' : 'Verse'} ${idx + 1}`;
        const showLatHint = _showMeanings && script !== 'en' && e.en && !e.meaningEn && e.en.length < 400;
        const meaningText = e.meaningEn || '';
        const meaningTeText = e.meaningTe || '';
        const isTicked = archanaMode && offeredSet.has(idx);
        const tapAttr = archanaMode ? `data-archana-idx="${idx}" onclick="window.toggleGranthamArchanaTick(${idx})"` : '';
        return `
          <article ${tapAttr} class="gr-verse-card ${archanaMode ? 'gr-archana-card' : ''} ${isTicked ? 'gr-archana-done' : ''} rounded-2xl p-4 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[9.5px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full gr-verse-pill">${escapeHtml(label)}</span>
              <div class="flex items-center gap-1.5">
                ${archanaMode ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${isTicked ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/40' : 'bg-white/10 opacity-75'}">${isTicked ? '🌸 Offered' : 'Tap to offer'}</span>` : ''}
                <span class="text-[10px] font-mono opacity-55">#${idx + 1} / ${entries.length}</span>
              </div>
            </div>
            <p class="${vCls} gr-verse-text leading-[1.85] whitespace-pre-line font-semibold">${escapeHtml(primary)}</p>
            ${(_showMeanings && meaningText) ? `<p class="${mCls} gr-verse-meaning leading-relaxed pt-1 border-t border-current/10">${escapeHtml(isTe && meaningTeText ? meaningTeText : meaningText)}</p>` : ''}
            ${showLatHint ? `<p class="${mCls} gr-verse-hint leading-relaxed italic opacity-80">${escapeHtml(e.en)}</p>` : ''}
          </article>
        `;
      }).join('');
    }
  }

  /* =========================================================================
   * 6. DIGITAL JAPA MALA (108-BEAD COUNTER + WEB AUDIO BELL & OM DRONE)
   * ========================================================================= */
  function getJapaStats() {
    const today = new Date().toISOString().slice(0, 10);
    const st = loadJson(STORAGE_JAPA, { today, todayCount: 0, totalCount: 0, totalMalas: 0, streak: 0, lastDay: '' });
    if (st.today !== today) {
      const prev = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      if (st.lastDay !== prev && st.todayCount === 0) {
        st.streak = 0;
      }
      st.today = today;
      st.todayCount = 0;
    }
    return st;
  }

  function ensureAudioCtx() {
    if (!_audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) _audioCtx = new AC();
    }
    if (_audioCtx && _audioCtx.state === 'suspended') {
      _audioCtx.resume().catch(() => {});
    }
    return _audioCtx;
  }

  function playTempleBell() {
    if (!_japaBellOn) return;
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const freqs = [528, 1056, 1584];
      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(i === 0 ? 0.16 : 0.045, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + (i === 0 ? 2.4 : 1.4));
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 2.5);
      });
    } catch (e) {}
  }

  window.toggleJapaDrone = function () {
    const btn = document.getElementById('japaDroneBtn');
    if (_droneNodes) {
      try {
        _droneNodes.master.gain.exponentialRampToValueAtTime(0.0001, _audioCtx.currentTime + 0.4);
        const old = _droneNodes;
        setTimeout(() => { old.oscs.forEach(o => { try { o.stop(); } catch (e) {} }); }, 450);
      } catch (e) {}
      _droneNodes = null;
      if (btn) { btn.textContent = 'ॐ Drone Off'; btn.classList.remove('bg-emerald-500/25', 'text-emerald-200', 'border-emerald-400/50'); }
      return;
    }
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.8);
      master.connect(ctx.destination);
      // Warm Sa-Pa-Sa Tanpura/Om harmonic base (136.1 Hz cosmic Om)
      const oscs = [136.1, 204.15, 272.2].map((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        g.gain.setValueAtTime(idx === 0 ? 0.65 : idx === 1 ? 0.25 : 0.15, ctx.currentTime);
        osc.connect(g);
        g.connect(master);
        osc.start();
        return osc;
      });
      _droneNodes = { master, oscs };
      if (btn) { btn.textContent = 'ॐ Drone On'; btn.classList.add('bg-emerald-500/25', 'text-emerald-200', 'border-emerald-400/50'); }
    } catch (e) {}
  };

  window.openJapaMala = function (presetText) {
    const modal = document.getElementById('japaMalaModal');
    if (!modal) return;
    if (presetText) _japaActiveText = presetText;
    const inp = document.getElementById('japaMantraInput');
    if (inp) inp.value = _japaActiveText;
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    renderJapaUi();
  };

  window.closeJapaMala = function () {
    const modal = document.getElementById('japaMalaModal');
    if (modal) modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    if (_droneNodes) window.toggleJapaDrone();
    window.renderDeityMantrasTab();
  };

  window.setJapaTarget = function (n) {
    _japaTarget = n;
    if (_japaCount > _japaTarget) _japaCount = 0;
    renderJapaUi();
  };

  window.selectJapaPreset = function (text) {
    _japaActiveText = text;
    const inp = document.getElementById('japaMantraInput');
    if (inp) inp.value = text;
    renderJapaUi();
  };

  window.toggleJapaBell = function () {
    _japaBellOn = !_japaBellOn;
    const b = document.getElementById('japaBellBtn');
    if (b) b.textContent = _japaBellOn ? '🔔 Bell On' : '🔕 Bell Off';
  };

  window.resetJapaCount = function () {
    _japaCount = 0;
    renderJapaUi();
  };

  window.tapJapaBead = function () {
    _japaCount++;
    const st = getJapaStats();
    const prev = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (st.todayCount === 0 && st.lastDay !== st.today) {
      st.streak = (st.lastDay === prev) ? (st.streak + 1) : 1;
      st.lastDay = st.today;
    }
    st.todayCount++;
    st.totalCount++;
    const completed = _japaCount >= _japaTarget;
    if (completed) {
      st.totalMalas++;
      playTempleBell();
      try { if (navigator.vibrate) navigator.vibrate([35, 45, 70]); } catch (e) {}
      setTimeout(() => { _japaCount = 0; renderJapaUi(); }, 650);
    } else {
      try { if (navigator.vibrate) navigator.vibrate(14); } catch (e) {}
    }
    saveJson(STORAGE_JAPA, st);
    renderJapaUi(completed);
  };

  function renderJapaUi(justCompleted) {
    const countEl = document.getElementById('japaCountNum');
    const targetEl = document.getElementById('japaTargetNum');
    const ring = document.getElementById('japaProgressRing');
    const activeEl = document.getElementById('japaActiveLabel');
    const statsEl = document.getElementById('japaStatsSummary');
    const presetsEl = document.getElementById('japaPresetChips');
    const msgEl = document.getElementById('japaCompleteMsg');

    const st = getJapaStats();
    if (countEl) countEl.textContent = String(_japaCount);
    if (targetEl) targetEl.textContent = `/ ${_japaTarget}`;
    if (activeEl) activeEl.textContent = _japaActiveText;
    if (ring) {
      const circ = 2 * Math.PI * 86;
      const pct = Math.min(1, _japaCount / Math.max(1, _japaTarget));
      ring.style.strokeDasharray = `${circ}`;
      ring.style.strokeDashoffset = `${circ * (1 - pct)}`;
    }
    if (statsEl) {
      statsEl.innerHTML = `
        <span>Today: <strong>${st.todayCount}</strong></span>
        <span>•</span>
        <span>Malas: <strong>${st.totalMalas}</strong></span>
        <span>•</span>
        <span>Streak: <strong>${st.streak}d</strong></span>
      `;
    }
    if (presetsEl && !presetsEl.dataset.ready) {
      presetsEl.dataset.ready = '1';
      presetsEl.innerHTML = _japaPresets.map(p =>
        `<button type="button" onclick="window.selectJapaPreset('${p.label.replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-full bg-white/5 hover:bg-amber-500/20 border border-white/15 text-[10px] text-amber-200 font-semibold whitespace-nowrap shrink-0">${escapeHtml(p.label)}</button>`
      ).join('');
    }
    document.querySelectorAll('.japa-target-btn').forEach(b => {
      const on = Number(b.dataset.jt) === _japaTarget;
      b.className = `japa-target-btn px-2.5 py-1 rounded-full text-[10.5px] font-bold border transition ${on ? 'bg-amber-400 text-slate-950 border-amber-200' : 'bg-white/5 text-slate-200 border-white/15'}`;
    });
    if (msgEl) {
      msgEl.classList.toggle('hidden', !justCompleted);
    }
  }

  /* =========================================================================
   * 7. MAIN TAB RENDERER (#tab-mantras)
   * ========================================================================= */
  window.renderDeityMantrasTab = function () {
    const deityBar = document.getElementById('deitySelectorBar');
    const box = document.getElementById('fullMantraContentBox');
    const bannerEl = document.getElementById('mantraTodayBanner');
    const contEl = document.getElementById('mantraContinueCard');
    const japaChip = document.getElementById('mantraJapaStatChip');
    const savedBadge = document.getElementById('mcatSavedCount');
    if (!deityBar || !box) return;

    const isTe = isAppTelugu();
    const script = getActiveScript();
    renderScriptPills();
    syncCatPills();

    if (savedBadge) {
      savedBadge.textContent = _bookmarks.length ? ` (${_bookmarks.length})` : '';
    }
    if (japaChip) {
      const st = getJapaStats();
      japaChip.textContent = `Today: ${st.todayCount} • ${st.totalMalas} Malas`;
    }

    // Today's recommendation banner
    if (bannerEl) {
      const rec = getTodayRecommendation();
      bannerEl.innerHTML = `
        <button type="button" onclick="selectDeityGroup('${rec.deityId}')" class="pt-press w-full p-3 rounded-2xl bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-indigo-500/15 border border-amber-400/35 text-left flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-[9.5px] uppercase tracking-wider font-extrabold text-amber-300">✦ Today's Path • ${escapeHtml(rec.badge)}</div>
            <div class="text-xs font-bold text-white mt-0.5 leading-snug">${escapeHtml(isTe ? rec.titleTe : rec.titleEn)}</div>
          </div>
          <span class="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 shrink-0 whitespace-nowrap">Open →</span>
        </button>
      `;
    }

    // Continue reading card
    if (contEl) {
      if (_lastRead && _lastRead.deityId) {
        contEl.classList.remove('hidden');
        contEl.innerHTML = `
          <button type="button" onclick="window.openGranthamReader('${_lastRead.deityId}', ${_lastRead.itemIdx})" class="pt-press w-full px-3 py-2 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-between gap-2 text-left">
            <div class="min-w-0">
              <div class="text-[9px] uppercase tracking-wider font-bold text-sky-300">Continue Reading</div>
              <div class="text-[11px] font-bold text-white truncate">${escapeHtml(isTe ? (_lastRead.titleTe || _lastRead.titleEn) : _lastRead.titleEn)}</div>
            </div>
            <span class="text-[10px] font-bold text-amber-300 shrink-0 whitespace-nowrap">Resume →</span>
          </button>
        `;
      } else {
        contEl.classList.add('hidden');
      }
    }

    // Full-name deity selector (NO line-clamp-2 truncation!)
    deityBar.innerHTML = window.PT_DEITY_CATALOG.map(d => {
      const active = d.id === _selectedDeityId && _selectedCat !== 'SAVED';
      const primary = isTe ? d.nameTe : d.nameEn;
      const secondary = isTe ? d.nameEn : '';
      const iconSrc = DEITY_ICONS[d.id];
      const iconHtml = iconSrc
        ? `<img src="${iconSrc}" alt="" class="w-6 h-6 rounded-full object-contain shrink-0 bg-slate-950/25 p-0.5" />`
        : `<span class="text-base shrink-0">${d.emoji}</span>`;
      return `
        <button type="button" onclick="selectDeityGroup('${d.id}')" class="pt-press p-2.5 rounded-2xl text-left border transition flex items-start gap-2 ${active ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 border-amber-200 font-extrabold shadow-md' : 'bg-white/5 text-amber-100 border-white/10 hover:bg-white/10'}">
          ${iconHtml}
          <span class="min-w-0 text-[11px] font-telugu leading-snug">
            <span class="block">${escapeHtml(primary)}</span>
            ${secondary ? `<span class="block text-[9.5px] opacity-75 font-normal">${escapeHtml(secondary)}</span>` : ''}
          </span>
        </button>
      `;
    }).join('');

    const q = (document.getElementById('mantraSearchInput')?.value || '').trim().toLowerCase();
    if (q || _selectedCat === 'ASHTOTTARA') loadAllDeitiesInBackground();

    let candidates = [];
    if (_selectedCat === 'SAVED') {
      _bookmarks.forEach(k => {
        const [dId, idxStr] = k.split('::');
        const idx = Number(idxStr);
        const d = _deityCache[dId];
        if (d && d.items && d.items[idx]) {
          candidates.push({ item: d.items[idx], deity: d, itemIdx: idx });
        }
      });
    } else if (q || _selectedCat === 'ASHTOTTARA') {
      window.PT_DEITY_CATALOG.forEach(cat => {
        const d = _deityCache[cat.id];
        if (!d || !Array.isArray(d.items)) return;
        d.items.forEach((it, idx) => candidates.push({ item: it, deity: d, itemIdx: idx }));
      });
    } else {
      const d = _deityCache[_selectedDeityId];
      if (!d) {
        box.innerHTML = `<div class="p-6 rounded-2xl bg-white/5 border border-white/10 text-center text-xs text-slate-300">Loading sacred texts…</div>`;
        window.ptLoadDeityGrantham(_selectedDeityId, true);
        return;
      }
      (d.items || []).forEach((it, idx) => candidates.push({ item: it, deity: d, itemIdx: idx }));
    }

    const filtered = candidates.filter(({ item, deity }) => {
      if (_selectedCat !== 'ALL' && _selectedCat !== 'SAVED' && item.cat !== _selectedCat) return false;
      if (!q) return true;
      const texts = (item.entries || []).flatMap(e => [e.te || '', e.sa || '', e.en || '', e.meaningEn || '']);
      const hay = [deity.nameEn, deity.nameTe, item.titleEn, item.titleTe, item.meaningEn, item.meaningTe, ...texts].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      box.innerHTML = _selectedCat === 'SAVED'
        ? `<div class="p-5 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300 text-center">No bookmarked texts yet. Tap <strong>☆</strong> on any sloka, chalisa, or harathi to save it here.</div>`
        : `<div class="p-5 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300 text-center">No matching entries found. Tap <strong>All</strong> or clear search.</div>`;
      return;
    }

    box.innerHTML = filtered.map(({ item, deity, itemIdx }) => {
      const saved = isBookmarked(deity.id, itemIdx);
      const entries = item.entries || [];
      const firstPreview = entries[0] ? getEntryTextForScript(entries[0], script).split('\n')[0].slice(0, 96) : '';
      const isArch = isArchanaWork(item);
      const archCount = isArch ? getArchanaTicks(deity.id, itemIdx).length : 0;
      const catBadge = item.cat === 'ASHTOTTARA' ? '🌸 108 Ashtottara' : item.cat === 'SLOKA' ? '📜 Sloka / Stotram' : item.cat === 'POEM' ? '🎶 Song / Chalisa' : item.cat === 'STORY' ? '📖 Sacred Story' : item.cat === 'HUMMING' ? '🧘 Nama Japa' : '🪔 Harathi';
      const titlePrimary = isTe ? (item.titleTe || item.titleEn) : item.titleEn;
      const titleSec = isTe ? item.titleEn : (item.titleTe || '');
      const statusChip = item.complete
        ? `<span class="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-200 whitespace-nowrap">✓ Unabridged • ${entries.length}</span>`
        : `<span class="text-[9px] font-semibold px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-slate-300 whitespace-nowrap">${entries.length} ${entries.length === 1 ? 'part' : 'verses'}</span>`;

      return `
        <div onclick="window.openGranthamReader('${deity.id}', ${itemIdx})" class="pt-mantra-card cursor-pointer p-3.5 rounded-2xl bg-slate-950/55 border border-amber-400/25 border-l-[3px] ${item.complete ? 'border-l-emerald-400' : 'border-l-amber-400/75'} hover:border-amber-300/60 transition space-y-2 shadow-sm">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0 flex-1 space-y-1">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-200 whitespace-nowrap">${catBadge}</span>
                ${statusChip}
                ${(q || _selectedCat === 'SAVED' || _selectedCat === 'ASHTOTTARA') ? `<span class="text-[9px] px-2 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-200 whitespace-nowrap">${escapeHtml(deity.nameEn)}</span>` : ''}
                ${(isArch && archCount > 0) ? `<span class="text-[9px] font-bold px-2 py-0.5 rounded-full bg-rose-500/25 border border-rose-400/40 text-rose-200 whitespace-nowrap">🌸 ${archCount}/${entries.length}</span>` : ''}
              </div>
              <h3 class="text-sm font-telugu font-extrabold text-white leading-snug">${escapeHtml(titlePrimary)}</h3>
              ${titleSec ? `<div class="text-[10.5px] text-amber-200/80 leading-snug">${escapeHtml(titleSec)}</div>` : ''}
            </div>
            <button type="button" onclick="window.toggleGranthamBookmark('${deity.id}', ${itemIdx}, event)" aria-label="Bookmark" class="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-base flex items-center justify-center shrink-0 ${saved ? 'text-amber-400' : 'text-slate-400'}">${saved ? '★' : '☆'}</button>
          </div>
          ${firstPreview ? `<p class="text-[11.5px] text-slate-300 font-telugu leading-relaxed opacity-90">${escapeHtml(firstPreview)}${firstPreview.length >= 96 ? '…' : ''}</p>` : ''}
          <div class="flex items-center justify-between pt-1 text-[10.5px]">
            <span class="text-amber-300 font-bold">${isArch ? 'Start Pushpa Archana →' : 'Open Full-Screen Reader →'}</span>
            ${item.cat === 'HUMMING' ? `<button type="button" onclick="event.stopPropagation(); window.openJapaMala('${escapeHtml(firstPreview.split('•')[0].trim()).replace(/'/g, "\\'")}')" class="px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/35 text-purple-200 font-bold">Start 108 Japa</button>` : ''}
          </div>
        </div>
      `;
    }).join('');
  };

  // Close modals on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const gm = document.getElementById('granthamReaderModal');
      if (gm && !gm.classList.contains('hidden')) window.closeGranthamReader();
      const jm = document.getElementById('japaMalaModal');
      if (jm && !jm.classList.contains('hidden')) window.closeJapaMala();
    }
  });

  // Re-acquire Wake Lock if tab returns to foreground
  document.addEventListener('visibilitychange', async () => {
    if (_wakeWanted && document.visibilityState === 'visible' && 'wakeLock' in navigator && !_wakeLock) {
      try { _wakeLock = await navigator.wakeLock.request('screen'); } catch (e) {}
    }
  });

  // Eagerly load the default deity (Venkateswara) + Hanuman right after boot so both are instant!
  syncLegacyArray();
  setTimeout(() => {
    window.ptLoadDeityGrantham('venkateswara', true);
    window.ptLoadDeityGrantham('hanuman', false);
  }, 120);
})();
