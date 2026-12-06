// PanchTattva ES Module: Google Places API (New) Dynamic Place ID & Pinpoint
// Coordinates Resolver, 30 km Local Shrine Discovery, Road Distance & Train Guide (V81)

export const DEFAULT_GOOGLE_PLACES_API_KEY = "AIzaSyAtPvopqergeb_hl6SzM5taPDZou5xZGPw";
export const PLACES_CACHE_STORAGE_KEY = "panchtattva_google_places_cache_v1";

export function getConfiguredPlacesApiKey() {
  try {
    const custom = (localStorage.getItem("panchtattva_custom_places_key") || "").trim();
    if (custom) return custom;
  } catch (e) {}
  return DEFAULT_GOOGLE_PLACES_API_KEY;
}

export function loadPlacesLocalCache() {
  try {
    const raw = localStorage.getItem(PLACES_CACHE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return (parsed && typeof parsed === "object") ? parsed : {};
  } catch (e) {
    return {};
  }
}

export function savePlacesLocalCache(cacheObj) {
  try {
    localStorage.setItem(PLACES_CACHE_STORAGE_KEY, JSON.stringify(cacheObj));
  } catch (e) {}
}

export function buildOverpassHinduTemplesQuery(lat, lon, radiusMeters = 30000) {
  return `[out:json][timeout:12];(node["amenity"="place_of_worship"]["religion"="hindu"]["name"](around:${radiusMeters},${lat},${lon});way["amenity"="place_of_worship"]["religion"="hindu"]["name"](around:${radiusMeters},${lat},${lon});relation["amenity"="place_of_worship"]["religion"="hindu"]["name"](around:${radiusMeters},${lat},${lon}););out center 100;`;
}

export async function resolveDynamicPlaceAndPinpoint(temple) {
  if (!temple) return null;
  const cache = loadPlacesLocalCache();
  const cacheKey = temple.id || `${Number(temple.lat).toFixed(4)},${Number(temple.lon).toFixed(4)}`;
  const hit = cache[cacheKey];
  if (hit && hit.placeId && (Date.now() - (hit.ts || 0)) < 300 * 86400000) {
    temple.googlePlaceId = hit.placeId;
    if (typeof hit.pinLat === "number" && typeof hit.pinLon === "number") {
      temple.gateLat = hit.pinLat;
      temple.gateLon = hit.pinLon;
      temple.geoPrecision = "google_places_live";
    }
    return hit;
  }

  const apiKey = getConfiguredPlacesApiKey();
  if (!apiKey) return hit || null;

  try {
    const centerLat = Number(temple.gateLat ?? temple.lat);
    const centerLon = Number(temple.gateLon ?? temple.lon);
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "places.id,places.location,places.formattedAddress"
      },
      body: JSON.stringify({
        textQuery: `${temple.name}, ${temple.district || ""}, ${temple.state || "India"}`,
        includedType: "hindu_temple",
        maxResultCount: 1,
        locationBias: {
          circle: {
            center: { latitude: centerLat, longitude: centerLon },
            radius: 1500.0
          }
        }
      })
    });
    if (!res.ok) return hit || null;
    const data = await res.json();
    const p = Array.isArray(data.places) ? data.places[0] : null;
    if (!p || !p.id) return hit || null;

    const pinLat = typeof p.location?.latitude === "number" ? Number(p.location.latitude.toFixed(6)) : centerLat;
    const pinLon = typeof p.location?.longitude === "number" ? Number(p.location.longitude.toFixed(6)) : centerLon;
    const record = {
      placeId: p.id,
      pinLat,
      pinLon,
      formattedAddress: p.formattedAddress || temple.address || "",
      ts: Date.now()
    };
    temple.googlePlaceId = record.placeId;
    temple.gateLat = record.pinLat;
    temple.gateLon = record.pinLon;
    temple.geoPrecision = "google_places_live";
    cache[cacheKey] = record;
    savePlacesLocalCache(cache);
    return record;
  } catch (e) {
    return hit || null;
  }
}

export async function fetchGoogleLocalTemplesWithin30Km(lat, lon, placeName = "") {
  const cache = loadPlacesLocalCache();
  const areaKey = `area30_${Number(lat).toFixed(2)}_${Number(lon).toFixed(2)}`;
  const cachedArea = cache[areaKey];
  if (cachedArea && Array.isArray(cachedArea.items) && (Date.now() - (cachedArea.ts || 0)) < 7 * 86400000) {
    return cachedArea.items;
  }

  const apiKey = getConfiguredPlacesApiKey();
  if (!apiKey) return [];

  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "places.id,places.displayName,places.location,places.formattedAddress"
      },
      body: JSON.stringify({
        textQuery: `Hindu temples in ${placeName || "local city"}`,
        includedType: "hindu_temple",
        maxResultCount: 20,
        locationRestriction: {
          circle: {
            center: { latitude: Number(lat), longitude: Number(lon) },
            radius: 30000.0
          }
        }
      })
    });
    if (!res.ok) return [];
    const data = await res.json();
    const places = Array.isArray(data.places) ? data.places : [];
    const items = places
      .filter((p) => p && p.id && p.location && typeof p.location.latitude === "number" && typeof p.location.longitude === "number")
      .map((p, i) => {
        const title = p.displayName?.text || `Local Temple ${i + 1}`;
        const pLat = Number(p.location.latitude.toFixed(6));
        const pLon = Number(p.location.longitude.toFixed(6));
        return {
          id: `gplace_${p.id}`,
          name: title,
          teluguName: title,
          googlePlaceId: p.id,
          googlePlaceName: title,
          lat: pLat,
          lon: pLon,
          gateLat: pLat,
          gateLon: pLon,
          address: p.formattedAddress || placeName,
          geoPrecision: "google_places_live"
        };
      });
    cache[areaKey] = { items, ts: Date.now() };
    savePlacesLocalCache(cache);
    return items;
  } catch (e) {
    return [];
  }
}

export function buildExactTempleGoogleMapsUrl(temple, originLat = null, originLon = null) {
  const targetLat = Number(temple?.gateLat ?? temple?.lat);
  const targetLon = Number(temple?.gateLon ?? temple?.lon);
  if (!Number.isFinite(targetLat) || !Number.isFinite(targetLon)) return "#";
  const destCoord = `${targetLat.toFixed(6)},${targetLon.toFixed(6)}`;
  const originPart = (Number.isFinite(Number(originLat)) && Number.isFinite(Number(originLon)))
    ? `&origin=${Number(originLat).toFixed(6)},${Number(originLon).toFixed(6)}`
    : "";
  if (temple?.googlePlaceId) {
    const destLabel = encodeURIComponent(temple.googlePlaceName || temple.name || destCoord);
    return `https://www.google.com/maps/dir/?api=1${originPart}&destination=${destLabel}&destination_place_id=${encodeURIComponent(temple.googlePlaceId)}&travelmode=driving`;
  }
  return `https://www.google.com/maps/dir/?api=1${originPart}&destination=${destCoord}&travelmode=driving`;
}

export function computeRoadDistanceEstimate(airKm, temple) {
  const isHillOrGhat = /tirumala|srisailam|ahobilam|yadadri|simhachalam|sabarimala|kedarnath|badrinath|palani|tiruttani/i.test(
    `${temple?.name || ""} ${temple?.lastMile || ""}`
  );
  const factor = isHillOrGhat ? 1.45 : 1.28;
  return {
    roadKm: Math.max(1, Math.round(airKm * factor)),
    isHillOrGhat
  };
}
