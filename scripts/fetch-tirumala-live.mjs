import fs from 'node:fs/promises';

const TTD_DARSHAN_NEWS_URL = 'https://news.tirumala.org/category/darshan/';
const TIRUMALA_WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=13.6288&longitude=79.3452&current=temperature_2m';

function extractLatestTtdBulletin(html) {
  const plain = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const dateMatch = plain.match(/Total pilgrims who had darshan on\s*([0-9]{2}\.[0-9]{2}\.\s*[0-9]{4})[:\s]+([0-9,]+)/i);
  const tonsures = plain.match(/Tonsures[:\s]+([0-9,]+)/i)?.[1] || '';
  const hundi = plain.match(/Hundi kanukalu[:\s]+([0-9.]+\s*(?:Cr|CR))/i)?.[1] || '';
  const laddu = plain.match(/Laddu sale\.+\s*([0-9.]+\s*Lac)/i)?.[1] || '';
  const annaprasadam = plain.match(/Annaprasadam[^0-9]*([0-9.]+\s*Lac)/i)?.[1] || '';
  const medical = plain.match(/Ashwini Hospital[^0-9]*([0-9,]+)/i)?.[1] || '';
  const wait = plain.match(/Approx\.\s*Darshan\s*time\s*for\s*Sarvadarshanam[^0-9]*([0-9-]+\s*H)/i)?.[1] || '';
  const situation = plain.match(/Present Situation on\s*[0-9-]+[:\s]+([^.]+)\./i)?.[1] || '';

  return {
    latestStatsDate: dateMatch ? `${dateMatch[1].replace(/\s+/g, '')} (TTD Official)` : undefined,
    latestPilgrims: dateMatch ? dateMatch[2] : undefined,
    tonsuresCount: tonsures || undefined,
    hundiAmount: hundi ? `₹${hundi}` : undefined,
    ladduSale: laddu || undefined,
    annaprasadam: annaprasadam || undefined,
    medicalCount: medical || undefined,
    freeDarshanWait: wait ? wait.replace(/H$/i, 'hrs') : undefined,
    queueLocationEn: situation ? situation.trim() : undefined
  };
}

async function run() {
  const payload = {
    updatedAt: Date.now(),
    updatedLabelEn: `Auto-synced • ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`,
    updatedLabelTe: `స్వయంచాలక నవీకరణ • ${new Date().toLocaleString('te-IN', { timeZone: 'Asia/Kolkata' })}`
  };

  try {
    const res = await fetch(TTD_DARSHAN_NEWS_URL, { headers: { 'User-Agent': 'PanchTattva-Updater/1.0' } });
    if (res.ok) {
      const html = await res.text();
      Object.assign(payload, extractLatestTtdBulletin(html));
    }
  } catch (e) {
    console.warn('TTD fetch skipped:', e.message);
  }

  try {
    const wRes = await fetch(TIRUMALA_WEATHER_URL);
    if (wRes.ok) {
      const w = await wRes.json();
      const temp = w?.current?.temperature_2m;
      if (typeof temp === 'number') {
        payload.weatherEn = `${Math.round(temp)}°C • Tirumala Hills live weather`;
        payload.weatherTe = `${Math.round(temp)}°C • తిరుమల కొండ ప్రత్యక్ష వాతావరణం`;
      }
    }
  } catch (e) {}

  const cleaned = Object.fromEntries(Object.entries(payload).filter(([, v]) => v !== undefined && v !== null && v !== ''));
  await fs.mkdir('data', { recursive: true });
  await fs.writeFile('data/tirumala-live.json', JSON.stringify(cleaned, null, 2) + '\n', 'utf8');

  let rtdbUrl = (process.env.FIREBASE_RTDB_URL || '').trim().replace(/^["']|["']$/g, '').replace(/\/+$/, '');
  const rtdbSecret = (process.env.FIREBASE_RTDB_SECRET || '').trim().replace(/^["']|["']$/g, '');
  if (rtdbUrl && !/^https?:\/\//i.test(rtdbUrl)) {
    rtdbUrl = `https://${rtdbUrl}`;
  }

  if (rtdbUrl && rtdbSecret) {
    const target = `${rtdbUrl}/config/tirumalaLive.json?auth=${encodeURIComponent(rtdbSecret)}`;
    const fbRes = await fetch(target, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cleaned)
    });
    console.log('Firebase RTDB sync status:', fbRes.status);
    if (!fbRes.ok) {
      throw new Error(`Firebase PATCH failed with HTTP ${fbRes.status}`);
    }
  }
}

run();
