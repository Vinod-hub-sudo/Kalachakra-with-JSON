const { onSchedule } = require('firebase-functions/v2/scheduler');
const { initializeApp } = require('firebase-admin/app');
const { getDatabase } = require('firebase-admin/database');
const { getMessaging } = require('firebase-admin/messaging');

initializeApp();

const APP_LINK = 'https://vinod-hub-sudo.github.io/Kalachakra-with-JSON/';

function istDateParts(offsetDays = 0) {
  const d = new Date(Date.now() + offsetDays * 86400000);
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(d);
  const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
  return { mmdd: `${map.month}-${map.day}`, iso: `${map.year}-${map.month}-${map.day}` };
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
    if (!due.length) continue;

    const entries = Object.entries(tokensObj).filter(([, v]) => v && v.token);
    if (!entries.length) continue;

    const tokens = entries.map(([, v]) => v.token);
    const lang = entries[0][1].lang || 'en';
    const title = due[0].title || 'PanchTattva Reminder';
    const body = lang === 'te'
      ? (windowType === 'eve' ? 'రేపు కార్యక్రమం ఉంది' : 'ఈరోజు కార్యక్రమం ఉంది')
      : (windowType === 'eve' ? 'Upcoming event tomorrow' : 'Event scheduled today');

    const res = await getMessaging().sendEachForMulticast({
      tokens,
      notification: { title, body },
      data: { tab: 'festivals', url: './' },
      webpush: { fcmOptions: { link: APP_LINK } }
    });

    const updates = {};
    res.responses.forEach((r, i) => {
      if (!r.success) {
        const code = r.error && r.error.code;
        if (
          code === 'messaging/registration-token-not-registered' ||
          code === 'messaging/invalid-registration-token'
        ) {
          updates[`users/${uid}/pushTokens/${entries[i][0]}`] = null;
        }
      }
    });
    if (Object.keys(updates).length) await db.ref().update(updates);
  }
}

exports.sendEveEventReminders = onSchedule(
  {
    schedule: '0 18 * * *',
    timeZone: 'Asia/Kolkata',
    region: 'asia-south1',
    maxInstances: 1,
    timeoutSeconds: 120
  },
  () => dispatchReminders('eve')
);

exports.sendMorningEventReminders = onSchedule(
  {
    schedule: '0 6 * * *',
    timeZone: 'Asia/Kolkata',
    region: 'asia-south1',
    maxInstances: 1,
    timeoutSeconds: 120
  },
  () => dispatchReminders('morning')
);
