// PanchTattva ES Module: Temple Gate Coordinates, Road Tortuosity Distance,
// Overpass Centroid Query & Geofenced Gate-Pin Reporting (V77–V79)

export function buildOverpassHinduTemplesQuery(lat, lon, radiusMeters = 25000) {
  return `[out:json][timeout:12];(node["amenity"="place_of_worship"]["religion"="hindu"]["name"](around:${radiusMeters},${lat},${lon});way["amenity"="place_of_worship"]["religion"="hindu"]["name"](around:${radiusMeters},${lat},${lon});relation["amenity"="place_of_worship"]["religion"="hindu"]["name"](around:${radiusMeters},${lat},${lon}););out center 80;`;
}

export function buildExactTempleGoogleMapsUrl(temple) {
  const targetLat = Number(temple?.gateLat ?? temple?.lat);
  const targetLon = Number(temple?.gateLon ?? temple?.lon);
  if (!Number.isFinite(targetLat) || !Number.isFinite(targetLon)) return '#';
  const base = `https://www.google.com/maps/dir/?api=1&destination=${targetLat.toFixed(6)},${targetLon.toFixed(6)}&travelmode=driving`;
  return temple?.googlePlaceId
    ? `${base}&destination_place_id=${encodeURIComponent(temple.googlePlaceId)}`
    : base;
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
