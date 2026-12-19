const { onSchedule } = require('firebase-functions/v2/scheduler');
const { initializeApp } = require('firebase-admin/app');
const { getDatabase } = require('firebase-admin/database');
const webpush = require('web-push');

initializeApp();

const VAPID_PUBLIC_KEY = 'BGYAXY70TCIa4woD9AeVM18G00Ap2EZLa09kUpxq8vvoAXLoW-jUagrTJDKKJAT4FCFRRPYldKcVNDLzazwIxUM';
const VAPID_PRIVATE_KEY = '1krt3Zot0wMzGAaui4z3wUL4z6qFDi3Buq7_Ngi0yD6w';
const VAPID_SUBJECT = 'mailto:vinodsandiri@gmail.com';

webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);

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

function isEventDue(ev, targetIso, targetMmDd) {
  if (!ev || typeof ev !== 'object') return false;
  if (typeof ev.date === 'string' && (ev.date === targetIso || ev.date.slice(5) === targetMmDd)) {
    return true;
  }
  return typeof ev.mmdd === 'string' && ev.mmdd === targetMmDd;
}

async function dispatchReminders(windowType) {
  const db = getDatabase();
  const snap = await db.ref('users').get();
  if (!snap.exists()) return;

  const target = windowType === 'eve' ? istDateParts(1) : istDateParts(0);
  const users = snap.val() || {};

  for (const [uid, user] of Object.entries(users)) {
    if (!user || typeof user !== 'object') continue;
    const tokensObj = user.pushTokens || {};
    const eventsObj = user.events || user.personalEvents || {};

    const due = Object.values(eventsObj).filter(ev => isEventDue(ev, target.iso, target.mmdd));
    console.log({
      uid,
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

    const lang = entries[0][1].lang || 'en';
    const title = due[0].title || 'PanchTattva Reminder';
    const body = lang === 'te'
      ? (windowType === 'eve' ? 'రేపు కార్యక్రమం ఉంది' : 'ఈరోజు కార్యక్రమం ఉంది')
      : (windowType === 'eve' ? 'Upcoming event tomorrow' : 'Event scheduled today');

    const payload = JSON.stringify({
      title,
      body,
      url: APP_LINK,
      tab: 'festivals',
    });

    const updates = {};
    for (const [tokenId, entry] of entries) {
      try {
        await webpush.sendNotification(entry.subscription, payload);
      } catch (err) {
        console.error('PUSH_ERR', err.statusCode, err.body || err.message);
        if (err && (err.statusCode === 404 || err.statusCode === 410)) {
          updates[`users/${uid}/pushTokens/${tokenId}`] = null;
        }
      }
    }

    if (Object.keys(updates).length) {
      await db.ref().update(updates);
    }
  }
}

exports.sendEveEventReminders = onSchedule(
  {
    schedule: '0 18 * * *',
    timeZone: 'Asia/Kolkata',
    region: 'asia-south1',
    maxInstances: 1,
    timeoutSeconds: 120,
  },
  () => dispatchReminders('eve')
);

exports.sendMorningEventReminders = onSchedule(
  {
    schedule: '0 6 * * *',
    timeZone: 'Asia/Kolkata',
    region: 'asia-south1',
    maxInstances: 1,
    timeoutSeconds: 120,
  },
  () => dispatchReminders('morning')
);
