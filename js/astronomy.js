// PanchTattva ES Module: Astronomy, Ayanamsha (Chitrapaksha/Lahiri & Surya Siddhanta),
// Sampradaya Vrata Rules, and Desha-Kala Sankalpam Generator (V77–V79)

export const PT_AYANAMSHA_MODES = {
  lahiri: {
    id: 'lahiri',
    labelEn: 'Chitrapaksha (Lahiri • Drik)',
    labelTe: 'చిత్రపక్ష (లహిరి • దృక్ సిద్ధాంతం)'
  },
  surya: {
    id: 'surya',
    labelEn: 'Surya Siddhanta (Tangirala)',
    labelTe: 'సూర్య సిద్ధాంతం (తంగిరాల)'
  }
};

export function getChitrapakshaLahiriAyanamsha(jd) {
  // Standard IAU / Rashtriya Panchang Chitrapaksha (Lahiri) Ayanamsha:
  // 23°51'25.5" at J2000.0 (JD 2451545.0) + 50.288"/year precession
  const yearsFromJ2000 = (jd - 2451545.0) / 365.25;
  return 23.857083 + yearsFromJ2000 * (50.288 / 3600.0);
}

export function resolvePuranicGeography(lat, lon, placeName, lang = 'en') {
  const isTe = lang === 'te';
  // India vs Global Diaspora quadrant mapping for authentic Desha-Kala Sankalpam
  if (lat >= 6.0 && lat <= 37.5 && lon >= 68.0 && lon <= 97.5) {
    if (lat >= 15.8 && lat <= 19.9 && lon >= 77.2 && lon <= 84.8) {
      return isTe
        ? `జంబూద్వీపే, భరతవర్షే, భరతఖండే, మేరోః దక్షిణ దిగ్భాగే, శ్రీశైలస్య ఈశాన్య/ఆగ్నేయ ప్రదేశే, కృష్ణా-గోదావరీ మధ్యదేశే (${placeName})`
        : `Jambudvipe, Bharata Varshe, Bharata Khande, Meroh Dakshina Digbhage, Srisailasya Pradeshe, Krishna-Godavari Madhya Deshe (${placeName})`;
    }
    return isTe
      ? `జంబూద్వీపే, భరతవర్షే, భరతఖండే, మేరోః దక్షిణ దిగ్భాగే, ఆర్యாவర్త అంతర్గత పుణ్యప్రదేశే (${placeName})`
      : `Jambudvipe, Bharata Varshe, Bharata Khande, Meroh Dakshina Digbhage, Bharata Punya Pradeshe (${placeName})`;
  }
  if (lon < -30) {
    return isTe
      ? `క్రౌంచద్వీపే, రమణకవర్షే, ఉత్తర అమెరికా మహాఖండే (${placeName})`
      : `Krauncha Dvipe, Ramanaka Varshe, North America Khande (${placeName})`;
  }
  return isTe
    ? `పుష్కర/శాకద్వీపే, పుణ్యప్రదేశే (${placeName})`
    : `Pushkara/Shaka Dvipe, Punya Pradeshe (${placeName})`;
}
