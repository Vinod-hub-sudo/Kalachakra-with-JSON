// Phase 3: PanchTattva Temples, Transit & Yatra Module
(function(global) {
  'use strict';
      function estimateTempleRoadKm(lat1, lon1, t) {
        const tLat = Number(t?.gateLat ?? t?.lat);
        const tLon = Number(t?.gateLon ?? t?.lon);
        if (Number.isNaN(lat1) || Number.isNaN(lon1) || Number.isNaN(tLat) || Number.isNaN(tLon)) return 1;
        const oKey = getOsrmOriginKey(lat1, lon1);
        if (t?.id && LIVE_OSRM_ROAD_KM_CACHE[oKey] && typeof LIVE_OSRM_ROAD_KM_CACHE[oKey][t.id] === 'number') {
          return LIVE_OSRM_ROAD_KM_CACHE[oKey][t.id];
        }
        const straightKm = haversineKm(lat1, lon1, tLat, tLon);
        if (straightKm < 0.8) return 1;
        const isHill = /tirumala|srisailam|ahobilam|yadadri|simhachalam|sabarimala|kedarnath|badrinath|palani|tiruttani/i.test(`${t?.name || ''} ${t?.lastMile || ''}`);
        const factor = isHill ? 1.28 : 1.22;
        return Math.max(1, Math.round(straightKm * factor * 10) / 10);
      }
  global.estimateTempleRoadKm = estimateTempleRoadKm;
      function getActiveOriginStationHub() {
        const oName = (userOrigin?.name || '').toLowerCase();
        for (const hub of CITY_STATION_HUBS) {
          const keys = hub.key.split('|');
          if (keys.some(k => oName.includes(k))) return hub;
        }
        // Fallback: pick nearest station hub by coordinates so GPS or any custom city gets its nearest major junctions
        let bestHub = CITY_STATION_HUBS[0];
        let bestDist = Infinity;
        for (const hub of CITY_STATION_HUBS) {
          const d = haversineKm(userOrigin.lat, userOrigin.lon, hub.lat, hub.lon);
          if (d < bestDist) {
            bestDist = d;
            bestHub = hub;
          }
        }
        return bestHub;
      }
  global.getActiveOriginStationHub = getActiveOriginStationHub;
      function updateOriginTerminalsDropdown() {
        const termSel = document.getElementById('terminalSelect');
        if (!termSel) return;
        const hasCoords = typeof userOrigin?.lat === 'number' && typeof userOrigin?.lon === 'number';
        const nearSt = hasCoords ? getNearestRailwayStationInfo(userOrigin.lat, userOrigin.lon) : null;
        const majorHub = hasCoords ? getNearestMajorServiceHub(userOrigin.lat, userOrigin.lon) : { code: 'SC', name: 'Secunderabad Jn (SC)', distKm: 0 };
  
        const options = [];
        if (nearSt && nearSt.code) {
          options.push({ code: nearSt.code, name: `📍 ${nearSt.name} (Nearest • ~${nearSt.distKm} km)` });
        }
        if (!options.some(o => o.code === majorHub.code)) {
          options.push({ code: majorHub.code, name: `🚆 ${majorHub.name} (Nearest Major Hub • ~${majorHub.distKm} km)` });
        }
        options.push({ code: 'ALL', name: '🚆 All Corridors' });
  
        termSel.innerHTML = options.map(st => `<option value="${st.code}">${st.name}</option>`).join('');
        termSel.value = (nearSt && nearSt.code) ? nearSt.code : majorHub.code;
        termSel.dataset.prevVal = termSel.value;
      }
  global.updateOriginTerminalsDropdown = updateOriginTerminalsDropdown;
      function filterAndRankPilgrimTrains(rawList, opts = {}
  global.filterAndRankPilgrimTrains = filterAndRankPilgrimTrains;
      function buildPilgrimBusServices(t, distKm) {
        const baseCorridor = Array.isArray(CORRIDOR_BUSES[t.corridor]) && CORRIDOR_BUSES[t.corridor].length
          ? CORRIDOR_BUSES[t.corridor]
          : (CORRIDOR_BUSES['BZA'] || []);
        const originCity = localizePlaceName((userOrigin?.name || 'Secunderabad').split('/')[0].trim());
        const destTemple = getLocalizedTemple(t).displayName;
  
        const enhanced = baseCorridor.map((b, idx) => {
          const opLower = String(b.op || '').toLowerCase();
          const isGovtRtc = /tgsrtc|apsrtc|ksrtc|msrtc|setc|osrtc|upsrtc|kerala rtc/i.test(opLower);
          const isAc = /garuda|lahari|vennela|amaravati|volvo|scania|ac|airavat|rajdhani/i.test(opLower);
          const isGhat = /ghat|sapthagiri|srisailam/i.test(opLower);
          const category = isGovtRtc ? 'RTC' : 'PRIVATE';
          const comfort = isAc ? 'AC' : 'NONAC';
          const trackingTag = isGovtRtc
            ? '🛰️ Official RTC Live Bus Tracking & E-Ticket'
            : '📱 Live GPS Coach Tracker & Boarding Pass';
          const bookingPortal = /apsrtc/i.test(opLower)
            ? 'APSRTC Official Portal / AbhiBus'
            : /tgsrtc/i.test(opLower)
              ? 'TGSRTC Official Portal / AbhiBus'
              : 'AbhiBus / Operator Portal';
  
          return {
            ...b,
            _id: `${t.corridor}-bus-${idx}`,
            _category: category,
            _comfort: comfort,
            _isGhat: isGhat,
            _trackingTag: trackingTag,
            _bookingPortal: bookingPortal,
            _boardingNote: `Board near ${b.from}; confirm live boarding point & seat berth before departure.`
          };
        });
  
        if (distKm <= 45) {
          enhanced.unshift({
            op: `TGSRTC / APSRTC City & Feeder Bus (${originCity})`,
            from: `${originCity} Main Bus Stops / Metro Feeder`,
            to: `${destTemple} (${t.district || t.state})`,
            timings: 'Every 15–30 mins (05:30 – 22:00)',
            dur: `~${Math.max(20, Math.round(distKm * 2.2))} mins`,
            fare: `₹25 – ₹120`,
            _id: `${t.corridor}-city-feeder`,
            _category: 'RTC',
            _comfort: 'NONAC',
            _isGhat: false,
            _trackingTag: '🚌 Local City / Suburban Feeder Route',
            _bookingPortal: 'Current / Pass on Board',
            _boardingNote: `Ideal for ~${distKm} km local pilgrimage without intercity booking.`
          });
        }
        return enhanced;
      }
  global.buildPilgrimBusServices = buildPilgrimBusServices;
})(typeof window !== 'undefined' ? window : globalThis);
