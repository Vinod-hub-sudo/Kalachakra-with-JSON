const { onSchedule } = require('firebase-functions/v2/scheduler');
const { onValueCreated } = require('firebase-functions/v2/database');
const { defineSecret } = require('firebase-functions/params');
const { initializeApp } = require('firebase-admin/app');
const { getDatabase } = require('firebase-admin/database');
const webpush = require('web-push');

initializeApp();

const VAPID_PUBLIC_KEY = 'BMUFxTPPCYS_H5csrknpmW40myo0cshIlZ74TziGaWs7BYs8hxNzhuplkNdK9gC8pBP2utEz7Z9q9CkLADTOYNU';
const VAPID_PRIVATE_KEY_SECRET = defineSecret('VAPID_PRIVATE_KEY');
const VAPID_SUBJECT = 'mailto:vinodsandiri@gmail.com';

let vapidConfigured = false;
function ensureVapidConfigured() {
  if (vapidConfigured) return;
  webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY_SECRET.value());
  vapidConfigured = true;
}

const APP_LINK = 'https://vinod-hub-sudo.github.io/Kalachakra-with-JSON/';

function istDateParts(offsetDays = 0) {
  const d = new Date(Date.now() + offsetDays * 86400000);
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(d);
  const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
  return {
    mmdd: `${map.month}-${map.day}`,
    iso: `${map.year}-${map.month}-${map.day}`,
  };
}

const PUSH_OPTIONS = { TTL: 21600, urgency: 'high' };

function isEventDue(ev, targetIso, targetMmDd) {
  if (!ev || typeof ev !== 'object') return false;
  const cat = String(ev.category || '').trim().toLowerCase();
  const isAnnual = !cat || cat === 'birthday' || cat === 'anniversary' || ev.recurring === true;
  if (typeof ev.date === 'string') {
    if (ev.date === targetIso) return true;
    if (isAnnual && ev.date.length >= 10 && ev.date.slice(5, 10) === targetMmDd) return true;
  }
  return isAnnual && typeof ev.mmdd === 'string' && ev.mmdd === targetMmDd;
}

async function dispatchReminders(windowType, usersObj = null, dbInstance = null) {
  ensureVapidConfigured();
  const db = dbInstance || getDatabase();
  let users = usersObj;
  if (!users) {
    const snap = await db.ref('users').get();
    if (!snap.exists()) return;
    users = snap.val() || {};
  }

  const target = windowType === 'eve' ? istDateParts(1) : istDateParts(0);
  const updates = {};

  for (const [uid, user] of Object.entries(users)) {
    if (!user || typeof user !== 'object') continue;
    if (user.pushAlertsEnabled === false) continue;

    const tokensObj = user.pushTokens || {};
    const eventsObj = user.events || user.personalEvents || {};

    const due = Object.values(eventsObj).filter(ev => isEventDue(ev, target.iso, target.mmdd));
    console.log({
      uid,
      windowType,
      target,
      totalEvents: Object.keys(eventsObj).length,
      dueCount: due.length,
    });
    if (!due.length) continue;

    const entries = Object.entries(tokensObj).filter(
      ([, v]) => v && v.subscription && v.subscription.endpoint
    );
    console.log({ uid, tokenCount: entries.length });
    if (!entries.length) continue;

    const titles = due.map(ev => String(ev.title || 'Event').trim()).filter(Boolean);

    for (const [tokenId, entry] of entries) {
      const lang = entry.lang || 'en';
      const title = due.length === 1
        ? (titles[0] || 'PanchTattva Reminder')
        : (lang === 'te'
            ? (windowType === 'eve' ? `రేపు ${due.length} కార్యక్రమాలు ఉన్నాయి` : `ఈరోజు ${due.length} కార్యక్రమాలు ఉన్నాయి`)
            : (windowType === 'eve' ? `${due.length} Events Tomorrow` : `${due.length} Events Today`));
      const body = due.length === 1
        ? (lang === 'te'
            ? (windowType === 'eve' ? 'రేపు కార్యక్రమం ఉంది' : 'ఈరోజు కార్యక్రమం ఉంది')
            : (windowType === 'eve' ? 'Upcoming event tomorrow' : 'Event scheduled today'))
        : titles.slice(0, 5).join(' • ');

      const payload = JSON.stringify({
        title,
        body,
        url: `${APP_LINK}?tab=events#events`,
        tab: 'events',
      });

      try {
        await webpush.sendNotification(entry.subscription, payload, PUSH_OPTIONS);
      } catch (err) {
        console.error('PUSH_ERR', uid, tokenId, err.statusCode, err.body || err.message);
        if (err && (err.statusCode === 404 || err.statusCode === 410)) {
          updates[`users/${uid}/pushTokens/${tokenId}`] = null;
        }
      }
    }
  }

  if (Object.keys(updates).length) {
    await db.ref().update(updates);
  }
}

function istDateInfo(offsetDays = 0) {
  const nowIst = new Date(Date.now() + offsetDays * 86400000 + 330 * 60000);
  const y = nowIst.getUTCFullYear();
  const m = String(nowIst.getUTCMonth() + 1).padStart(2, '0');
  const d = String(nowIst.getUTCDate()).padStart(2, '0');
  const dow = nowIst.getUTCDay();
  return { iso: `${y}-${m}-${d}`, mmdd: `${m}-${d}`, dow };
}

function fmtIstMinutes(totalMin) {
  const t = ((Math.round(totalMin) % 1440) + 1440) % 1440;
  const h24 = Math.floor(t / 60);
  const min = t % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 || 12;
  return `${String(h12).padStart(2, '0')}:${String(min).padStart(2, '0')} ${suffix}`;
}

function istDateKey(offsetDays = 0) {
  const now = new Date(Date.now() + offsetDays * 86400000);
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const y = parts.find((x) => x.type === "year")?.value || "1970";
  const m = parts.find((x) => x.type === "month")?.value || "01";
  const d = parts.find((x) => x.type === "day")?.value || "01";
  return `${y}-${m}-${d}`;
}

function cleanCardVal(v) {
  if (!v || typeof v !== "string") return "";
  const s = v
    .replace(/\([^)]*\)/g, "")
    .replace(/Day Star:.*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!s || /^[-–—]+$/.test(s) || /^(Nectar Window|Avoid New Starts)$/i.test(s)) return "";
  return s;
}

function buildMorningPanchangCard(dow, lang = "en", cached = null) {
  const sr = 390;
  const ss = 1065;
  const part = (ss - sr) / 8;
  const noon = (sr + ss) / 2;

  const rahuSlot = [8, 2, 7, 5, 6, 4, 3][dow];
  const yamaSlot = [5, 4, 3, 2, 1, 7, 6][dow];
  const gulikaSlot = [7, 6, 5, 4, 3, 2, 1][dow];

  const rahuStr = cleanCardVal(cached && cached.rahu) || `${fmtIstMinutes(sr + (rahuSlot - 1) * part)} – ${fmtIstMinutes(sr + rahuSlot * part)}`;
  const yamaStr = cleanCardVal(cached && cached.yama) || `${fmtIstMinutes(sr + (yamaSlot - 1) * part)} – ${fmtIstMinutes(sr + yamaSlot * part)}`;
  const gulikaStr = cleanCardVal(cached && cached.gulika) || `${fmtIstMinutes(sr + (gulikaSlot - 1) * part)} – ${fmtIstMinutes(sr + gulikaSlot * part)}`;
  const abhijitStr = cleanCardVal(cached && cached.abhijit) || `${fmtIstMinutes(noon - 24)} – ${fmtIstMinutes(noon + 24)}`;
  const sunStr =
    cleanCardVal(cached && (cached.sun || (cached.sunrise && cached.sunset ? `${cached.sunrise} – ${cached.sunset}` : ""))) ||
    `${fmtIstMinutes(sr)} – ${fmtIstMinutes(ss)}`;

  const tithiVal = cleanCardVal(cached && cached.tithi);
  const nakBase = cleanCardVal(cached && cached.nakshatra);
  const rawPad = cached && (cached.padam ?? cached.pada);
  const padVal = typeof rawPad === "number" ? `Pada ${rawPad}` : cleanCardVal(rawPad);
  const nakVal = nakBase
    ? (padVal && !/padam|pada/i.test(nakBase) ? `${nakBase} • ${padVal}` : nakBase)
    : "";
  const amritVal = cleanCardVal(cached && cached.amrit);
  const durmVal = cleanCardVal(cached && cached.durmuhurta);

  const daysEn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const daysTe = ["ఆది", "సోమ", "మంగళ", "బుధ", "గురు", "శుక్ర", "శని"];

  if (lang === "te") {
    const lines = [`☀️ సూర్య: ${sunStr}`];
    if (tithiVal) lines.push(`🌙 తిథి: ${tithiVal}`);
    if (nakVal) lines.push(`⭐ నక్షత్రం: ${nakVal}`);
    if (amritVal) lines.push(`🍯 అమృత ఘడియలు: ${amritVal}`);
    if (durmVal) lines.push(`🚫 దుర్ముహూర్తం: ${durmVal}`);
    lines.push(`✨ శుభ సమయం (అభిజిత్): ${abhijitStr}`);
    lines.push(`⛔ రాహుకాలం: ${rahuStr}`);
    lines.push(`⚠️ యమ: ${yamaStr} • గుళిక: ${gulikaStr}`);
    return { title: `🌅 నేటి పంచాంగం • ${daysTe[dow]}`, body: lines.join("\n") };
  }

  const lines = [`☀️ Sun: ${sunStr}`];
  if (tithiVal) lines.push(`🌙 Tithi: ${tithiVal}`);
  if (nakVal) lines.push(`⭐ Nakshatra: ${nakVal}`);
  if (amritVal) lines.push(`🍯 Amrutha Gadiyalu: ${amritVal}`);
  if (durmVal) lines.push(`🚫 Durmuhurtham: ${durmVal}`);
  lines.push(`✨ Subha (Abhijit): ${abhijitStr}`);
  lines.push(`⛔ Rahu: ${rahuStr}`);
  lines.push(`⚠️ Yama: ${yamaStr} • Gulika: ${gulikaStr}`);
  return { title: `🌅 Morning Panchangam • ${daysEn[dow]}`, body: lines.join("\n") };
}

async function dispatchMorningPanchangCard(usersObj = null, sharedRootObj = null, dbInstance = null) {
  ensureVapidConfigured();
  const db = dbInstance || getDatabase();
  let users = usersObj;
  if (!users) {
    const snap = await db.ref("users").get();
    if (!snap.exists()) return;
    users = snap.val() || {};
  }

  let sharedRoot = sharedRootObj;
  if (!sharedRoot) {
    const sharedPanchangSnap = await db.ref("sharedPanchang").get();
    sharedRoot = (sharedPanchangSnap && sharedPanchangSnap.val()) || {};
  }

  const { dow } = istDateInfo(0);
  const todayKey = istDateKey(0);
  const updates = {};

  for (const [uid, user] of Object.entries(users)) {
    if (!user || typeof user !== "object") continue;
    if (user.pushAlertsEnabled === false) continue;

    const tokensObj = user.pushTokens || {};
    const entries = Object.entries(tokensObj).filter(
      ([, v]) => v && v.subscription && v.subscription.endpoint
    );
    if (!entries.length) continue;

    const userCityKey = String((user && (user.cityKey || user.city)) || "hyderabad")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_|_$/g, "") || "hyderabad";
    const sharedToday =
      (sharedRoot[userCityKey] && sharedRoot[userCityKey][todayKey]) ||
      (sharedRoot.hyderabad && sharedRoot.hyderabad[todayKey]) ||
      null;
    const userCached = (user.panchangCache && user.panchangCache[todayKey]) || null;
    const cachedToday = Object.assign({}, sharedToday || {}, userCached || {});

    for (const [tokenId, entry] of entries) {
      const card = buildMorningPanchangCard(dow, entry.lang || "en", cachedToday);
      const payload = JSON.stringify({
        title: card.title,
        body: card.body,
        url: `${APP_LINK}?tab=panchangam#panchangam`,
        tab: "panchangam",
      });
      try {
        await webpush.sendNotification(entry.subscription, payload, PUSH_OPTIONS);
      } catch (err) {
        console.error("PANCH_PUSH_ERR", uid, tokenId, err.statusCode, err.body || err.message);
        if (err && (err.statusCode === 404 || err.statusCode === 410)) {
          updates[`users/${uid}/pushTokens/${tokenId}`] = null;
        }
      }
    }
  }

  if (Object.keys(updates).length) {
    await db.ref().update(updates);
  }
}

function getIstHourAndDateKey() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
  const hour = Number(map.hour === "24" ? "0" : map.hour);
  const dateKey = `${map.year}-${map.month}-${map.day}`;
  return { hour, dateKey };
}

// Single master hourly scheduler (1 / 3 free Cloud Scheduler jobs; ₹0/mo).
// Add future hourly tasks (e.g., Vratam alerts, user-chosen times, diaspora mornings) here.
exports.masterPanchtattvaScheduler = onSchedule(
  {
    schedule: "0 * * * *",
    timeZone: "Asia/Kolkata",
    region: "asia-southeast1",
    maxInstances: 1,
    timeoutSeconds: 180,
    secrets: [VAPID_PRIVATE_KEY_SECRET],
  },
  async () => {
    const { hour, dateKey } = getIstHourAndDateKey();

    // Fast exit on idle hours — zero RTDB reads
    if (hour !== 6 && hour !== 18) {
      return;
    }

    ensureVapidConfigured();
    const db = getDatabase();
    const runKey = hour === 6 ? `morning_${dateKey}` : `eve_${dateKey}`;
    const runRef = db.ref(`meta/schedulerRuns/${runKey}`);
    const alreadyRan = await runRef.get();
    if (alreadyRan.exists()) {
      console.log(`Skipping duplicate run for ${runKey}`);
      return;
    }

    const usersSnap = await db.ref("users").get();
    if (!usersSnap.exists()) {
      await runRef.set(Date.now());
      return;
    }
    const users = usersSnap.val() || {};

    if (hour === 6) {
      try {
        await dispatchReminders("morning", users, db);
      } catch (err) {
        console.error("MASTER_MORNING_EVENTS_ERR", err);
      }
      try {
        const sharedPanchangSnap = await db.ref("sharedPanchang").get();
        const sharedRoot = (sharedPanchangSnap && sharedPanchangSnap.val()) || {};
        await dispatchMorningPanchangCard(users, sharedRoot, db);
      } catch (err) {
        console.error("MASTER_MORNING_PANCHANG_ERR", err);
      }
    } else if (hour === 18) {
      try {
        await dispatchReminders("eve", users, db);
      } catch (err) {
        console.error("MASTER_EVE_EVENTS_ERR", err);
      }
    }

    await runRef.set(Date.now());
  }
);


function normalizeWebPushSubscription(tObj) {
  if (!tObj || typeof tObj !== 'object') return null;
  let sub = tObj.subscription ?? tObj.token ?? null;
  if (typeof sub === 'string') {
    try {
      sub = JSON.parse(sub);
    } catch (_) {
      return null;
    }
  }
  if (!sub || typeof sub !== 'object' || !sub.endpoint) return null;
  return sub;
}

exports.onAdminBroadcastCreated = onValueCreated(
  {
    ref: '/adminBroadcasts/{msgId}',
    region: 'asia-southeast1',
    instance: 'panchtattva1510-default-rtdb',
    secrets: [VAPID_PRIVATE_KEY_SECRET],
  },
  async (event) => {
    ensureVapidConfigured();
    const snap = event.data;
    if (!snap) return;
    const broadcast = snap.val();
    if (!broadcast || broadcast.status !== 'pending') return;

    const title = String(broadcast.title || 'PanchTattva Alert').trim();
    const body = String(broadcast.body || '').trim();
    const targetLang = broadcast.targetLang ? String(broadcast.targetLang).trim().toLowerCase() : '';
    const testOnlyUid = broadcast.testOnlyUid ? String(broadcast.testOnlyUid).trim() : '';

    if (!body) {
      await snap.ref.update({
        status: 'sent',
        sent: 0,
        failed: 0,
        pruned: 0,
        processedAt: Date.now(),
      });
      return;
    }

    const db = getDatabase();
    const usersSnap = await db.ref('users').get();
    const usersObj = (usersSnap.exists() && usersSnap.val()) || {};

    let sent = 0;
    let failed = 0;
    let pruned = 0;

    const payload = JSON.stringify({
      title,
      body,
      url: APP_LINK,
      tab: 'panchangam',
    });

    for (const [uid, user] of Object.entries(usersObj)) {
      if (testOnlyUid && uid !== testOnlyUid) continue;
      if (!user || user.pushAlertsEnabled === false) continue;

      const tokensObj = user.pushTokens || {};
      for (const [tokenId, tObj] of Object.entries(tokensObj)) {
        if (!tObj || typeof tObj !== 'object') continue;
        if (targetLang && String(tObj.lang || '').toLowerCase() !== targetLang) continue;

        const sub = normalizeWebPushSubscription(tObj);
        if (!sub) {
          failed++;
          continue;
        }

        try {
          await webpush.sendNotification(sub, payload, PUSH_OPTIONS);
          sent++;
        } catch (err) {
          failed++;
          const code = err && err.statusCode;
          console.error('BROADCAST_PUSH_ERR', uid, tokenId, code, (err && (err.body || err.message)) || err);
          if (code === 404 || code === 410) {
            await db.ref(`users/${uid}/pushTokens/${tokenId}`).remove();
            pruned++;
          }
        }
      }
    }

    await snap.ref.update({
      status: 'sent',
      sent,
      failed,
      pruned,
      processedAt: Date.now(),
    });
  }
);

exports.onAdminEventExportCreated = onValueCreated(
  {
    ref: '/adminEventExports/{exportId}',
    region: 'asia-southeast1',
    instance: 'panchtattva1510-default-rtdb',
  },
  async (event) => {
    const snap = event.data;
    if (!snap) return;
    const req = snap.val();
    if (!req || req.status !== 'pending') return;

    const targetUid = String(req.targetUid || '').trim();
    const incoming = Array.isArray(req.events) ? req.events : [];

    if (!targetUid || !incoming.length) {
      await snap.ref.update({
        status: 'error',
        error: 'Missing targetUid or events array',
        copied: 0,
        skipped: 0,
        processedAt: Date.now(),
      });
      return;
    }

    const db = getDatabase();
    const userRef = db.ref(`users/${targetUid}`);
    const userSnap = await userRef.get();
    if (!userSnap.exists()) {
      await snap.ref.update({
        status: 'error',
        error: 'Target user not found',
        copied: 0,
        skipped: 0,
        processedAt: Date.now(),
      });
      return;
    }

    const eventsRef = db.ref(`users/${targetUid}/events`);
    const existingSnap = await eventsRef.get();
    const existingObj = (existingSnap.exists() && existingSnap.val()) || {};

    const makeKey = (ev) => {
      const title = String(ev.title || '').trim().toLowerCase();
      const cat = String(ev.category || 'event').trim().toLowerCase();
      const dateStr = String(ev.date || '').trim();
      const datePart = (cat === 'birthday' || cat === 'anniversary') && dateStr.length >= 10
        ? dateStr.slice(5, 10)
        : dateStr;
      return `${title}|${cat}|${datePart}`;
    };

    const seen = new Set(Object.values(existingObj).map(makeKey));
    const updates = {};
    let copied = 0;
    let skipped = 0;

    for (const ev of incoming) {
      if (!ev || !ev.title || !ev.date) {
        skipped++;
        continue;
      }
      const key = makeKey(ev);
      if (seen.has(key)) {
        skipped++;
        continue;
      }
      seen.add(key);

      const newId = ev.id && !existingObj[ev.id] ? ev.id : `exp_${Date.now()}_${copied}`;
      const dateStr = String(ev.date).trim();
      updates[newId] = {
        id: newId,
        title: String(ev.title).trim(),
        date: dateStr,
        mmdd: dateStr.length >= 10 ? dateStr.slice(5, 10) : '',
        time: ev.time ? String(ev.time).trim() : '',
        category: ['birthday', 'anniversary', 'vratam', 'event'].includes(ev.category)
          ? ev.category
          : 'event',
        sharedBy: req.by || 'admin',
        sharedAt: Date.now(),
      };
      copied++;
    }

    if (copied > 0) {
      await eventsRef.update(updates);
    }

    await snap.ref.update({
      status: 'done',
      copied,
      skipped,
      processedAt: Date.now(),
    });
  }
);
