/* ===== PanchTattva Lightweight i18n Engine (v1.3.52) ===== */
(() => {
  const SUPPORTED = ['en', 'te', 'hi'];
  const STORAGE_KEY = 'panchtattva_lang';
  const LEGACY_STORAGE_KEY = 'kalachakra_lang_v15';
  const cache = {};
  let activeLang = 'en';

  async function loadLocale(lang) {
    if (cache[lang]) return cache[lang];
    try {
      const res = await fetch(`./locales/${lang}.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      cache[lang] = await res.json();
    } catch (_) {
      cache[lang] = {};
    }
    return cache[lang];
  }

  window.t = (key, params = {}) => {
    const dict = cache[activeLang] || {};
    const fallback = cache.en || {};
    let str = (dict[key] !== undefined ? dict[key] : (fallback[key] !== undefined ? fallback[key] : key));
    Object.keys(params).forEach((k) => {
      str = String(str).replaceAll(`{${k}}`, params[k]);
    });
    return str;
  };

  window.applyDomTranslations = () => {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = window.t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', window.t(key));
    });
  };

  const origSetAppLanguage = typeof window.setAppLanguage === 'function' ? window.setAppLanguage : null;

  window.setAppLanguage = async (lang) => {
    const normalized = (lang === 'te' || lang === 'తెలుగు') ? 'te' : (SUPPORTED.includes(lang) ? lang : 'en');
    // App runtime currently offers EN & TE in UI switcher; keep localStorage unified
    const next = normalized === 'hi' ? 'en' : normalized;
    activeLang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
      localStorage.setItem(LEGACY_STORAGE_KEY, next);
    } catch (_) {}
    document.documentElement.lang = next;

    await Promise.all([loadLocale('en'), next === 'en' ? null : loadLocale(next)]);

    // Keep dropdown in sync
    const sel = document.getElementById('langSwitcher');
    if (sel && sel.value !== next) sel.value = next;

    // Update data-i18n elements BEFORE app.js runs its DOM pass
    window.applyDomTranslations();

    // Run original app language logic if present
    if (origSetAppLanguage && origSetAppLanguage !== window.setAppLanguage) {
      try { origSetAppLanguage(next); } catch (_) {}
    } else if (typeof currentLang !== 'undefined') {
      currentLang = next;
    }

    if (typeof window.localizeSelectsAndAdminTab === 'function') window.localizeSelectsAndAdminTab();
    if (next === 'te' && typeof window.applyTeluguDomPass === 'function') window.applyTeluguDomPass();
    if (typeof window.renderAdminV2Hub === 'function') window.renderAdminV2Hub();
  };

  // Boot with saved language (migrating legacy key if needed)
  const saved = (() => {
    try { return localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY) || 'en'; } catch (_) { return 'en'; }
  })();
  const boot = () => window.setAppLanguage(saved);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
