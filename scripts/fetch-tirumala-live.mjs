import fs from 'node:fs/promises';

const PRIMARY_LIVE_STATUS_URL = 'https://tirumalainfo.com/tirumala-live-status.php';
const TTD_DARSHAN_NEWS_URL = 'https://news.tirumala.org/category/darshan/';
const TIRUMALA_WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=13.6288&longitude=79.3452&current=temperature_2m';

function toPlainText(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&#8377;|&rupee;/gi, '₹')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractPrimaryLiveStatus(html) {
  const plain = toPlainText(html);

  const crowdLevel =
    plain.match(/Crowd(?:\s*Level|\s*Status)?[:\s-]+(Very High|High|Moderate|Low)/i)?.[1] ||
    (plain.match(/Extreme Queue|Very High/i) ? 'Very High' : undefined);

  const freeWait =
    plain.match(/Free Sarva Darshan[^\d]{0,40}([0-9]+(?:\s*[-–]\s*[0-9]+)?\s*(?:hrs?|hours?|H))/i)?.[1] ||
    plain.match(/Approx\.\s*Darshan\s*time\s*for\s*Sarvadarshanam[^0-9]*([0-9]+(?:\s*[-–]\s*[0-9]+)?\s*(?:hrs?|hours?|H))/i)?.[1];

  const sedWait =
    plain.match(/(?:₹\s*300|300)\s*(?:Special Entry|SED)[^\d]{0,40}([0-9]+(?:\s*[-–]\s*[0-9]+)?\s*(?:hrs?|hours?|H))/i)?.[1];

  const ssdWait =
    plain.match(/(?:SSD|Divya Darshan|DD)[^\d]{0,50}([0-9]+(?:\s*[-–]\s*[0-9]+)?\s*(?:hrs?|hours?|H))/i)?.[1];

  const ssdStatus =
    plain.match(/(?:SSD\s*\/\s*DD|SSD Tokens?|Time Slot Sarva Darshan)[^\n.]{0,80}(Completed|Available|Open|Closed)[^\n.]*/i)?.[0]?.trim();

  const compartments =
    plain.match(/([0-9]{1,2}\s*\/\s*[0-9]{1,2})\s*(?:compartments?|active compartments?)/i)?.[1]?.replace(/\s+/g, '');

  const waitingPilgrims =
    plain.match(/([0-9,]{2,})\s*(?:pilgrims?\s+in\s+queue|waiting(?:\s+in\s+queue)?)/i)?.[1];

  const queueLocation =
    plain.match(/(?:Queue\s*tail|Present\s*Situation)[^:..\n]{0,20}[:\s-]+([^.|\n]{3,70})/i)?.[1]?.trim();

  const roomsStatus =
    plain.match(/(?:CRO|Rooms?|Accommodation)[^:..\n]{0,25}[:\s-]+([^.|\n]{3,80})/i)?.[1]?.trim();

  const lockersStatus =
    plain.match(/(?:PAC\s*Lockers?|Free\s*Lockers?|Lockers?)[^:..\n]{0,25}[:\s-]+([^.|\n]{3,80})/i)?.[1]?.trim();

  return {
    sourcePrimary: PRIMARY_LIVE_STATUS_URL,
    crowdLevelEn: crowdLevel,
    freeDarshanWait: freeWait ? freeWait.replace(/\bH\b/i, 'hrs') : undefined,
    sedDarshanWait: sedWait ? sedWait.replace(/\bH\b/i, 'hrs') : undefined,
    ssdDarshanWait: ssdWait ? ssdWait.replace(/\bH\b/i, 'hrs') : undefined,
    ssdTokenStatusEn: ssdStatus,
    compartmentsStatus: compartments ? `${compartments} (Active)` : undefined,
    waitingCount: waitingPilgrims,
    queueLocationEn: queueLocation,
    roomsStatusEn: roomsStatus,
    lockersStatusEn: lockersStatus
  };
}

function extractSecondaryTtdBulletin(html) {
  const plain = toPlainText(html);

  const dateMatch = plain.match(
    /Total pilgrims who had darshan on\s*([0-9]{2}\.[0-9]{2}\.\s*[0-9]{4})[:\s]+([0-9,]+)/i
  );
  const tonsures = plain.match(/Tonsures[:\s]+([0-9,]+)/i)?.[1];
  const hundi = plain.match(/Hundi kanukalu[:\s]+([0-9.]+\s*(?:Cr|CR))/i)?.[1];
  const laddu = plain.match(/Laddu sale\.+\s*([0-9.]+\s*Lac)/i)?.[1];
  const annaprasadam = plain.match(/Annaprasadam[^0-9]*([0-9.]+\s*Lac)/i)?.[1];
  const medical = plain.match(/Ashwini Hospital[^0-9]*([0-9,]+)/i)?.[1];

  return {
    latestStatsDate: dateMatch ? `${dateMatch[1].replace(/\s+/g, '')} (TTD Official)` : undefined,
    latestPilgrims: dateMatch ? dateMatch[2] : undefined,
    tonsuresCount: tonsures,
    hundiAmount: hundi ? `₹${hundi}` : undefined,
    ladduSale: laddu,
    annaprasadam: annaprasadam,
    medicalCount: medical
  };
}

async function run() {
  const now = new Date();
  const payload = {
    updatedAt: Date.now(),
    updatedLabelEn: `Auto-synced (tirumalainfo.com) • ${now.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`,
    updatedLabelTe: `స్వయంచాలక నవీకరణ (tirumalainfo.com) • ${now.toLocaleString('te-IN', { timeZone: 'Asia/Kolkata' })}`
  };

  try {
    const res = await fetch(PRIMARY_LIVE_STATUS_URL, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36'
      }
    });
    if (res.ok) {
      const html = await res.text();
      Object.assign(payload, extractPrimaryLiveStatus(html));
    } else {
      console.warn('Primary live status HTTP:', res.status);
    }
  } catch (err) {
    console.warn('Primary live status fetch failed:', err.message);
  }

  try {
    const ttdRes = await fetch(TTD_DARSHAN_NEWS_URL, {
      headers: { 'User-Agent': 'PanchTattva-Updater/1.0' }
    });
    if (ttdRes.ok) {
      const ttdHtml = await ttdRes.text();
      Object.assign(payload, extractSecondaryTtdBulletin(ttdHtml));
    }
  } catch (err) {
    console.warn('TTD bulletin fetch skipped:', err.message);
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
  } catch (err) {
    console.warn('Weather fetch skipped:', err.message);
  }

  const cleaned = Object.fromEntries(
    Object.entries(payload).filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '')
  );

  await fs.mkdir('data', { recursive: true });
  await fs.writeFile('data/tirumala-live.json', `${JSON.stringify(cleaned, null, 2)}\n`, 'utf8');

  let rtdbUrl = (process.env.FIREBASE_RTDB_URL || '')
    .trim()
    .replace(/^["']|["']$/g, '')
    .replace(/\/+$/, '');
  const rtdbSecret = (process.env.FIREBASE_RTDB_SECRET || '').trim().replace(/^["']|["']$/g, '');

  if (rtdbUrl && !/^https?:\/\//i.test(rtdbUrl)) {
    rtdbUrl = `https://${rtdbUrl}`;
  }

  if (rtdbUrl && rtdbSecret) {
    const target = `${rtdbUrl}/config/tirumalaLive.json?auth=${encodeURIComponent(rtdbSecret)}`;
    const fbRes = await fetch(target, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cleaned)
    });
    console.log('Firebase RTDB sync status:', fbRes.status);
    if (!fbRes.ok) {
      throw new Error(`Firebase PUT failed with HTTP ${fbRes.status}`);
    }
  }
}

run();
