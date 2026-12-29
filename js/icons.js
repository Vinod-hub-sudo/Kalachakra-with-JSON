/* ===== PanchTattva Custom Icon Image Engine (replaces inline emojis with crisp local SVG icons) ===== */
(() => {
  const MAP = {
    '🏠': 'home',
    '🌐': 'globe',
    '🪔': 'diya',
    '🔮': 'crystal',
    '🛕': 'temple',
    '🏛️': 'temple',
    '🏛': 'temple',
    '🗓️': 'calendar',
    '🗓': 'calendar',
    '📅': 'calendar',
    '🛵': 'scooter',
    '🚗': 'car',
    '🏍️': 'bike',
    '🏍': 'bike',
    '⛽': 'fuel',
    '🏦': 'bank',
    '💵': 'cash',
    '💳': 'card',
    '📊': 'chart',
    '📈': 'trend',
    '🤝': 'handshake',
    '🧰': 'tools',
    '🛠️': 'tools',
    '🛠': 'tools',
    '☀️': 'sun',
    '☀': 'sun',
    '🌅': 'sunrise',
    '🌇': 'sunset',
    '🌙': 'moon',
    '🌕': 'fullmoon',
    '🌑': 'newmoon',
    '🌤️': 'partly-cloudy',
    '🌤': 'partly-cloudy',
    '⛅': 'partly-cloudy',
    '☁️': 'cloud',
    '☁': 'cloud',
    '🌧️': 'rain',
    '🌧': 'rain',
    '🌦️': 'rain',
    '🌦': 'rain',
    '⛈️': 'storm',
    '⛈': 'storm',
    '🌫️': 'fog',
    '🌫': 'fog',
    '🌡️': 'thermometer',
    '🌡': 'thermometer',
    '📍': 'pin',
    '🙏': 'namaste',
    '🎂': 'cake',
    '💍': 'ring',
    '📿': 'mala',
    '🚆': 'train',
    '🚌': 'bus',
    '📖': 'book',
    '🎉': 'celebrate',
    '✨': 'sparkles',
    '🔥': 'fire',
    '🛡️': 'shield',
    '🛡': 'shield',
    '🔔': 'bell',
    '⚙️': 'settings',
    '⚙': 'settings',
    'ℹ️': 'info',
    'ℹ': 'info',
    '📢': 'megaphone',
    '🛰️': 'satellite',
    '🛰': 'satellite',
    '🕒': 'clock',
    '⏱️': 'clock',
    '⏱': 'clock',
    '👥': 'users',
    '⚡': 'zap',
    '⚠️': 'warning',
    '⚠': 'warning',
    '✅': 'check',
    '✓': 'check',
    '🚫': 'block',
    '🚪': 'logout',
    '📤': 'export',
    '🚀': 'rocket',
    '🎫': 'ticket',
    '⚖️': 'scale',
    '⚖': 'scale',
    '✎': 'edit',
    '✏️': 'edit',
    '✏': 'edit',
  };

  // Match longest sequences first so variation selectors (\uFE0F) are consumed cleanly
  const KEYS = Object.keys(MAP).sort((a, b) => b.length - a.length);
  const ESCAPED = KEYS.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const EMOJI_RE = new RegExp(`(${ESCAPED.join('|')})`, 'g');
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'TITLE', 'NOSCRIPT', 'SVG', 'TEXT', 'TSPAN']);

  function shouldSkip(node) {
    let el = node.parentNode;
    while (el && el.nodeType === 1) {
      if (SKIP_TAGS.has(el.tagName)) return true;
      if (el.dataset && el.dataset.noImgEmoji !== undefined) return true;
      if (el.isContentEditable) return true;
      el = el.parentNode;
    }
    return false;
  }

  function replaceInTextNode(node) {
    const val = node.nodeValue;
    if (!val || !EMOJI_RE.test(val)) return;
    EMOJI_RE.lastIndex = 0;
    if (shouldSkip(node)) return;

    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    let match;
    while ((match = EMOJI_RE.exec(val)) !== null) {
      const emoji = match[0];
      const iconName = MAP[emoji];
      if (!iconName) continue;
      if (match.index > lastIdx) {
        frag.appendChild(document.createTextNode(val.slice(lastIdx, match.index)));
      }
      const img = document.createElement('img');
      img.src = `./assets/icons/${iconName}.svg`;
      img.alt = emoji;
      img.className = 'pt-ico';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.setAttribute('draggable', 'false');
      frag.appendChild(img);
      lastIdx = match.index + emoji.length;
    }
    if (lastIdx === 0) return;
    if (lastIdx < val.length) {
      frag.appendChild(document.createTextNode(val.slice(lastIdx)));
    }
    node.parentNode.replaceChild(frag, node);
  }

  let busy = false;
  function scanRoot(root) {
    if (!root || busy) return;
    busy = true;
    try {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      const nodes = [];
      let cur;
      while ((cur = walker.nextNode())) {
        if (cur.nodeValue && EMOJI_RE.test(cur.nodeValue)) {
          EMOJI_RE.lastIndex = 0;
          nodes.push(cur);
        }
      }
      for (const n of nodes) {
        if (n.parentNode) replaceInTextNode(n);
      }
    } finally {
      busy = false;
    }
  }

  const pending = new Set();
  let rafQueued = false;
  function scheduleScan(el) {
    pending.add(el);
    if (rafQueued) return;
    rafQueued = true;
    requestAnimationFrame(() => {
      rafQueued = false;
      const batch = Array.from(pending);
      pending.clear();
      for (const target of batch) {
        if (target && target.isConnected) scanRoot(target);
      }
    });
  }

  const observer = new MutationObserver((mutations) => {
    if (busy) return;
    for (const m of mutations) {
      if (m.type === 'characterData' && m.target.parentNode) {
        scheduleScan(m.target.parentNode);
      } else if (m.type === 'childList') {
        m.addedNodes.forEach((n) => {
          if (n.nodeType === 1) scheduleScan(n);
          else if (n.nodeType === 3 && n.parentNode) scheduleScan(n.parentNode);
        });
      }
    }
  });

  function start() {
    scanRoot(document.body);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  window.ptUpgradeEmojis = () => scanRoot(document.body);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
