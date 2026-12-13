(() => {
  const ADMIN_EMAIL = 'vinodsandiri@gmail.com';
  const RTDB_BASE = 'https://panchtattva1510-default-rtdb.asia-southeast1.firebasedatabase.app';
  const WEATHER_URL =
    'https://api.open-meteo.com/v1/forecast?latitude=13.6288&longitude=79.3452&current=temperature_2m';

  function getCurrentUserEmail() {
    try {
      if (window.firebase?.auth?.().currentUser?.email) {
        return window.firebase.auth().currentUser.email.toLowerCase();
      }
    } catch (_) {}
    const stored =
      localStorage.getItem('panchtattva_user_email') ||
      localStorage.getItem('userEmail') ||
      '';
    return String(stored).trim().toLowerCase();
  }

  function isAdminUser() {
    return getCurrentUserEmail() === ADMIN_EMAIL;
  }

  function notifyTirumalaStatus(msg, isError = false) {
    const badge =
      document.getElementById('tirumalaUpdatedBadge') ||
      document.querySelector('#tab-tirumala [data-tirumala-status]');
    if (badge) {
      badge.textContent = msg;
      badge.style.color = isError ? '#fca5a5' : '';
    }
    if (typeof window.showToast === 'function') {
      window.showToast(msg);
    }
  }

  function normalizeTirumalaData(raw = {}) {
    return {
      updatedAt: raw.updatedAt || Date.now(),
      updatedLabelEn:
        raw.updatedLabelEn ||
        `Updated • ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`,
      updatedLabelTe:
        raw.updatedLabelTe ||
        `నవీకరణ • ${new Date().toLocaleString('te-IN', { timeZone: 'Asia/Kolkata' })}`,
      weatherEn: raw.weatherEn || '',
      weatherTe: raw.weatherTe || '',
      crowdLevelEn: raw.crowdLevelEn || raw.crowdLevel || 'Very High',
      freeDarshanWait: raw.freeDarshanWait || raw.sarvaDarshanWait || '18 hrs',
      sedDarshanWait: raw.sedDarshanWait || '3-5 hrs',
      ssdDarshanWait: raw.ssdDarshanWait || '5-7 hrs',
      ssdTokenStatusEn: raw.ssdTokenStatusEn || 'Completed',
      compartmentsStatus: raw.compartmentsStatus || '31/31 (Full)',
      waitingCount: raw.waitingCount || raw.waitingPilgrims || '13,950',
      queueLocationEn: raw.queueLocationEn || raw.queueLocation || 'Waiting Compartments',
      latestStatsDate: raw.latestStatsDate || raw.LatestStatsDate || '12.12.2026 (TTD Official)',
      latestPilgrims: raw.latestPilgrims || raw.LatestPilgrims || '82,868',
      tonsuresCount: raw.tonsuresCount || raw.TonsuresCount || '37,737',
      hundiAmount: raw.hundiAmount || raw.HundiAmount || '₹4.24 CR',
      ladduSale: raw.ladduSale || raw.LadduSale || '4.58Lac',
      annaprasadam: raw.annaprasadam || '2.98 Lac',
      medicalCount: raw.medicalCount || raw.MedicalCount || '3,256',
      roomsStatusEn: raw.roomsStatusEn || 'CRO open; heavy demand',
      lockersStatusEn: raw.lockersStatusEn || 'PAC 1, 2, 3, 5 & Padmanabha Nilayam'
    };
  }

  function applyTirumalaStateToUI(data) {
    const normalized = normalizeTirumalaData(data);
    window.__tirumalaLiveState = normalized;
    try {
      localStorage.setItem('panchtattva_tirumala_live_v1', JSON.stringify(normalized));
    } catch (_) {}

    const map = {
      tirumalaUpdatedBadge: normalized.updatedLabelEn,
      tirumalaWeatherBadge: normalized.weatherEn,
      tirumalaCrowdBadge: `Crowd: ${normalized.crowdLevelEn}`,
      tirumalaFreeWait: normalized.freeDarshanWait,
      tirumalaWaitingCount: normalized.waitingCount,
      tirumalaPilgrimsCount: normalized.latestPilgrims,
      tirumalaCompartments: normalized.compartmentsStatus,
      tirumalaQueueLocation: normalized.queueLocationEn,
      tirumalaSedWait: normalized.sedDarshanWait,
      tirumalaSsdStatus: normalized.ssdTokenStatusEn,
      tirumalaStatsDate: normalized.latestStatsDate,
      tirumalaTonsures: normalized.tonsuresCount,
      tirumalaHundi: normalized.hundiAmount,
      tirumalaLaddu: normalized.ladduSale,
      tirumalaAnnaprasadam: normalized.annaprasadam,
      tirumalaMedical: normalized.medicalCount
    };

    Object.entries(map).forEach(([id, value]) => {
      const el = document.getElementById(id);
      if (el && value !== undefined && value !== '') {
        el.textContent = value;
      }
    });

    if (typeof window.renderTirumalaTab === 'function') {
      window.renderTirumalaTab(normalized);
    }
  }

  async function pullTirumalaUpdatesAutomatically(force = false) {
    try {
      if (force) {
        notifyTirumalaStatus('Refreshing Tirumala live data...');
      }

      let merged = { ...(window.__tirumalaLiveState || {}) };

      try {
        const fbRes = await fetch(`${RTDB_BASE}/config/tirumalaLive.json?t=${Date.now()}`, {
          cache: 'no-store'
        });
        if (fbRes.ok) {
          const fbData = await fbRes.json();
          if (fbData && typeof fbData === 'object') {
            merged = { ...merged, ...fbData };
          }
        }
      } catch (_) {}

      try {
        const jsonRes = await fetch(`./data/tirumala-live.json?t=${Date.now()}`, {
          cache: 'no-store'
        });
        if (jsonRes.ok) {
          const jsonData = await jsonRes.json();
          if (jsonData && typeof jsonData === 'object') {
            if (!merged.updatedAt || (jsonData.updatedAt || 0) >= merged.updatedAt) {
              merged = { ...merged, ...jsonData };
            }
          }
        }
      } catch (_) {}

      try {
        const wRes = await fetch(WEATHER_URL, { cache: 'no-store' });
        if (wRes.ok) {
          const wJson = await wRes.json();
          const temp = wJson?.current?.temperature_2m;
          if (typeof temp === 'number') {
            merged.weatherEn = `${Math.round(temp)}°C • Tirumala Hills live weather`;
            merged.weatherTe = `${Math.round(temp)}°C • తిరుమల కొండ ప్రత్యక్ష వాతావరణం`;
          }
        }
      } catch (_) {}

      if (force) {
        const now = new Date();
        merged.updatedAt = Date.now();
        merged.updatedLabelEn = `Refreshed • ${now.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`;
        merged.updatedLabelTe = `నవీకరించబడింది • ${now.toLocaleString('te-IN', { timeZone: 'Asia/Kolkata' })}`;
      }

      applyTirumalaStateToUI(merged);
      if (force) {
        notifyTirumalaStatus(merged.updatedLabelEn);
      }
      return merged;
    } catch (err) {
      notifyTirumalaStatus(`Refresh failed: ${err.message}`, true);
      return null;
    }
  }

  function openOrToggleTirumalaOverride() {
    const current = normalizeTirumalaData(window.__tirumalaLiveState || {});
    let panel =
      document.getElementById('tirumalaOverridePanel') ||
      document.querySelector('#tab-tirumala [data-override-panel]');

    if (!panel) {
      const container = document.getElementById('tab-tirumala') || document.body;
      panel = document.createElement('div');
      panel.id = 'tirumalaOverridePanel';
      panel.style.cssText =
        'margin:12px 0;padding:12px;border-radius:12px;background:rgba(20,24,36,0.95);border:1px solid rgba(255,255,255,0.15);color:#fff;';
      panel.innerHTML = `
        <div style="font-weight:600;margin-bottom:8px;">Tirumala Live Override</div>
        <div style="display:grid;gap:8px;">
          <label style="font-size:12px;">Free Sarva Darshan Wait
            <input id="ovFreeWait" type="text" style="width:100%;padding:6px;margin-top:4px;border-radius:6px;border:1px solid #444;background:#111;color:#fff;" />
          </label>
          <label style="font-size:12px;">Latest Darshan Pilgrims
            <input id="ovPilgrims" type="text" style="width:100%;padding:6px;margin-top:4px;border-radius:6px;border:1px solid #444;background:#111;color:#fff;" />
          </label>
          <label style="font-size:12px;">Queue Location / Status
            <input id="ovQueueLoc" type="text" style="width:100%;padding:6px;margin-top:4px;border-radius:6px;border:1px solid #444;background:#111;color:#fff;" />
          </label>
          <div style="display:flex;gap:8px;margin-top:4px;">
            <button type="button" id="tirumalaSaveOverrideBtn" data-action="save-tirumala-override" style="padding:8px 12px;border-radius:8px;border:0;background:#f59e0b;color:#111;font-weight:600;cursor:pointer;">Save &amp; Sync Live</button>
            <button type="button" id="tirumalaCancelOverrideBtn" data-action="close-tirumala-override" style="padding:8px 12px;border-radius:8px;border:1px solid #555;background:transparent;color:#fff;cursor:pointer;">Close</button>
          </div>
        </div>
      `;
      container.prepend(panel);
    } else {
      panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
    }

    const waitInput = panel.querySelector('#ovFreeWait, [name="freeDarshanWait"]');
    const pilInput = panel.querySelector('#ovPilgrims, [name="latestPilgrims"]');
    const qInput = panel.querySelector('#ovQueueLoc, [name="queueLocationEn"]');
    if (waitInput) waitInput.value = current.freeDarshanWait || '';
    if (pilInput) pilInput.value = current.latestPilgrims || '';
    if (qInput) qInput.value = current.queueLocationEn || '';
  }

  async function saveTirumalaOverride() {
    const panel =
      document.getElementById('tirumalaOverridePanel') ||
      document.querySelector('#tab-tirumala [data-override-panel]');
    const current = normalizeTirumalaData(window.__tirumalaLiveState || {});

    const freeDarshanWait =
      panel?.querySelector('#ovFreeWait, [name="freeDarshanWait"]')?.value?.trim() ||
      current.freeDarshanWait;
    const latestPilgrims =
      panel?.querySelector('#ovPilgrims, [name="latestPilgrims"]')?.value?.trim() ||
      current.latestPilgrims;
    const queueLocationEn =
      panel?.querySelector('#ovQueueLoc, [name="queueLocationEn"]')?.value?.trim() ||
      current.queueLocationEn;

    const now = new Date();
    const updated = {
      ...current,
      freeDarshanWait,
      latestPilgrims,
      queueLocationEn,
      updatedAt: Date.now(),
      updatedLabelEn: `Manual Override • ${now.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`,
      updatedLabelTe: `మాన్యువల్ నవీకరణ • ${now.toLocaleString('te-IN', { timeZone: 'Asia/Kolkata' })}`
    };

    applyTirumalaStateToUI(updated);

    try {
      const fbUser = window.firebase?.auth?.().currentUser;
      if (fbUser) {
        const idToken = await fbUser.getIdToken();
        const res = await fetch(
          `${RTDB_BASE}/config/tirumalaLive.json?auth=${encodeURIComponent(idToken)}`,
          {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updated)
          }
        );
        if (!res.ok) {
          throw new Error(`Firebase write failed (${res.status})`);
        }
        notifyTirumalaStatus('Saved & synced live to Firebase!');
      } else {
        notifyTirumalaStatus(
          isAdminUser()
            ? 'Saved locally (sign in with Google in app to sync RTDB).'
            : 'Updated locally on this device.'
        );
      }
      if (panel) panel.style.display = 'none';
    } catch (err) {
      notifyTirumalaStatus(`Sync error: ${err.message}`, true);
    }
  }

  document.addEventListener('click', (event) => {
    const target = event.target.closest('button, [role="button"], a');
    if (!target) return;

    const action = target.dataset.action || target.id || '';
    const label = (target.textContent || '').trim().toLowerCase();

    const isRefreshBtn =
      action.includes('refresh') ||
      (target.closest('#tab-tirumala') && (label.includes('refresh') || label.includes('↻')));

    const isOverrideBtn =
      action === 'open-tirumala-override' ||
      action === 'tirumalaOverrideBtn' ||
      (target.closest('#tab-tirumala') &&
        !target.closest('#tirumalaOverridePanel') &&
        (label.includes('override') || label.includes('✏️')));

    const isSaveOverrideBtn =
      action === 'save-tirumala-override' ||
      action === 'tirumalaSaveOverrideBtn' ||
      label.includes('save & sync');

    const isCloseOverrideBtn =
      action === 'close-tirumala-override' ||
      action === 'tirumalaCancelOverrideBtn' ||
      label === 'close';

    if (isRefreshBtn) {
      event.preventDefault();
      pullTirumalaUpdatesAutomatically(true);
    } else if (isOverrideBtn) {
      event.preventDefault();
      openOrToggleTirumalaOverride();
    } else if (isSaveOverrideBtn) {
      event.preventDefault();
      saveTirumalaOverride();
    } else if (isCloseOverrideBtn) {
      event.preventDefault();
      const panel = document.getElementById('tirumalaOverridePanel');
      if (panel) panel.style.display = 'none';
    }
  });

  window.pullTirumalaUpdatesAutomatically = pullTirumalaUpdatesAutomatically;
  window.saveTirumalaOverride = saveTirumalaOverride;

  pullTirumalaUpdatesAutomatically(false);
  setInterval(() => pullTirumalaUpdatesAutomatically(false), 60000);
})();
