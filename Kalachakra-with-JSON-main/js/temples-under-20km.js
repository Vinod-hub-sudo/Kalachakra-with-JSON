export const MAX_DISTANCE_KM = 20;

export function hasMandatoryPlaceId(temple) {
  return Boolean(temple && Object.prototype.hasOwnProperty.call(temple, "placeId"));
}

export function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function getLocalizedField(field, lang = "en") {
  if (!field || typeof field !== "object") return field || "";
  return field[lang] || field.en || "";
}

export function filterTemplesUnder20Km({
  dataset,
  useGps = false,
  gpsCoords = null,
  selectedCity = "Hyderabad",
  lang = "en",
  strictResolvedPlaceIdOnly = false,
}) {
  const cities = dataset?.cities || {};
  const allTemples = Object.entries(cities).flatMap(([cityName, cityObj]) =>
    (cityObj.temples || []).map((temple) => {
      if (!hasMandatoryPlaceId(temple)) {
        throw new Error(`Mandatory placeId field missing for temple: ${temple.id || "unknown"}`);
      }
      return {
        ...temple,
        city: cityName,
        state: cityObj.state || "",
        district: cityObj.district || "",
      };
    })
  );

  let origin = null;
  if (useGps && gpsCoords && typeof gpsCoords.lat === "number" && typeof gpsCoords.lng === "number") {
    origin = gpsCoords;
  } else {
    const cityEntry = cities[selectedCity] || Object.values(cities)[0];
    if (!cityEntry) return [];
    origin = cityEntry.center;
  }

  return allTemples
    .filter((temple) =>
      strictResolvedPlaceIdOnly
        ? typeof temple.placeId === "string" && temple.placeId.trim().length > 0
        : true
    )
    .map((temple) => {
      const distanceKm = haversineKm(origin.lat, origin.lng, temple.lat, temple.lng);
      return {
        ...temple,
        distanceKm,
        title: getLocalizedField(temple.name, lang),
        deityText: getLocalizedField(temple.deity, lang),
        localityText: getLocalizedField(temple.locality, lang),
        aboutText: getLocalizedField(temple.about, lang),
      };
    })
    .filter((t) => t.distanceKm < MAX_DISTANCE_KM)
    .sort((a, b) => a.distanceKm - b.distanceKm);
}
