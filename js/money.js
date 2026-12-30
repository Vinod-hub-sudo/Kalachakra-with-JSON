/* ===== PanchTattva Money, Balance, Debts & Mobility Hub (v1.3.57) ===== */
(() => {
  const LEDGER_KEY = 'panchtattva_money_ledger_v1';
  const FUEL_KEY = 'panchtattva_fuel_logs_v1';
  const DEBT_KEY = 'panchtattva_debts_v1';
  const BAL_KEY = 'panchtattva_opening_balances_v1';

  const BUCKET_OPTIONS = {
    expense: [
      { value: 'needs', label: 'Needs (Bills & Groceries)' },
      { value: 'wants', label: 'Wants (Dining & Travel)' },
      { value: 'fuel', label: 'Mobility / Fuel' },
      { value: 'medical', label: 'Medical & Family' },
      { value: 'other_expense', label: 'Other Expense' }
    ],
    income: [
      { value: 'salary', label: 'Salary' },
      { value: 'freelance', label: 'Freelance / Consulting' },
      { value: 'dividends', label: 'Interest & Dividends' },
      { value: 'refund', label: 'Refund / Cashback' },
      { value: 'other_income', label: 'Other Income' }
    ],
    investment: [
      { value: 'sip', label: 'SIP / Mutual Funds' },
      { value: 'etf', label: 'Gold / Silver ETF' },
      { value: 'ppf', label: 'PPF / EPF' },
      { value: 'stocks', label: 'Equities / Stocks' }
    ],
    credit_card: [
      { value: 'cc_shopping', label: 'Shopping & Online' },
      { value: 'cc_dining', label: 'Dining & Food' },
      { value: 'cc_bills', label: 'Bills & Utilities' },
      { value: 'cc_travel', label: 'Travel & Fuel' },
      { value: 'cc_emi_fee', label: 'EMI / Card Fee' },
      { value: 'cc_bill_payment', label: 'Card Bill Payment (Bank→CC)' },
      { value: 'cc_other', label: 'Other Card Spend' }
    ],
    debt: [
      { value: 'debt_given_out', label: 'Debt Given (Outflow)' },
      { value: 'debt_given_received', label: 'Debt Recovered (Inflow)' },
      { value: 'debt_payable_paid', label: 'Debt / EMI Paid (Outflow)' },
      { value: 'debt_payable_pending', label: 'Payable (Pending)' }
    ],
    transfer: [
      { value: 'cdm', label: 'CDM / Cash Deposit' },
      { value: 'atm', label: 'ATM Withdrawal' },
      { value: 'upi', label: 'UPI Transfer' },
      { value: 'imps', label: 'IMPS' },
      { value: 'neft', label: 'NEFT' },
      { value: 'rtgs', label: 'RTGS' },
      { value: 'cheque', label: 'Cheque Deposit' },
      { value: 'netbanking', label: 'Net Banking' },
      { value: 'other', label: 'Other Transfer' }
    ]
  };
  const TRANSFER_METHOD_LABELS = {
    cdm: 'CDM / Cash Deposit',
    atm: 'ATM Withdrawal',
    upi: 'UPI',
    imps: 'IMPS',
    neft: 'NEFT',
    rtgs: 'RTGS',
    cheque: 'Cheque',
    netbanking: 'Net Banking',
    other: 'Other'
  };
  const ACC_SHORT = { bank: 'Bank', cash: 'Cash', card: 'Card' };
  const ACC_ICON = { bank: '🏦', cash: '💵', card: '💳' };

  const localIso = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isInflowTx = (tx) => tx.type === 'income' || tx.bucket === 'debt_given_received';
  const isCardTx = (tx) => (tx.type === 'credit_card' || tx.account === 'card') && tx.type !== 'transfer' && tx.bucket !== 'cc_bill_payment' && tx.bucket !== 'debt_payable_pending';
  // Fuel ledger row belonging to a fuel log (falls back to matching for older entries)
  const isFuelTxFor = (tx, log) => tx.linkedFuelId === log.id || (!tx.linkedFuelId && String(tx.id).startsWith('tx_fl_') && tx.date === log.date && tx.paise === log.paise && String(tx.title).includes(`@ ${log.odo}km`));
  const toPaise = (inr) => Math.round((Number(inr) || 0) * 100);
  const fromPaise = (p) => (Number(p) || 0) / 100;
  const makeId = (prefix) => `${prefix}${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const getDefaultFuelRate = () => {
    try {
      const r = typeof window.getHydFuelRates === 'function' ? window.getHydFuelRates() : null;
      if (r && typeof r.petrol === 'number' && r.petrol > 50) return r.petrol;
    } catch (_) {}
    return 116.15;
  };
  const fmtInr = (p) => {
    const val = fromPaise(p);
    const sign = val < 0 ? '-' : '';
    return `${sign}₹${Math.abs(val).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  };

  function loadJson(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      return v !== null ? v : fallback;
    } catch (_) { return fallback; }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function defaultMonthStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }
  function currentMonth() {
    const inp = document.getElementById('moneyMonthInput');
    if (inp && !inp.value) inp.value = defaultMonthStr();
    return (inp && inp.value) ? inp.value : defaultMonthStr();
  }
  function showToast(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg;
    setTimeout(() => { if (el.textContent === msg) el.textContent = ''; }, 2600);
  }

  function computeLedgerDeltas(allLedger) {
    let bankDelta = 0, cashDelta = 0;
    for (const tx of allLedger) {
      const p = Number(tx.paise || 0);
      if (tx.type === 'transfer') {
        const fromA = tx.account || 'bank';
        const toA = tx.toAccount || (fromA === 'cash' ? 'bank' : 'cash');
        if (fromA === toA) continue;
        if (fromA === 'cash') cashDelta -= p;
        else if (fromA === 'bank') bankDelta -= p;
        if (toA === 'cash') cashDelta += p;
        else if (toA === 'bank') bankDelta += p;
        continue;
      }
      if (tx.bucket === 'debt_payable_pending') continue;
      if ((tx.type === 'credit_card' || tx.account === 'card') && tx.bucket !== 'cc_bill_payment') continue;
      const isInflow = tx.type === 'income' || tx.bucket === 'debt_given_received';
      const delta = isInflow ? p : -p;
      if ((tx.account || 'bank') === 'cash') cashDelta += delta;
      else bankDelta += delta;
    }
    return { bankDelta, cashDelta };
  }

  window.toggleBalanceEditor = (focusField) => {
    const panel = document.getElementById('balEditorPanel');
    if (!panel) return;
    const trPanel = document.getElementById('transferQuickPanel');
    if (trPanel) { trPanel.classList.add('hidden'); trPanel.style.display = 'none'; }
    const willOpen = focusField ? true : panel.classList.contains('hidden');
    if (!willOpen) {
      panel.classList.add('hidden');
      panel.style.display = 'none';
      return;
    }
    panel.classList.remove('hidden');
    panel.style.display = 'block';
    const allLedger = loadJson(LEDGER_KEY, []);
    const { bankDelta, cashDelta } = computeLedgerDeltas(allLedger);
    const opening = loadJson(BAL_KEY, { bankPaise: 0, cashPaise: 0 });
    const bankCur = Number(opening.bankPaise || 0) + bankDelta;
    const cashCur = Number(opening.cashPaise || 0) + cashDelta;

    const bInp = document.getElementById('balBankInput');
    const cInp = document.getElementById('balCashInput');
    if (bInp) bInp.value = fromPaise(bankCur).toFixed(2).replace(/\.00$/, '');
    if (cInp) cInp.value = fromPaise(cashCur).toFixed(2).replace(/\.00$/, '');

    const note = document.getElementById('balOffsetNote');
    if (note) note.textContent = `Ledger Δ: Bank ${fmtInr(bankDelta)} • Cash ${fmtInr(cashDelta)}`;

    if (focusField === 'bank' && bInp) setTimeout(() => bInp.focus(), 50);
    if (focusField === 'cash' && cInp) setTimeout(() => cInp.focus(), 50);
  };

  window.saveInlineBalances = () => {
    const bVal = document.getElementById('balBankInput')?.value ?? '';
    const cVal = document.getElementById('balCashInput')?.value ?? '';
    const targetBankPaise = toPaise(String(bVal).replace(/,/g, ''));
    const targetCashPaise = toPaise(String(cVal).replace(/,/g, ''));
    const allLedger = loadJson(LEDGER_KEY, []);
    const { bankDelta, cashDelta } = computeLedgerDeltas(allLedger);

    // Store opening offset so displayed balance ALWAYS equals targetBankPaise / targetCashPaise
    saveJson(BAL_KEY, {
      bankPaise: targetBankPaise - bankDelta,
      cashPaise: targetCashPaise - cashDelta
    });

    const panel = document.getElementById('balEditorPanel');
    if (panel) { panel.classList.add('hidden'); panel.style.display = 'none'; }
    showToast('moneyEntryToast', `Updated Bank ${fmtInr(targetBankPaise)} • Cash ${fmtInr(targetCashPaise)}`);
    window.renderMoneyHub();
    window.renderMoneyVisuals && window.renderMoneyVisuals();
  };

  window.editOpeningBalances = () => window.toggleBalanceEditor('bank');

  function getCurrentBalances() {
    const allLedger = loadJson(LEDGER_KEY, []);
    const { bankDelta, cashDelta } = computeLedgerDeltas(allLedger);
    const opening = loadJson(BAL_KEY, { bankPaise: 0, cashPaise: 0 });
    return {
      bankPaise: Number(opening.bankPaise || 0) + bankDelta,
      cashPaise: Number(opening.cashPaise || 0) + cashDelta
    };
  }

  window.toggleTransferPanel = (forceOpen) => {
    const panel = document.getElementById('transferQuickPanel');
    if (!panel) return;
    const balPanel = document.getElementById('balEditorPanel');
    if (balPanel) { balPanel.classList.add('hidden'); balPanel.style.display = 'none'; }
    const willOpen = typeof forceOpen === 'boolean' ? forceOpen : panel.classList.contains('hidden');
    if (!willOpen) {
      panel.classList.add('hidden');
      panel.style.display = 'none';
      return;
    }
    panel.classList.remove('hidden');
    panel.style.display = 'block';
    const dInp = document.getElementById('trDate');
    if (dInp && !dInp.value) dInp.value = localIso();
    window.updateTransferPreview();
  };

  window.applyTransferPreset = (fromA, toA, method) => {
    const fEl = document.getElementById('trFromAccount');
    const tEl = document.getElementById('trToAccount');
    const mEl = document.getElementById('trMethod');
    if (fEl) fEl.value = fromA;
    if (tEl) tEl.value = toA;
    if (mEl && method) mEl.value = method;
    window.updateTransferPreview();
  };

  window.swapTransferAccounts = () => {
    const fEl = document.getElementById('trFromAccount');
    const tEl = document.getElementById('trToAccount');
    const mEl = document.getElementById('trMethod');
    if (!fEl || !tEl) return;
    const tmp = fEl.value;
    fEl.value = tEl.value;
    tEl.value = tmp;
    if (mEl) {
      if (fEl.value === 'cash' && tEl.value === 'bank') mEl.value = 'cdm';
      else if (fEl.value === 'bank' && tEl.value === 'cash') mEl.value = 'atm';
    }
    window.updateTransferPreview();
  };

  window.swapQuickTransferAccounts = () => {
    const fEl = document.getElementById('moneyTxFromAccount');
    const tEl = document.getElementById('moneyTxToAccount');
    const bEl = document.getElementById('moneyTxBucket');
    if (!fEl || !tEl) return;
    const tmp = fEl.value;
    fEl.value = tEl.value;
    tEl.value = tmp;
    if (bEl) {
      if (fEl.value === 'cash' && tEl.value === 'bank') bEl.value = 'cdm';
      else if (fEl.value === 'bank' && tEl.value === 'cash') bEl.value = 'atm';
    }
  };

  window.updateTransferPreview = () => {
    const el = document.getElementById('trPreviewLine');
    if (!el) return;
    const fromA = document.getElementById('trFromAccount')?.value || 'cash';
    const toA = document.getElementById('trToAccount')?.value || 'bank';
    const amt = Number(document.getElementById('trAmount')?.value || 0);
    const { bankPaise, cashPaise } = getCurrentBalances();
    const p = toPaise(amt);
    if (!(amt > 0)) {
      el.textContent = `${ACC_ICON[fromA] || ''} ${ACC_SHORT[fromA]} → ${ACC_ICON[toA] || ''} ${ACC_SHORT[toA]} • Bank ${fmtInr(bankPaise)} • Cash ${fmtInr(cashPaise)}`;
      return;
    }
    if (fromA === toA) {
      el.textContent = `Self-transfer (${ACC_SHORT[fromA]} → ${ACC_SHORT[toA]}): ${fmtInr(p)} logged cleanly (total ${ACC_SHORT[fromA]} unchanged).`;
      return;
    }
    let nextBank = bankPaise, nextCash = cashPaise;
    if (fromA === 'bank') nextBank -= p;
    if (fromA === 'cash') nextCash -= p;
    if (toA === 'bank') nextBank += p;
    if (toA === 'cash') nextCash += p;
    const parts = [];
    if (fromA === 'cash' || toA === 'cash') parts.push(`Cash ${fmtInr(cashPaise)} → ${fmtInr(nextCash)}`);
    if (fromA === 'bank' || toA === 'bank') parts.push(`Bank ${fmtInr(bankPaise)} → ${fmtInr(nextBank)}`);
    if (toA === 'card') parts.push(`Card debt −${fmtInr(p)}`);
    el.textContent = parts.join('  •  ');
  };

  window.addTransferEntry = () => {
    const fromA = document.getElementById('trFromAccount')?.value || 'cash';
    const toA = document.getElementById('trToAccount')?.value || 'bank';
    const method = document.getElementById('trMethod')?.value || 'other';
    const amt = Number(document.getElementById('trAmount')?.value || 0);
    const date = document.getElementById('trDate')?.value || localIso();
    const note = (document.getElementById('trNote')?.value || '').trim();
    if (!(amt > 0)) {
      showToast('transferToast', '⚠ Enter amount > ₹0');
      document.getElementById('trAmount')?.focus();
      return;
    }
    const methodLbl = TRANSFER_METHOD_LABELS[method] || method.toUpperCase();
    const title = note || `${ACC_SHORT[fromA]} → ${ACC_SHORT[toA]} (${methodLbl})`;
    const ledger = loadJson(LEDGER_KEY, []);
    const paise = toPaise(amt);
    ledger.unshift({
      id: makeId('tx_tr_'),
      date,
      month: date.slice(0, 7),
      type: 'transfer',
      bucket: method,
      method,
      account: fromA,
      toAccount: toA,
      title,
      paise
    });
    saveJson(LEDGER_KEY, ledger);
    const aEl = document.getElementById('trAmount');
    const nEl = document.getElementById('trNote');
    if (aEl) aEl.value = '';
    if (nEl) nEl.value = '';
    showToast('transferToast', `✓ ${ACC_SHORT[fromA]} → ${ACC_SHORT[toA]} ${fmtInr(paise)}`);
    showToast('moneyEntryToast', `⇄ Transferred ${fmtInr(paise)} (${ACC_SHORT[fromA]} → ${ACC_SHORT[toA]})`);
    window.renderMoneyHub();
    window.updateTransferPreview();
  };

  window.syncMoneyBucketOptions = () => {
    const typeEl = document.getElementById('moneyTxType');
    const bucketEl = document.getElementById('moneyTxBucket');
    const accEl = document.getElementById('moneyTxAccount');
    const trRow = document.getElementById('moneyTxTransferRow');
    if (!typeEl || !bucketEl) return;
    const isTr = typeEl.value === 'transfer';
    const opts = BUCKET_OPTIONS[typeEl.value] || BUCKET_OPTIONS.expense;
    bucketEl.innerHTML = opts.map(o => `<option value="${o.value}">${o.label}</option>`).join('');
    if (trRow) trRow.classList.toggle('hidden', !isTr);
    if (accEl) {
      accEl.classList.toggle('hidden', isTr);
      if (!isTr) {
        if (typeEl.value === 'credit_card') accEl.value = 'card';
        else if (accEl.value === 'card') accEl.value = 'bank';
      }
    }
    if (typeof window.localizeSelectsAndAdminTab === 'function') window.localizeSelectsAndAdminTab();
  };

  window.addMoneyEntry = () => {
    const type = document.getElementById('moneyTxType')?.value || 'expense';
    const bucket = document.getElementById('moneyTxBucket')?.value || 'needs';
    const titleRaw = (document.getElementById('moneyTxTitle')?.value || '').trim();
    const amt = Number(document.getElementById('moneyTxAmount')?.value || 0);
    if (!(amt > 0)) return;
    const ledger = loadJson(LEDGER_KEY, []);
    const now = new Date();
    const ym = currentMonth();
    const date = localIso(now).startsWith(ym) ? localIso(now) : `${ym}-01`;
    if (type === 'transfer') {
      const fromA = document.getElementById('moneyTxFromAccount')?.value || 'cash';
      const toA = document.getElementById('moneyTxToAccount')?.value || 'bank';
      const methodLbl = TRANSFER_METHOD_LABELS[bucket] || bucket.toUpperCase();
      ledger.unshift({
        id: makeId('tx_tr_'),
        date,
        month: ym,
        type: 'transfer',
        bucket,
        method: bucket,
        account: fromA,
        toAccount: toA,
        title: titleRaw || `${ACC_SHORT[fromA]} → ${ACC_SHORT[toA]} (${methodLbl})`,
        paise: toPaise(amt)
      });
      saveJson(LEDGER_KEY, ledger);
      const tEl = document.getElementById('moneyTxTitle');
      const aEl = document.getElementById('moneyTxAmount');
      if (tEl) tEl.value = '';
      if (aEl) aEl.value = '';
      showToast('moneyEntryToast', `⇄ Transferred ${fmtInr(toPaise(amt))} (${ACC_SHORT[fromA]} → ${ACC_SHORT[toA]})`);
      window.renderMoneyHub();
      return;
    }
    let account = document.getElementById('moneyTxAccount')?.value || 'bank';
    if (bucket === 'cc_bill_payment' && account === 'card') account = 'bank';
    else if (type === 'credit_card' && bucket !== 'cc_bill_payment') account = 'card';
    const title = titleRaw || bucket.replace(/_/g, ' ');
    ledger.unshift({
      id: makeId('tx_'),
      date,
      month: ym,
      type,
      bucket,
      account,
      title,
      paise: toPaise(amt)
    });
    saveJson(LEDGER_KEY, ledger);
    const tEl = document.getElementById('moneyTxTitle');
    const aEl = document.getElementById('moneyTxAmount');
    if (tEl) tEl.value = '';
    if (aEl) aEl.value = '';
    showToast('moneyEntryToast', `Saved ${fmtInr(toPaise(amt))} (${account}, ${date})`);
    window.renderMoneyHub();
  };

  window.deleteMoneyEntry = (id) => {
    let ledger = loadJson(LEDGER_KEY, []);
    const tx = ledger.find(x => x.id === id);
    if (!tx) return;
    if (tx.linkedDebtId) {
      const debts = loadJson(DEBT_KEY, []);
      const debt = debts.find(d => d.id === tx.linkedDebtId);
      if (debt && (tx.isSettlement || debt.settlementTxId === tx.id)) {
        debt.settled = false;
        debt.paid = false;
        delete debt.settlementTxId;
        saveJson(DEBT_KEY, debts);
      } else if (debt) {
        if (!confirm('This also deletes the debt record and its settlement. Continue?')) return;
        saveJson(DEBT_KEY, debts.filter(d => d.id !== debt.id));
        ledger = ledger.filter(x => x.linkedDebtId !== debt.id);
      }
    }
    const logs = loadJson(FUEL_KEY, []);
    const linkedFuelLogs = logs.filter(l => isFuelTxFor(tx, l));
    if (linkedFuelLogs.length && !confirm('This also deletes the linked fuel log and updates mileage. Continue?')) return;
    if (linkedFuelLogs.length) saveJson(FUEL_KEY, logs.filter(l => !isFuelTxFor(tx, l)));
    saveJson(LEDGER_KEY, ledger.filter(x => x.id !== id));
    window.renderMoneyHub();
  };

  window.syncEditBucketOptions = (selectedVal) => {
    const typeEl = document.getElementById('editTxType');
    const bucketEl = document.getElementById('editTxBucket');
    const trFields = document.getElementById('editTxTransferFields');
    const accLbl = document.getElementById('editTxAccountLabel');
    if (!typeEl || !bucketEl) return;
    const isTr = typeEl.value === 'transfer';
    const opts = BUCKET_OPTIONS[typeEl.value] || BUCKET_OPTIONS.expense;
    bucketEl.innerHTML = opts.map(o => `<option value="${o.value}">${o.label}</option>`).join('');
    if (selectedVal && opts.some(o => o.value === selectedVal)) bucketEl.value = selectedVal;
    if (trFields) trFields.classList.toggle('hidden', !isTr);
    if (accLbl) accLbl.textContent = isTr ? 'From Account (Debit)' : 'Account';
    if (typeof window.localizeSelectsAndAdminTab === 'function') window.localizeSelectsAndAdminTab();
  };

  window.openEditMoneyEntry = (id) => {
    const ledger = loadJson(LEDGER_KEY, []);
    const tx = ledger.find(x => x.id === id);
    if (!tx) return;
    const panel = document.getElementById('moneyEditPanel');
    if (!panel) return;
    panel.classList.remove('hidden');
    panel.style.display = 'flex';
    const setV = (elId, val) => { const el = document.getElementById(elId); if (el) el.value = val; };
    setV('editTxId', tx.id);
    setV('editTxType', tx.type || 'expense');
    window.syncEditBucketOptions(tx.bucket || tx.method || '');
    setV('editTxTitle', tx.title || '');
    setV('editTxAmount', fromPaise(tx.paise || 0).toFixed(2).replace(/\.00$/, ''));
    setV('editTxDate', tx.date || localIso());
    setV('editTxAccount', tx.account || (tx.type === 'credit_card' ? 'card' : 'bank'));
    if (tx.type === 'transfer') {
      setV('editTxToAccount', tx.toAccount || ((tx.account || 'bank') === 'cash' ? 'bank' : 'cash'));
      setV('editTxMethod', tx.method || tx.bucket || 'upi');
    }
  };

  window.cancelEditMoneyEntry = () => {
    const panel = document.getElementById('moneyEditPanel');
    if (panel) { panel.classList.add('hidden'); panel.style.display = 'none'; }
  };

  window.saveEditMoneyEntry = () => {
    const id = document.getElementById('editTxId')?.value || '';
    if (!id) return;
    const ledger = loadJson(LEDGER_KEY, []);
    const tx = ledger.find(x => x.id === id);
    if (!tx) return;
    const newType = document.getElementById('editTxType')?.value || tx.type;
    const newBucket = document.getElementById('editTxBucket')?.value || tx.bucket;
    const newTitle = (document.getElementById('editTxTitle')?.value || '').trim() || newBucket.replace(/_/g, ' ');
    const newAmt = Number(document.getElementById('editTxAmount')?.value || 0);
    const newDate = document.getElementById('editTxDate')?.value || tx.date;
    const newAccount = document.getElementById('editTxAccount')?.value || tx.account || 'bank';
    if (!(newAmt > 0)) return;
    const logs = loadJson(FUEL_KEY, []);
    const log = logs.find(l => isFuelTxFor(tx, l));
    if (!tx.linkedDebtId && !log) {
      tx.type = newType;
      tx.bucket = newBucket;
    }
    if (newType === 'transfer') {
      tx.toAccount = document.getElementById('editTxToAccount')?.value || 'bank';
      tx.method = document.getElementById('editTxMethod')?.value || newBucket || 'upi';
      tx.bucket = tx.method;
    } else {
      delete tx.toAccount;
      delete tx.method;
    }
    tx.title = newTitle;
    tx.paise = toPaise(newAmt);
    tx.date = newDate;
    tx.month = newDate.slice(0, 7);
    tx.account = newAccount;
    if (log) {
      tx.linkedFuelId = log.id;
      if (log.paise) log.liters = Number((log.liters * tx.paise / log.paise).toFixed(3));
      Object.assign(log, { paise: tx.paise, date: newDate, account: newAccount });
      tx.title = `${getFuelVehicleLabel()} Fuel (${Number(log.liters || 0).toFixed(2)}L @ ${log.odo}km${log.isFullTank ? ' • Full' : ' • Partial'})`;
      saveJson(FUEL_KEY, logs);
    }
    if (tx.linkedDebtId && !tx.isSettlement) {
      const debts = loadJson(DEBT_KEY, []);
      const debt = debts.find(d => d.id === tx.linkedDebtId);
      if (debt && debt.settlementTxId !== tx.id) {
        Object.assign(debt, { paise: tx.paise, givenDate: newDate, account: newAccount });
        saveJson(DEBT_KEY, debts);
      }
    }
    saveJson(LEDGER_KEY, ledger);
    window.cancelEditMoneyEntry();
    showToast('moneyEntryToast', `Updated ${tx.title}`);
    window.renderMoneyHub();
  };

  window.addDebtEntry = () => {
    const kindRaw = document.getElementById('debtKind')?.value || 'given';
    const name = (document.getElementById('debtName')?.value || '').trim();
    const amt = Number(document.getElementById('debtAmount')?.value || 0);
    const givenDate = document.getElementById('debtGivenDate')?.value || localIso();
    const account = document.getElementById('debtAccount')?.value || 'bank';
    if (!name) {
      showToast('debtStatusMsg', '⚠ Enter person / lender name first.');
      document.getElementById('debtName')?.focus();
      return;
    }
    if (!(amt > 0)) {
      showToast('debtStatusMsg', '⚠ Enter a valid amount greater than ₹0.');
      document.getElementById('debtAmount')?.focus();
      return;
    }

    const debts = loadJson(DEBT_KEY, []);
    const paise = toPaise(amt);
    const debtId = makeId('db_');
    debts.unshift({
      id: debtId,
      kind: kindRaw, // 'given' or 'payable'
      name,
      paise,
      givenDate,
      account,
      settled: false
    });
    saveJson(DEBT_KEY, debts);

    const ledger = loadJson(LEDGER_KEY, []);
    if (kindRaw === 'given') {
      // Giving debt deducts from Bank/Cash balance immediately in the ledger
      ledger.unshift({
        id: makeId('tx_dg_'),
        date: givenDate,
        month: givenDate.slice(0, 7),
        type: 'debt',
        bucket: 'debt_given_out',
        account,
        title: `Debt given to ${name}`,
        paise,
        linkedDebtId: debtId
      });
    } else {
      // Payable debt shows up in Recent Entries -> Debt as Pending (does NOT deduct Bank/Cash until paid)
      ledger.unshift({
        id: makeId('tx_dp_'),
        date: givenDate,
        month: givenDate.slice(0, 7),
        type: 'debt',
        bucket: 'debt_payable_pending',
        account,
        title: `Payable to ${name} (Pending)`,
        paise,
        linkedDebtId: debtId
      });
    }
    saveJson(LEDGER_KEY, ledger);

    const nEl = document.getElementById('debtName');
    const aEl = document.getElementById('debtAmount');
    if (nEl) nEl.value = '';
    if (aEl) aEl.value = '';
    showToast('debtStatusMsg', `✓ Saved ${kindRaw === 'given' ? 'debt given to' : 'payable to'} ${name} (${fmtInr(paise)})`);
    window.renderMoneyHub();
  };

  window.toggleDebtSettled = (id) => {
    const debts = loadJson(DEBT_KEY, []);
    const target = debts.find(d => d.id === id);
    if (!target) return;
    target.settled = !target.settled;
    saveJson(DEBT_KEY, debts);

    const ledger = loadJson(LEDGER_KEY, []);
    const isGiven = (target.kind || (target.dtype === 'lent' ? 'given' : 'payable')) === 'given';
    const settleBucket = isGiven ? 'debt_given_received' : 'debt_payable_paid';
    const settleTitle = isGiven ? `Received back from ${target.name}` : `Paid debt to ${target.name}`;

    if (target.settled) {
      const today = localIso();
      const settleTxId = makeId('tx_ds_');
      target.settlementTxId = settleTxId;
      saveJson(DEBT_KEY, debts);
      ledger.unshift({
        id: settleTxId,
        date: today,
        month: today.slice(0, 7),
        type: isGiven ? 'income' : 'debt',
        bucket: settleBucket,
        account: target.account || 'bank',
        title: settleTitle,
        paise: target.paise,
        linkedDebtId: target.id,
        isSettlement: true
      });
      saveJson(LEDGER_KEY, ledger);
    } else {
      // Undo: remove the settlement transaction so Bank/Cash/Totals revert cleanly
      const filtered = ledger.filter(tx => {
        if (target.settlementTxId && tx.id === target.settlementTxId) return false;
        if (tx.linkedDebtId === target.id && (tx.isSettlement || tx.bucket === 'debt_given_received' || tx.bucket === 'debt_payable_paid')) return false;
        // Legacy fallback for settlements created before v1.3.92
        if (!tx.linkedDebtId && tx.bucket === settleBucket && tx.title === settleTitle && Number(tx.paise || 0) === Number(target.paise || 0)) return false;
        return true;
      });
      delete target.settlementTxId;
      saveJson(DEBT_KEY, debts);
      saveJson(LEDGER_KEY, filtered);
    }
    window.renderMoneyHub();
  };

  window.deleteDebtEntry = (id) => {
    const debts = loadJson(DEBT_KEY, []);
    const target = debts.find(d => d.id === id);
    saveJson(DEBT_KEY, debts.filter(d => d.id !== id));
    if (target) {
      const ledger = loadJson(LEDGER_KEY, []).filter(tx => {
        if (tx.linkedDebtId === id) return false;
        if (target.settlementTxId && tx.id === target.settlementTxId) return false;
        return true;
      });
      saveJson(LEDGER_KEY, ledger);
    }
    window.renderMoneyHub();
  };

  window.addFuelLog = () => {
    const odo = Number(document.getElementById('fuelOdo')?.value || 0);
    const amt = Number(document.getElementById('fuelAmount')?.value || 0);
    const price = Number(document.getElementById('fuelPrice')?.value || getDefaultFuelRate());
    const account = document.getElementById('fuelAccount')?.value || 'bank';
    const isFullTank = Boolean(document.getElementById('fuelFullTank')?.checked);
    if (!(odo > 0 && amt > 0 && price > 0)) return;
    const liters = Number((amt / price).toFixed(3));
    const logs = loadJson(FUEL_KEY, []);
    const logId = makeId('fl_');
    const iso = (document.getElementById('fuelDate')?.value || localIso());
    logs.push({ id: logId, date: iso, odo, liters, paise: toPaise(amt), isFullTank, account });
    logs.sort((a, b) => a.odo - b.odo);
    saveJson(FUEL_KEY, logs);

    const ledger = loadJson(LEDGER_KEY, []);
    ledger.unshift({
      id: makeId('tx_fl_'),
      date: iso,
      month: iso.slice(0, 7),
      type: 'expense',
      bucket: 'fuel',
      linkedFuelId: logId,
      account,
      title: `${getFuelVehicleLabel()} Fuel (${liters.toFixed(2)}L @ ${odo}km${isFullTank ? ' • Full' : ' • Partial'})`,
      paise: toPaise(amt)
    });
    saveJson(LEDGER_KEY, ledger);

    const oEl = document.getElementById('fuelOdo');
    const aEl = document.getElementById('fuelAmount');
    if (oEl) oEl.value = '';
    if (aEl) aEl.value = '';
    showToast('fuelStatusMsg', isFullTank ? `Full tank saved (${liters.toFixed(2)} L)` : `Partial top-up queued (+${liters.toFixed(2)} L pending)`);
    window.renderMoneyHub();
  };

  function computeMileageStats(logs) {
    const runs = [];
    let pendingLiters = 0;
    let pendingPaise = 0;
    let lastFull = null;
    for (const entry of logs) {
      if (!entry.isFullTank) { pendingLiters += Number(entry.liters || 0); pendingPaise += Number(entry.paise || 0); continue; }
      if (lastFull) {
        const dist = Number(entry.odo) - Number(lastFull.odo);
        const fuelUsed = pendingLiters + Number(entry.liters || 0);
        if (dist > 0 && fuelUsed > 0) runs.push({ date: entry.date, kmpl: dist / fuelUsed, dist, paise: pendingPaise + Number(entry.paise || 0) });
      }
      lastFull = entry;
      pendingLiters = 0;
      pendingPaise = 0;
    }
    let estKmpl = null, totalSpanDist = 0;
    if (logs.length >= 2) {
      totalSpanDist = Math.max(0, Number(logs[logs.length - 1].odo) - Number(logs[0].odo));
      const spanLiters = logs.slice(1).reduce((s, l) => s + Number(l.liters || 0), 0);
      if (totalSpanDist > 0 && spanLiters > 0) estKmpl = totalSpanDist / spanLiters;
    }
    const latest = runs.length ? runs[runs.length - 1].kmpl : null;
    const recent = runs.slice(-5);
    const avg = recent.length ? recent.reduce((s, r) => s + r.kmpl, 0) / recent.length : null;
    const exactDist = runs.reduce((s, r) => s + r.dist, 0);
    const distForCost = exactDist > 0 ? exactDist : totalSpanDist;
    const costPaise = exactDist > 0 ? runs.reduce((s, r) => s + r.paise, 0) : logs.slice(1).reduce((s, l) => s + Number(l.paise || 0), 0);
    const costPerKm = distForCost > 0 ? fromPaise(costPaise) / distForCost : null;
    return { runs, latest, avg, estKmpl, pendingLiters, totalDist: distForCost, costPerKm };
  }

  window.renderMoneyHub = () => {
    let allLedger = loadJson(LEDGER_KEY, []);
    const rawDebts = loadJson(DEBT_KEY, []);
    let ledgerMutated = false;
    for (const d of rawDebts) {
      const kind = d.kind || (d.dtype === 'lent' ? 'given' : 'payable');
      const hasLinked = allLedger.some(tx => tx.linkedDebtId === d.id);
      if (!hasLinked) {
        const dt = d.givenDate || d.createdAt || d.dueDate || localIso();
        allLedger.unshift({
          id: 'tx_sync_' + d.id,
          date: dt,
          month: dt.slice(0, 7),
          type: 'debt',
          bucket: kind === 'given' ? 'debt_given_out' : 'debt_payable_pending',
          account: d.account || 'bank',
          title: kind === 'given' ? `Debt given to ${d.name}` : `Payable to ${d.name}${d.settled ? '' : ' (Pending)'}`,
          paise: Number(d.paise || 0),
          linkedDebtId: d.id
        });
        ledgerMutated = true;
      }
    }
    if (ledgerMutated) saveJson(LEDGER_KEY, allLedger);
    const opening = loadJson(BAL_KEY, { bankPaise: 0, cashPaise: 0 });
    let bankBal = Number(opening.bankPaise || 0);
    let cashBal = Number(opening.cashPaise || 0);

    // Live cumulative balance across all ledger entries (Bank vs Cash, transfer-aware)
    const liveDeltas = computeLedgerDeltas(allLedger);
    bankBal += liveDeltas.bankDelta;
    cashBal += liveDeltas.cashDelta;
    const liquidTotal = bankBal + cashBal;

    // Debts (normalize legacy entries if any)
    const debts = loadJson(DEBT_KEY, []).map(d => ({
      ...d,
      kind: d.kind || (d.dtype === 'lent' ? 'given' : 'payable'),
      givenDate: d.givenDate || d.createdAt || d.dueDate || '',
      settled: Boolean(d.settled ?? d.paid)
    }));
    const givenList = debts.filter(d => d.kind === 'given');
    const payList = debts.filter(d => d.kind === 'payable');
    const givenOpen = givenList.filter(d => !d.settled).reduce((s, d) => s + (d.paise || 0), 0);
    const payOpen = payList.filter(d => !d.settled).reduce((s, d) => s + (d.paise || 0), 0);
    const investCumulative = allLedger
      .filter(tx => tx.type === 'investment')
      .reduce((s, tx) => s + Number(tx.paise || 0), 0);
    // Unpaid Credit Card debt = cumulative CC spends minus CC bill payments & card transfers
    let ccUnpaidPaise = 0;
    for (const tx of allLedger) {
      const p = Number(tx.paise || 0);
      if (tx.type === 'transfer') {
        const fromA = tx.account || 'bank';
        const toA = tx.toAccount || (fromA === 'cash' ? 'bank' : 'cash');
        if (fromA !== toA) {
          if (toA === 'card') ccUnpaidPaise -= p;
          else if (fromA === 'card') ccUnpaidPaise += p;
        }
        continue;
      }
      if (tx.bucket === 'cc_bill_payment') ccUnpaidPaise -= p;
      else if (isCardTx(tx)) ccUnpaidPaise += (isInflowTx(tx) ? -1 : 1) * p;
    }
    ccUnpaidPaise = Math.max(0, ccUnpaidPaise);
    const netExInv = liquidTotal + givenOpen - payOpen - ccUnpaidPaise;
    const netIncInv = netExInv + investCumulative;

    const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setT('moneyLiquidTotal', fmtInr(liquidTotal));
    setT('moneyBankBal', fmtInr(bankBal));
    setT('moneyCashBal', fmtInr(cashBal));
    setT('moneyNetExInv', fmtInr(netExInv));
    setT('moneyNetIncInv', fmtInr(netIncInv));
    setT('debtGivenTotal', fmtInr(givenOpen));
    setT('debtPayTotal', fmtInr(payOpen));

    // Render 2 separate debt lists
    const renderDebtRow = (d, isGiven) => `
      <div class="flex items-center justify-between gap-2 p-2 rounded-xl bg-white/5 border border-white/10 ${d.settled ? 'opacity-55' : ''}">
        <div class="min-w-0">
          <div class="font-semibold text-slate-100 truncate ${d.settled ? 'line-through' : ''}">${esc(d.name)}</div>
          <div class="text-[10px] text-slate-400">${d.givenDate ? d.givenDate + ' • ' : ''}${(d.account || 'bank') === 'cash' ? 'Cash' : 'Bank'}</div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <span class="font-mono font-bold ${isGiven ? 'text-emerald-300' : 'text-rose-300'}">${fmtInr(d.paise)}</span>
          <button type="button" onclick="window.toggleDebtSettled('${d.id}')" class="px-2 py-0.5 rounded ${d.settled ? 'bg-slate-600/30 text-slate-300 border-slate-400/30' : 'bg-amber-500/20 text-amber-200 border-amber-400/40'} text-[9px] font-bold border">${d.settled ? 'Undo' : (isGiven ? 'Mark Received' : 'Mark Paid')}</button>
          <button type="button" onclick="window.deleteDebtEntry('${d.id}')" class="text-[10px] text-slate-400 hover:text-rose-300 px-1" title="Delete">✕</button>
        </div>
      </div>`;

    const givenEl = document.getElementById('debtGivenList');
    if (givenEl) givenEl.innerHTML = givenList.length ? givenList.map(d => renderDebtRow(d, true)).join('') : '<div class="text-slate-400 text-[11px]">No debts given yet.</div>';
    const payEl = document.getElementById('debtPayList');
    if (payEl) payEl.innerHTML = payList.length ? payList.map(d => renderDebtRow(d, false)).join('') : '<div class="text-slate-400 text-[11px]">No payable debts yet.</div>';

    // Monthly KPIs (transfers are neutral and excluded from Income/Spend/Surplus)
    const ym = currentMonth();
    const ledger = allLedger.filter(x => x.month === ym);
    let inc = 0, exp = 0, inv = 0, ccSpend = 0, needs = 0, wants = 0, fuel = 0, debtOut = 0;
    for (const tx of ledger) {
      if (tx.type === 'transfer' || tx.bucket === 'debt_given_received' || tx.bucket === 'cc_bill_payment') continue;
      if (tx.type === 'income') { if (tx.account === 'card') ccSpend -= tx.paise; else inc += tx.paise; }
      else if (tx.type === 'investment') inv += tx.paise;
      else if (tx.type === 'debt') { if (tx.bucket === 'debt_payable_paid') debtOut += tx.paise; }
      else if (isCardTx(tx)) ccSpend += tx.paise;
      else {
        exp += tx.paise;
        if (tx.bucket === 'wants') wants += tx.paise;
        else if (tx.bucket === 'fuel') fuel += tx.paise;
        else needs += tx.paise;
      }
    }
    setT('moneyKpiIncome', fmtInr(inc));
    setT('moneyKpiSpend', fmtInr(exp));
    setT('moneyKpiCc', fmtInr(ccSpend));
    setT('moneyKpiInvest', fmtInr(inv));
    setT('moneyKpiSurplus', fmtInr(inc - exp - inv - ccSpend - debtOut));
    setT('moneyEntryCount', `${ledger.length} ${ledger.length === 1 ? 'entry' : 'entries'}`);

    const totalOut = Math.max(1, needs + wants + ccSpend + fuel + debtOut + inv);
    const bar = document.getElementById('moneyCashflowBar');
    if (bar) {
      bar.innerHTML = [
        `<div class="bg-amber-400/80 h-full" style="width:${(needs/totalOut*100).toFixed(1)}%"></div>`,
        `<div class="bg-rose-400/80 h-full" style="width:${(wants/totalOut*100).toFixed(1)}%"></div>`,
        `<div class="bg-fuchsia-400/85 h-full" style="width:${(ccSpend/totalOut*100).toFixed(1)}%" title="Credit Card"></div>`,
        `<div class="bg-sky-400/80 h-full" style="width:${(fuel/totalOut*100).toFixed(1)}%"></div>`,
        `<div class="bg-purple-400/80 h-full" style="width:${(debtOut/totalOut*100).toFixed(1)}%"></div>`,
        `<div class="bg-emerald-400/80 h-full" style="width:${(inv/totalOut*100).toFixed(1)}%"></div>`
      ].join('');
    }
    const rate = inc > 0 ? Math.max(0, Math.round(((inc - exp - ccSpend - debtOut) / inc) * 100)) : 0;
    setT('moneySavingsRate', `${rate}% saved`);

    const listEl = document.getElementById('moneyLedgerList');
    if (listEl) {
      const typeFilter = document.getElementById('moneyListTypeFilter')?.value || 'all';
      const periodMode = window._ptLedgerPeriod || 'week';
      const sourceRows = allLedger
        .filter(tx => typeFilter === 'all' || tx.type === typeFilter)
        .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

      const getIsoWeekKey = (dateStr) => {
        const d = new Date(dateStr + 'T00:00:00');
        if (Number.isNaN(d.getTime())) return 'Unknown Week';
        const day = (d.getDay() + 6) % 7; // Mon=0..Sun=6
        const mon = new Date(d);
        mon.setDate(d.getDate() - day);
        const sun = new Date(mon);
        sun.setDate(mon.getDate() + 6);
        const fmt = (dt, withYear) => dt.toLocaleDateString('en-IN', withYear
          ? { day: '2-digit', month: 'short', year: 'numeric' }
          : { day: '2-digit', month: 'short' });
        const sameMonth = mon.getMonth() === sun.getMonth() && mon.getFullYear() === sun.getFullYear();
        if (sameMonth) {
          return `${String(mon.getDate()).padStart(2, '0')}–${String(sun.getDate()).padStart(2, '0')} ${sun.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}`;
        }
        return `${fmt(mon, mon.getFullYear() !== sun.getFullYear())} – ${fmt(sun, true)}`;
      };
      const getPeriodKey = (tx) => {
        const ds = String(tx.date || '');
        if (periodMode === 'year') return ds.slice(0, 4) || 'Unknown';
        if (periodMode === 'month') return ds.slice(0, 7) || 'Unknown';
        return getIsoWeekKey(ds);
      };

      const typeOrder = ['income', 'expense', 'transfer', 'credit_card', 'investment', 'debt'];
      const typeLabels = { income: 'Income', expense: 'Expense', transfer: '⇄ Transfers', credit_card: 'Credit Card', investment: 'Investment', debt: 'Debt' };
      const typeColors = { income: 'text-emerald-300', expense: 'text-amber-300', transfer: 'text-cyan-300', credit_card: 'text-fuchsia-300', investment: 'text-sky-300', debt: 'text-purple-300' };

      if (!sourceRows.length) {
        listEl.innerHTML = '<div class="text-slate-400 text-[11px]">No entries found for the selected type.</div>';
      } else {
        let html = '';
        for (const tp of typeOrder) {
          const items = sourceRows.filter(r => r.type === tp);
          if (!items.length) continue;
          const tpTotal = tp === 'debt'
            ? items.reduce((s, r) => s + ((r.bucket === 'debt_given_out' || r.bucket === 'debt_given_received') ? (r.paise || 0) : -(r.paise || 0)), 0)
            : items.reduce((s, r) => s + (r.paise || 0), 0);
          html += `<div class="space-y-1.5 pt-1.5">
            <div class="flex items-center justify-between border-b border-white/10 pb-0.5">
              <span class="text-[10px] font-bold uppercase tracking-wider ${typeColors[tp] || 'text-slate-200'}">${typeLabels[tp] || tp}</span>
              <span class="text-[10px] font-mono text-slate-300">${items.length} • ${fmtInr(tpTotal)}</span>
            </div>`;
          const byPeriod = {};
          for (const r of items) {
            const pk = getPeriodKey(r);
            if (!byPeriod[pk]) byPeriod[pk] = [];
            byPeriod[pk].push(r);
          }
          for (const pk of Object.keys(byPeriod).sort().reverse()) {
            const pRows = byPeriod[pk];
            const pSum = tp === 'debt'
              ? pRows.reduce((s, r) => s + ((r.bucket === 'debt_given_out' || r.bucket === 'debt_given_received') ? (r.paise || 0) : -(r.paise || 0)), 0)
              : pRows.reduce((s, r) => s + (r.paise || 0), 0);
            html += `<div class="pl-1.5 space-y-1">
              <div class="flex items-center justify-between text-[9px] font-mono text-slate-400 pt-0.5">
                <span>${periodMode.toUpperCase()}: ${pk}</span>
                <span>${fmtInr(pSum)}</span>
              </div>` + pRows.map((tx) => {
                const isPositive = tx.type === 'income' || tx.bucket === 'debt_given_out' || tx.bucket === 'debt_given_received';
                const acc = tx.type === 'credit_card' || tx.account === 'card' ? '💳' : ((tx.account || 'bank') === 'cash' ? '💵' : '🏦');
                const amtColor = isPositive
                  ? 'text-emerald-300'
                  : (tx.type === 'credit_card' ? 'text-fuchsia-300' : (tx.type === 'investment' ? 'text-sky-300' : (tx.type === 'debt' ? 'text-rose-300' : 'text-amber-200')));
                return `
                <div class="flex items-center justify-between gap-2 p-2 rounded-xl bg-white/5 border border-white/10">
                  <div class="min-w-0">
                    <div class="font-semibold text-slate-100 truncate">${acc} ${esc(tx.title)}</div>
                    <div class="text-[10px] text-slate-400">${tx.date} • ${String(tx.bucket || '').replace(/_/g, ' ')}</div>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <span class="font-mono font-bold ${amtColor}">
                      ${isPositive ? '+' : '-'}${fmtInr(tx.paise)}
                    </span>
                    <button type="button" onclick="window.openEditMoneyEntry('${tx.id}')" class="text-[10px] text-slate-400 hover:text-amber-300 px-1" title="Edit">✎</button>
                    <button type="button" onclick="window.deleteMoneyEntry('${tx.id}')" class="text-[10px] text-slate-400 hover:text-rose-300 px-1" title="Delete">✕</button>
                  </div>
                </div>`;
              }).join('') + `</div>`;
          }
          html += `</div>`;
        }
        listEl.innerHTML = html;
      }
    }

    window.renderMoneyVisuals && window.renderMoneyVisuals();

    // Fuel stats & sparkline
    const logs = loadJson(FUEL_KEY, []);
    const stats = computeMileageStats(logs);
    const displayLatest = stats.latest !== null ? stats.latest : (stats.estKmpl !== null && stats.estKmpl <= 95 ? stats.estKmpl : null);
    setT('fuelLatestKmpl', displayLatest !== null ? displayLatest.toFixed(1) : '—');
    setT('fuelLatestNote', stats.latest !== null ? 'Full-tank exact' : (stats.estKmpl !== null ? 'Est. (partial)' : 'No runs'));
    setT('fuelAvgKmpl', stats.avg !== null ? stats.avg.toFixed(1) : (stats.estKmpl !== null ? '~' + stats.estKmpl.toFixed(1) : '—'));
    setT('fuelPendingBadge', `Pending: ${stats.pendingLiters.toFixed(2)} L`);
    setT('fuelCostPerKm', stats.costPerKm !== null ? '₹' + stats.costPerKm.toFixed(2) : '—');
    setT('fuelTotalKmBadge', `${Math.round(stats.totalDist)} km`);

    const svg = document.getElementById('fuelSparkline');
    if (svg && stats.runs.length >= 2) {
      const vals = stats.runs.slice(-10).map((r) => r.kmpl);
      const maxV = Math.max(...vals), minV = Math.min(...vals);
      const span = Math.max(0.5, maxV - minV);
      const pts = vals.map((v, i) => `${((i / (vals.length - 1)) * 270 + 5).toFixed(1)},${(38 - ((v - minV) / span) * 30).toFixed(1)}`).join(' ');
      svg.innerHTML = `<polyline fill="none" stroke="#34d399" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />`;
    } else if (svg) {
      const msg = stats.estKmpl !== null
        ? `Est. ${stats.estKmpl.toFixed(1)} km/L • Tick "Full tank" on next fill for exact curve`
        : 'Log 2+ fills to plot km/L trend';
      svg.innerHTML = `<text x="140" y="26" text-anchor="middle" fill="#94a3b8" font-size="10">${msg}</text>`;
    }

    // Fuel Log History grouped by Day / Week / Month / Year
    const flCountEl = document.getElementById('fuelLogCount');
    const flSumEl = document.getElementById('fuelHistorySummary');
    const flListEl = document.getElementById('fuelLogList');
    if (flCountEl) flCountEl.textContent = `${logs.length} ${logs.length === 1 ? 'fill' : 'fills'}`;
    if (flSumEl) {
      const totL = logs.reduce((s, l) => s + Number(l.liters || 0), 0);
      const totP = logs.reduce((s, l) => s + Number(l.paise || 0), 0);
      flSumEl.textContent = `${totL.toFixed(2)} L • ${fmtInr(totP)}`;
    }
    if (flListEl) {
      const fp = window._ptFuelPeriod || 'day';
      const sorted = [...logs].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || (Number(b.odo || 0) - Number(a.odo || 0)));
      const getIsoWk = (ds) => {
        const d = new Date(ds + 'T00:00:00');
        if (Number.isNaN(d.getTime())) return 'Unknown';
        const day = (d.getDay() + 6) % 7;
        const thu = new Date(d);
        thu.setDate(d.getDate() - day + 3);
        const firstThu = new Date(thu.getFullYear(), 0, 4);
        const wk = 1 + Math.round(((thu - firstThu) / 86400000 - 3 + ((firstThu.getDay() + 6) % 7)) / 7);
        return `${thu.getFullYear()}-W${String(wk).padStart(2, '0')}`;
      };
      const getKey = (ds) => {
        if (fp === 'year') return String(ds || '').slice(0, 4) || 'Unknown';
        if (fp === 'month') return String(ds || '').slice(0, 7) || 'Unknown';
        if (fp === 'week') return getIsoWk(ds);
        return String(ds || 'Unknown');
      };
      if (!sorted.length) {
        flListEl.innerHTML = '<div class="text-slate-400 text-[11px]">No fuel logs saved yet. Add a fill-up above to start tracking.</div>';
      } else {
        const groups = {};
        for (const r of sorted) {
          const k = getKey(r.date);
          if (!groups[k]) groups[k] = [];
          groups[k].push(r);
        }
        flListEl.innerHTML = Object.keys(groups).sort().reverse().map(k => {
          const rows = groups[k];
          const gL = rows.reduce((s, r) => s + Number(r.liters || 0), 0);
          const gP = rows.reduce((s, r) => s + Number(r.paise || 0), 0);
          return `<div class="space-y-1 pt-1">
            <div class="flex items-center justify-between text-[9px] font-mono text-sky-300/90 border-b border-white/10 pb-0.5">
              <span>${fp.toUpperCase()}: ${k}</span>
              <span>${gL.toFixed(2)} L • ${fmtInr(gP)}</span>
            </div>` + rows.map(r => `
            <div class="flex items-center justify-between gap-2 p-2 rounded-xl bg-white/5 border border-white/10">
              <div class="min-w-0">
                <div class="font-semibold text-slate-100 truncate">${r.odo} km • ${Number(r.liters || 0).toFixed(2)} L</div>
                <div class="text-[10px] text-slate-400">${r.date} • ${r.isFullTank ? 'Full tank' : 'Partial top-up'}</div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="font-mono font-bold text-amber-200">${fmtInr(r.paise)}</span>
                <button type="button" onclick="window.openEditFuelLog('${r.id}')" class="text-[10px] text-slate-400 hover:text-sky-300 px-1" title="Edit">✎</button>
                <button type="button" onclick="window.deleteFuelLog('${r.id}')" class="text-[10px] text-slate-400 hover:text-rose-300 px-1" title="Delete">✕</button>
              </div>
            </div>`).join('') + `</div>`;
        }).join('');
      }
    }
  };

  window.exportMoneyCsv = () => {
    const ledger = loadJson(LEDGER_KEY, []);
    const rows = ['id,date,month,type,bucket,account,to_account,method,title,amount_inr'];
    for (const r of ledger) {
      rows.push([r.id, r.date, r.month, r.type, r.bucket, r.account || 'bank', r.toAccount || '', r.method || '', `"${String(r.title || '').replaceAll('"', '""')}"`, fromPaise(r.paise).toFixed(2)].join(','));
    }
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `panchtattva-money-${currentMonth()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };


  window._ptLedgerPeriod = window._ptLedgerPeriod || 'week';

  window.setMoneyToolTab = (tool) => {
    const mode = (tool === 'fuel' || tool === 'analytics') ? tool : 'money';
    document.querySelectorAll('#tab-money [data-tool-panel]').forEach(el => {
      const show = el.getAttribute('data-tool-panel') === mode;
      el.classList.toggle('hidden', !show);
    });
    const mBtn = document.getElementById('toolTabMoney');
    const aBtn = document.getElementById('toolTabAnalytics');
    const fBtn = document.getElementById('toolTabFuel');
    if (mBtn) mBtn.className = mode === 'money' ? 'pt-press py-2 px-1 rounded-xl text-[11px] font-bold bg-emerald-500/25 border border-emerald-400/45 text-emerald-100 transition flex items-center justify-center gap-1.5 whitespace-nowrap shadow-sm' : 'pt-press py-2 px-1 rounded-xl text-[11px] font-bold text-slate-300 hover:bg-white/5 border border-transparent transition flex items-center justify-center gap-1.5 whitespace-nowrap';
    if (aBtn) aBtn.className = mode === 'analytics' ? 'pt-press py-2 px-1 rounded-xl text-[11px] font-bold bg-indigo-500/35 border border-indigo-400/55 text-indigo-100 transition flex items-center justify-center gap-1.5 whitespace-nowrap shadow-sm' : 'pt-press py-2 px-1 rounded-xl text-[11px] font-bold text-slate-300 hover:bg-white/5 border border-transparent transition flex items-center justify-center gap-1.5 whitespace-nowrap';
    if (fBtn) fBtn.className = mode === 'fuel' ? 'pt-press py-2 px-1 rounded-xl text-[11px] font-bold bg-sky-500/25 border border-sky-400/45 text-sky-100 transition flex items-center justify-center gap-1.5 whitespace-nowrap shadow-sm' : 'pt-press py-2 px-1 rounded-xl text-[11px] font-bold text-slate-300 hover:bg-white/5 border border-transparent transition flex items-center justify-center gap-1.5 whitespace-nowrap';
    if (typeof window.syncFuelBannerVisibility === 'function') window.syncFuelBannerVisibility();
    if (typeof window.renderMoneyHub === 'function') window.renderMoneyHub();
    if (mode === 'analytics' && typeof window.renderMoneyVisuals === 'function') window.renderMoneyVisuals();
    if (typeof window.localizeSelectsAndAdminTab === 'function') window.localizeSelectsAndAdminTab();
    if (typeof window.applyTeluguDomPass === 'function') window.applyTeluguDomPass();
  };

  window.openTool = (tool) => {
    if (typeof window.openDrawerFeature === 'function') window.openDrawerFeature('money');
    else if (typeof window.switchTab === 'function') window.switchTab('money');
    setTimeout(() => window.setMoneyToolTab(tool), 60);
  };


  window._ptMoneyVizType = 'all';
  window.setMoneyVizType = (tp) => {
    window._ptMoneyVizType = tp || 'all';
    document.querySelectorAll('#moneyVizTabs [data-viz-type]').forEach(btn => {
      const active = btn.getAttribute('data-viz-type') === window._ptMoneyVizType;
      btn.className = active
        ? 'pt-press px-2.5 py-1 rounded-full bg-indigo-500/35 border border-indigo-400/55 text-indigo-100 font-bold shrink-0 whitespace-nowrap'
        : 'pt-press px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 font-semibold shrink-0 whitespace-nowrap';
    });
    window.renderMoneyVisuals && window.renderMoneyVisuals();
  };

  window.renderMoneyVisuals = () => {
    const vizType = window._ptMoneyVizType || 'all';
    const allLedger = loadJson(LEDGER_KEY, []);
    const ym = currentMonth();
    const monthRows = allLedger.filter(tx => tx.month === ym && tx.bucket !== 'debt_payable_pending');
    const filtered = vizType === 'all' ? monthRows : monthRows.filter(tx => tx.type === vizType);

    // 0. Hero KPI Pulse + Savings Rate Radial Gauge (selected month)
    let mInc = 0, mOut = 0, mInv = 0, mTr = 0, mTrCount = 0;
    for (const tx of monthRows) {
      const p = Number(tx.paise || 0);
      if (tx.type === 'transfer') { mTr += p; mTrCount++; continue; }
      if (tx.bucket === 'debt_given_received' || tx.bucket === 'cc_bill_payment') continue;
      if (tx.type === 'income') { if (tx.account === 'card') mOut -= p; else mInc += p; }
      else if (tx.type === 'investment') mInv += p;
      else if (tx.type === 'debt') { if (tx.bucket === 'debt_payable_paid') mOut += p; }
      else mOut += p;
    }
    const sPct = mInc > 0 ? Math.max(0, Math.min(100, Math.round(((mInc - Math.max(0, mOut)) / mInc) * 100))) : 0;
    const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setT('vizKpiInflow', fmtInr(mInc));
    setT('vizKpiOutflow', fmtInr(Math.max(0, mOut)));
    setT('vizKpiTransfer', fmtInr(mTr));
    setT('vizKpiTransferSub', mTrCount ? `${mTrCount} move${mTrCount === 1 ? '' : 's'} • ${ym}` : `No moves in ${ym}`);
    setT('vizSavingsPct', `${sPct}%`);
    setT('vizSavingsNote', mInc > 0 ? (sPct >= 30 ? 'Healthy' : sPct >= 15 ? 'Steady' : 'Watch') : 'No inflow');
    const gaugeEl = document.getElementById('vizSavingsGauge');
    if (gaugeEl) {
      const r = 18, c = 2 * Math.PI * r;
      const off = c * (1 - sPct / 100);
      const col = sPct >= 30 ? '#34d399' : sPct >= 15 ? '#fbbf24' : '#fb7185';
      gaugeEl.innerHTML = `
        <circle cx="24" cy="24" r="${r}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="5" />
        <circle cx="24" cy="24" r="${r}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"
          stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 24 24)" />
        <text x="24" y="27" text-anchor="middle" fill="#e2e8f0" font-size="9" font-family="monospace" font-weight="700">${sPct}%</text>
      `;
    }

    const totalViz = filtered.reduce((s, r) => s + Number(r.paise || 0), 0);
    setT('moneyVizSummary', `${vizType.toUpperCase()}: ${fmtInr(totalViz)}`);

    // 1. Interactive Donut Ring + Ranked Leaderboard
    const PALETTE = ['#34d399', '#818cf8', '#fb7185', '#38bdf8', '#fbbf24', '#c084fc', '#22d3ee', '#fb923c'];
    const flowLabels = {
      income: 'Income',
      expense: 'Expense',
      credit_card: 'Credit Card',
      investment: 'Investment',
      debt: 'Debt / Settle',
      transfer: 'Transfers'
    };
    const byBucket = {};
    for (const r of filtered) {
      let k;
      if (vizType === 'all') k = flowLabels[r.type] || String(r.type || 'other');
      else if (vizType === 'transfer') k = `${ACC_SHORT[r.account || 'bank']} → ${ACC_SHORT[r.toAccount || 'bank']}`;
      else k = String(r.bucket || r.type || 'other').replace(/_/g, ' ');
      byBucket[k] = (byBucket[k] || 0) + Number(r.paise || 0);
    }
    const entries = Object.entries(byBucket).sort((a, b) => b[1] - a[1]).slice(0, 7);
    const sumEntries = Math.max(1, entries.reduce((s, e) => s + e[1], 0));

    window._ptDonutSlices = entries.map(([label, val], i) => ({ label, val, pct: Math.round((val / sumEntries) * 100), color: PALETTE[i % PALETTE.length] }));
    window.inspectDonutSlice = (idx) => {
      const s = (window._ptDonutSlices || [])[idx];
      if (!s) return;
      setT('vizDonutReadout', `${s.label}: ${fmtInr(s.val)} (${s.pct}%)`);
      setT('vizDonutCenterVal', fmtInr(s.val));
      setT('vizDonutCenterLbl', s.label.slice(0, 11));
    };

    const donutEl = document.getElementById('vizDonutSvg');
    if (donutEl) {
      if (!entries.length) {
        donutEl.innerHTML = `
          <circle cx="70" cy="70" r="50" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="18" />
          <text x="70" y="68" text-anchor="middle" fill="#94a3b8" font-size="9.5">No Data</text>
          <text x="70" y="81" text-anchor="middle" fill="#64748b" font-size="8">${esc(ym)}</text>
        `;
        setT('vizDonutReadout', 'No entries in ' + ym);
      } else {
        const r = 50, circ = 2 * Math.PI * r;
        let offsetAcc = 0;
        const arcs = window._ptDonutSlices.map((s, i) => {
          const frac = s.val / sumEntries;
          const dash = Math.max(1.5, frac * circ - 2);
          const dashOffset = -offsetAcc * circ;
          offsetAcc += frac;
          return `<circle cx="70" cy="70" r="${r}" fill="none" stroke="${s.color}" stroke-width="18"
            stroke-dasharray="${dash.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}"
            transform="rotate(-90 70 70)" style="cursor:pointer;transition:opacity .2s"
            onclick="window.inspectDonutSlice(${i})" />`;
        }).join('');
        donutEl.innerHTML = `
          <circle cx="70" cy="70" r="${r}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="18" />
          ${arcs}
          <text id="vizDonutCenterVal" x="70" y="68" text-anchor="middle" fill="#f8fafc" font-size="13" font-family="monospace" font-weight="800">${fmtInr(sumEntries)}</text>
          <text id="vizDonutCenterLbl" x="70" y="82" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-weight="600">${esc(vizType.toUpperCase())}</text>
        `;
        const top = window._ptDonutSlices[0];
        if (top) setT('vizDonutReadout', `Top: ${top.label} (${top.pct}%)`);
      }
    }

    const barBox = document.getElementById('moneyBarChart');
    if (barBox) {
      const maxB = Math.max(1, ...entries.map(e => e[1]));
      barBox.innerHTML = entries.length ? entries.map(([label, val], i) => {
        const pct = Math.round((val / sumEntries) * 100);
        const col = PALETTE[i % PALETTE.length];
        return `
          <div onclick="window.inspectDonutSlice(${i})" class="space-y-1 cursor-pointer hover:brightness-110 transition">
            <div class="flex items-center justify-between gap-2 text-[10px] font-mono">
              <span class="inline-flex items-center gap-1.5 text-slate-200 capitalize truncate">
                <i class="w-2 h-2 rounded-full shrink-0" style="background:${col}"></i>${esc(label)}
              </span>
              <span class="text-slate-100 font-bold whitespace-nowrap">${fmtInr(val)} <span class="text-slate-400 font-normal">${pct}%</span></span>
            </div>
            <div class="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div class="h-full rounded-full transition-all duration-500" style="width:${Math.max(4, (val / maxB) * 100).toFixed(1)}%;background:${col}"></div>
            </div>
          </div>
        `;
      }).join('') : '<div class="text-slate-400 text-[10.5px] py-3">No entries for this filter in ' + esc(ym) + '.</div>';
    }

    // 2. 6-Month Cash Flow Grouped Column Chart (Income vs Outflow vs Invest)
    const flowSvg = document.getElementById('vizMonthlyFlowSvg');
    if (flowSvg) {
      const months = [];
      const base = new Date();
      base.setDate(1);
      for (let i = 5; i >= 0; i--) {
        const d = new Date(base.getFullYear(), base.getMonth() - i, 1);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        const label = d.toLocaleDateString('en-IN', { month: 'short' });
        let incM = 0, outM = 0, invM = 0;
        for (const tx of allLedger) {
          if (tx.month !== key || tx.type === 'transfer' || tx.bucket === 'debt_payable_pending' || tx.bucket === 'cc_bill_payment' || tx.bucket === 'debt_given_received') continue;
          const p = Number(tx.paise || 0);
          if (tx.type === 'income') { if (tx.account === 'card') outM -= p; else incM += p; }
          else if (tx.type === 'investment') invM += p;
          else if (tx.type === 'debt') { if (tx.bucket === 'debt_payable_paid') outM += p; }
          else outM += p;
        }
        months.push({ key, label, inc: fromPaise(incM), out: fromPaise(Math.max(0, outM)), inv: fromPaise(invM), incP: incM, outP: Math.max(0, outM), invP: invM });
      }
      window._ptFlowMonths = months;
      window.inspectFlowMonth = (idx) => {
        const m = (window._ptFlowMonths || [])[idx];
        if (!m) return;
        const net = m.incP - m.outP - m.invP;
        setT('vizMonthlyReadout', `${m.key}: In ${fmtInr(m.incP)} • Out ${fmtInr(m.outP)} • Inv ${fmtInr(m.invP)} • Net ${fmtInr(net)}`);
      };
      const maxM = Math.max(100, ...months.flatMap(m => [m.inc, m.out, m.inv]));
      const xStart = 30, colW = 46, yTop = 14, yBot = 96, hMax = yBot - yTop;
      const fmtCompact = (v) => v >= 100000 ? `${(v/100000).toFixed(1)}L` : v >= 1000 ? `${(v/1000).toFixed(0)}k` : `${Math.round(v)}`;
      flowSvg.innerHTML = `
        <line x1="${xStart}" y1="${yTop}" x2="312" y2="${yTop}" stroke="rgba(148,163,184,0.16)" stroke-dasharray="2,3" />
        <line x1="${xStart}" y1="${(yTop+yBot)/2}" x2="312" y2="${(yTop+yBot)/2}" stroke="rgba(148,163,184,0.12)" stroke-dasharray="2,3" />
        <line x1="${xStart}" y1="${yBot}" x2="312" y2="${yBot}" stroke="rgba(148,163,184,0.35)" />
        <text x="${xStart-4}" y="${yTop+3}" text-anchor="end" fill="#94a3b8" font-size="7.5">₹${fmtCompact(maxM)}</text>
        <text x="${xStart-4}" y="${(yTop+yBot)/2+3}" text-anchor="end" fill="#64748b" font-size="7">₹${fmtCompact(maxM/2)}</text>
        <text x="${xStart-4}" y="${yBot+2}" text-anchor="end" fill="#64748b" font-size="7">₹0</text>
        ${months.map((m, i) => {
          const cx = xStart + 12 + i * colW;
          const hI = m.inc > 0 ? Math.max(3, (m.inc / maxM) * hMax) : 0;
          const hO = m.out > 0 ? Math.max(3, (m.out / maxM) * hMax) : 0;
          const hV = m.inv > 0 ? Math.max(3, (m.inv / maxM) * hMax) : 0;
          const active = m.key === ym;
          return `
            <g style="cursor:pointer" onclick="window.inspectFlowMonth(${i})">
              <rect x="${cx - 4}" y="${yTop}" width="38" height="${hMax + 18}" rx="6" fill="${active ? 'rgba(99,102,241,0.14)' : 'transparent'}" />
              <rect x="${cx}" y="${(yBot - hI).toFixed(1)}" width="9" height="${hI.toFixed(1)}" rx="3" fill="#34d399" />
              <rect x="${cx + 10.5}" y="${(yBot - hO).toFixed(1)}" width="9" height="${hO.toFixed(1)}" rx="3" fill="#fb7185" />
              <rect x="${cx + 21}" y="${(yBot - hV).toFixed(1)}" width="9" height="${hV.toFixed(1)}" rx="3" fill="#38bdf8" />
              <text x="${cx + 15}" y="${yBot + 12}" text-anchor="middle" fill="${active ? '#e0e7ff' : '#94a3b8'}" font-size="8.5" font-weight="${active ? '700' : '500'}">${m.label}</text>
            </g>
          `;
        }).join('')}
      `;
      const curIdx = months.findIndex(m => m.key === ym);
      if (curIdx >= 0) window.inspectFlowMonth(curIdx);
    }

    // 3. Glowing Area Spline Curve (Last 14 Days)
    const svg = document.getElementById('moneyTrendGraph');
    const peakEl = document.getElementById('moneyTrendPeak');
    const readoutEl = document.getElementById('moneyTrendReadout');
    if (svg) {
      const days = [];
      const now = new Date();
      for (let i = 13; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(now.getDate() - i);
        const key = localIso(d);
        const sum = allLedger
          .filter(r => r.date === key && r.bucket !== 'debt_payable_pending' && (vizType === 'all' ? r.type !== 'transfer' : r.type === vizType))
          .reduce((s, r) => s + Number(r.paise || 0), 0);
        days.push({ key, sum });
      }
      window._ptTrendDays = days;
      window.showTrendPoint = (idx) => {
        const item = (window._ptTrendDays || [])[idx];
        if (!item || !readoutEl) return;
        readoutEl.textContent = `${item.key}: ${fmtInr(item.sum)}`;
      };
      const vals = days.map(d => fromPaise(d.sum));
      const maxV = Math.max(...vals, 0);
      if (peakEl) peakEl.textContent = `Peak: ₹${Math.round(maxV).toLocaleString('en-IN')}`;
      if (maxV <= 0) {
        svg.innerHTML = '<text x="160" y="58" text-anchor="middle" fill="#94a3b8" font-size="10">No 14-day activity yet</text>';
        if (readoutEl) readoutEl.textContent = 'No entries in the last 14 days';
      } else {
        const xMin = 38, xMax = 304, yTop = 18, yBot = 86;
        const pts = vals.map((v, i) => ({
          x: xMin + (i / (vals.length - 1)) * (xMax - xMin),
          y: yBot - (v / maxV) * (yBot - yTop),
          v,
          key: days[i].key
        }));
        // Smooth cubic Bezier path
        let lineD = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1], curr = pts[i];
          const cx = ((prev.x + curr.x) / 2).toFixed(1);
          lineD += ` C ${cx} ${prev.y.toFixed(1)}, ${cx} ${curr.y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
        }
        const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${yBot} L ${pts[0].x.toFixed(1)} ${yBot} Z`;
        const midV = Math.round(maxV / 2);
        const lastNonZeroIdx = [...vals].reverse().findIndex(v => v > 0);
        if (lastNonZeroIdx !== -1 && readoutEl) {
          const activeIdx = vals.length - 1 - lastNonZeroIdx;
          readoutEl.textContent = `${days[activeIdx].key}: ${fmtInr(days[activeIdx].sum)} (tap any dot)`;
        }
        svg.innerHTML = `
          <defs>
            <linearGradient id="vizAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45" />
              <stop offset="65%" stop-color="#818cf8" stop-opacity="0.14" />
              <stop offset="100%" stop-color="#0f172a" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="vizLineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#818cf8" />
              <stop offset="55%" stop-color="#22d3ee" />
              <stop offset="100%" stop-color="#34d399" />
            </linearGradient>
          </defs>
          <line x1="${xMin}" y1="${yTop}" x2="${xMax}" y2="${yTop}" stroke="rgba(148,163,184,0.18)" stroke-dasharray="2,3" />
          <line x1="${xMin}" y1="${(yTop+yBot)/2}" x2="${xMax}" y2="${(yTop+yBot)/2}" stroke="rgba(148,163,184,0.12)" stroke-dasharray="2,3" />
          <line x1="${xMin}" y1="${yBot}" x2="${xMax}" y2="${yBot}" stroke="rgba(148,163,184,0.32)" />
          <text x="${xMin-4}" y="${yTop+3}" text-anchor="end" fill="#94a3b8" font-size="7.5">₹${Math.round(maxV)}</text>
          <text x="${xMin-4}" y="${(yTop+yBot)/2+3}" text-anchor="end" fill="#64748b" font-size="7">₹${midV}</text>
          <text x="${xMin-4}" y="${yBot+2}" text-anchor="end" fill="#64748b" font-size="7">₹0</text>
          <path d="${areaD}" fill="url(#vizAreaGrad)" />
          <path d="${lineD}" fill="none" stroke="url(#vizLineGrad)" stroke-width="2.6" stroke-linecap="round" />
          ${pts.map((p, i) => `
            <g style="cursor:pointer" onclick="window.showTrendPoint && window.showTrendPoint(${i})">
              <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="8" fill="transparent" />
              ${p.v > 0 ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="6" fill="rgba(52,211,153,0.18)" />` : ''}
              <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.v > 0 ? 3.4 : 2}" fill="${p.v > 0 ? '#34d399' : '#475569'}" />
              ${p.v > 0 ? `<text x="${p.x.toFixed(1)}" y="${Math.max(10, p.y - 7).toFixed(1)}" text-anchor="${i === pts.length - 1 ? 'end' : (i === 0 ? 'start' : 'middle')}" fill="#a7f3d0" font-size="7.5" font-weight="bold">₹${Math.round(p.v)}</text>` : ''}
            </g>
          `).join('')}
        `;
      }
      const dEl = document.getElementById('moneyTrendDates');
      if (dEl) {
        const pick = [0, 3, 6, 10, 13].map(idx => {
          const ds = days[idx]?.key || '';
          return ds ? `${ds.slice(8)}/${ds.slice(5, 7)}` : '';
        });
        dEl.innerHTML = pick.map(lbl => `<span>${lbl}</span>`).join('');
      }
    }

    // 4. Liquidity Allocation & Transfer Flow Matrix
    const liqEl = document.getElementById('vizLiquidityPanel');
    if (liqEl) {
      const { bankPaise, cashPaise } = getCurrentBalances();
      const invTot = allLedger.filter(t => t.type === 'investment').reduce((s, t) => s + Number(t.paise || 0), 0);
      const posBank = Math.max(0, bankPaise), posCash = Math.max(0, cashPaise);
      const gross = Math.max(1, posBank + posCash + invTot);
      const trMonth = monthRows.filter(t => t.type === 'transfer');
      const trC2B = trMonth.filter(t => (t.account || 'bank') === 'cash' && t.toAccount === 'bank').reduce((s, t) => s + Number(t.paise || 0), 0);
      const trB2C = trMonth.filter(t => (t.account || 'bank') === 'bank' && t.toAccount === 'cash').reduce((s, t) => s + Number(t.paise || 0), 0);
      const trB2Card = trMonth.filter(t => t.toAccount === 'card').reduce((s, t) => s + Number(t.paise || 0), 0);
      liqEl.innerHTML = `
        <div class="w-full h-3.5 rounded-full bg-white/10 overflow-hidden flex border border-white/10">
          <div style="width:${(posBank/gross*100).toFixed(1)}%" class="h-full bg-gradient-to-r from-sky-500 to-cyan-400" title="Bank"></div>
          <div style="width:${(posCash/gross*100).toFixed(1)}%" class="h-full bg-gradient-to-r from-amber-400 to-orange-400" title="Cash"></div>
          <div style="width:${(invTot/gross*100).toFixed(1)}%" class="h-full bg-gradient-to-r from-indigo-400 to-emerald-400" title="Invested"></div>
        </div>
        <div class="grid grid-cols-3 gap-1.5 text-center font-mono">
          <div class="p-2 rounded-xl bg-sky-500/10 border border-sky-400/25">
            <div class="text-[8.5px] text-sky-200 uppercase">Bank</div>
            <div class="text-[11px] font-bold text-sky-300 mt-0.5">${fmtInr(bankPaise)}</div>
            <div class="text-[8px] text-slate-400">${Math.round(posBank/gross*100)}%</div>
          </div>
          <div class="p-2 rounded-xl bg-amber-500/10 border border-amber-400/25">
            <div class="text-[8.5px] text-amber-200 uppercase">Cash</div>
            <div class="text-[11px] font-bold text-amber-300 mt-0.5">${fmtInr(cashPaise)}</div>
            <div class="text-[8px] text-slate-400">${Math.round(posCash/gross*100)}%</div>
          </div>
          <div class="p-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25">
            <div class="text-[8.5px] text-emerald-200 uppercase">Invested</div>
            <div class="text-[11px] font-bold text-emerald-300 mt-0.5">${fmtInr(invTot)}</div>
            <div class="text-[8px] text-slate-400">${Math.round(invTot/gross*100)}%</div>
          </div>
        </div>
        <div class="grid grid-cols-3 gap-1.5 text-center text-[9.5px] font-mono pt-0.5">
          <div class="px-2 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-200">💵→🏦 ${fmtInr(trC2B)}</div>
          <div class="px-2 py-1.5 rounded-xl bg-amber-500/10 border border-amber-400/20 text-amber-200">🏦→💵 ${fmtInr(trB2C)}</div>
          <div class="px-2 py-1.5 rounded-xl bg-fuchsia-500/10 border border-fuchsia-400/20 text-fuchsia-200">🏦→💳 ${fmtInr(trB2Card)}</div>
        </div>
      `;
    }

    // 5. 28-Day Activity Matrix Heat Map (interactive tap readout)
    const hm = document.getElementById('moneyHeatMap');
    if (hm) {
      const cells = [];
      const now = new Date();
      for (let i = 27; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(now.getDate() - i);
        const key = localIso(d);
        const sum = allLedger
          .filter(r => r.date === key && r.bucket !== 'debt_payable_pending' && (vizType === 'all' || r.type === vizType))
          .reduce((s, r) => s + Number(r.paise || 0), 0);
        const count = allLedger.filter(r => r.date === key && r.bucket !== 'debt_payable_pending' && (vizType === 'all' || r.type === vizType)).length;
        cells.push({ key, sum, count });
      }
      window._ptHeatCells = cells;
      window.inspectHeatCell = (idx) => {
        const c = (window._ptHeatCells || [])[idx];
        if (!c) return;
        setT('vizHeatReadout', `${c.key}: ${fmtInr(c.sum)} • ${c.count} ${c.count === 1 ? 'entry' : 'entries'}`);
      };
      const maxH = Math.max(1, ...cells.map(c => c.sum));
      hm.innerHTML = cells.map((c, idx) => {
        const ratio = c.sum / maxH;
        const cls = c.sum === 0 ? 'bg-white/5 text-slate-500 border border-white/5'
          : ratio < 0.34 ? 'bg-indigo-500/35 text-indigo-100 border border-indigo-400/30'
          : ratio < 0.67 ? 'bg-cyan-400/60 text-slate-950 font-bold border border-cyan-300/50'
          : 'bg-emerald-400 text-slate-950 font-extrabold border border-emerald-200/60 shadow-sm shadow-emerald-500/30';
        return `<button type="button" onclick="window.inspectHeatCell(${idx})" title="${c.key}: ${fmtInr(c.sum)}" class="pt-press h-7 rounded-lg flex items-center justify-center text-[9px] font-mono ${cls}">${c.key.slice(8)}</button>`;
      }).join('');
    }
  };


  const VEHICLE_KEY = 'panchtattva_fuel_vehicle_v1';
  const VEHICLE_MODELS = {
    Suzuki: [
      { model: 'Access 125', refKmpl: 48 },
      { model: 'Avenis 125', refKmpl: 47 },
      { model: 'Burgman Street 125', refKmpl: 48 },
      { model: 'Gixxer 155', refKmpl: 45 }
    ],
    Honda: [
      { model: 'Activa 6G', refKmpl: 47 },
      { model: 'Dio 125', refKmpl: 48 },
      { model: 'SP 125', refKmpl: 60 },
      { model: 'Shine 125', refKmpl: 55 }
    ],
    TVS: [
      { model: 'Jupiter 125', refKmpl: 50 },
      { model: 'Ntorq 125', refKmpl: 42 },
      { model: 'Apache RTR 160', refKmpl: 45 },
      { model: 'Raider 125', refKmpl: 56 }
    ],
    Hero: [
      { model: 'Splendor Plus', refKmpl: 65 },
      { model: 'HF Deluxe', refKmpl: 65 },
      { model: 'Destini 125', refKmpl: 50 },
      { model: 'Xtreme 125R', refKmpl: 60 }
    ],
    Bajaj: [
      { model: 'Pulsar 150', refKmpl: 47 },
      { model: 'Pulsar N160', refKmpl: 50 },
      { model: 'Freedom 125', refKmpl: 65 }
    ],
    Yamaha: [
      { model: 'RayZR 125 Fi', refKmpl: 54 },
      { model: 'Fascino 125 Fi', refKmpl: 55 },
      { model: 'MT-15 V2', refKmpl: 48 }
    ],
    'Royal Enfield': [
      { model: 'Classic 350', refKmpl: 35 },
      { model: 'Hunter 350', refKmpl: 36 },
      { model: 'Meteor 350', refKmpl: 34 }
    ]
  };

  function getFuelVehicleLabel() {
    try {
      const v = JSON.parse(localStorage.getItem(VEHICLE_KEY) || '{}');
      if (v.company && v.model) return `${v.company} ${v.model}`;
      if (v.company) return v.company;
    } catch (_) {}
    return 'Vehicle';
  }

  window.onFuelVehicleChange = (presetModel) => {
    const compEl = document.getElementById('fuelCompanySelect');
    const modEl = document.getElementById('fuelModelSelect');
    if (!compEl || !modEl) return;
    const catKey = (document.getElementById('ptFuelCategorySelect')?.value) || localStorage.getItem('pt_fuel_category_v1') || 'scooty';
    const catModels = window.PANCHTATTVA_VEHICLES && window.PANCHTATTVA_VEHICLES[catKey] && window.PANCHTATTVA_VEHICLES[catKey][compEl.value];
    if (Array.isArray(catModels) && catModels.length) {
      modEl.innerHTML = '<option value="">Select Model</option>' + catModels.map(name => `<option value="${esc(name)}">${esc(name)}</option>`).join('');
    } else {
      const models = VEHICLE_MODELS[compEl.value] || [];
      modEl.innerHTML = '<option value="">Select Model</option>' + models.map(m => `<option value="${esc(m.model)}" data-kmpl="${m.refKmpl}">${esc(m.model)}</option>`).join('');
    }
    if (presetModel) modEl.value = presetModel;
    window.saveFuelVehiclePref();
    if (typeof window.localizeSelectsAndAdminTab === 'function') window.localizeSelectsAndAdminTab();
  };

  window.saveFuelVehiclePref = () => {
    const comp = document.getElementById('fuelCompanySelect')?.value || '';
    const model = document.getElementById('fuelModelSelect')?.value || '';
    const models = VEHICLE_MODELS[comp] || [];
    const found = models.find(m => m.model === model);
    try { localStorage.setItem(VEHICLE_KEY, JSON.stringify({ company: comp, model, refKmpl: found ? found.refKmpl : null })); } catch (_) {}
    const meta = document.getElementById('fuelVehicleMeta');
    if (meta) {
      meta.textContent = (comp && model)
        ? (window.getRefMileageLabel ? window.getRefMileageLabel(comp, model, (localStorage.getItem('pt_fuel_category_v1') || 'scooty')) : (found ? `${comp} ${model} • Ref mileage: ~${found.refKmpl} km/L (India real-world)` : `${comp} ${model} • Log full-tank fills for actual km/L`))
        : 'Select bike/scooty company & model for reference mileage';
    }
  };


  window._ptFuelPeriod = 'day';
  window.setFuelPeriod = (period) => {
    window._ptFuelPeriod = period || 'day';
    document.querySelectorAll('[data-fuel-period]').forEach(btn => {
      const active = btn.getAttribute('data-fuel-period') === window._ptFuelPeriod;
      btn.className = active
        ? 'px-2.5 py-0.5 rounded-full bg-sky-400 text-slate-950 font-bold'
        : 'px-2.5 py-0.5 rounded-full text-slate-300 font-semibold';
    });
    window.renderMoneyHub();
  };

  window.deleteFuelLog = (id) => {
    const logs = loadJson(FUEL_KEY, []);
    const row = logs.find(x => x.id === id);
    if (!row) return;
    saveJson(FUEL_KEY, logs.filter(x => x.id !== id));
    saveJson(LEDGER_KEY, loadJson(LEDGER_KEY, []).filter(t => !isFuelTxFor(t, row)));
    showToast('fuelStatusMsg', 'Fuel log deleted');
    window.renderMoneyHub();
  };

  window.openEditFuelLog = (id) => {
    const logs = loadJson(FUEL_KEY, []);
    const row = logs.find(x => x.id === id);
    if (!row) return;
    const panel = document.getElementById('fuelEditPanel');
    if (!panel) return;
    panel.classList.remove('hidden');
    panel.style.display = 'flex';
    
    const setV = (elId, val) => { const el = document.getElementById(elId); if (el) el.value = val; };
    const amtInr = fromPaise(row.paise || 0);
    const derivedPrice = (row.liters && row.liters > 0) ? (amtInr / row.liters) : getDefaultFuelRate();
    setV('editFuelId', row.id);
    setV('editFuelDate', row.date || localIso());
    setV('editFuelOdo', row.odo || '');
    setV('editFuelAmount', amtInr.toFixed(2).replace(/\.00$/, ''));
    setV('editFuelPrice', derivedPrice.toFixed(2));
    setV('editFuelAccount', row.account || loadJson(LEDGER_KEY, []).find(t => isFuelTxFor(t, row))?.account || 'bank');
    const chk = document.getElementById('editFuelFullTank');
    if (chk) chk.checked = Boolean(row.isFullTank);
  };

  window.cancelEditFuelLog = () => {
    const panel = document.getElementById('fuelEditPanel');
    if (panel) { panel.classList.add('hidden'); panel.style.display = 'none'; }
    
  };

  window.saveEditFuelLog = () => {
    const id = document.getElementById('editFuelId')?.value || '';
    if (!id) return;
    const logs = loadJson(FUEL_KEY, []);
    const row = logs.find(x => x.id === id);
    if (!row) return;
    const date = document.getElementById('editFuelDate')?.value || row.date;
    const odo = Number(document.getElementById('editFuelOdo')?.value || 0);
    const amt = Number(document.getElementById('editFuelAmount')?.value || 0);
    const price = Number(document.getElementById('editFuelPrice')?.value || getDefaultFuelRate());
    const account = document.getElementById('editFuelAccount')?.value || 'bank';
    const isFullTank = Boolean(document.getElementById('editFuelFullTank')?.checked);
    if (!(odo > 0 && amt > 0 && price > 0)) return;
    const liters = Number((amt / price).toFixed(3));
    const ledger = loadJson(LEDGER_KEY, []);
    const tx = ledger.find(t => isFuelTxFor(t, row));
    if (tx) {
      Object.assign(tx, { linkedFuelId: row.id, date, month: date.slice(0, 7), paise: toPaise(amt), account,
        title: `${getFuelVehicleLabel()} Fuel (${liters.toFixed(2)}L @ ${odo}km${isFullTank ? ' • Full' : ' • Partial'})` });
      saveJson(LEDGER_KEY, ledger);
    }
    row.date = date;
    row.odo = odo;
    row.liters = liters;
    row.paise = toPaise(amt);
    row.account = account;
    row.isFullTank = isFullTank;
    logs.sort((a, b) => a.odo - b.odo);
    saveJson(FUEL_KEY, logs);
    window.cancelEditFuelLog();
    showToast('fuelStatusMsg', `Updated ${odo} km (${liters.toFixed(2)} L)`);
    window.renderMoneyHub();
  };

  window.clearAllFuelLogs = () => {
    if (!confirm('Clear all saved fuel logs so mileage resets to 0?')) return;
    saveJson(FUEL_KEY, []);
    const ledger = loadJson(LEDGER_KEY, []).filter(tx => !(tx.linkedFuelId || (tx.bucket === 'fuel' && String(tx.id || '').startsWith('tx_fl_'))));
    saveJson(LEDGER_KEY, ledger);
    showToast('fuelStatusMsg', 'All fuel logs cleared (0)');
    window.renderMoneyHub();
  };


  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const mp = document.getElementById('moneyEditPanel');
    const fp = document.getElementById('fuelEditPanel');
    if (mp && !mp.classList.contains('hidden')) window.cancelEditMoneyEntry && window.cancelEditMoneyEntry();
    if (fp && !fp.classList.contains('hidden')) window.cancelEditFuelLog && window.cancelEditFuelLog();
    const pp = document.getElementById('personalEventEditModal');
    if (pp && !pp.classList.contains('hidden')) window.cancelEditPersonalEvent && window.cancelEditPersonalEvent();
    const tp = document.getElementById('transferQuickPanel');
    if (tp && !tp.classList.contains('hidden')) window.toggleTransferPanel && window.toggleTransferPanel(false);
  });

  window.syncMoneyTodayBtn = () => {
    const btn = document.getElementById('moneyThisMonthBtn');
    const inp = document.getElementById('moneyMonthInput');
    if (!btn || !inp) return;
    const cur = defaultMonthStr();
    const isOther = Boolean(inp.value && inp.value !== cur);
    btn.classList.toggle('hidden', !isOther);
  };
  window.jumpMoneyToCurrentMonth = () => {
    const inp = document.getElementById('moneyMonthInput');
    if (inp) inp.value = defaultMonthStr();
    window.syncMoneyTodayBtn();
    window.renderMoneyHub && window.renderMoneyHub();
    window.renderMoneyVisuals && window.renderMoneyVisuals();
  };

  const boot = () => {
    const inp = document.getElementById('moneyMonthInput');
    if (inp && !inp.value) inp.value = defaultMonthStr();
    const dInp = document.getElementById('debtGivenDate');
    if (dInp && !dInp.value) dInp.value = localIso();
    const fInp = document.getElementById('fuelDate');
    if (fInp && !fInp.value) fInp.value = localIso();
    window.syncMoneyBucketOptions();
    window.syncMoneyTodayBtn();
    window.renderMoneyHub();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 120));
  } else {
    setTimeout(boot, 120);
  }
})();


/* ===== Passbook View (v1.3.91) — All / Daily / Weekly (Mon–Sun) / Monthly / Yearly ===== */
(() => {
  const LEDGER_KEY = 'panchtattva_money_ledger_v1';
  const BAL_KEY = 'panchtattva_opening_balances_v1';
  const fmtMoney = (paise) => {
    const neg = paise < 0;
    const val = (Math.abs(Number(paise || 0)) / 100);
    return (neg ? '-' : '') + '₹' + val.toLocaleString('en-IN', { minimumFractionDigits: val % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
  };
  const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtShort = (d) => d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  window._ptLedgerPeriod = window._ptLedgerPeriod || 'all';
  window._ptLedgerOffset = window._ptLedgerOffset || 0;

  window.setLedgerPeriod = (p) => {
    window._ptLedgerPeriod = p;
    window._ptLedgerOffset = 0;
    document.querySelectorAll('[data-period]').forEach(btn => {
      const active = btn.dataset.period === p;
      btn.className = active
        ? 'px-2.5 py-0.5 rounded-full bg-sky-500 text-slate-950 font-bold whitespace-nowrap'
        : 'px-2.5 py-0.5 rounded-full text-slate-300 font-semibold whitespace-nowrap';
    });
    window.renderPassbook();
  };

  window.shiftLedgerPeriod = (delta) => {
    window._ptLedgerOffset = (window._ptLedgerOffset || 0) + delta;
    window.renderPassbook();
  };

  function getPeriodRange(mode, offset) {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    if (mode === 'all') return { start: null, end: null, label: 'All Transactions' };
    if (mode === 'day') {
      const d = new Date(now);
      d.setDate(d.getDate() + offset);
      const label = offset === 0 ? 'Today' : (offset === -1 ? 'Yesterday' : fmtShort(d));
      return { start: isoDate(d), end: isoDate(d), label };
    }
    if (mode === 'week') {
      // Monday to Sunday
      const day = (now.getDay() + 6) % 7; // Mon=0..Sun=6
      const mon = new Date(now);
      mon.setDate(now.getDate() - day + offset * 7);
      const sun = new Date(mon);
      sun.setDate(mon.getDate() + 6);
      return { start: isoDate(mon), end: isoDate(sun), label: `${fmtShort(mon)} → ${fmtShort(sun)}` };
    }
    if (mode === 'month') {
      const start = new Date(now.getFullYear(), now.getMonth() + offset, 1);
      const end = new Date(now.getFullYear(), now.getMonth() + offset + 1, 0);
      return { start: isoDate(start), end: isoDate(end), label: `${fmtShort(start)} → ${fmtShort(end)}` };
    }
    const y = now.getFullYear() + offset;
    return { start: `${y}-01-01`, end: `${y}-12-31`, label: `01 Jan ${y} → 31 Dec ${y}` };
  }

  function txSignedPaise(tx) {
    if (tx.type === 'transfer') {
      const fromA = tx.account || 'bank';
      const toA = tx.toAccount || (fromA === 'cash' ? 'bank' : 'cash');
      if (fromA === toA) return 0;
      if (toA === 'card' && fromA !== 'card') return -Number(tx.paise || 0);
      if (fromA === 'card' && toA !== 'card') return Number(tx.paise || 0);
      return 0;
    }
    if (tx.bucket === 'debt_payable_pending') return 0;
    if ((tx.type === 'credit_card' || tx.account === 'card') && tx.bucket !== 'cc_bill_payment') return 0;
    if (tx.type === 'income' || tx.bucket === 'debt_given_received') return Number(tx.paise || 0);
    if (tx.type === 'expense' || tx.type === 'investment' || tx.bucket === 'debt_given_out' || tx.bucket === 'debt_payable_paid' || tx.bucket === 'cc_bill_payment') {
      return -Number(tx.paise || 0);
    }
    return 0;
  }

  window.renderPassbook = () => {
    const listEl = document.getElementById('moneyLedgerList');
    if (!listEl) return;
    let allLedger = [];
    let opening = { bankPaise: 0, cashPaise: 0 };
    try { allLedger = JSON.parse(localStorage.getItem(LEDGER_KEY) || '[]'); } catch (e) {}
    try { opening = JSON.parse(localStorage.getItem(BAL_KEY) || '{"bankPaise":0,"cashPaise":0}'); } catch (e) {}

    const typeFilter = document.getElementById('moneyListTypeFilter')?.value || 'all';
    const mode = window._ptLedgerPeriod || 'all';
    const range = getPeriodRange(mode, window._ptLedgerOffset || 0);

    const lbl = document.getElementById('moneyPassbookLabel');
    const nav = document.getElementById('moneyPassbookNav');
    if (lbl) lbl.textContent = range.label;
    if (nav) nav.classList.toggle('hidden', mode === 'all');

    const asc = allLedger
      .slice()
      .reverse() // stored newest-first, so same-day entries run oldest-first
      .sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));

    let runBal = Number(opening.bankPaise || 0) + Number(opening.cashPaise || 0);
    let prevBal = runBal;
    const enriched = [];
    for (const tx of asc) {
      const signed = txSignedPaise(tx);
      const ds = String(tx.date || '');
      if (range.start && ds < range.start) {
        runBal += signed;
        prevBal = runBal;
        continue;
      }
      if (range.end && ds > range.end) continue;
      runBal += signed;
      if (typeFilter !== 'all' && tx.type !== typeFilter) continue;
      enriched.push(Object.assign({}, tx, { _signed: signed, _runBal: runBal }));
    }

    const totalInc = enriched.filter(x => x._signed > 0).reduce((s, x) => s + x._signed, 0);
    const totalExp = enriched.filter(x => x._signed < 0).reduce((s, x) => s + Math.abs(x._signed), 0);
    const closingBal = runBal; // real balance, independent of the type filter

    const countEl = document.getElementById('moneyEntryCount');
    if (countEl) countEl.textContent = `${enriched.length} ${enriched.length === 1 ? 'entry' : 'entries'}`;

    const rowsDesc = enriched.slice().reverse();
    const accLabel = (a) => a === 'cash' ? 'Cash' : (a === 'card' ? 'Card' : 'UPI / Bank');
    const iconFor = (t) => t === 'transfer' ? '⇄' : (t === 'income' ? '↙' : (t === 'expense' ? '↗' : (t === 'investment' ? '📈' : (t === 'debt' ? '🤝' : '💳'))));
    const methodShort = { cdm: 'CDM Deposit', atm: 'ATM Withdrawal', upi: 'UPI', imps: 'IMPS', neft: 'NEFT', rtgs: 'RTGS', cheque: 'Cheque', netbanking: 'Net Banking', other: 'Transfer' };

    let html = `
      <div class="flex items-center justify-between text-[11px] font-bold text-slate-300 border-b border-white/10 pb-1.5 mb-2">
        <span>Category</span>
        <div class="flex items-center gap-4">
          <span class="text-emerald-400">Income</span>
          <span class="text-rose-400">Expense</span>
        </div>
      </div>
      ${mode !== 'all' ? `<div class="flex items-center justify-between text-xs font-mono bg-slate-900/70 border border-white/10 rounded-lg px-2.5 py-1.5 mb-2">
        <span class="italic text-slate-300">Previous Balance</span>
        <span class="font-bold text-emerald-300">${fmtMoney(prevBal)}</span>
      </div>` : ''}
    `;

    if (!rowsDesc.length) {
      html += `<div class="text-center text-slate-400 text-xs py-6">No transactions in this period.</div>`;
    } else {
      html += rowsDesc.map(r => {
        const isTr = r.type === 'transfer';
        const isInc = r._signed > 0;
        const amtCls = isTr ? 'text-cyan-300' : (isInc ? 'text-emerald-400' : (r._signed < 0 ? 'text-rose-400' : 'text-slate-400'));
        const amtTxt = isTr ? `⇄ ${fmtMoney(r.paise)}` : (r._signed === 0 ? fmtMoney(r.paise) : fmtMoney(Math.abs(r._signed)));
        const dObj = r.date ? new Date(r.date + 'T00:00:00') : null;
        const dNice = (dObj && !Number.isNaN(dObj.getTime()))
          ? dObj.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })
          : (r.date || '');
        const accPill = isTr
          ? `${accLabel(r.account)} → ${accLabel(r.toAccount || ((r.account || 'bank') === 'cash' ? 'bank' : 'cash'))}${r.method ? ' • ' + (methodShort[r.method] || r.method.toUpperCase()) : ''}`
          : accLabel(r.account);
        const catHeading = isTr ? 'Transfer' : String(r.bucket || r.type || 'Entry').replace(/_/g, ' ');
        return `
          <div class="rounded-xl ${isTr ? 'bg-cyan-950/35 border border-cyan-400/30' : 'bg-slate-900/85 border border-white/10'} p-3 mb-2">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="w-7 h-7 rounded-full ${isTr ? 'bg-cyan-500/20 text-cyan-200' : 'bg-white/10'} flex items-center justify-center text-xs font-bold shrink-0">${iconFor(r.type)}</span>
                <span class="font-bold text-sm text-white truncate capitalize">${esc(catHeading)}</span>
              </div>
              <span class="font-mono font-bold text-sm shrink-0 ${amtCls}">${amtTxt}</span>
            </div>
            <div class="flex items-center justify-between gap-2 mt-1.5 flex-wrap">
              <span class="px-2 py-0.5 rounded border ${isTr ? 'border-cyan-400/35 bg-cyan-500/10 text-cyan-200' : 'border-white/25 text-slate-200'} text-[10px] font-semibold">${esc(accPill)}</span>
              <span class="text-[11px] font-mono text-slate-400">Balance ${fmtMoney(r._runBal)}</span>
            </div>
            <div class="text-xs text-slate-200 mt-1.5">${esc(r.title)}</div>
            <div class="flex items-center justify-between mt-1">
              <span class="text-[11px] text-slate-400">${dNice}</span>
              <div class="flex items-center gap-1">
                <button type="button" onclick="window.openEditMoneyEntry && window.openEditMoneyEntry('${esc(r.id)}')" class="text-[11px] text-slate-400 hover:text-amber-300 px-1.5 py-0.5" title="Edit">✎</button>
                <button type="button" onclick="window.deleteMoneyEntry && window.deleteMoneyEntry('${esc(r.id)}')" class="text-[11px] text-slate-500 hover:text-rose-400 px-1.5 py-0.5" title="Delete">✕</button>
              </div>
            </div>
          </div>`;
      }).join('');
    }

    const filterNote = typeFilter !== 'all' ? ' (Filtered)' : '';
    html += `
      <div class="mt-3 rounded-xl overflow-hidden border border-white/15 bg-slate-950/95">
        <div class="grid grid-cols-3 text-center divide-x divide-white/10 text-xs py-2">
          <div>
            <div class="text-[10px] text-emerald-400 font-semibold">Total Income${filterNote}</div>
            <div class="font-mono font-bold text-emerald-300 mt-0.5">${fmtMoney(totalInc)}</div>
          </div>
          <div>
            <div class="text-[10px] text-rose-400 font-semibold">Total Expense${filterNote}</div>
            <div class="font-mono font-bold text-rose-300 mt-0.5">${fmtMoney(totalExp)}</div>
          </div>
          <div>
            <div class="text-[10px] text-slate-300 font-semibold">Net${filterNote}</div>
            <div class="font-mono font-bold text-white mt-0.5">${fmtMoney(totalInc - totalExp)}</div>
          </div>
        </div>
        ${mode !== 'all' ? `<div class="border-t border-white/10 px-3 py-1.5 flex items-center justify-between text-xs font-mono">
          <span class="text-slate-300">Previous Balance</span>
          <span class="text-emerald-300 font-bold">${fmtMoney(prevBal)}</span>
        </div>` : ''}
        <div class="border-t border-white/10 px-3 py-1.5 flex items-center justify-between text-xs font-mono">
          <span class="text-slate-200 font-bold">Balance</span>
          <span class="text-emerald-400 font-bold">${fmtMoney(closingBal)}</span>
        </div>
      </div>`;

    listEl.innerHTML = html;
    if (typeof window.applyTeluguDomPass === 'function') window.applyTeluguDomPass();
  };

  if (typeof window.renderMoneyHub === 'function' && !window.renderMoneyHub.__ptPassbookHooked) {
    const _origRender = window.renderMoneyHub;
    window.renderMoneyHub = function () {
      const res = _origRender.apply(this, arguments);
      setTimeout(window.renderPassbook, 0);
      return res;
    };
    window.renderMoneyHub.__ptPassbookHooked = true;
  }
  setTimeout(() => { window.setLedgerPeriod(window._ptLedgerPeriod || 'week'); }, 80);
})();
