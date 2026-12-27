/* ===== PanchTattva Money & Mobility Hub (v1.3.54) ===== */
(() => {
  const LEDGER_KEY = 'panchtattva_money_ledger_v1';
  const FUEL_KEY = 'panchtattva_fuel_logs_v1';

  const toPaise = (inr) => Math.round((Number(inr) || 0) * 100);
  const fromPaise = (p) => (Number(p) || 0) / 100;
  const fmtInr = (p) => '₹' + fromPaise(p).toLocaleString('en-IN', { maximumFractionDigits: 0 });

  function loadJson(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      return Array.isArray(v) ? v : fallback;
    } catch (_) { return fallback; }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function currentMonth() {
    const inp = document.getElementById('moneyMonthInput');
    if (inp && inp.value) return inp.value;
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  window.addMoneyEntry = () => {
    const type = document.getElementById('moneyTxType')?.value || 'expense';
    const bucket = document.getElementById('moneyTxBucket')?.value || 'needs';
    const title = (document.getElementById('moneyTxTitle')?.value || '').trim() || 'Ledger Entry';
    const amt = Number(document.getElementById('moneyTxAmount')?.value || 0);
    if (!(amt > 0)) return;
    const ledger = loadJson(LEDGER_KEY, []);
    const now = new Date();
    ledger.unshift({
      id: 'tx_' + Date.now(),
      date: now.toISOString().slice(0, 10),
      month: currentMonth(),
      type, bucket, title,
      paise: toPaise(amt)
    });
    saveJson(LEDGER_KEY, ledger);
    const tEl = document.getElementById('moneyTxTitle');
    const aEl = document.getElementById('moneyTxAmount');
    if (tEl) tEl.value = '';
    if (aEl) aEl.value = '';
    window.renderMoneyHub();
  };

  window.addFuelLog = () => {
    const odo = Number(document.getElementById('fuelOdo')?.value || 0);
    const amt = Number(document.getElementById('fuelAmount')?.value || 0);
    const price = Number(document.getElementById('fuelPrice')?.value || 115.73);
    const isFullTank = Boolean(document.getElementById('fuelFullTank')?.checked);
    if (!(odo > 0 && amt > 0 && price > 0)) return;
    const liters = Number((amt / price).toFixed(3));
    const logs = loadJson(FUEL_KEY, []);
    const iso = new Date().toISOString().slice(0, 10);
    logs.push({ id: 'fl_' + Date.now(), date: iso, odo, liters, paise: toPaise(amt), isFullTank });
    logs.sort((a, b) => a.odo - b.odo);
    saveJson(FUEL_KEY, logs);

    const ledger = loadJson(LEDGER_KEY, []);
    ledger.unshift({
      id: 'tx_fl_' + Date.now(),
      date: iso,
      month: iso.slice(0, 7),
      type: 'expense',
      bucket: 'fuel',
      title: `Access 125 Fuel (${liters.toFixed(2)}L @ ${odo}km)`,
      paise: toPaise(amt)
    });
    saveJson(LEDGER_KEY, ledger);

    const oEl = document.getElementById('fuelOdo');
    const aEl = document.getElementById('fuelAmount');
    if (oEl) oEl.value = '';
    if (aEl) aEl.value = '';
    window.renderMoneyHub();
  };

  function computeMileageStats(logs) {
    const runs = [];
    let pendingLiters = 0;
    let lastFull = null;
    for (const entry of logs) {
      if (!entry.isFullTank) { pendingLiters += Number(entry.liters || 0); continue; }
      if (lastFull) {
        const dist = Number(entry.odo) - Number(lastFull.odo);
        const fuelUsed = pendingLiters + Number(entry.liters || 0);
        if (dist > 0 && fuelUsed > 0) runs.push({ date: entry.date, kmpl: dist / fuelUsed, dist, paise: entry.paise });
      }
      lastFull = entry;
      pendingLiters = 0;
    }
    const latest = runs.length ? runs[runs.length - 1].kmpl : null;
    const recent = runs.slice(-5);
    const avg = recent.length ? recent.reduce((s, r) => s + r.kmpl, 0) / recent.length : null;
    const totalPaise = logs.reduce((s, l) => s + (l.paise || 0), 0);
    const totalDist = runs.reduce((s, r) => s + r.dist, 0);
    const costPerKm = totalDist > 0 ? fromPaise(totalPaise) / totalDist : null;
    return { runs, latest, avg, costPerKm };
  }

  window.renderMoneyHub = () => {
    const ym = currentMonth();
    const ledger = loadJson(LEDGER_KEY, []).filter((x) => x.month === ym);
    let inc = 0, exp = 0, inv = 0, needs = 0, wants = 0, fuel = 0;
    for (const tx of ledger) {
      if (tx.type === 'income') inc += tx.paise;
      else if (tx.type === 'investment') inv += tx.paise;
      else {
        exp += tx.paise;
        if (tx.bucket === 'wants') wants += tx.paise;
        else if (tx.bucket === 'fuel') fuel += tx.paise;
        else needs += tx.paise;
      }
    }
    const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setT('moneyKpiIncome', fmtInr(inc));
    setT('moneyKpiSpend', fmtInr(exp));
    setT('moneyKpiInvest', fmtInr(inv));
    setT('moneyKpiSurplus', fmtInr(inc - exp - inv));

    const totalOut = Math.max(1, needs + wants + fuel + inv);
    const bar = document.getElementById('moneyCashflowBar');
    if (bar) {
      bar.innerHTML = [
        `<div class="bg-amber-400/80 h-full" style="width:${(needs/totalOut*100).toFixed(1)}%"></div>`,
        `<div class="bg-rose-400/80 h-full" style="width:${(wants/totalOut*100).toFixed(1)}%"></div>`,
        `<div class="bg-sky-400/80 h-full" style="width:${(fuel/totalOut*100).toFixed(1)}%"></div>`,
        `<div class="bg-emerald-400/80 h-full" style="width:${(inv/totalOut*100).toFixed(1)}%"></div>`
      ].join('');
    }
    const rate = inc > 0 ? Math.max(0, Math.round(((inc - exp) / inc) * 100)) : 0;
    setT('moneySavingsRate', `${rate}% saved`);

    const listEl = document.getElementById('moneyLedgerList');
    if (listEl) {
      listEl.innerHTML = ledger.length ? ledger.slice(0, 12).map((tx) => `
        <div class="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/10">
          <div>
            <div class="font-semibold text-slate-100">${tx.title}</div>
            <div class="text-[10px] text-slate-400">${tx.date} • ${tx.bucket}</div>
          </div>
          <div class="font-mono font-bold ${tx.type === 'income' ? 'text-emerald-300' : (tx.type === 'investment' ? 'text-sky-300' : 'text-amber-200')}">
            ${tx.type === 'income' ? '+' : '-'}${fmtInr(tx.paise)}
          </div>
        </div>
      `).join('') : '<div class="text-slate-400 text-[11px]">No entries for this month yet.</div>';
    }

    const logs = loadJson(FUEL_KEY, []);
    const stats = computeMileageStats(logs);
    setT('fuelLatestKmpl', stats.latest !== null ? stats.latest.toFixed(1) : '—');
    setT('fuelAvgKmpl', stats.avg !== null ? stats.avg.toFixed(1) : '—');
    setT('fuelCostPerKm', stats.costPerKm !== null ? '₹' + stats.costPerKm.toFixed(2) : '—');

    const svg = document.getElementById('fuelSparkline');
    if (svg && stats.runs.length >= 2) {
      const vals = stats.runs.slice(-10).map((r) => r.kmpl);
      const maxV = Math.max(...vals), minV = Math.min(...vals);
      const span = Math.max(0.5, maxV - minV);
      const pts = vals.map((v, i) => `${((i / (vals.length - 1)) * 270 + 5).toFixed(1)},${(38 - ((v - minV) / span) * 30).toFixed(1)}`).join(' ');
      svg.innerHTML = `<polyline fill="none" stroke="#34d399" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />`;
    } else if (svg) {
      svg.innerHTML = '<text x="140" y="26" text-anchor="middle" fill="#94a3b8" font-size="11">Log 2+ full-tank fills to plot km/L trend</text>';
    }
  };

  window.exportMoneyCsv = () => {
    const ledger = loadJson(LEDGER_KEY, []);
    const rows = ['id,date,month,type,bucket,title,amount_inr'];
    for (const r of ledger) {
      rows.push([r.id, r.date, r.month, r.type, r.bucket, `"${String(r.title || '').replaceAll('"', '""')}"`, fromPaise(r.paise).toFixed(2)].join(','));
    }
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `panchtattva-money-${currentMonth()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  document.addEventListener('DOMContentLoaded', () => setTimeout(() => window.renderMoneyHub && window.renderMoneyHub(), 200));
})();
