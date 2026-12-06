// PanchTattva ES Module: Place-ID-First Google Maps Routing & Local Storage Resolver
// Zero API keys stored in source code (keeps public GitHub repository 100% secret-free)

const LOCAL_PLACES_KEY_STORAGE = 'panchtattva_places_key_local';
const LOCAL_PLACE_ID_CACHE = 'panchtattva_place_ids_v1';

export function getLocalPlacesApiKey() {
  try {
    return (localStorage.getItem(LOCAL_PLACES_KEY_STORAGE) || '').trim();
  } catch (err) {
    return '';
  }
}

export function setLocalPlacesApiKey(apiKey) {
  try {
    const clean = String(apiKey || '').trim();
    if (clean) localStorage.setItem(LOCAL_PLACES_KEY_STORAGE, clean);
    else localStorage.removeItem(LOCAL_PLACES_KEY_STORAGE);
  } catch (err) {}
}

function readPlaceIdCache() {
  try {
    const raw = localStorage.getItem(LOCAL_PLACE_ID_CACHE);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    return {};
  }
}

function writePlaceIdCache(mapObj) {
  try {
    localStorage.setItem(LOCAL_PLACE_ID_CACHE, JSON.stringify(mapObj));
  } catch (err) {}
}

export function buildOverpassHinduTemplesQuery(lat, lon, radiusMeters = 25000) {
  return `[out:json][timeout:12];(node["amenity"="place_of_worship"]["religion"="hindu"]["name"](around:${radiusMeters},${lat},${lon});way["amenity"="place_of_worship"]["religion"="hindu"]["name"](around:${radiusMeters},${lat},${lon});relation["amenity"="place_of_worship"]["religion"="hindu"]["name"](around:${radiusMeters},${lat},${lon}););out center 80;`;
}

export function buildPlaceIdMapsUrl(temple, originLat = null, originLon = null) {
  const cached = readPlaceIdCache();
  const cacheKey = temple?.id || `${temple?.name || ''}|${temple?.district || ''}`;
  const placeId = (temple?.googlePlaceId || cached[cacheKey]?.placeId || '').trim();
  const originPart =
    Number.isFinite(Number(originLat)) && Number.isFinite(Number(originLon))
      ? `&origin=${Number(originLat).toFixed(6)},${Number(originLon).toFixed(6)}`
      : '';

  if (placeId) {
    const label = encodeURIComponent(temple?.googlePlaceName || temple?.name || 'Temple');
    return `https://www.google.com/maps/dir/?api=1${originPart}&destination=${label}&destination_place_id=${encodeURIComponent(placeId)}&travelmode=driving`;
  }

  const fallbackQuery = encodeURIComponent(
    `${temple?.name || ''}, ${temple?.district || ''}, ${temple?.state || 'India'}`.replace(/^,\s*|,\s*$/g, '').trim()
  );
  return `https://www.google.com/maps/dir/?api=1${originPart}&destination=${fallbackQuery}&travelmode=driving`;
}

export function buildExactTempleGoogleMapsUrl(temple, originLat = null, originLon = null) {
  return buildPlaceIdMapsUrl(temple, originLat, originLon);
}

export async function resolveTemplePlaceId(temple) {
  if (!temple) return null;
  if (temple.googlePlaceId) return temple.googlePlaceId;

  const cache = readPlaceIdCache();
  const cacheKey = temple.id || `${temple.name || ''}|${temple.district || ''}`;
  if (cache[cacheKey]?.placeId) {
    temple.googlePlaceId = cache[cacheKey].placeId;
    return temple.googlePlaceId;
  }

  const apiKey = getLocalPlacesApiKey();
  if (!apiKey) return null;

  try {
    const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'places.id'
      },
      body: JSON.stringify({
        textQuery: `${temple.name}, ${temple.district || ''}, ${temple.state || 'India'}`,
        includedType: 'hindu_temple',
        maxResultCount: 1
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    const placeId = data?.places?.[0]?.id || null;
    if (placeId) {
      temple.googlePlaceId = placeId;
      cache[cacheKey] = { placeId, savedAt: Date.now() };
      writePlaceIdCache(cache);
    }
    return placeId;
  } catch (err) {
    return null;
  }
}

export function computeRoadDistanceEstimate(airKm, temple) {
  const isHillOrGhat = /tirumala|srisailam|ahobilam|yadadri|simhachalam|sabarimala|kedarnath|badrinath|palani|tiruttani/i.test(
    `${temple?.name || ''} ${temple?.lastMile || ''}`
  );
  const factor = isHillOrGhat ? 1.45 : 1.28;
  return {
    roadKm: Math.max(1, Math.round(airKm * factor)),
    isHillOrGhat
  };
}
