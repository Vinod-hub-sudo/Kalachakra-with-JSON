// Phase 2: PanchTattva Surya Siddhanta & Panchangam Engine
(function(global) {
  'use strict';
      function getJulianDay(dateObj) {
        let y = dateObj.getUTCFullYear();
        let m = dateObj.getUTCMonth() + 1;
        const d = dateObj.getUTCDate() + (dateObj.getUTCHours() + dateObj.getUTCMinutes() / 60 + dateObj.getUTCSeconds() / 3600) / 24;
        if (m <= 2) { y -= 1; m += 12; }
        const A = Math.floor(y / 100);
        const B = 2 - A + Math.floor(A / 4);
        return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
      }
  global.getJulianDay = getJulianDay;
      function getSuryaSiddhantaSunLon(jd) {
        // True Surya Siddhanta Sphuta Ravi (Tangirala Family Lineage • Sri Venkatrama & Co)
        const ahargana = jd - SS_KALI_EPOCH_JD;
        const rad = Math.PI / 180.0;
        const sunMeanRaw = ((ahargana * (4320000.0 * 360.0 / SS_MAHAYUGA_DAYS)) % 360.0 + 360.0) % 360.0;
        const centuriesKali = ahargana / 36525.0;
        const raviBija = -0.0317 * centuriesKali;
        const sunMean = ((sunMeanRaw + raviBija) % 360.0 + 360.0) % 360.0;
  
        const raviMandocca = ((77.283333 + ahargana * (387.0 * 360.0 / SS_MAHAYUGA_DAYS)) % 360.0 + 360.0) % 360.0;
        const sunKendra = ((sunMean - raviMandocca) % 360.0 + 360.0) % 360.0;
        const sunEpicycle = 14.0 - (20.0 / 60.0) * Math.abs(Math.sin(sunKendra * rad));
        const sunManda = -Math.asin((sunEpicycle / 360.0) * Math.sin(sunKendra * rad)) * (180.0 / Math.PI);
        const ssLon = ((sunMean + sunManda) % 360.0 + 360.0) % 360.0;
        if (currentAyanamshaMode === 'lahiri') {
          const ayanDiff = getActiveAyanamsha(jd) - ((jd - 1903396.8) / 365.25875648) * (54.0 / 3600.0);
          return ((ssLon - ayanDiff) % 360.0 + 360.0) % 360.0;
        }
        return ssLon;
      }
  global.getSuryaSiddhantaSunLon = getSuryaSiddhantaSunLon;
      function getTzOffsetMinutes(dateObj, tz) {
        try {
          const utcDate = new Date(Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), 12, 0, 0));
          const tzString = utcDate.toLocaleString('en-US', { timeZone: tz, timeZoneName: 'shortOffset' });
          const match = tzString.match(/GMT([+-]\d+)(?::(\d+))?/);
          if (match) {
            const hrs = parseInt(match[1], 10);
            const mins = parseInt(match[2] || '0', 10);
            return hrs * 60 + (hrs < 0 ? -mins : mins);
          }
        } catch (e) {}
        if (tz === 'Asia/Kolkata') return 330;
        return 0;
      }
  global.getTzOffsetMinutes = getTzOffsetMinutes;
      function calcSunTimes(date, lat, lon, tz) {
        // Traditional Surya Siddhanta / Vakya Ganita (Tangirala Lineage — Venkatrama & Co)
        // Uses geometric center of solar disc (90.0° zenith distance), Siddhanta Chara (ascensional difference)
        // and Bhujantara (equation of center) anchored to Ujjain/IST meridian (82.5°E).
        const start = new Date(date.getFullYear(), 0, 0);
        const dayOfYear = Math.floor((date - start) / 86400000);
        const rad = Math.PI / 180, deg = 180 / Math.PI;
        const jd = getJulianDay(new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 6, 0, 0)));
        const sunSid = getSuryaSiddhantaSunLon(jd);
        // Surya Siddhanta maximum declination (Parama Kranti) = 24°00'
        const sinDecl = Math.sin(24.0 * rad) * Math.sin(sunSid * rad);
        const decl = Math.asin(Math.max(-0.4068, Math.min(0.4068, sinDecl)));
        // Traditional Siddhantic Suryodaya/Suryastamaya horizon (matches Venkatrama & Co calendar: Dec 1-10 SR 06:17, SS 05:20)
        const cosH = (Math.cos(90.58 * rad) - Math.sin(lat * rad) * Math.sin(decl)) / (Math.cos(lat * rad) * Math.cos(decl));
        const ha = Math.acos(Math.max(-1, Math.min(1, cosH))) * deg;
  
        // Bhujantara + Udayantara (traditional solar equation of time)
        const gamma = (2 * Math.PI / 365.25636) * (dayOfYear - 1);
        const bhujantara = 229.18 * (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma) - 0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma));
  
        const sunriseUTC = 720 - 4 * (lon + ha) - bhujantara;
        const sunsetUTC = 720 - 4 * (lon - ha) - bhujantara;
        const noonUTC = 720 - 4 * lon - bhujantara;
        const offsetMin = getTzOffsetMinutes(date, tz);
  
        const formatMin = (m) => {
          let total = (Math.round(m + offsetMin) + 1440) % 1440;
          const h24 = Math.floor(total / 60), min = total % 60;
          return {
            h24, min, total,
            str24: `${String(h24).padStart(2,'0')}:${String(min).padStart(2,'0')}`,
            str12: `${String(h24%12||12).padStart(2,'0')}:${String(min).padStart(2,'0')} ${h24>=12?'PM':'AM'}`
          };
        };
        const sr = formatMin(sunriseUTC), ss = formatMin(sunsetUTC), nn = formatMin(noonUTC);
        const spanMin = (ss.total - sr.total + 1440) % 1440;
        return { sr, ss, nn, spanStr: `${Math.floor(spanMin/60)}h ${spanMin%60}m`, spanMin };
      }
  
      function getSeasonalFallbackTemp(lat, monthIdx) {
        const isWinter = [10, 11, 0, 1].includes(monthIdx);
        const isSummer = [3, 4, 5].includes(monthIdx);
        if (lat > 30) return isWinter ? 6 : isSummer ? 22 : 15;
        if (lat > 23) return isWinter ? 19 : isSummer ? 36 : 27;
        return isWinter ? 24 : isSummer ? 34 : 28;
      }
  
      const cityTempCache = {};
      function getDiurnalFallbackTemp(lat, lon, tz) {
        const now = new Date();
        const absLat = Math.abs(lat);
        const m = now.getMonth();
        const isWinter = [10, 11, 0, 1].includes(m);
        const isSummer = [3, 4, 5].includes(m);
        let baseMean = 26, swing = 5.5;
        if (absLat > 35) { baseMean = isWinter ? 6 : isSummer ? 22 : 14; swing = 4.5; }
        else if (absLat > 23) { baseMean = isWinter ? 19 : isSummer ? 34 : 26; swing = 6.5; }
        else { baseMean = isWinter ? 23.5 : isSummer ? 33 : 27.5; swing = 5.5; }
  
        let localHr = now.getHours() + now.getMinutes() / 60;
        try {
          if (tz) {
            const parts = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(now).split(':');
            localHr = parseInt(parts[0], 10) + parseInt(parts[1], 10) / 60;
          }
        } catch (e) {}
        // Coolest around 05:00 AM, warmest around 14:30 PM
        const phase = ((localHr - 14.5) / 24) * 2 * Math.PI;
        const est = Math.round((baseMean + swing * Math.cos(phase)) * 10) / 10;
        return est.toFixed(1);
      }
  
      function describeWeatherCondition(weatherCode, tempNum) {
        const isTe = currentLang === 'te';
        if (typeof weatherCode === 'number' && !Number.isNaN(weatherCode)) {
          if (weatherCode === 0) return { icon: '☀️', text: isTe ? 'నిర్మల ఆకాశం' : 'Clear Sky' };
          if ([1, 2].includes(weatherCode)) return { icon: '⛅', text: isTe ? 'పాక్షిక మేఘావృతం' : 'Partly Cloudy' };
          if (weatherCode === 3) return { icon: '☁️', text: isTe ? 'మేఘావృతం' : 'Cloudy' };
          if ([45, 48].includes(weatherCode)) return { icon: '🌫️', text: isTe ? 'పొగమంచు' : 'Misty / Foggy' };
          if ([51, 53, 55, 56, 57].includes(weatherCode)) return { icon: '🌦️', text: isTe ? 'చిరుజల్లులు' : 'Drizzle' };
          if ([61, 63, 65, 66, 67, 80, 81, 82].includes(weatherCode)) return { icon: '🌧️', text: isTe ? 'వర్షం' : 'Rain' };
          if ([95, 96, 99].includes(weatherCode)) return { icon: '⛈️', text: isTe ? 'ఉరుములతో వర్షం' : 'Thunderstorm' };
        }
        if (typeof tempNum === 'number') {
          if (tempNum >= 33) return { icon: '🔥', text: isTe ? 'ఎండ / వేడి' : 'Hot & Sunny' };
          if (tempNum >= 26) return { icon: '🌤️', text: isTe ? 'వెచ్చని వాతావరణం' : 'Warm & Clear' };
          if (tempNum >= 18) return { icon: '⛅', text: isTe ? 'ఆహ్లాదకరం' : 'Pleasant / Mild' };
          return { icon: '❄️', text: isTe ? 'చల్లని వాతావరణం' : 'Cool' };
        }
        return { icon: '🌤️', text: isTe ? 'నిర్మల ఆకాశం' : 'Clear Sky' };
      }
  
      const cityWeatherCodeCache = {};
      function storeUnifiedTemp(lat, lon, tempNum, weatherCode = null) {
        if (typeof tempNum !== 'number' || Number.isNaN(tempNum)) return;
        const rounded = Math.round(tempNum * 10) / 10;
        const strVal = `${rounded.toFixed(1)}°C`;
        cityTempCache[`${lat},${lon}`] = strVal;
        cityTempCache[`${Number(lat).toFixed(2)},${Number(lon).toFixed(2)}`] = strVal;
        if (typeof weatherCode === 'number') {
          cityWeatherCodeCache[`${lat},${lon}`] = weatherCode;
          cityWeatherCodeCache[`${Number(lat).toFixed(2)},${Number(lon).toFixed(2)}`] = weatherCode;
        }
        if (typeof liveTempCache !== 'undefined' && typeof getCoordTempKey === 'function') {
          const wInfo = describeWeatherCondition(weatherCode, rounded);
          liveTempCache[getCoordTempKey(lat, lon)] = {
            temp: rounded,
            icon: wInfo.icon,
            cond: wInfo.text,
            live: true
          };
        }
      }
  
      async function fetchSingleWttrFallback(pt) {
        try {
          const res = await fetch(`https://wttr.in/${Number(pt.lat).toFixed(3)},${Number(pt.lon).toFixed(3)}?format=j1`, { cache: 'no-store' });
          if (!res.ok) return false;
          const j = await res.json();
          const tC = parseFloat(j?.current_condition?.[0]?.temp_C);
          if (!Number.isNaN(tC)) {
            storeUnifiedTemp(pt.lat, pt.lon, tC, null);
            return true;
          }
        } catch (e) {}
        return false;
      }
  
      async function fetchBatchTemperatures(coordsList) {
        if (!coordsList.length) return false;
        let anyLive = false;
        const chunkSize = 10;
        const chunks = [];
        for (let i = 0; i < coordsList.length; i += chunkSize) {
          chunks.push(coordsList.slice(i, i + chunkSize));
        }
        await Promise.all(chunks.map(async (chunk) => {
          const lats = chunk.map(p => Number(p.lat).toFixed(4)).join(',');
          const lons = chunk.map(p => Number(p.lon).toFixed(4)).join(',');
          try {
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,weather_code&hourly=temperature_2m&forecast_days=1&timezone=auto&_=${Date.now()}`;
            const res = await fetch(url, { cache: 'no-store' });
            if (!res.ok) return;
            const data = await res.json();
            const arr = Array.isArray(data) ? data : [data];
            chunk.forEach((pt, idx) => {
              const item = arr[idx];
              let temp = item?.current?.temperature_2m;
              const wCode = item?.current?.weather_code ?? null;
              if ((typeof temp !== 'number' || Number.isNaN(temp)) && Array.isArray(item?.hourly?.temperature_2m)) {
                const hrIdx = Math.min(23, Math.max(0, new Date().getHours()));
                temp = item.hourly.temperature_2m[hrIdx];
              }
              if (typeof temp === 'number' && !Number.isNaN(temp)) {
                storeUnifiedTemp(pt.lat, pt.lon, temp, wCode);
                anyLive = true;
              }
            });
          } catch (e) {}
        }));
        return anyLive;
      }
  
      async function fetchCityTemperatures() {
        const uniquePts = [];
        const seen = new Set();
        (cities || []).forEach(c => {
          const k = `${Number(c.lat).toFixed(2)},${Number(c.lon).toFixed(2)}`;
          if (!seen.has(k)) { seen.add(k); uniquePts.push({ lat: c.lat, lon: c.lon }); }
        });
        if (typeof userOrigin !== 'undefined' && userOrigin) {
          const k = `${Number(userOrigin.lat).toFixed(2)},${Number(userOrigin.lon).toFixed(2)}`;
          if (!seen.has(k)) { seen.add(k); uniquePts.push({ lat: userOrigin.lat, lon: userOrigin.lon }); }
        }
  
        if (!uniquePts.length) return;
        let gotLive = await fetchBatchTemperatures(uniquePts);
        if (!gotLive && uniquePts.length) {
          // Secondary live fallback via wttr.in for primary active city
          gotLive = await fetchSingleWttrFallback(uniquePts[0]);
        }
        lastWeatherSyncStr = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
        const syncBadge = document.getElementById('weatherSyncBadge');
        if (syncBadge) {
          syncBadge.textContent = gotLive
            ? `Live Sync • ${lastWeatherSyncStr}`
            : `Offline/Blocked • Diurnal Est.`;
        }
        if (typeof refreshAllLiveTempBadges === 'function') refreshAllLiveTempBadges();
        tickClocks();
        if (typeof renderTemples === 'function') renderTemples();
      }
  
      function getCityTempLabel(c) {
        const exactKey = `${c.lat},${c.lon}`;
        const roundKey = `${Number(c.lat).toFixed(2)},${Number(c.lon).toFixed(2)}`;
        const wCode = cityWeatherCodeCache[exactKey] ?? cityWeatherCodeCache[roundKey] ?? null;
        const cachedStr = cityTempCache[exactKey] || cityTempCache[roundKey];
        if (cachedStr) {
          const numVal = parseFloat(cachedStr);
          const cond = describeWeatherCondition(wCode, numVal);
          return `${cond.icon} ${cachedStr} • ${cond.text}`;
        }
        if (typeof liveTempCache !== 'undefined' && liveTempCache[roundKey]?.live) {
          const numVal = liveTempCache[roundKey].temp;
          const cond = describeWeatherCondition(wCode, numVal);
          return `${cond.icon} ${numVal.toFixed(1)}°C • ${cond.text}`;
        }
        const estStr = getDiurnalFallbackTemp(c.lat, c.lon, c.tz);
        const cond = describeWeatherCondition(null, parseFloat(estStr));
        return `${cond.icon} ~${estStr}°C • ${cond.text}`;
      }
  
      window.deleteCity = (e, idx) => {
        e.stopPropagation();
        if (cities.length <= 1) return;
        cities.splice(idx, 1);
        if (selectedCityIndex >= cities.length) selectedCityIndex = 0;
        else if (selectedCityIndex > idx) selectedCityIndex--;
        if (typeof fetchLocalOsmTemplesForOrigin === "function") fetchLocalOsmTemplesForOrigin();
        tickClocks();
        renderAll();
      };
  
      window.pickCity = (idx) => { selectedCityIndex = idx; const c = cities[idx]; if (c) { userOrigin = { lat: c.lat, lon: c.lon, name: c.name, cityCode: detectNearestHubCode(c.lat, c.lon) }; const o1 = document.getElementById('originLabel');
        if (o1) o1.textContent = c.name;
        if (typeof updateOriginTerminalsDropdown === 'function') updateOriginTerminalsDropdown();
        } tickClocks(); renderAll(); };
  
      window.handleAddCity = (val) => {
        if (!val) return;
        const [name, tz, lat, lon] = val.split('|');
        const existing = cities.findIndex(c => c.name === name);
        if (existing >= 0) {
          selectedCityIndex = existing;
        } else {
          cities.unshift({ name, tz, lat: parseFloat(lat), lon: parseFloat(lon), label: tz.split('/')[1] || tz });
          selectedCityIndex = 0;
        }
        document.getElementById('addCitySelect').value = '';
        fetchCityTemperatures();
        tickClocks();
        renderAll();
      };
  
      
      function getRelativeDayTag(nowDate, tz) {
        const isTe = currentLang === 'te';
        const isHi = false;
        const lblToday = isTe ? 'నేడు' : isHi ? 'आज' : 'Today';
        const lblYesterday = isTe ? 'నిన్న' : isHi ? 'कल (बीता)' : 'Yesterday';
        const lblTomorrow = isTe ? 'రేపు' : isHi ? 'कल (आगामी)' : 'Tomorrow';
        try {
          const tzYmd = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(nowDate);
          const homeYmd = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(nowDate);
          if (tzYmd === homeYmd) return lblToday;
          const diff = Math.round((Date.parse(tzYmd + 'T00:00:00Z') - Date.parse(homeYmd + 'T00:00:00Z')) / 86400000);
          if (diff === -1) return lblYesterday;
          if (diff === 1) return lblTomorrow;
          return diff > 0 ? `+${diff}d` : `${diff}d`;
        } catch (e) {
          return lblToday;
        }
      }
  
      function updateSkyAndLunarArcs(activeCity, nowDate, sun, curMin) {
        const solarSvg = document.getElementById('solarSvg');
        const lunarSvg = document.getElementById('lunarSvg');
        const lunarDot = document.getElementById('moonDot');
        const lunarHalo = document.getElementById('moonHalo');
        const lunarArc = document.getElementById('lunarProgressArc');
        if (!sun || !sun.ss || !sun.sr) return;
  
        const srMin = sun.sr.total;
        const ssMin = sun.ss.total;
        const isNight = curMin >= ssMin || curMin < srMin;
  
        if (solarSvg) solarSvg.style.display = isNight ? 'none' : 'block';
        if (lunarSvg) lunarSvg.style.display = isNight ? 'block' : 'none';
  
        const nextDay = new Date(selectedDate.getTime() + 86400000);
        const nextSun = calcSunTimes(nextDay, activeCity.lat, activeCity.lon, activeCity.tz);
  
        let nightStartMin = ssMin;
        let nextDawnMin = (nextSun && nextSun.sr) ? nextSun.sr.total + 1440 : srMin + 1440;
        if (nextDawnMin <= nightStartMin) nextDawnMin += 1440;
  
        const totalNightMins = Math.max(60, nextDawnMin - nightStartMin);
        const spanHours = Math.floor(totalNightMins / 60);
        const spanRemMins = Math.round(totalNightMins % 60);
  
        const elNightStartSvg = document.getElementById('svgNightStart');
        const elNextSrSvg = document.getElementById('svgNextSunrise');
        const elCardNightStart = document.getElementById('cardNightStart');
        const elCardNightSpan = document.getElementById('cardNightSpan');
        const elCardNextSr = document.getElementById('cardNextSunrise');
        const elStatusPill = document.getElementById('nightStatusPill');
  
        if (elNightStartSvg) elNightStartSvg.textContent = sun.ss.str24;
        if (elNextSrSvg) elNextSrSvg.textContent = (nextSun && nextSun.sr) ? nextSun.sr.str24 : sun.sr.str24;
        if (elCardNightStart) elCardNightStart.textContent = sun.ss.str12;
        if (elCardNightSpan) elCardNightSpan.textContent = `${spanHours}h ${String(spanRemMins).padStart(2, '0')}m`;
        if (elCardNextSr) elCardNextSr.textContent = (nextSun && nextSun.sr) ? nextSun.sr.str12 : sun.sr.str12;
  
        let adjCurMin = curMin;
        if (adjCurMin < nightStartMin) adjCurMin += 1440;
        const progress = Math.max(0.02, Math.min(0.98, (adjCurMin - nightStartMin) / totalNightMins));
  
        if (elStatusPill) {
          const isTeLoc = currentLang === 'te';
          elStatusPill.textContent = isNight
            ? (isTeLoc ? `చంద్ర గమనం • ${Math.round(progress * 100)}%` : `Lunar Active • ${Math.round(progress * 100)}%`)
            : (isTeLoc ? 'పగటి వెలుగు (సూర్య గమనం)' : 'Daylight (Sun Arc)');
        }
  
        if (lunarDot && lunarHalo) {
          const lx = (1 - progress) * (1 - progress) * 32 + 2 * (1 - progress) * progress * 180 + progress * progress * 328;
          const ly = (1 - progress) * (1 - progress) * 108 + 2 * (1 - progress) * progress * (-12) + progress * progress * 108;
          lunarDot.setAttribute('cx', lx.toFixed(1));
          lunarDot.setAttribute('cy', ly.toFixed(1));
          lunarHalo.setAttribute('cx', lx.toFixed(1));
          lunarHalo.setAttribute('cy', ly.toFixed(1));
        }
        if (lunarArc && lunarArc.getTotalLength) {
          const len = lunarArc.getTotalLength();
          lunarArc.style.strokeDasharray = len;
          lunarArc.style.strokeDashoffset = (len * (1 - progress)).toFixed(1);
        }
      }
  
  
      // --- ENHANCEMENTS: GOLDEN HOUR, WORLD OVERLAP, FAMILY PROFILES, GOCHARA, YATRA & VRATAM FILTER ---
      let lastWeatherSyncStr = '';
      function formatMin12(m) {
        const t = (Math.round(m) + 1440) % 1440;
        const h = Math.floor(t / 60), min = t % 60;
        return `${String(h % 12 || 12).padStart(2, '0')}:${String(min).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
      }
  
      function updateGoldenHourAndOverlap(now, activeCity, sun) {
        const mgEl = document.getElementById('cardMorningGolden');
        const egEl = document.getElementById('cardEveningGolden');
        const dbEl = document.getElementById('cardDawnBlue');
        const dkEl = document.getElementById('cardDuskBlue');
        if (mgEl) mgEl.textContent = `${formatMin12(sun.sr.total)} – ${formatMin12(sun.sr.total + 55)}`;
        if (egEl) egEl.textContent = `${formatMin12(sun.ss.total - 55)} – ${formatMin12(sun.ss.total)}`;
        if (dbEl) dbEl.textContent = `${formatMin12(sun.sr.total - 32)} – ${formatMin12(sun.sr.total - 5)}`;
        if (dkEl) dkEl.textContent = `${formatMin12(sun.ss.total + 5)} – ${formatMin12(sun.ss.total + 32)}`;
  
        const syncEl = document.getElementById('weatherSyncBadge');
        if (syncEl) {
          syncEl.textContent = lastWeatherSyncStr
            ? `Live Sync • ${lastWeatherSyncStr}`
            : (navigator.onLine ? 'Online • Ready' : 'Offline • Local Ephemeris');
        }
  
        const stripEl = document.getElementById('worldOverlapStrip');
        if (stripEl) {
          stripEl.innerHTML = cities.map((c, idx) => {
            const cParts = new Date(now.toLocaleString('en-US', { timeZone: c.tz }));
            const hr = cParts.getHours() + cParts.getMinutes() / 60;
            const pct = Math.max(2, Math.min(98, (hr / 24) * 100));
            const isWork = hr >= 9 && hr <= 20;
            const tStr = now.toLocaleTimeString('en-US', { timeZone: c.tz, hour: '2-digit', minute: '2-digit', hour12: true });
            return `
              <div onclick="pickCity(${idx})" class="cursor-pointer p-2 rounded-xl bg-white/5 hover:bg-white/10 space-y-1">
                <div class="flex items-center justify-between text-[11px]">
                  <span class="font-semibold text-white truncate">${localizePlaceName(c.name)}</span>
                  <span class="font-mono ${isWork ? 'text-emerald-300' : 'text-indigo-300'}">${tStr} • ${isWork ? (currentLang === 'te' ? 'పగటి సమయం' : 'Day/Call Window') : (currentLang === 'te' ? 'రాత్రి' : 'Night')}</span>
                </div>
                <div class="h-1.5 rounded-full bg-slate-900 overflow-hidden relative">
                  <div class="absolute inset-y-0 left-[37.5%] right-[16.6%] bg-emerald-500/25"></div>
                  <div class="h-full bg-gradient-to-r from-indigo-400 via-amber-400 to-sky-400 rounded-full" style="width:${pct.toFixed(1)}%"></div>
                </div>
              </div>
            `;
          }).join('');
        }
      }
  
      // Per-User Saved Family Kundali Profiles (Clean empty state per user; synced with Firebase /users/{uid}/kundaliProfiles)
      function getActiveUserScopeKey() {
        return (window.PT_AUTH_USER && window.PT_AUTH_USER.uid) ? window.PT_AUTH_USER.uid : 'guest';
      }
  
      function getScopedStorageKey(base) {
        return `${base}_${getActiveUserScopeKey()}`;
      }
  
      
      // Phase 1 lazy data-split loader (non-blocking hydration into global arrays/maps)
      const __ptDataSplitLoaded = new Set();
      async function hydrateSplitDataModules() {
        const jobs = [
          ['CORRIDOR_TRAINS', './data/corridor-trains.json', {}],
          ['CORRIDOR_BUSES', './data/corridor-buses.json', {}],
          ['INDIA_DIVISIONS', './data/india-divisions.json', {}],
          ['DEITY_MANTRAS_LIBRARY', './data/deity-mantras-library.json', []]
        ];
        await Promise.all(jobs.map(async ([varName, url, fallback]) => {
          if (__ptDataSplitLoaded.has(url)) return;
          try {
            const res = await fetch(url);
            if (!res.ok) return;
            const data = await res.json();
            if (Array.isArray(fallback) && Array.isArray(data)) {
              window[varName] = data;
              if (varName === 'DEITY_MANTRAS_LIBRARY') {
                DEITY_MANTRAS_LIBRARY = data;
                if (typeof renderDeityMantrasTab === 'function') renderDeityMantrasTab();
              }
            } else if (data && typeof data === 'object') {
              if (varName === 'CORRIDOR_TRAINS') CORRIDOR_TRAINS = data;
              if (varName === 'CORRIDOR_BUSES') CORRIDOR_BUSES = data;
              if (varName === 'INDIA_DIVISIONS') {
                INDIA_DIVISIONS = data;
                if (typeof populateLocationCascades === 'function') populateLocationCascades();
              }
            }
            __ptDataSplitLoaded.add(url);
          } catch (e) {}
        }));
      }
      setTimeout(() => { hydrateSplitDataModules(); }, 50);
  
      function getSavedJyProfiles() {
        try {
          const raw = localStorage.getItem(getScopedStorageKey('panchtattva_jy_profiles_v2'));
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
          }
        } catch (e) {}
        return [];
      }
  
      function persistSavedJyProfiles(list) {
        try { localStorage.setItem(getScopedStorageKey('panchtattva_jy_profiles_v2'), JSON.stringify(list)); } catch (e) {}
        if (typeof syncUserNodeToFirebase === 'function') {
          syncUserNodeToFirebase('kundaliProfiles', list);
        }
      }
  
      function renderSavedJyProfiles() {
        const bar = document.getElementById('savedJyProfilesBar');
        if (!bar) return;
        const list = getSavedJyProfiles();
        if (!list.length) {
          const isSignedIn = Boolean(window.PT_AUTH_USER);
          bar.innerHTML = `<span class="text-[10px] text-slate-400">${isSignedIn ? 'No saved profiles yet — enter details above and tap + Save Current.' : 'Sign in with Google or tap + Save Current to save private profiles.'}</span>`;
          return;
        }
        bar.innerHTML = list.map(p => `
          <div class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-amber-500/25 border border-white/15 text-[11px] text-amber-200 font-semibold">
            <button type="button" onclick="loadJyProfile('${p.id}')" class="truncate max-w-[120px]">👤 ${escapeHtml(p.name)}</button>
            <button type="button" onclick="deleteJyProfile('${p.id}')" title="Delete profile" class="text-[10px] text-rose-300 hover:text-rose-200 ml-0.5">✕</button>
          </div>
        `).join('');
      }
  
      window.deleteJyProfile = (id) => {
        const list = getSavedJyProfiles().filter(x => x.id !== id);
        persistSavedJyProfiles(list); if (typeof recordPtFeatureUsage === 'function') recordPtFeatureUsage('Kundali Profile Saved');
        renderSavedJyProfiles();
      };
  
      window.loadJyProfile = (id) => {
        const p = getSavedJyProfiles().find(x => x.id === id);
        if (!p) return;
        if (document.getElementById('jyName')) document.getElementById('jyName').value = p.name;
        if (document.getElementById('jyDob')) document.getElementById('jyDob').value = p.dob;
        if (document.getElementById('jyTob')) document.getElementById('jyTob').value = p.tob;
        if (document.getElementById('jyPlace')) document.getElementById('jyPlace').value = p.place;
        renderJathakam();
        renderAll();
      };
  
      window.saveCurrentJyProfile = () => {
        const name = (document.getElementById('jyName')?.value || '').trim();
        const dob = document.getElementById('jyDob')?.value || '1995-10-15';
        const tob = document.getElementById('jyTob')?.value || '08:30';
        const place = document.getElementById('jyPlace')?.value || '17.3850|78.4867|Hyderabad / Secunderabad';
        if (!name) return;
        const list = getSavedJyProfiles();
        const idx = list.findIndex(x => x.name.toLowerCase() === name.toLowerCase());
        const entry = { id: idx >= 0 ? list[idx].id : 'prof_' + Date.now(), name, dob, tob, place };
        if (idx >= 0) list[idx] = entry;
        else list.push(entry);
        persistSavedJyProfiles(list);
        renderSavedJyProfiles();
      };
  
  
      const GOCHARA_SHANI_PHASE_DETAILS = {
        8: {
          tagEn: '⚠️ Ashtama Shani (8th House Transit)',
          tagTe: '⚠️ అష్టమ శని (8వ స్థాన సంచారం)',
          eventEn: 'Unexpected delays, sudden workload shifts, heightened scrutiny, and the need for disciplined health, financial, and travel pacing.',
          eventTe: 'అనూహ్య ఆటంకాలు, పని ఒత్తిడి, ఆరోగ్య మరియు ఆర్థిక విషయాలలో జాగ్రత్త, ఓర్పు అవసరమయ్యే కాలం.',
          mindEn: 'Personality becomes more guarded, introspective, and serious. You may feel tested by delays or misunderstandings, pushing you to drop superficial habits and rely on patience, humility, and steady routine.',
          mindTe: 'మనస్తత్వం గంభీరంగా, లోతుగా ఆలోచించే విధంగా మారుతుంది. ఆలస్యాల వల్ల సహన పరీక్ష ఎదురైనా, క్రమశిక్షణ మరియు ఆధ్యాత్మిక నిబ్బరం పెరుగుతాయి.'
        },
        4: {
          tagEn: '⚠️ Ardhashtama Shani (4th House Transit)',
          tagTe: '⚠️ అర్ధాష్టమ శని (4వ స్థాన సంచారం)',
          eventEn: 'Changes around home, family responsibilities, property/vehicle maintenance, or workplace restructuring.',
          eventTe: 'గృహ, కుటుంబ బాధ్యతలు, వాహన/ఆస్తి విషయాలు లేదా ఉద్యోగ మార్పులపై దృష్టి పెరిగే కాలం.',
          mindEn: 'Personality turns inward toward emotional security and domestic duty. You may feel heavier mental responsibility at home and seek quiet stability over social excitement.',
          mindTe: 'కుటుంబ భద్రత, ఇంటి బాధ్యతలపై మనస్సు ఎక్కువగా కేంద్రీకృతమవుతుంది; ప్రశాంతత కోసం ప్రయత్నిస్తారు.'
        },
        12: {
          tagEn: '🌙 Elinaati Shani — Phase 1 (12th House Rising)',
          tagTe: '🌙 ఏలినాటి శని — మొదటి దశ (12వ స్థానం)',
          eventEn: 'Rising expenses, sleep/routine adjustments, distant travel or relocation planning, and pruning non-essential commitments.',
          eventTe: 'ఖర్చుల పెరుగుదల, దూర ప్రయాణాలు, నిద్ర/దినచర్యలో మార్పులు మరియు అనవసర విషయాలను వదిలించుకునే దశ.',
          mindEn: 'Personality becomes reflective and slightly detached from noisy distractions, encouraging behind-the-scenes preparation and spiritual grounding.',
          mindTe: 'అంతర్ముఖ ఆలోచనలు పెరిగి, భవిష్యత్తు కోసం నిశ్శబ్దంగా ప్రణాళికలు వేసుకునే స్వభావం కనిపిస్తుంది.'
        },
        1: {
          tagEn: '🔥 Elinaati Shani — Phase 2 Peak (Janma Shani • 1st House)',
          tagTe: '🔥 ఏలినాటి శని — రెండవ దశ (జన్మ శని • 1వ స్థానం)',
          eventEn: 'Direct personal accountability, identity reinvention, stamina management, and major life decisions.',
          eventTe: 'వ్యక్తిగత బాధ్యతలు, ఆత్మపరిశీలన, ఆరోగ్య సంరక్షణ మరియు జీవితంలో కీలక నిర్ణయాలు తీసుకునే దశ.',
          mindEn: 'Personality becomes highly pragmatic, resilient, and self-reliant. Ego softens into maturity as you learn to pace energy and take full ownership of your path.',
          mindTe: 'వ్యక్తిత్వంలో పరిణతి, కఠిన శ్రమకు సిద్ధపడే తత్వం మరియు ఆత్మవిశ్వాసం బలపడతాయి.'
        },
        2: {
          tagEn: '⚖️ Elinaati Shani — Phase 3 Setting (2nd House)',
          tagTe: '⚖️ ఏలినాటి శని — మూడవ దశ (2వ స్థానం)',
          eventEn: 'Focus on savings discipline, family finances, measured speech, and consolidating hard-earned gains.',
          eventTe: 'పొదుపు, కుటుంబ ఆర్థిక క్రమశిక్షణ, ఆచితూచి మాట్లాడటం మరియు కష్టానికి ఫలితం అందుకునే దశ.',
          mindEn: 'Personality becomes cautious with words and money, valuing practical security, truthfulness, and long-term family stability.',
          mindTe: 'మాటలలో, ఆర్థిక వ్యవహారాలలో జాగ్రత్త మరియు కుటుంబ స్థిరత్వంపై దృష్టి పెరుగుతుంది.'
        },
        10: {
          tagEn: '🏔️ Dashama / Kantaka Shani (10th House Karma Transit)',
          tagTe: '🏔️ దశమ శని (10వ స్థాన కర్మ సంచారం)',
          eventEn: 'Heavy professional responsibility, leadership accountability, and slow-but-durable career advancement (not Ashtama Shani).',
          eventTe: 'వృత్తి, ఉద్యోగ బాధ్యతలు పెరిగి కఠోర శ్రమ ద్వారా స్థిరమైన పురోగతి లభించే దశ (ప్రస్తుతం అష్టమ శని కాదు).',
          mindEn: 'Personality becomes duty-bound, methodical, and results-driven. You prefer structured execution over shortcuts and earn lasting respect through persistence.',
          mindTe: 'కర్తవ్యనిష్ఠ, క్రమశిక్షణ మరియు పట్టుదలతో పనులు పూర్తి చేసే తత్వం పెరిగి ఉన్నత గుర్తింపు లభిస్తుంది.'
        }
      };
  
      function getAllPlanetsGocharaDetails(rashiIdx, dateObj, isTe) {
        const city = cities[selectedCityIndex] || cities[0];
        const pRef = getPanchangam(dateObj, city.tz);
        const jd = getJulianDay(dateObj);
        const ssP = getSuryaSiddhantaPlanets(jd);
        const rArr = isTe ? RASHIS_TE : RASHIS_EN;
  
        const planets = [
          {
            key: 'shani',
            name: isTe ? 'శని (Saturn)' : 'Shani (Saturn)',
            signIdx: Math.floor(ssP.satLon / 30),
            goodHouses: [3, 6, 11]
          },
          {
            key: 'guru',
            name: isTe ? 'గురువు (Jupiter)' : 'Guru (Jupiter)',
            signIdx: Math.floor(ssP.jupLon / 30),
            goodHouses: [2, 5, 7, 9, 11]
          },
          {
            key: 'rahu',
            name: isTe ? 'రాహువు (Rahu)' : 'Rahu (North Node)',
            signIdx: Math.floor(ssP.rahuLon / 30),
            goodHouses: [3, 6, 10, 11]
          },
          {
            key: 'ketu',
            name: isTe ? 'కేతువు (Ketu)' : 'Ketu (South Node)',
            signIdx: Math.floor(ssP.ketuLon / 30),
            goodHouses: [3, 6, 9, 11]
          },
          {
            key: 'surya',
            name: isTe ? 'రవి (Sun)' : 'Surya (Sun)',
            signIdx: pRef.sunRashiIdx,
            goodHouses: [3, 6, 10, 11]
          },
          {
            key: 'chandra',
            name: isTe ? 'చంద్రుడు (Moon)' : 'Chandra (Moon)',
            signIdx: pRef.rashiIdx,
            goodHouses: [1, 3, 6, 7, 10, 11]
          },
          {
            key: 'kuja',
            name: isTe ? 'కుజుడు (Mars)' : 'Kuja (Mars)',
            signIdx: Math.floor(ssP.marsLon / 30),
            goodHouses: [3, 6, 11]
          },
          {
            key: 'budha',
            name: isTe ? 'బుధుడు (Mercury)' : 'Budha (Mercury)',
            signIdx: Math.floor(ssP.mercLon / 30),
            goodHouses: [2, 4, 6, 8, 10, 11]
          },
          {
            key: 'shukra',
            name: isTe ? 'శుక్రుడు (Venus)' : 'Shukra (Venus)',
            signIdx: Math.floor(ssP.venLon / 30),
            goodHouses: [1, 2, 3, 4, 5, 8, 9, 11, 12]
          }
        ];
  
        return planets.map(pl => {
          const house = ((pl.signIdx - rashiIdx + 12) % 12) + 1;
          const signName = rArr[pl.signIdx];
          const isFavorable = pl.goodHouses.includes(house);
  
          if (pl.key === 'shani' && GOCHARA_SHANI_PHASE_DETAILS[house]) {
            const sp = GOCHARA_SHANI_PHASE_DETAILS[house];
            return {
              ...pl,
              house,
              signName,
              isFavorable: false,
              phaseBadge: isTe ? sp.tagTe : sp.tagEn,
              whatHappens: isTe ? sp.eventTe : sp.eventEn,
              personalityShift: isTe ? sp.mindTe : sp.mindEn
            };
          }
  
          const houseThemes = {
            1:  { en: 'Self-focus, vitality, personal image, and new initiatives.', te: 'ఆత్మవిశ్వాసం, ఆరోగ్యం, వ్యక్తిగత నిర్ణయాలు మరియు కొత్త ఆలోచనలు.' },
            2:  { en: 'Finances, family conversations, savings, and speech impact.', te: 'ధన వ్యవహారాలు, కుటుంబ చర్చలు, పొదుపు మరియు వాక్ ప్రభావం.' },
            3:  { en: 'Courage, short trips, sibling/peer support, and skill execution.', te: 'ధైర్యం, చిన్న ప్రయాణాలు, మిత్రుల సహకారం మరియు పనితనం.' },
            4:  { en: 'Home comfort, motherly care, property/vehicle matters, and inner peace.', te: 'గృహ సౌఖ్యం, మాతృ ఆశీర్వాదం, ఆస్తి/వాహన విషయాలు మరియు మనశ్శాంతి.' },
            5:  { en: 'Creativity, learning, children, romance, and strategic intellect.', te: 'సృజనాత్మకత, విద్య, సంతాన అభివృద్ధి మరియు విచక్షణా జ్ఞానం.' },
            6:  { en: 'Overcoming rivals, daily work discipline, service, and health routines.', te: 'పోటీని జయించడం, వృత్తి క్రమశిక్షణ, సేవ మరియు ఆరోగ్య జాగ్రత్తలు.' },
            7:  { en: 'Partnerships, marriage harmony, public dealings, and agreements.', te: 'వైవాహిక సామరస్యం, వ్యాపార భాగస్వామ్యాలు మరియు ప్రజా సంబంధాలు.' },
            8:  { en: 'Sudden changes, deep research, hidden stress, and cautious pacing.', te: 'ఆకస్మిక మార్పులు, పరిశోధన, ఒత్తిడి నియంత్రణ మరియు జాగ్రత్త.' },
            9:  { en: 'Fortune, higher wisdom, mentors/father, dharma, and pilgrimages.', te: 'అదృష్టం, ధర్మ చింతన, గురు/పితృ ఆశీర్వాదం మరియు తీర్థయాత్రలు.' },
            10: { en: 'Career visibility, authority, professional duties, and achievements.', te: 'వృత్తి ఉన్నతి, బాధ్యతలు, అధికారం మరియు ఉద్యోగ/వ్యాపార విజయాలు.' },
            11: { en: 'Income gains, fulfilled desires, social networks, and elder support.', te: 'ఆదాయ వృద్ధి, కోరికల సిద్ధి, మిత్రుల సహకారం మరియు లాభాలు.' },
            12: { en: 'Expenses, spiritual retreat, foreign/distant links, and letting go.', te: 'ఖర్చులు, ఆధ్యాత్మిక చింతన, దూర ప్రాంత సంబంధాలు మరియు విశ్రాంతి.' }
          };
  
          const personalityByPlanet = {
            shani: {
              favEn: 'Steady, patient, realistic, and disciplined—builds lasting results step by step.',
              favTe: 'సహనం, క్రమశిక్షణ మరియు వాస్తవిక దృక్పథంతో స్థిరమైన ఫలితాలు సాధిస్తారు.',
              cautEn: 'More serious, cautious, and duty-focused; benefits from patience and structured routines.',
              cautTe: 'గంభీరంగా, బాధ్యతాయుతంగా వ్యవహరిస్తారు; సహనం, క్రమశిక్షణతో ముందుకు సాగాలి.'
            },
            guru: {
              favEn: 'Optimistic, generous, wise, and growth-minded—attracts guidance and ethical clarity.',
              favTe: 'ఆశావాదం, జ్ఞాన తృష్ణ మరియు ఉదార స్వభావంతో పెద్దల మార్గదర్శకత్వం పొందుతారు.',
              cautEn: 'Reflective and philosophical; watch over-optimism or unnecessary spending while focusing on learning.',
              cautTe: 'ఆత్మపరిశీలన పెరుగుతుంది; అనవసర ఖర్చులు తగ్గించి జ్ఞాన సాధనపై దృష్టి పెడతారు.'
            },
            rahu: {
              favEn: 'Ambitious, innovative, bold, and unconventional—quick to spot emerging opportunities.',
              favTe: 'ఉన్నత ఆశయాలు, కొత్త ఆలోచనలు మరియు వినూత్న అవకాశాలను అందిపుచ్చుకునే తత్వం పెరుగుతుంది.',
              cautEn: 'Restless, intensely driven, or experimental; stay grounded and verify details before big leaps.',
              cautTe: 'మనస్సు వేగంగా, ఆత్రుతగా కదులుతుంది; తొందరపాటు నిర్ణయాలకు దూరంగా ఉండి విచక్షణతో వ్యవహరించాలి.'
            },
            ketu: {
              favEn: 'Detached, analytical, intuitive, and spiritually focused—cuts through distractions cleanly.',
              favTe: 'నిర్మలమైన ఆలోచన, లోతైన విశ్లేషణ మరియు ఆధ్యాత్మిక ఏకాగ్రత బలపడతాయి.',
              cautEn: 'Introspective, minimalist, or aloof from routine chatter; favors quiet focus over social noise.',
              cautTe: 'అంతర్ముఖులై నిశ్శబ్దంగా ఆలోచిస్తారు; అనవసర వివాదాలకు దూరంగా ఉంటారు.'
            },
            surya: {
              favEn: 'Confident, decisive, dignified, and leadership-oriented.',
              favTe: 'ఆత్మవిశ్వాసం, నాయకత్వ లక్షణాలు మరియు స్పష్టమైన నిర్ణయాధికారం కనిపిస్తాయి.',
              cautEn: 'More self-protective or sensitive to authority; balance pride with calm diplomacy.',
              cautTe: 'ఆత్మగౌరవం పట్ల సున్నితంగా ఉంటారు; సహనంతో వ్యవహరించడం మేలు.'
            },
            chandra: {
              favEn: 'Emotionally balanced, adaptable, receptive, and socially harmonious.',
              favTe: 'మనస్సు ప్రశాంతంగా, ఉత్సాహంగా ఉండి అందరితో కలుపుగోలుగా వ్యవహరిస్తారు.',
              cautEn: 'More emotionally sensitive or reflective (especially in H8 Ashtama Chandra); avoid rushed reactions.',
              cautTe: 'భావోద్వేగాలు ఎక్కువగా ఉంటాయి (ముఖ్యంగా అష్టమ చంద్రునిలో); ప్రశాంతంగా నిర్ణయాలు తీసుకోవాలి.'
            },
            kuja: {
              favEn: 'Energetic, courageous, proactive, and quick to execute tasks.',
              favTe: 'ఉత్సాహం, ధైర్యం మరియు పనులను వేగంగా పూర్తి చేసే చురుకుదనం పెరుగుతాయి.',
              cautEn: 'Assertive or impatient; channel high energy into disciplined work and avoid heated arguments.',
              cautTe: 'ఆవేశం, తొందరపాటు పెరిగే అవకాశం ఉంది; శక్తిని నిర్మాణాత్మక పనులపై పెట్టాలి.'
            },
            budha: {
              favEn: 'Articulate, witty, analytical, and sharp in planning and communication.',
              favTe: 'వాక్చాతుర్యం, విశ్లేషణాత్మక బుద్ధి మరియు ప్రణాళికా నైపుణ్యం మెరుగుపడతాయి.',
              cautEn: 'Over-analytical or mentally busy; double-check messages, contracts, and financial details.',
              cautTe: 'ఆలోచనలు ఎక్కువగా ఉంటాయి; ముఖ్యమైన పత్రాలు, ఆర్థిక విషయాలను ఒకటికి రెండుసార్లు సరిచూసుకోవాలి.'
            },
            shukra: {
              favEn: 'Warm, appreciative, artistic, and harmony-seeking in relationships.',
              favTe: 'మృదుస్వభావం, కళాభిరుచి మరియు కుటుంబ, మిత్రులతో ఆనందకర అనుబంధం పెరుగుతాయి.',
              cautEn: 'Comfort-seeking or emotionally indulgent; keep discretionary spending and expectations balanced.',
              cautTe: 'సౌకర్యాలపై ఆసక్తి పెరుగుతుంది; ఖర్చులు, అంచనాలను సమతుల్యంగా ఉంచుకోవాలి.'
            }
          };
  
          const th = houseThemes[house];
          const pb = personalityByPlanet[pl.key];
          const phaseBadge = isFavorable
            ? (isTe ? `✅ శుభ గోచారం (H${house})` : `✅ Supportive Transit (H${house})`)
            : (isTe ? `⚖️ జాగ్రత్త / పరిశీలన (H${house})` : `⚖️ Mindful Transit (H${house})`);
  
          return {
            ...pl,
            house,
            signName,
            isFavorable,
            phaseBadge,
            whatHappens: isTe ? th.te : th.en,
            personalityShift: isFavorable ? (isTe ? pb.favTe : pb.favEn) : (isTe ? pb.cautTe : pb.cautEn)
          };
        });
      }
  
      function buildGocharaTransitHtml(rashiIdx, personLabel = '') {
        const isTe = currentLang === 'te';
        const rArr = isTe ? RASHIS_TE : RASHIS_EN;
        const targetRashiName = rArr[rashiIdx] || '';
        const allGochara = getAllPlanetsGocharaDetails(rashiIdx, selectedDate, isTe);
        const shaniItem = allGochara.find(x => x.key === 'shani');
        const headerTitle = personLabel
          ? (isTe ? `${personLabel} (${targetRashiName}) — నవగ్రహ గోచార & స్వభావ విశ్లేషణ` : `${personLabel} (${targetRashiName}) — 9-Planet Gochara & Personality`)
          : (isTe ? `${targetRashiName} — నవగ్రహ గోచార & స్వభావ విశ్లేషణ` : `${targetRashiName} — 9-Planet Gochara & Personality`);
  
        const cardsHtml = allGochara.map(g => `
          <div class="p-2.5 rounded-xl bg-black/35 border ${g.key === 'shani' ? 'border-amber-400/45' : (g.isFavorable ? 'border-emerald-400/25' : 'border-white/10')} space-y-1">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <span class="font-bold text-amber-200">${g.name}</span>
                <span class="text-slate-400 text-[10px] ml-1">• ${g.signName} (H${g.house})</span>
              </div>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded-full ${g.isFavorable ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-200'}">${g.phaseBadge}</span>
            </div>
            <div class="text-[11px] text-slate-200 leading-snug"><strong class="text-sky-300">${isTe ? 'ఈ దశలో జరిగే ఫలితాలు:' : 'What Happens in This Phase:'}</strong> ${g.whatHappens}</div>
            <div class="text-[11px] text-slate-300 leading-snug"><strong class="text-purple-300">${isTe ? 'వ్యక్తిత్వం & ప్రవర్తన:' : 'Personality & Behavior:'}</strong> ${g.personalityShift}</div>
          </div>
        `).join('');
  
        return `
          <div class="p-3 rounded-2xl bg-indigo-950/40 border border-indigo-400/30 space-y-2.5 text-[11px]">
            <div class="flex items-center justify-between gap-2 flex-wrap border-b border-white/10 pb-2">
              <span class="font-bold text-indigo-200">🌌 ${headerTitle} (${datePicker.value})</span>
            </div>
            ${shaniItem ? `
              <div class="p-2.5 rounded-xl bg-amber-500/15 border border-amber-400/40 space-y-1">
                <div class="font-bold text-amber-300 text-xs">${shaniItem.phaseBadge} — ${shaniItem.signName}</div>
                <div class="text-slate-100 leading-snug">${shaniItem.whatHappens}</div>
                <div class="text-amber-100/90 leading-snug"><strong>${isTe ? 'మానసిక స్థితి:' : 'Mindset:'}</strong> ${shaniItem.personalityShift}</div>
              </div>
            ` : ''}
            <div class="space-y-2">${cardsHtml}</div>
          </div>
        `;
      }
  
      // Multi-Temple Yatra Route Planner (Scoped per signed-in user)
      let yatraStopIds = [];
      function loadScopedYatraStops() {
        try {
          const savedY = JSON.parse(localStorage.getItem(getScopedStorageKey('panchtattva_yatra_ids_v2')) || '[]');
          yatraStopIds = Array.isArray(savedY) ? savedY : [];
        } catch (e) { yatraStopIds = []; }
      }
      loadScopedYatraStops();
  
      function persistScopedYatraStops() {
        try { localStorage.setItem(getScopedStorageKey('panchtattva_yatra_ids_v2'), JSON.stringify(yatraStopIds)); } catch (e) {}
        if (typeof syncUserNodeToFirebase === 'function') {
          syncUserNodeToFirebase('yatraStops', yatraStopIds);
        }
      }
  
      window.toggleYatraStop = (templeId) => {
        const idx = yatraStopIds.indexOf(templeId);
        if (idx >= 0) yatraStopIds.splice(idx, 1);
        else if (yatraStopIds.length < 6) yatraStopIds.push(templeId);
        persistScopedYatraStops(); if (typeof recordPtFeatureUsage === 'function') recordPtFeatureUsage('Yatra Stop Toggled');
        renderYatraPlanner();
        renderTemples();
      };
  
      window.clearYatraStops = () => {
        yatraStopIds = [];
        persistScopedYatraStops();
        renderYatraPlanner();
        renderTemples();
      };
  
      function renderYatraPlanner() {
        const body = document.getElementById('yatraPlannerBody');
        if (!body) return;
        const stops = yatraStopIds.map(id => BASE_TEMPLES.find(t => t.id === id)).filter(Boolean);
        if (!stops.length) {
          body.innerHTML = `<p class="text-[11px] text-slate-400">Tap <strong class="text-amber-300">+ Yatra</strong> on up to 6 temples below to build an ordered pilgrimage route with total distance and multi-stop Google Maps navigation.</p>`;
          return;
        }
        let prevLat = userOrigin.lat, prevLon = userOrigin.lon, totalKm = 0;
        const legsHtml = stops.map((st, idx) => {
          const legKm = estimateTempleRoadKm(prevLat, prevLon, st);
          totalKm += legKm;
          prevLat = st.lat; prevLon = st.lon;
          return `
            <div class="flex items-center justify-between gap-2 p-2 rounded-xl bg-white/5 text-[11px]">
              <div class="min-w-0 truncate">
                <span class="font-mono text-amber-300 font-bold">#${idx + 1}</span>
                <span class="text-white font-semibold ml-1">${st.name}</span>
                <span class="text-slate-400 text-[10px] ml-1">(+${legKm} km)</span>
              </div>
              <button type="button" onclick="toggleYatraStop('${st.id}')" class="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-200 shrink-0">✕</button>
            </div>
          `;
        }).join('');
  
        const dest = stops[stops.length - 1];
        const waypts = stops.slice(0, -1).map(s => `${s.lat},${s.lon}`).join('|');
        const destParam = encodeURIComponent(dest.googlePlaceName || `${dest.name}, ${dest.district || ''}, ${dest.state || 'India'}`);
        const destPidParam = dest.googlePlaceId ? `&destination_place_id=${encodeURIComponent(dest.googlePlaceId)}` : '';
        const wpNames = stops.slice(0, -1).map(s => s.googlePlaceName || `${s.name}, ${s.state || 'India'}`).join('|');
        const wpPidList = stops.slice(0, -1).map(s => s.googlePlaceId || '').filter(Boolean);
        const wpPidParam = (wpPidList.length === stops.length - 1 && wpPidList.length > 0) ? `&waypoint_place_ids=${encodeURIComponent(wpPidList.join('|'))}` : '';
        const multiMapUrl = `https://www.google.com/maps/dir/?api=1&origin=${userOrigin.lat},${userOrigin.lon}&destination=${destParam}${destPidParam}${wpNames ? '&waypoints=' + encodeURIComponent(wpNames) : ''}${wpPidParam}&travelmode=driving`;
  
        body.innerHTML = `
          <div class="space-y-1.5">
            ${legsHtml}
            <div class="flex items-center justify-between pt-1.5 border-t border-white/10 text-[11px]">
              <span class="text-emerald-300 font-bold">Total Route (${stops.length} shrines): ~${totalKm} km</span>
              <a href="${multiMapUrl}" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-xl bg-emerald-500 text-slate-950 font-bold text-[11px]">🗺️ Open Multi-Stop Route ↗</a>
            </div>
          </div>
        `;
      }
  
      function getTempleFieldTips(t) {
        const id = (t.id || '').toLowerCase();
        const name = (t.name || '').toLowerCase();
        const state = t.state || '';
        if (id === 't_0_sri_venkateswara_swa' || (name.includes('tirumala') && !name.includes('dwaraka'))) {
          return 'TTD Tirumala rules: Traditional attire mandatory (Dhoti/Kurta for men; Saree/Salwar with dupatta for women). Free Sarva Darshan tokens and ₹300 Special Entry Darshan tickets are issued via TTD.';
        }
        if (state === 'Kerala' && (t.tier === 'TIER1' || name.includes('padmanabhaswamy') || name.includes('guruvayur') || name.includes('vadakkunnathan'))) {
          return 'Traditional Kerala temple dress code applies at major Kshetras (Mundu/Dhoti for men; Saree/Long skirt & blouse for women). General darshan is free.';
        }
        if (name.includes('srisailam') || name.includes('ahobilam') || name.includes('yadadri') || name.includes('simhachalam')) {
          return 'Hill/ghat shrine: General Sarva Darshan is available; optional Sparsha/Abhishekam seva tickets can be booked at the temple counter or official Devasthanam portal.';
        }
        return 'General Sarva Darshan is open to all devotees; modest attire is recommended. Check local temple counter timings for special Abhishekam or Archana sevas.';
      }
  
      // Calendar Vratam Filter
      let activeCalVratFilter = 'ALL';
      window.setCalVratFilter = (mode) => {
        activeCalVratFilter = mode;
        document.querySelectorAll('.calvrat-chip').forEach(btn => {
          const active = btn.dataset.calvrat === mode;
          btn.className = `calvrat-chip px-2 py-0.5 rounded-full text-[10px] shrink-0 ${active ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-white/10 text-slate-200'}`;
        });
        renderCalendar();
        if (currentLang === "te") enforcePureTeluguDom();
      };
  
  
      let INDIA_DIVISIONS = [];
      const FEST_50YR = {"2026": [{"date": "2026-01-15", "key": "sankranti"}, {"date": "2026-01-25", "key": "ratha_saptami"}, {"date": "2026-01-26", "key": "republic_day"}, {"date": "2026-02-16", "key": "maha_shivaratri"}, {"date": "2026-03-03", "key": "holi"}, {"date": "2026-03-20", "key": "eid_ul_fitr"}, {"date": "2026-03-27", "key": "rama_navami"}, {"date": "2026-04-03", "key": "good_friday"}, {"date": "2026-05-12", "key": "hanuman_jayanti"}, {"date": "2026-05-27", "key": "bakrid_eid_al_adha"}, {"date": "2026-08-15", "key": "independence_day"}, {"date": "2026-08-28", "key": "varalakshmi"}, {"date": "2026-09-04", "key": "janmashtami"}, {"date": "2026-09-15", "key": "vinayaka_chavithi"}, {"date": "2026-10-02", "key": "gandhi_jayanti"}, {"date": "2026-10-10", "key": "mahalaya_amavasya"}, {"date": "2026-10-21", "key": "vijaya_dashami"}, {"date": "2026-11-09", "key": "deepavali"}, {"date": "2026-11-13", "key": "nagula_chavithi"}, {"date": "2026-11-24", "key": "karthika_pournami"}, {"date": "2026-12-15", "key": "subrahmanya_shashthi"}, {"date": "2026-12-16", "key": "dhanurmasam_begins"}, {"date": "2026-12-20", "key": "vaikuntha_ekadashi"}, {"date": "2026-12-23", "key": "datta_jayanti"}, {"date": "2026-12-25", "key": "christmas_day"}], "2027": [
        {"date": "2027-01-14", "key": "bhogi"},
        {"date": "2027-01-15", "key": "sankranti"},
        {"date": "2027-01-16", "key": "kanuma"},
        {"date": "2027-01-26", "key": "republic_day"},
        {"date": "2027-02-11", "key": "vasant_panchami"},
        {"date": "2027-02-13", "key": "ratha_saptami"},
        {"date": "2027-02-17", "key": "bhishma_ekadashi"},
        {"date": "2027-03-06", "key": "maha_shivaratri"},
        {"date": "2027-03-10", "key": "eid_ul_fitr"},
        {"date": "2027-03-22", "key": "holi"},
        {"date": "2027-03-26", "key": "good_friday"},
        {"date": "2027-04-07", "key": "ugadi"},
        {"date": "2027-04-15", "key": "rama_navami"},
        {"date": "2027-05-09", "key": "akshaya_tritiya"},
        {"date": "2027-05-17", "key": "bakrid_eid_al_adha"},
        {"date": "2027-05-18", "key": "narasimha_jayanti"},
        {"date": "2027-05-31", "key": "hanuman_jayanti"},
        {"date": "2027-07-14", "key": "toli_ekadashi"},
        {"date": "2027-07-18", "key": "guru_purnima"},
        {"date": "2027-07-25", "key": "telangana_bonalu"},
        {"date": "2027-08-06", "key": "naga_panchami"},
        {"date": "2027-08-13", "key": "varalakshmi"},
        {"date": "2027-08-15", "key": "independence_day"},
        {"date": "2027-08-17", "key": "raksha_bandhan"},
        {"date": "2027-08-24", "key": "janmashtami"},
        {"date": "2027-09-04", "key": "vinayaka_chavithi"},
        {"date": "2027-09-30", "key": "mahalaya_amavasya"},
        {"date": "2027-09-30", "key": "bathukamma_start"},
        {"date": "2027-10-02", "key": "gandhi_jayanti"},
        {"date": "2027-10-07", "key": "saddula_bathukamma"},
        {"date": "2027-10-09", "key": "vijaya_dashami"},
        {"date": "2027-10-17", "key": "atla_tadde"},
        {"date": "2027-10-29", "key": "deepavali"},
        {"date": "2027-11-02", "key": "nagula_chavithi"},
        {"date": "2027-11-10", "key": "utthana_ekadashi"},
        {"date": "2027-11-14", "key": "karthika_pournami"},
        {"date": "2027-12-04", "key": "subrahmanya_shashthi"},
        {"date": "2027-12-09", "key": "vaikuntha_ekadashi"},
        {"date": "2027-12-13", "key": "datta_jayanti"},
        {"date": "2027-12-16", "key": "dhanurmasam_begins"},
        {"date": "2027-12-25", "key": "christmas_day"}
      ], "2028": [{"date": "2028-01-15", "key": "sankranti"}, {"date": "2028-01-26", "key": "republic_day"}, {"date": "2028-02-03", "key": "ratha_saptami"}, {"date": "2028-02-24", "key": "maha_shivaratri"}, {"date": "2028-02-27", "key": "eid_ul_fitr"}, {"date": "2028-03-11", "key": "holi"}, {"date": "2028-03-27", "key": "ugadi"}, {"date": "2028-04-04", "key": "rama_navami"}, {"date": "2028-04-14", "key": "good_friday"}, {"date": "2028-05-05", "key": "bakrid_eid_al_adha"}, {"date": "2028-05-19", "key": "hanuman_jayanti"}, {"date": "2028-08-04", "key": "varalakshmi"}, {"date": "2028-08-13", "key": "janmashtami"}, {"date": "2028-08-15", "key": "independence_day"}, {"date": "2028-08-23", "key": "vinayaka_chavithi"}, {"date": "2028-09-18", "key": "mahalaya_amavasya"}, {"date": "2028-09-28", "key": "vijaya_dashami"}, {"date": "2028-10-02", "key": "gandhi_jayanti"}, {"date": "2028-10-18", "key": "deepavali"}, {"date": "2028-10-21", "key": "nagula_chavithi"}, {"date": "2028-11-02", "key": "karthika_pournami"}, {"date": "2028-11-27", "key": "vaikuntha_ekadashi"}, {"date": "2028-12-25", "key": "christmas_day"}], "2029": [{"date": "2029-01-15", "key": "sankranti"}, {"date": "2029-01-22", "key": "ratha_saptami"}, {"date": "2029-01-26", "key": "republic_day"}, {"date": "2029-02-12", "key": "maha_shivaratri"}, {"date": "2029-02-15", "key": "eid_ul_fitr"}, {"date": "2029-02-28", "key": "holi"}, {"date": "2029-03-30", "key": "good_friday"}, {"date": "2029-04-14", "key": "ugadi"}, {"date": "2029-04-23", "key": "rama_navami"}, {"date": "2029-04-24", "key": "bakrid_eid_al_adha"}, {"date": "2029-06-06", "key": "hanuman_jayanti"}, {"date": "2029-08-15", "key": "independence_day"}, {"date": "2029-08-24", "key": "varalakshmi"}, {"date": "2029-09-01", "key": "janmashtami"}, {"date": "2029-10-02", "key": "gandhi_jayanti"}, {"date": "2029-10-07", "key": "mahalaya_amavasya"}, {"date": "2029-10-16", "key": "vijaya_dashami"}, {"date": "2029-11-06", "key": "deepavali"}, {"date": "2029-11-09", "key": "nagula_chavithi"}, {"date": "2029-11-21", "key": "karthika_pournami"}, {"date": "2029-12-16", "key": "vaikuntha_ekadashi"}, {"date": "2029-12-25", "key": "christmas_day"}], "2030": [{"date": "2030-01-15", "key": "sankranti"}, {"date": "2030-01-26", "key": "republic_day"}, {"date": "2030-02-04", "key": "eid_ul_fitr"}, {"date": "2030-02-09", "key": "ratha_saptami"}, {"date": "2030-03-03", "key": "maha_shivaratri"}, {"date": "2030-03-19", "key": "holi"}, {"date": "2030-04-03", "key": "ugadi"}, {"date": "2030-04-12", "key": "rama_navami"}, {"date": "2030-04-13", "key": "bakrid_eid_al_adha"}, {"date": "2030-04-19", "key": "good_friday"}, {"date": "2030-05-26", "key": "hanuman_jayanti"}, {"date": "2030-08-09", "key": "varalakshmi"}, {"date": "2030-08-15", "key": "independence_day"}, {"date": "2030-08-21", "key": "janmashtami"}, {"date": "2030-09-01", "key": "vinayaka_chavithi"}, {"date": "2030-09-27", "key": "mahalaya_amavasya"}, {"date": "2030-10-02", "key": "gandhi_jayanti"}, {"date": "2030-10-06", "key": "vijaya_dashami"}, {"date": "2030-10-26", "key": "deepavali"}, {"date": "2030-10-30", "key": "nagula_chavithi"}, {"date": "2030-11-10", "key": "karthika_pournami"}, {"date": "2030-12-05", "key": "vaikuntha_ekadashi"}, {"date": "2030-12-25", "key": "christmas_day"}], "2031": [{"date": "2031-01-15", "key": "sankranti"}, {"date": "2031-01-25", "key": "eid_ul_fitr"}, {"date": "2031-01-26", "key": "republic_day"}, {"date": "2031-01-29", "key": "ratha_saptami"}, {"date": "2031-02-20", "key": "maha_shivaratri"}, {"date": "2031-03-09", "key": "holi"}, {"date": "2031-03-24", "key": "ugadi"}, {"date": "2031-04-01", "key": "rama_navami"}, {"date": "2031-04-03", "key": "bakrid_eid_al_adha"}, {"date": "2031-04-11", "key": "good_friday"}, {"date": "2031-05-16", "key": "hanuman_jayanti"}, {"date": "2031-08-01", "key": "varalakshmi"}, {"date": "2031-08-10", "key": "janmashtami"}, {"date": "2031-08-15", "key": "independence_day"}, {"date": "2031-09-20", "key": "vinayaka_chavithi"}, {"date": "2031-10-02", "key": "gandhi_jayanti"}, {"date": "2031-10-16", "key": "mahalaya_amavasya"}, {"date": "2031-10-25", "key": "vijaya_dashami"}, {"date": "2031-11-14", "key": "deepavali"}, {"date": "2031-11-18", "key": "nagula_chavithi"}, {"date": "2031-11-28", "key": "karthika_pournami"}, {"date": "2031-12-24", "key": "vaikuntha_ekadashi"}, {"date": "2031-12-25", "key": "christmas_day"}], "2032": [{"date": "2032-01-14", "key": "eid_ul_fitr"}, {"date": "2032-01-15", "key": "sankranti"}, {"date": "2032-01-26", "key": "republic_day"}, {"date": "2032-02-17", "key": "ratha_saptami"}, {"date": "2032-03-10", "key": "maha_shivaratri"}, {"date": "2032-03-22", "key": "bakrid_eid_al_adha"}, {"date": "2032-03-26", "key": "good_friday"}, {"date": "2032-03-27", "key": "holi"}, {"date": "2032-04-19", "key": "rama_navami"}, {"date": "2032-06-03", "key": "hanuman_jayanti"}, {"date": "2032-08-15", "key": "independence_day"}, {"date": "2032-08-20", "key": "varalakshmi"}, {"date": "2032-08-28", "key": "janmashtami"}, {"date": "2032-09-09", "key": "vinayaka_chavithi"}, {"date": "2032-10-02", "key": "gandhi_jayanti"}, {"date": "2032-10-04", "key": "mahalaya_amavasya"}, {"date": "2032-10-14", "key": "vijaya_dashami"}, {"date": "2032-11-03", "key": "deepavali"}, {"date": "2032-11-07", "key": "nagula_chavithi"}, {"date": "2032-11-17", "key": "karthika_pournami"}, {"date": "2032-12-13", "key": "vaikuntha_ekadashi"}, {"date": "2032-12-25", "key": "christmas_day"}], "2033": [{"date": "2033-01-03", "key": "eid_ul_fitr"}, {"date": "2033-01-15", "key": "sankranti"}, {"date": "2033-01-26", "key": "republic_day"}, {"date": "2033-02-06", "key": "ratha_saptami"}, {"date": "2033-02-28", "key": "maha_shivaratri"}, {"date": "2033-03-12", "key": "bakrid_eid_al_adha"}, {"date": "2033-03-16", "key": "holi"}, {"date": "2033-03-31", "key": "ugadi"}, {"date": "2033-04-08", "key": "rama_navami"}, {"date": "2033-04-15", "key": "good_friday"}, {"date": "2033-05-24", "key": "hanuman_jayanti"}, {"date": "2033-08-15", "key": "independence_day"}, {"date": "2033-08-17", "key": "janmashtami"}, {"date": "2033-08-29", "key": "vinayaka_chavithi"}, {"date": "2033-09-23", "key": "mahalaya_amavasya"}, {"date": "2033-10-02", "key": "gandhi_jayanti"}, {"date": "2033-10-04", "key": "vijaya_dashami"}, {"date": "2033-10-23", "key": "deepavali"}, {"date": "2033-10-27", "key": "nagula_chavithi"}, {"date": "2033-11-06", "key": "karthika_pournami"}, {"date": "2033-12-02", "key": "vaikuntha_ekadashi"}, {"date": "2033-12-23", "key": "eid_ul_fitr"}, {"date": "2033-12-25", "key": "christmas_day"}], "2034": [{"date": "2034-01-15", "key": "sankranti"}, {"date": "2034-01-26", "key": "republic_day"}, {"date": "2034-01-26", "key": "ratha_saptami"}, {"date": "2034-02-18", "key": "maha_shivaratri"}, {"date": "2034-03-01", "key": "bakrid_eid_al_adha"}, {"date": "2034-03-05", "key": "holi"}, {"date": "2034-03-21", "key": "ugadi"}, {"date": "2034-03-28", "key": "rama_navami"}, {"date": "2034-04-07", "key": "good_friday"}, {"date": "2034-05-13", "key": "hanuman_jayanti"}, {"date": "2034-08-15", "key": "independence_day"}, {"date": "2034-08-25", "key": "varalakshmi"}, {"date": "2034-09-16", "key": "vinayaka_chavithi"}, {"date": "2034-10-02", "key": "gandhi_jayanti"}, {"date": "2034-10-12", "key": "mahalaya_amavasya"}, {"date": "2034-10-23", "key": "vijaya_dashami"}, {"date": "2034-11-11", "key": "deepavali"}, {"date": "2034-11-15", "key": "nagula_chavithi"}, {"date": "2034-12-12", "key": "eid_ul_fitr"}, {"date": "2034-12-25", "key": "christmas_day"}], "2035": [{"date": "2035-01-15", "key": "sankranti"}, {"date": "2035-01-26", "key": "republic_day"}, {"date": "2035-02-15", "key": "ratha_saptami"}, {"date": "2035-02-18", "key": "bakrid_eid_al_adha"}, {"date": "2035-03-08", "key": "maha_shivaratri"}, {"date": "2035-03-23", "key": "holi"}, {"date": "2035-03-23", "key": "good_friday"}, {"date": "2035-04-09", "key": "ugadi"}, {"date": "2035-04-16", "key": "rama_navami"}, {"date": "2035-06-01", "key": "hanuman_jayanti"}, {"date": "2035-08-15", "key": "independence_day"}, {"date": "2035-08-17", "key": "varalakshmi"}, {"date": "2035-08-26", "key": "janmashtami"}, {"date": "2035-09-05", "key": "vinayaka_chavithi"}, {"date": "2035-10-01", "key": "mahalaya_amavasya"}, {"date": "2035-10-02", "key": "gandhi_jayanti"}, {"date": "2035-10-12", "key": "vijaya_dashami"}, {"date": "2035-10-31", "key": "deepavali"}, {"date": "2035-11-04", "key": "nagula_chavithi"}, {"date": "2035-11-15", "key": "karthika_pournami"}, {"date": "2035-12-02", "key": "eid_ul_fitr"}, {"date": "2035-12-11", "key": "vaikuntha_ekadashi"}, {"date": "2035-12-25", "key": "christmas_day"}], "2036": [{"date": "2036-01-15", "key": "sankranti"}, {"date": "2036-01-26", "key": "republic_day"}, {"date": "2036-02-04", "key": "ratha_saptami"}, {"date": "2036-02-08", "key": "bakrid_eid_al_adha"}, {"date": "2036-02-26", "key": "maha_shivaratri"}, {"date": "2036-03-12", "key": "holi"}, {"date": "2036-03-28", "key": "ugadi"}, {"date": "2036-04-05", "key": "rama_navami"}, {"date": "2036-04-11", "key": "good_friday"}, {"date": "2036-05-21", "key": "hanuman_jayanti"}, {"date": "2036-08-15", "key": "independence_day"}, {"date": "2036-08-15", "key": "janmashtami"}, {"date": "2036-08-25", "key": "vinayaka_chavithi"}, {"date": "2036-09-20", "key": "mahalaya_amavasya"}, {"date": "2036-09-29", "key": "vijaya_dashami"}, {"date": "2036-10-02", "key": "gandhi_jayanti"}, {"date": "2036-10-19", "key": "deepavali"}, {"date": "2036-10-23", "key": "nagula_chavithi"}, {"date": "2036-11-20", "key": "eid_ul_fitr"}, {"date": "2036-11-29", "key": "vaikuntha_ekadashi"}, {"date": "2036-12-25", "key": "christmas_day"}], "2037": [{"date": "2037-01-15", "key": "sankranti"}, {"date": "2037-01-24", "key": "ratha_saptami"}, {"date": "2037-01-26", "key": "republic_day"}, {"date": "2037-01-27", "key": "bakrid_eid_al_adha"}, {"date": "2037-02-14", "key": "maha_shivaratri"}, {"date": "2037-03-18", "key": "ugadi"}, {"date": "2037-03-26", "key": "rama_navami"}, {"date": "2037-04-03", "key": "good_friday"}, {"date": "2037-05-09", "key": "hanuman_jayanti"}, {"date": "2037-08-15", "key": "independence_day"}, {"date": "2037-08-21", "key": "varalakshmi"}, {"date": "2037-09-03", "key": "janmashtami"}, {"date": "2037-09-13", "key": "vinayaka_chavithi"}, {"date": "2037-10-02", "key": "gandhi_jayanti"}, {"date": "2037-10-09", "key": "mahalaya_amavasya"}, {"date": "2037-10-18", "key": "vijaya_dashami"}, {"date": "2037-11-07", "key": "deepavali"}, {"date": "2037-11-09", "key": "eid_ul_fitr"}, {"date": "2037-11-11", "key": "nagula_chavithi"}, {"date": "2037-11-22", "key": "karthika_pournami"}, {"date": "2037-12-18", "key": "vaikuntha_ekadashi"}, {"date": "2037-12-25", "key": "christmas_day"}], "2038": [{"date": "2038-01-15", "key": "sankranti"}, {"date": "2038-01-16", "key": "bakrid_eid_al_adha"}, {"date": "2038-01-26", "key": "republic_day"}, {"date": "2038-02-11", "key": "ratha_saptami"}, {"date": "2038-03-04", "key": "maha_shivaratri"}, {"date": "2038-03-21", "key": "holi"}, {"date": "2038-04-05", "key": "ugadi"}, {"date": "2038-04-14", "key": "rama_navami"}, {"date": "2038-04-23", "key": "good_friday"}, {"date": "2038-05-28", "key": "hanuman_jayanti"}, {"date": "2038-08-13", "key": "varalakshmi"}, {"date": "2038-08-15", "key": "independence_day"}, {"date": "2038-08-23", "key": "janmashtami"}, {"date": "2038-09-28", "key": "mahalaya_amavasya"}, {"date": "2038-10-02", "key": "gandhi_jayanti"}, {"date": "2038-10-07", "key": "vijaya_dashami"}, {"date": "2038-10-28", "key": "deepavali"}, {"date": "2038-10-30", "key": "eid_ul_fitr"}, {"date": "2038-10-31", "key": "nagula_chavithi"}, {"date": "2038-11-11", "key": "karthika_pournami"}, {"date": "2038-12-07", "key": "vaikuntha_ekadashi"}, {"date": "2038-12-25", "key": "christmas_day"}], "2039": [{"date": "2039-01-06", "key": "bakrid_eid_al_adha"}, {"date": "2039-01-15", "key": "sankranti"}, {"date": "2039-01-26", "key": "republic_day"}, {"date": "2039-01-31", "key": "ratha_saptami"}, {"date": "2039-02-22", "key": "maha_shivaratri"}, {"date": "2039-03-10", "key": "holi"}, {"date": "2039-03-25", "key": "ugadi"}, {"date": "2039-04-03", "key": "rama_navami"}, {"date": "2039-04-08", "key": "good_friday"}, {"date": "2039-05-17", "key": "hanuman_jayanti"}, {"date": "2039-08-12", "key": "janmashtami"}, {"date": "2039-08-15", "key": "independence_day"}, {"date": "2039-08-23", "key": "vinayaka_chavithi"}, {"date": "2039-09-18", "key": "mahalaya_amavasya"}, {"date": "2039-10-02", "key": "gandhi_jayanti"}, {"date": "2039-10-19", "key": "eid_ul_fitr"}, {"date": "2039-10-26", "key": "vijaya_dashami"}, {"date": "2039-11-16", "key": "deepavali"}, {"date": "2039-11-19", "key": "nagula_chavithi"}, {"date": "2039-11-30", "key": "karthika_pournami"}, {"date": "2039-12-25", "key": "christmas_day"}, {"date": "2039-12-26", "key": "vaikuntha_ekadashi"}, {"date": "2039-12-26", "key": "bakrid_eid_al_adha"}], "2040": [{"date": "2040-01-15", "key": "sankranti"}, {"date": "2040-01-26", "key": "republic_day"}, {"date": "2040-02-19", "key": "ratha_saptami"}, {"date": "2040-03-12", "key": "maha_shivaratri"}, {"date": "2040-03-28", "key": "holi"}, {"date": "2040-03-30", "key": "good_friday"}, {"date": "2040-04-12", "key": "ugadi"}, {"date": "2040-04-21", "key": "rama_navami"}, {"date": "2040-06-04", "key": "hanuman_jayanti"}, {"date": "2040-08-15", "key": "independence_day"}, {"date": "2040-08-29", "key": "janmashtami"}, {"date": "2040-09-10", "key": "vinayaka_chavithi"}, {"date": "2040-10-02", "key": "gandhi_jayanti"}, {"date": "2040-10-06", "key": "mahalaya_amavasya"}, {"date": "2040-10-08", "key": "eid_ul_fitr"}, {"date": "2040-10-15", "key": "vijaya_dashami"}, {"date": "2040-11-04", "key": "deepavali"}, {"date": "2040-11-08", "key": "nagula_chavithi"}, {"date": "2040-11-18", "key": "karthika_pournami"}, {"date": "2040-12-14", "key": "vaikuntha_ekadashi"}, {"date": "2040-12-15", "key": "bakrid_eid_al_adha"}, {"date": "2040-12-25", "key": "christmas_day"}], "2041": [{"date": "2041-01-15", "key": "sankranti"}, {"date": "2041-01-26", "key": "republic_day"}, {"date": "2041-02-07", "key": "ratha_saptami"}, {"date": "2041-03-01", "key": "maha_shivaratri"}, {"date": "2041-03-17", "key": "holi"}, {"date": "2041-04-10", "key": "rama_navami"}, {"date": "2041-04-19", "key": "good_friday"}, {"date": "2041-05-25", "key": "hanuman_jayanti"}, {"date": "2041-08-09", "key": "varalakshmi"}, {"date": "2041-08-15", "key": "independence_day"}, {"date": "2041-08-19", "key": "janmashtami"}, {"date": "2041-08-31", "key": "vinayaka_chavithi"}, {"date": "2041-09-25", "key": "mahalaya_amavasya"}, {"date": "2041-09-27", "key": "eid_ul_fitr"}, {"date": "2041-10-02", "key": "gandhi_jayanti"}, {"date": "2041-10-05", "key": "vijaya_dashami"}, {"date": "2041-10-25", "key": "deepavali"}, {"date": "2041-10-29", "key": "nagula_chavithi"}, {"date": "2041-11-08", "key": "karthika_pournami"}, {"date": "2041-12-04", "key": "bakrid_eid_al_adha"}, {"date": "2041-12-25", "key": "christmas_day"}], "2042": [{"date": "2042-01-15", "key": "sankranti"}, {"date": "2042-01-26", "key": "republic_day"}, {"date": "2042-01-28", "key": "ratha_saptami"}, {"date": "2042-02-19", "key": "maha_shivaratri"}, {"date": "2042-03-06", "key": "holi"}, {"date": "2042-03-22", "key": "ugadi"}, {"date": "2042-03-30", "key": "rama_navami"}, {"date": "2042-04-04", "key": "good_friday"}, {"date": "2042-05-15", "key": "hanuman_jayanti"}, {"date": "2042-08-15", "key": "independence_day"}, {"date": "2042-08-29", "key": "varalakshmi"}, {"date": "2042-09-07", "key": "janmashtami"}, {"date": "2042-09-16", "key": "eid_ul_fitr"}, {"date": "2042-09-18", "key": "vinayaka_chavithi"}, {"date": "2042-10-02", "key": "gandhi_jayanti"}, {"date": "2042-10-14", "key": "mahalaya_amavasya"}, {"date": "2042-10-24", "key": "vijaya_dashami"}, {"date": "2042-11-12", "key": "deepavali"}, {"date": "2042-11-17", "key": "nagula_chavithi"}, {"date": "2042-11-23", "key": "bakrid_eid_al_adha"}, {"date": "2042-11-27", "key": "karthika_pournami"}, {"date": "2042-12-23", "key": "vaikuntha_ekadashi"}, {"date": "2042-12-25", "key": "christmas_day"}], "2043": [{"date": "2043-01-15", "key": "sankranti"}, {"date": "2043-01-26", "key": "republic_day"}, {"date": "2043-02-16", "key": "ratha_saptami"}, {"date": "2043-03-10", "key": "maha_shivaratri"}, {"date": "2043-03-25", "key": "holi"}, {"date": "2043-03-27", "key": "good_friday"}, {"date": "2043-04-10", "key": "ugadi"}, {"date": "2043-04-17", "key": "rama_navami"}, {"date": "2043-06-03", "key": "hanuman_jayanti"}, {"date": "2043-08-15", "key": "independence_day"}, {"date": "2043-09-06", "key": "eid_ul_fitr"}, {"date": "2043-09-07", "key": "vinayaka_chavithi"}, {"date": "2043-10-02", "key": "gandhi_jayanti"}, {"date": "2043-10-03", "key": "mahalaya_amavasya"}, {"date": "2043-10-13", "key": "vijaya_dashami"}, {"date": "2043-11-01", "key": "deepavali"}, {"date": "2043-11-06", "key": "nagula_chavithi"}, {"date": "2043-11-13", "key": "bakrid_eid_al_adha"}, {"date": "2043-12-12", "key": "vaikuntha_ekadashi"}, {"date": "2043-12-25", "key": "christmas_day"}], "2044": [{"date": "2044-01-15", "key": "sankranti"}, {"date": "2044-01-26", "key": "republic_day"}, {"date": "2044-02-06", "key": "ratha_saptami"}, {"date": "2044-02-27", "key": "maha_shivaratri"}, {"date": "2044-03-13", "key": "holi"}, {"date": "2044-03-30", "key": "ugadi"}, {"date": "2044-04-06", "key": "rama_navami"}, {"date": "2044-04-15", "key": "good_friday"}, {"date": "2044-05-22", "key": "hanuman_jayanti"}, {"date": "2044-08-05", "key": "varalakshmi"}, {"date": "2044-08-15", "key": "independence_day"}, {"date": "2044-08-16", "key": "janmashtami"}, {"date": "2044-08-25", "key": "eid_ul_fitr"}, {"date": "2044-08-26", "key": "vinayaka_chavithi"}, {"date": "2044-09-21", "key": "mahalaya_amavasya"}, {"date": "2044-10-01", "key": "vijaya_dashami"}, {"date": "2044-10-02", "key": "gandhi_jayanti"}, {"date": "2044-10-20", "key": "deepavali"}, {"date": "2044-10-25", "key": "nagula_chavithi"}, {"date": "2044-11-01", "key": "bakrid_eid_al_adha"}, {"date": "2044-11-05", "key": "karthika_pournami"}, {"date": "2044-12-01", "key": "vaikuntha_ekadashi"}, {"date": "2044-12-25", "key": "christmas_day"}], "2045": [{"date": "2045-01-15", "key": "sankranti"}, {"date": "2045-01-25", "key": "ratha_saptami"}, {"date": "2045-01-26", "key": "republic_day"}, {"date": "2045-02-15", "key": "maha_shivaratri"}, {"date": "2045-03-03", "key": "holi"}, {"date": "2045-03-19", "key": "ugadi"}, {"date": "2045-03-27", "key": "rama_navami"}, {"date": "2045-04-07", "key": "good_friday"}, {"date": "2045-05-11", "key": "hanuman_jayanti"}, {"date": "2045-08-14", "key": "eid_ul_fitr"}, {"date": "2045-08-15", "key": "independence_day"}, {"date": "2045-08-25", "key": "varalakshmi"}, {"date": "2045-09-04", "key": "janmashtami"}, {"date": "2045-09-14", "key": "vinayaka_chavithi"}, {"date": "2045-10-02", "key": "gandhi_jayanti"}, {"date": "2045-10-10", "key": "mahalaya_amavasya"}, {"date": "2045-10-20", "key": "vijaya_dashami"}, {"date": "2045-10-21", "key": "bakrid_eid_al_adha"}, {"date": "2045-11-08", "key": "deepavali"}, {"date": "2045-11-12", "key": "nagula_chavithi"}, {"date": "2045-11-24", "key": "karthika_pournami"}, {"date": "2045-12-20", "key": "vaikuntha_ekadashi"}, {"date": "2045-12-25", "key": "christmas_day"}], "2046": [{"date": "2046-01-15", "key": "sankranti"}, {"date": "2046-01-26", "key": "republic_day"}, {"date": "2046-02-13", "key": "ratha_saptami"}, {"date": "2046-03-06", "key": "maha_shivaratri"}, {"date": "2046-03-22", "key": "holi"}, {"date": "2046-03-23", "key": "good_friday"}, {"date": "2046-04-07", "key": "ugadi"}, {"date": "2046-04-15", "key": "rama_navami"}, {"date": "2046-05-30", "key": "hanuman_jayanti"}, {"date": "2046-08-04", "key": "eid_ul_fitr"}, {"date": "2046-08-15", "key": "independence_day"}, {"date": "2046-08-25", "key": "janmashtami"}, {"date": "2046-09-04", "key": "vinayaka_chavithi"}, {"date": "2046-09-30", "key": "mahalaya_amavasya"}, {"date": "2046-10-02", "key": "gandhi_jayanti"}, {"date": "2046-10-09", "key": "vijaya_dashami"}, {"date": "2046-10-11", "key": "bakrid_eid_al_adha"}, {"date": "2046-10-29", "key": "deepavali"}, {"date": "2046-11-13", "key": "karthika_pournami"}, {"date": "2046-12-09", "key": "vaikuntha_ekadashi"}, {"date": "2046-12-25", "key": "christmas_day"}], "2047": [{"date": "2047-01-15", "key": "sankranti"}, {"date": "2047-01-26", "key": "republic_day"}, {"date": "2047-02-02", "key": "ratha_saptami"}, {"date": "2047-02-23", "key": "maha_shivaratri"}, {"date": "2047-03-12", "key": "holi"}, {"date": "2047-03-27", "key": "ugadi"}, {"date": "2047-04-05", "key": "rama_navami"}, {"date": "2047-04-12", "key": "good_friday"}, {"date": "2047-05-19", "key": "hanuman_jayanti"}, {"date": "2047-07-24", "key": "eid_ul_fitr"}, {"date": "2047-08-02", "key": "varalakshmi"}, {"date": "2047-08-14", "key": "janmashtami"}, {"date": "2047-08-15", "key": "independence_day"}, {"date": "2047-09-19", "key": "mahalaya_amavasya"}, {"date": "2047-09-28", "key": "vijaya_dashami"}, {"date": "2047-09-30", "key": "bakrid_eid_al_adha"}, {"date": "2047-10-02", "key": "gandhi_jayanti"}, {"date": "2047-10-19", "key": "deepavali"}, {"date": "2047-10-22", "key": "nagula_chavithi"}, {"date": "2047-11-02", "key": "karthika_pournami"}, {"date": "2047-11-28", "key": "vaikuntha_ekadashi"}, {"date": "2047-12-25", "key": "christmas_day"}], "2048": [{"date": "2048-01-15", "key": "sankranti"}, {"date": "2048-01-22", "key": "ratha_saptami"}, {"date": "2048-01-26", "key": "republic_day"}, {"date": "2048-02-13", "key": "maha_shivaratri"}, {"date": "2048-02-29", "key": "holi"}, {"date": "2048-04-03", "key": "good_friday"}, {"date": "2048-04-14", "key": "ugadi"}, {"date": "2048-04-22", "key": "rama_navami"}, {"date": "2048-06-06", "key": "hanuman_jayanti"}, {"date": "2048-07-12", "key": "eid_ul_fitr"}, {"date": "2048-08-15", "key": "independence_day"}, {"date": "2048-08-21", "key": "varalakshmi"}, {"date": "2048-08-31", "key": "janmashtami"}, {"date": "2048-09-12", "key": "vinayaka_chavithi"}, {"date": "2048-09-18", "key": "bakrid_eid_al_adha"}, {"date": "2048-10-02", "key": "gandhi_jayanti"}, {"date": "2048-10-07", "key": "mahalaya_amavasya"}, {"date": "2048-10-16", "key": "vijaya_dashami"}, {"date": "2048-11-06", "key": "deepavali"}, {"date": "2048-11-09", "key": "nagula_chavithi"}, {"date": "2048-11-20", "key": "karthika_pournami"}, {"date": "2048-12-15", "key": "vaikuntha_ekadashi"}, {"date": "2048-12-25", "key": "christmas_day"}], "2049": [{"date": "2049-01-15", "key": "sankranti"}, {"date": "2049-01-26", "key": "republic_day"}, {"date": "2049-02-09", "key": "ratha_saptami"}, {"date": "2049-03-03", "key": "maha_shivaratri"}, {"date": "2049-03-19", "key": "holi"}, {"date": "2049-04-03", "key": "ugadi"}, {"date": "2049-04-11", "key": "rama_navami"}, {"date": "2049-04-16", "key": "good_friday"}, {"date": "2049-05-26", "key": "hanuman_jayanti"}, {"date": "2049-07-02", "key": "eid_ul_fitr"}, {"date": "2049-08-13", "key": "varalakshmi"}, {"date": "2049-08-15", "key": "independence_day"}, {"date": "2049-08-20", "key": "janmashtami"}, {"date": "2049-09-01", "key": "vinayaka_chavithi"}, {"date": "2049-09-08", "key": "bakrid_eid_al_adha"}, {"date": "2049-09-27", "key": "mahalaya_amavasya"}, {"date": "2049-10-02", "key": "gandhi_jayanti"}, {"date": "2049-10-06", "key": "vijaya_dashami"}, {"date": "2049-10-26", "key": "deepavali"}, {"date": "2049-10-30", "key": "nagula_chavithi"}, {"date": "2049-11-09", "key": "karthika_pournami"}, {"date": "2049-12-05", "key": "vaikuntha_ekadashi"}, {"date": "2049-12-25", "key": "christmas_day"}], "2050": [{"date": "2050-01-15", "key": "sankranti"}, {"date": "2050-01-26", "key": "republic_day"}, {"date": "2050-01-29", "key": "ratha_saptami"}, {"date": "2050-02-20", "key": "maha_shivaratri"}, {"date": "2050-03-08", "key": "holi"}, {"date": "2050-03-23", "key": "ugadi"}, {"date": "2050-03-31", "key": "rama_navami"}, {"date": "2050-04-08", "key": "good_friday"}, {"date": "2050-05-16", "key": "hanuman_jayanti"}, {"date": "2050-06-21", "key": "eid_ul_fitr"}, {"date": "2050-08-10", "key": "janmashtami"}, {"date": "2050-08-15", "key": "independence_day"}, {"date": "2050-08-28", "key": "bakrid_eid_al_adha"}, {"date": "2050-09-20", "key": "vinayaka_chavithi"}, {"date": "2050-10-02", "key": "gandhi_jayanti"}, {"date": "2050-10-15", "key": "mahalaya_amavasya"}, {"date": "2050-10-25", "key": "vijaya_dashami"}, {"date": "2050-11-14", "key": "deepavali"}, {"date": "2050-11-18", "key": "nagula_chavithi"}, {"date": "2050-11-28", "key": "karthika_pournami"}, {"date": "2050-12-24", "key": "vaikuntha_ekadashi"}, {"date": "2050-12-25", "key": "christmas_day"}], "2051": [{"date": "2051-01-15", "key": "sankranti"}, {"date": "2051-01-26", "key": "republic_day"}, {"date": "2051-02-17", "key": "ratha_saptami"}, {"date": "2051-03-11", "key": "maha_shivaratri"}, {"date": "2051-03-27", "key": "holi"}, {"date": "2051-03-31", "key": "good_friday"}, {"date": "2051-04-19", "key": "rama_navami"}, {"date": "2051-06-04", "key": "hanuman_jayanti"}, {"date": "2051-06-11", "key": "eid_ul_fitr"}, {"date": "2051-08-15", "key": "independence_day"}, {"date": "2051-08-18", "key": "varalakshmi"}, {"date": "2051-08-18", "key": "bakrid_eid_al_adha"}, {"date": "2051-08-29", "key": "janmashtami"}, {"date": "2051-09-09", "key": "vinayaka_chavithi"}, {"date": "2051-10-02", "key": "gandhi_jayanti"}, {"date": "2051-10-04", "key": "mahalaya_amavasya"}, {"date": "2051-10-15", "key": "vijaya_dashami"}, {"date": "2051-11-03", "key": "deepavali"}, {"date": "2051-11-07", "key": "nagula_chavithi"}, {"date": "2051-11-18", "key": "karthika_pournami"}, {"date": "2051-12-14", "key": "vaikuntha_ekadashi"}, {"date": "2051-12-25", "key": "christmas_day"}], "2052": [{"date": "2052-01-16", "key": "sankranti"}, {"date": "2052-01-26", "key": "republic_day"}, {"date": "2052-02-07", "key": "ratha_saptami"}, {"date": "2052-02-29", "key": "maha_shivaratri"}, {"date": "2052-03-15", "key": "holi"}, {"date": "2052-03-31", "key": "ugadi"}, {"date": "2052-04-07", "key": "rama_navami"}, {"date": "2052-04-19", "key": "good_friday"}, {"date": "2052-05-24", "key": "hanuman_jayanti"}, {"date": "2052-05-30", "key": "eid_ul_fitr"}, {"date": "2052-08-06", "key": "bakrid_eid_al_adha"}, {"date": "2052-08-09", "key": "varalakshmi"}, {"date": "2052-08-15", "key": "independence_day"}, {"date": "2052-08-18", "key": "janmashtami"}, {"date": "2052-08-28", "key": "vinayaka_chavithi"}, {"date": "2052-09-22", "key": "mahalaya_amavasya"}, {"date": "2052-10-02", "key": "gandhi_jayanti"}, {"date": "2052-10-03", "key": "vijaya_dashami"}, {"date": "2052-10-22", "key": "deepavali"}, {"date": "2052-10-26", "key": "nagula_chavithi"}, {"date": "2052-11-06", "key": "karthika_pournami"}, {"date": "2052-12-02", "key": "vaikuntha_ekadashi"}, {"date": "2052-12-25", "key": "christmas_day"}], "2053": [{"date": "2053-01-15", "key": "sankranti"}, {"date": "2053-01-26", "key": "republic_day"}, {"date": "2053-01-27", "key": "ratha_saptami"}, {"date": "2053-02-17", "key": "maha_shivaratri"}, {"date": "2053-03-04", "key": "holi"}, {"date": "2053-03-21", "key": "ugadi"}, {"date": "2053-03-28", "key": "rama_navami"}, {"date": "2053-04-04", "key": "good_friday"}, {"date": "2053-05-13", "key": "hanuman_jayanti"}, {"date": "2053-05-19", "key": "eid_ul_fitr"}, {"date": "2053-07-26", "key": "bakrid_eid_al_adha"}, {"date": "2053-08-15", "key": "independence_day"}, {"date": "2053-08-29", "key": "varalakshmi"}, {"date": "2053-09-06", "key": "janmashtami"}, {"date": "2053-09-16", "key": "vinayaka_chavithi"}, {"date": "2053-10-02", "key": "gandhi_jayanti"}, {"date": "2053-10-11", "key": "mahalaya_amavasya"}, {"date": "2053-10-22", "key": "vijaya_dashami"}, {"date": "2053-11-10", "key": "deepavali"}, {"date": "2053-11-14", "key": "nagula_chavithi"}, {"date": "2053-12-21", "key": "vaikuntha_ekadashi"}, {"date": "2053-12-25", "key": "christmas_day"}], "2054": [{"date": "2054-01-15", "key": "sankranti"}, {"date": "2054-01-26", "key": "republic_day"}, {"date": "2054-02-15", "key": "ratha_saptami"}, {"date": "2054-03-08", "key": "maha_shivaratri"}, {"date": "2054-03-23", "key": "holi"}, {"date": "2054-03-27", "key": "good_friday"}, {"date": "2054-04-09", "key": "ugadi"}, {"date": "2054-04-16", "key": "rama_navami"}, {"date": "2054-05-09", "key": "eid_ul_fitr"}, {"date": "2054-06-01", "key": "hanuman_jayanti"}, {"date": "2054-07-16", "key": "bakrid_eid_al_adha"}, {"date": "2054-08-14", "key": "varalakshmi"}, {"date": "2054-08-15", "key": "independence_day"}, {"date": "2054-08-26", "key": "janmashtami"}, {"date": "2054-09-05", "key": "vinayaka_chavithi"}, {"date": "2054-10-01", "key": "mahalaya_amavasya"}, {"date": "2054-10-02", "key": "gandhi_jayanti"}, {"date": "2054-10-11", "key": "vijaya_dashami"}, {"date": "2054-10-30", "key": "deepavali"}, {"date": "2054-11-03", "key": "nagula_chavithi"}, {"date": "2054-11-15", "key": "karthika_pournami"}, {"date": "2054-12-11", "key": "vaikuntha_ekadashi"}, {"date": "2054-12-25", "key": "christmas_day"}], "2055": [{"date": "2055-01-15", "key": "sankranti"}, {"date": "2055-01-26", "key": "republic_day"}, {"date": "2055-02-04", "key": "ratha_saptami"}, {"date": "2055-02-25", "key": "maha_shivaratri"}, {"date": "2055-03-13", "key": "holi"}, {"date": "2055-03-29", "key": "ugadi"}, {"date": "2055-04-06", "key": "rama_navami"}, {"date": "2055-04-16", "key": "good_friday"}, {"date": "2055-04-28", "key": "eid_ul_fitr"}, {"date": "2055-05-21", "key": "hanuman_jayanti"}, {"date": "2055-07-05", "key": "bakrid_eid_al_adha"}, {"date": "2055-08-06", "key": "varalakshmi"}, {"date": "2055-08-15", "key": "independence_day"}, {"date": "2055-08-16", "key": "janmashtami"}, {"date": "2055-08-26", "key": "vinayaka_chavithi"}, {"date": "2055-09-21", "key": "mahalaya_amavasya"}, {"date": "2055-09-30", "key": "vijaya_dashami"}, {"date": "2055-10-02", "key": "gandhi_jayanti"}, {"date": "2055-10-20", "key": "deepavali"}, {"date": "2055-10-23", "key": "nagula_chavithi"}, {"date": "2055-11-04", "key": "karthika_pournami"}, {"date": "2055-11-29", "key": "vaikuntha_ekadashi"}, {"date": "2055-12-25", "key": "christmas_day"}], "2056": [{"date": "2056-01-16", "key": "sankranti"}, {"date": "2056-01-24", "key": "ratha_saptami"}, {"date": "2056-01-26", "key": "republic_day"}, {"date": "2056-02-14", "key": "maha_shivaratri"}, {"date": "2056-03-17", "key": "ugadi"}, {"date": "2056-03-25", "key": "rama_navami"}, {"date": "2056-03-31", "key": "good_friday"}, {"date": "2056-04-16", "key": "eid_ul_fitr"}, {"date": "2056-06-07", "key": "hanuman_jayanti"}, {"date": "2056-06-23", "key": "bakrid_eid_al_adha"}, {"date": "2056-08-15", "key": "independence_day"}, {"date": "2056-08-25", "key": "varalakshmi"}, {"date": "2056-09-02", "key": "janmashtami"}, {"date": "2056-09-13", "key": "vinayaka_chavithi"}, {"date": "2056-10-02", "key": "gandhi_jayanti"}, {"date": "2056-10-09", "key": "mahalaya_amavasya"}, {"date": "2056-10-18", "key": "vijaya_dashami"}, {"date": "2056-11-07", "key": "deepavali"}, {"date": "2056-11-22", "key": "karthika_pournami"}, {"date": "2056-12-17", "key": "vaikuntha_ekadashi"}, {"date": "2056-12-25", "key": "christmas_day"}], "2057": [{"date": "2057-01-15", "key": "sankranti"}, {"date": "2057-01-26", "key": "republic_day"}, {"date": "2057-02-10", "key": "ratha_saptami"}, {"date": "2057-03-04", "key": "maha_shivaratri"}, {"date": "2057-04-05", "key": "ugadi"}, {"date": "2057-04-06", "key": "eid_ul_fitr"}, {"date": "2057-04-13", "key": "rama_navami"}, {"date": "2057-04-20", "key": "good_friday"}, {"date": "2057-05-27", "key": "hanuman_jayanti"}, {"date": "2057-06-13", "key": "bakrid_eid_al_adha"}, {"date": "2057-08-15", "key": "independence_day"}, {"date": "2057-08-22", "key": "janmashtami"}, {"date": "2057-09-03", "key": "vinayaka_chavithi"}, {"date": "2057-09-28", "key": "mahalaya_amavasya"}, {"date": "2057-10-02", "key": "gandhi_jayanti"}, {"date": "2057-10-07", "key": "vijaya_dashami"}, {"date": "2057-10-28", "key": "deepavali"}, {"date": "2057-10-31", "key": "nagula_chavithi"}, {"date": "2057-11-11", "key": "karthika_pournami"}, {"date": "2057-12-06", "key": "vaikuntha_ekadashi"}, {"date": "2057-12-25", "key": "christmas_day"}], "2058": [{"date": "2058-01-15", "key": "sankranti"}, {"date": "2058-01-26", "key": "republic_day"}, {"date": "2058-01-30", "key": "ratha_saptami"}, {"date": "2058-02-22", "key": "maha_shivaratri"}, {"date": "2058-03-10", "key": "holi"}, {"date": "2058-03-25", "key": "ugadi"}, {"date": "2058-03-26", "key": "eid_ul_fitr"}, {"date": "2058-04-02", "key": "rama_navami"}, {"date": "2058-04-12", "key": "good_friday"}, {"date": "2058-05-17", "key": "hanuman_jayanti"}, {"date": "2058-06-02", "key": "bakrid_eid_al_adha"}, {"date": "2058-08-02", "key": "varalakshmi"}, {"date": "2058-08-11", "key": "janmashtami"}, {"date": "2058-08-15", "key": "independence_day"}, {"date": "2058-08-23", "key": "vinayaka_chavithi"}, {"date": "2058-09-17", "key": "mahalaya_amavasya"}, {"date": "2058-09-27", "key": "vijaya_dashami"}, {"date": "2058-10-02", "key": "gandhi_jayanti"}, {"date": "2058-11-16", "key": "deepavali"}, {"date": "2058-11-19", "key": "nagula_chavithi"}, {"date": "2058-11-30", "key": "karthika_pournami"}, {"date": "2058-12-25", "key": "vaikuntha_ekadashi"}, {"date": "2058-12-25", "key": "christmas_day"}], "2059": [{"date": "2059-01-15", "key": "sankranti"}, {"date": "2059-01-26", "key": "republic_day"}, {"date": "2059-02-18", "key": "ratha_saptami"}, {"date": "2059-03-13", "key": "maha_shivaratri"}, {"date": "2059-03-15", "key": "eid_ul_fitr"}, {"date": "2059-03-28", "key": "good_friday"}, {"date": "2059-03-29", "key": "holi"}, {"date": "2059-04-13", "key": "ugadi"}, {"date": "2059-04-21", "key": "rama_navami"}, {"date": "2059-05-22", "key": "bakrid_eid_al_adha"}, {"date": "2059-06-05", "key": "hanuman_jayanti"}, {"date": "2059-08-15", "key": "independence_day"}, {"date": "2059-08-22", "key": "varalakshmi"}, {"date": "2059-08-30", "key": "janmashtami"}, {"date": "2059-09-11", "key": "vinayaka_chavithi"}, {"date": "2059-10-02", "key": "gandhi_jayanti"}, {"date": "2059-10-06", "key": "mahalaya_amavasya"}, {"date": "2059-10-16", "key": "vijaya_dashami"}, {"date": "2059-11-05", "key": "deepavali"}, {"date": "2059-11-09", "key": "nagula_chavithi"}, {"date": "2059-11-19", "key": "karthika_pournami"}, {"date": "2059-12-15", "key": "vaikuntha_ekadashi"}, {"date": "2059-12-25", "key": "christmas_day"}], "2060": [{"date": "2060-01-16", "key": "sankranti"}, {"date": "2060-01-26", "key": "republic_day"}, {"date": "2060-02-08", "key": "ratha_saptami"}, {"date": "2060-03-01", "key": "maha_shivaratri"}, {"date": "2060-03-04", "key": "eid_ul_fitr"}, {"date": "2060-03-17", "key": "holi"}, {"date": "2060-04-09", "key": "rama_navami"}, {"date": "2060-04-16", "key": "good_friday"}, {"date": "2060-05-11", "key": "bakrid_eid_al_adha"}, {"date": "2060-05-25", "key": "hanuman_jayanti"}, {"date": "2060-08-15", "key": "independence_day"}, {"date": "2060-08-19", "key": "janmashtami"}, {"date": "2060-08-30", "key": "vinayaka_chavithi"}, {"date": "2060-09-24", "key": "mahalaya_amavasya"}, {"date": "2060-10-02", "key": "gandhi_jayanti"}, {"date": "2060-10-05", "key": "vijaya_dashami"}, {"date": "2060-10-24", "key": "deepavali"}, {"date": "2060-10-28", "key": "nagula_chavithi"}, {"date": "2060-11-08", "key": "karthika_pournami"}, {"date": "2060-12-04", "key": "vaikuntha_ekadashi"}, {"date": "2060-12-25", "key": "christmas_day"}], "2061": [{"date": "2061-01-15", "key": "sankranti"}, {"date": "2061-01-26", "key": "republic_day"}, {"date": "2061-01-28", "key": "ratha_saptami"}, {"date": "2061-02-19", "key": "maha_shivaratri"}, {"date": "2061-02-21", "key": "eid_ul_fitr"}, {"date": "2061-03-06", "key": "holi"}, {"date": "2061-03-22", "key": "ugadi"}, {"date": "2061-03-29", "key": "rama_navami"}, {"date": "2061-04-08", "key": "good_friday"}, {"date": "2061-04-30", "key": "bakrid_eid_al_adha"}, {"date": "2061-05-15", "key": "hanuman_jayanti"}, {"date": "2061-08-15", "key": "independence_day"}, {"date": "2061-08-26", "key": "varalakshmi"}, {"date": "2061-09-07", "key": "janmashtami"}, {"date": "2061-09-17", "key": "vinayaka_chavithi"}, {"date": "2061-10-02", "key": "gandhi_jayanti"}, {"date": "2061-10-13", "key": "mahalaya_amavasya"}, {"date": "2061-10-24", "key": "vijaya_dashami"}, {"date": "2061-11-12", "key": "deepavali"}, {"date": "2061-11-16", "key": "nagula_chavithi"}, {"date": "2061-11-27", "key": "karthika_pournami"}, {"date": "2061-12-23", "key": "vaikuntha_ekadashi"}, {"date": "2061-12-25", "key": "christmas_day"}], "2062": [{"date": "2062-01-15", "key": "sankranti"}, {"date": "2062-01-26", "key": "republic_day"}, {"date": "2062-02-11", "key": "eid_ul_fitr"}, {"date": "2062-02-16", "key": "ratha_saptami"}, {"date": "2062-03-10", "key": "maha_shivaratri"}, {"date": "2062-03-24", "key": "good_friday"}, {"date": "2062-03-25", "key": "holi"}, {"date": "2062-04-10", "key": "ugadi"}, {"date": "2062-04-17", "key": "rama_navami"}, {"date": "2062-04-20", "key": "bakrid_eid_al_adha"}, {"date": "2062-06-02", "key": "hanuman_jayanti"}, {"date": "2062-08-15", "key": "independence_day"}, {"date": "2062-08-18", "key": "varalakshmi"}, {"date": "2062-08-28", "key": "janmashtami"}, {"date": "2062-09-07", "key": "vinayaka_chavithi"}, {"date": "2062-10-02", "key": "gandhi_jayanti"}, {"date": "2062-10-02", "key": "mahalaya_amavasya"}, {"date": "2062-10-13", "key": "vijaya_dashami"}, {"date": "2062-11-01", "key": "deepavali"}, {"date": "2062-11-05", "key": "nagula_chavithi"}, {"date": "2062-11-16", "key": "karthika_pournami"}, {"date": "2062-12-12", "key": "vaikuntha_ekadashi"}, {"date": "2062-12-25", "key": "christmas_day"}], "2063": [{"date": "2063-01-15", "key": "sankranti"}, {"date": "2063-01-26", "key": "republic_day"}, {"date": "2063-01-31", "key": "eid_ul_fitr"}, {"date": "2063-02-06", "key": "ratha_saptami"}, {"date": "2063-02-27", "key": "maha_shivaratri"}, {"date": "2063-03-14", "key": "holi"}, {"date": "2063-03-31", "key": "ugadi"}, {"date": "2063-04-07", "key": "rama_navami"}, {"date": "2063-04-09", "key": "bakrid_eid_al_adha"}, {"date": "2063-04-13", "key": "good_friday"}, {"date": "2063-05-23", "key": "hanuman_jayanti"}, {"date": "2063-08-15", "key": "independence_day"}, {"date": "2063-08-17", "key": "janmashtami"}, {"date": "2063-08-27", "key": "vinayaka_chavithi"}, {"date": "2063-09-22", "key": "mahalaya_amavasya"}, {"date": "2063-10-02", "key": "gandhi_jayanti"}, {"date": "2063-10-02", "key": "vijaya_dashami"}, {"date": "2063-10-21", "key": "deepavali"}, {"date": "2063-10-25", "key": "nagula_chavithi"}, {"date": "2063-11-06", "key": "karthika_pournami"}, {"date": "2063-12-01", "key": "vaikuntha_ekadashi"}, {"date": "2063-12-25", "key": "christmas_day"}], "2064": [{"date": "2064-01-16", "key": "sankranti"}, {"date": "2064-01-20", "key": "eid_ul_fitr"}, {"date": "2064-01-26", "key": "republic_day"}, {"date": "2064-01-26", "key": "ratha_saptami"}, {"date": "2064-02-16", "key": "maha_shivaratri"}, {"date": "2064-03-03", "key": "holi"}, {"date": "2064-03-19", "key": "ugadi"}, {"date": "2064-03-27", "key": "rama_navami"}, {"date": "2064-03-28", "key": "bakrid_eid_al_adha"}, {"date": "2064-04-04", "key": "good_friday"}, {"date": "2064-05-10", "key": "hanuman_jayanti"}, {"date": "2064-08-15", "key": "independence_day"}, {"date": "2064-08-22", "key": "varalakshmi"}, {"date": "2064-09-04", "key": "janmashtami"}, {"date": "2064-09-14", "key": "vinayaka_chavithi"}, {"date": "2064-10-02", "key": "gandhi_jayanti"}, {"date": "2064-10-10", "key": "mahalaya_amavasya"}, {"date": "2064-10-19", "key": "vijaya_dashami"}, {"date": "2064-11-08", "key": "deepavali"}, {"date": "2064-11-12", "key": "nagula_chavithi"}, {"date": "2064-11-24", "key": "karthika_pournami"}, {"date": "2064-12-19", "key": "vaikuntha_ekadashi"}, {"date": "2064-12-25", "key": "christmas_day"}], "2065": [{"date": "2065-01-09", "key": "eid_ul_fitr"}, {"date": "2065-01-15", "key": "sankranti"}, {"date": "2065-01-26", "key": "republic_day"}, {"date": "2065-02-12", "key": "ratha_saptami"}, {"date": "2065-03-06", "key": "maha_shivaratri"}, {"date": "2065-03-18", "key": "bakrid_eid_al_adha"}, {"date": "2065-03-22", "key": "holi"}, {"date": "2065-03-27", "key": "good_friday"}, {"date": "2065-04-06", "key": "ugadi"}, {"date": "2065-04-15", "key": "rama_navami"}, {"date": "2065-05-29", "key": "hanuman_jayanti"}, {"date": "2065-08-14", "key": "varalakshmi"}, {"date": "2065-08-15", "key": "independence_day"}, {"date": "2065-08-24", "key": "janmashtami"}, {"date": "2065-09-04", "key": "vinayaka_chavithi"}, {"date": "2065-09-30", "key": "mahalaya_amavasya"}, {"date": "2065-10-02", "key": "gandhi_jayanti"}, {"date": "2065-10-09", "key": "vijaya_dashami"}, {"date": "2065-10-29", "key": "deepavali"}, {"date": "2065-11-12", "key": "karthika_pournami"}, {"date": "2065-12-08", "key": "vaikuntha_ekadashi"}, {"date": "2065-12-25", "key": "christmas_day"}, {"date": "2065-12-29", "key": "eid_ul_fitr"}], "2066": [{"date": "2066-01-15", "key": "sankranti"}, {"date": "2066-01-26", "key": "republic_day"}, {"date": "2066-02-01", "key": "ratha_saptami"}, {"date": "2066-02-23", "key": "maha_shivaratri"}, {"date": "2066-03-07", "key": "bakrid_eid_al_adha"}, {"date": "2066-03-11", "key": "holi"}, {"date": "2066-03-26", "key": "ugadi"}, {"date": "2066-04-04", "key": "rama_navami"}, {"date": "2066-04-09", "key": "good_friday"}, {"date": "2066-05-18", "key": "hanuman_jayanti"}, {"date": "2066-08-13", "key": "janmashtami"}, {"date": "2066-08-15", "key": "independence_day"}, {"date": "2066-08-25", "key": "vinayaka_chavithi"}, {"date": "2066-09-19", "key": "mahalaya_amavasya"}, {"date": "2066-09-28", "key": "vijaya_dashami"}, {"date": "2066-10-02", "key": "gandhi_jayanti"}, {"date": "2066-10-19", "key": "deepavali"}, {"date": "2066-10-22", "key": "nagula_chavithi"}, {"date": "2066-11-02", "key": "karthika_pournami"}, {"date": "2066-11-27", "key": "vaikuntha_ekadashi"}, {"date": "2066-12-18", "key": "eid_ul_fitr"}, {"date": "2066-12-25", "key": "christmas_day"}], "2067": [{"date": "2067-01-15", "key": "sankranti"}, {"date": "2067-01-21", "key": "ratha_saptami"}, {"date": "2067-01-26", "key": "republic_day"}, {"date": "2067-02-13", "key": "maha_shivaratri"}, {"date": "2067-02-24", "key": "bakrid_eid_al_adha"}, {"date": "2067-03-01", "key": "holi"}, {"date": "2067-04-01", "key": "good_friday"}, {"date": "2067-04-14", "key": "ugadi"}, {"date": "2067-04-23", "key": "rama_navami"}, {"date": "2067-06-06", "key": "hanuman_jayanti"}, {"date": "2067-08-15", "key": "independence_day"}, {"date": "2067-09-01", "key": "janmashtami"}, {"date": "2067-09-12", "key": "vinayaka_chavithi"}, {"date": "2067-10-02", "key": "gandhi_jayanti"}, {"date": "2067-10-08", "key": "mahalaya_amavasya"}, {"date": "2067-11-06", "key": "deepavali"}, {"date": "2067-11-10", "key": "nagula_chavithi"}, {"date": "2067-12-08", "key": "eid_ul_fitr"}, {"date": "2067-12-16", "key": "vaikuntha_ekadashi"}, {"date": "2067-12-25", "key": "christmas_day"}], "2068": [{"date": "2068-01-16", "key": "sankranti"}, {"date": "2068-01-26", "key": "republic_day"}, {"date": "2068-02-09", "key": "ratha_saptami"}, {"date": "2068-02-14", "key": "bakrid_eid_al_adha"}, {"date": "2068-03-03", "key": "maha_shivaratri"}, {"date": "2068-03-18", "key": "holi"}, {"date": "2068-04-03", "key": "ugadi"}, {"date": "2068-04-11", "key": "rama_navami"}, {"date": "2068-04-20", "key": "good_friday"}, {"date": "2068-05-26", "key": "hanuman_jayanti"}, {"date": "2068-08-10", "key": "varalakshmi"}, {"date": "2068-08-15", "key": "independence_day"}, {"date": "2068-08-20", "key": "janmashtami"}, {"date": "2068-09-01", "key": "vinayaka_chavithi"}, {"date": "2068-09-26", "key": "mahalaya_amavasya"}, {"date": "2068-10-02", "key": "gandhi_jayanti"}, {"date": "2068-10-06", "key": "vijaya_dashami"}, {"date": "2068-10-26", "key": "deepavali"}, {"date": "2068-10-30", "key": "nagula_chavithi"}, {"date": "2068-11-09", "key": "karthika_pournami"}, {"date": "2068-11-26", "key": "eid_ul_fitr"}, {"date": "2068-12-05", "key": "vaikuntha_ekadashi"}, {"date": "2068-12-25", "key": "christmas_day"}], "2069": [{"date": "2069-01-15", "key": "sankranti"}, {"date": "2069-01-26", "key": "republic_day"}, {"date": "2069-01-29", "key": "ratha_saptami"}, {"date": "2069-02-02", "key": "bakrid_eid_al_adha"}, {"date": "2069-02-20", "key": "maha_shivaratri"}, {"date": "2069-03-07", "key": "holi"}, {"date": "2069-03-31", "key": "rama_navami"}, {"date": "2069-04-12", "key": "good_friday"}, {"date": "2069-05-16", "key": "hanuman_jayanti"}, {"date": "2069-08-15", "key": "independence_day"}, {"date": "2069-08-30", "key": "varalakshmi"}, {"date": "2069-09-08", "key": "janmashtami"}, {"date": "2069-09-19", "key": "vinayaka_chavithi"}, {"date": "2069-10-02", "key": "gandhi_jayanti"}, {"date": "2069-10-15", "key": "mahalaya_amavasya"}, {"date": "2069-10-25", "key": "vijaya_dashami"}, {"date": "2069-11-13", "key": "deepavali"}, {"date": "2069-11-16", "key": "eid_ul_fitr"}, {"date": "2069-11-18", "key": "nagula_chavithi"}, {"date": "2069-11-28", "key": "karthika_pournami"}, {"date": "2069-12-24", "key": "vaikuntha_ekadashi"}, {"date": "2069-12-25", "key": "christmas_day"}], "2070": [{"date": "2070-01-15", "key": "sankranti"}, {"date": "2070-01-23", "key": "bakrid_eid_al_adha"}, {"date": "2070-01-26", "key": "republic_day"}, {"date": "2070-02-17", "key": "ratha_saptami"}, {"date": "2070-03-11", "key": "maha_shivaratri"}, {"date": "2070-03-26", "key": "holi"}, {"date": "2070-03-28", "key": "good_friday"}, {"date": "2070-04-19", "key": "rama_navami"}, {"date": "2070-06-04", "key": "hanuman_jayanti"}, {"date": "2070-08-15", "key": "independence_day"}, {"date": "2070-08-29", "key": "janmashtami"}, {"date": "2070-09-08", "key": "vinayaka_chavithi"}, {"date": "2070-10-02", "key": "gandhi_jayanti"}, {"date": "2070-10-04", "key": "mahalaya_amavasya"}, {"date": "2070-10-14", "key": "vijaya_dashami"}, {"date": "2070-11-02", "key": "deepavali"}, {"date": "2070-11-05", "key": "eid_ul_fitr"}, {"date": "2070-11-07", "key": "nagula_chavithi"}, {"date": "2070-11-18", "key": "karthika_pournami"}, {"date": "2070-12-14", "key": "vaikuntha_ekadashi"}, {"date": "2070-12-25", "key": "christmas_day"}], "2071": [{"date": "2071-01-12", "key": "bakrid_eid_al_adha"}, {"date": "2071-01-15", "key": "sankranti"}, {"date": "2071-01-26", "key": "republic_day"}, {"date": "2071-02-07", "key": "ratha_saptami"}, {"date": "2071-02-28", "key": "maha_shivaratri"}, {"date": "2071-03-16", "key": "holi"}, {"date": "2071-04-01", "key": "ugadi"}, {"date": "2071-04-08", "key": "rama_navami"}, {"date": "2071-04-17", "key": "good_friday"}, {"date": "2071-05-24", "key": "hanuman_jayanti"}, {"date": "2071-08-07", "key": "varalakshmi"}, {"date": "2071-08-15", "key": "independence_day"}, {"date": "2071-08-19", "key": "janmashtami"}, {"date": "2071-08-28", "key": "vinayaka_chavithi"}, {"date": "2071-09-23", "key": "mahalaya_amavasya"}, {"date": "2071-10-02", "key": "gandhi_jayanti"}, {"date": "2071-10-03", "key": "vijaya_dashami"}, {"date": "2071-10-23", "key": "deepavali"}, {"date": "2071-10-25", "key": "eid_ul_fitr"}, {"date": "2071-10-27", "key": "nagula_chavithi"}, {"date": "2071-11-07", "key": "karthika_pournami"}, {"date": "2071-12-03", "key": "vaikuntha_ekadashi"}, {"date": "2071-12-25", "key": "christmas_day"}], "2072": [{"date": "2072-01-01", "key": "bakrid_eid_al_adha"}, {"date": "2072-01-16", "key": "sankranti"}, {"date": "2072-01-26", "key": "republic_day"}, {"date": "2072-01-27", "key": "ratha_saptami"}, {"date": "2072-02-17", "key": "maha_shivaratri"}, {"date": "2072-03-04", "key": "holi"}, {"date": "2072-03-20", "key": "ugadi"}, {"date": "2072-03-28", "key": "rama_navami"}, {"date": "2072-04-08", "key": "good_friday"}, {"date": "2072-05-12", "key": "hanuman_jayanti"}, {"date": "2072-08-15", "key": "independence_day"}, {"date": "2072-08-26", "key": "varalakshmi"}, {"date": "2072-09-06", "key": "janmashtami"}, {"date": "2072-09-15", "key": "vinayaka_chavithi"}, {"date": "2072-10-02", "key": "gandhi_jayanti"}, {"date": "2072-10-11", "key": "mahalaya_amavasya"}, {"date": "2072-10-14", "key": "eid_ul_fitr"}, {"date": "2072-10-21", "key": "vijaya_dashami"}, {"date": "2072-11-10", "key": "deepavali"}, {"date": "2072-11-13", "key": "nagula_chavithi"}, {"date": "2072-11-25", "key": "karthika_pournami"}, {"date": "2072-12-21", "key": "vaikuntha_ekadashi"}, {"date": "2072-12-21", "key": "bakrid_eid_al_adha"}, {"date": "2072-12-25", "key": "christmas_day"}], "2073": [{"date": "2073-01-15", "key": "sankranti"}, {"date": "2073-01-26", "key": "republic_day"}, {"date": "2073-02-14", "key": "ratha_saptami"}, {"date": "2073-03-07", "key": "maha_shivaratri"}, {"date": "2073-03-23", "key": "holi"}, {"date": "2073-03-24", "key": "good_friday"}, {"date": "2073-04-08", "key": "ugadi"}, {"date": "2073-04-16", "key": "rama_navami"}, {"date": "2073-05-31", "key": "hanuman_jayanti"}, {"date": "2073-08-15", "key": "independence_day"}, {"date": "2073-08-26", "key": "janmashtami"}, {"date": "2073-09-05", "key": "vinayaka_chavithi"}, {"date": "2073-10-01", "key": "mahalaya_amavasya"}, {"date": "2073-10-02", "key": "gandhi_jayanti"}, {"date": "2073-10-03", "key": "eid_ul_fitr"}, {"date": "2073-10-10", "key": "vijaya_dashami"}, {"date": "2073-10-30", "key": "deepavali"}, {"date": "2073-11-03", "key": "nagula_chavithi"}, {"date": "2073-11-14", "key": "karthika_pournami"}, {"date": "2073-12-10", "key": "vaikuntha_ekadashi"}, {"date": "2073-12-10", "key": "bakrid_eid_al_adha"}, {"date": "2073-12-25", "key": "christmas_day"}], "2074": [{"date": "2074-01-15", "key": "sankranti"}, {"date": "2074-01-26", "key": "republic_day"}, {"date": "2074-02-03", "key": "ratha_saptami"}, {"date": "2074-02-24", "key": "maha_shivaratri"}, {"date": "2074-03-13", "key": "holi"}, {"date": "2074-03-28", "key": "ugadi"}, {"date": "2074-04-06", "key": "rama_navami"}, {"date": "2074-04-13", "key": "good_friday"}, {"date": "2074-05-20", "key": "hanuman_jayanti"}, {"date": "2074-08-03", "key": "varalakshmi"}, {"date": "2074-08-15", "key": "independence_day"}, {"date": "2074-08-15", "key": "janmashtami"}, {"date": "2074-08-26", "key": "vinayaka_chavithi"}, {"date": "2074-09-21", "key": "mahalaya_amavasya"}, {"date": "2074-09-22", "key": "eid_ul_fitr"}, {"date": "2074-09-30", "key": "vijaya_dashami"}, {"date": "2074-10-02", "key": "gandhi_jayanti"}, {"date": "2074-10-20", "key": "deepavali"}, {"date": "2074-11-03", "key": "karthika_pournami"}, {"date": "2074-11-29", "key": "vaikuntha_ekadashi"}, {"date": "2074-11-29", "key": "bakrid_eid_al_adha"}, {"date": "2074-12-25", "key": "christmas_day"}], "2075": [{"date": "2075-01-15", "key": "sankranti"}, {"date": "2075-01-23", "key": "ratha_saptami"}, {"date": "2075-01-26", "key": "republic_day"}, {"date": "2075-02-14", "key": "maha_shivaratri"}, {"date": "2075-03-02", "key": "holi"}, {"date": "2075-03-17", "key": "ugadi"}, {"date": "2075-03-26", "key": "rama_navami"}, {"date": "2075-04-05", "key": "good_friday"}, {"date": "2075-06-08", "key": "hanuman_jayanti"}, {"date": "2075-08-15", "key": "independence_day"}, {"date": "2075-08-23", "key": "varalakshmi"}, {"date": "2075-09-02", "key": "janmashtami"}, {"date": "2075-09-12", "key": "eid_ul_fitr"}, {"date": "2075-09-14", "key": "vinayaka_chavithi"}, {"date": "2075-10-02", "key": "gandhi_jayanti"}, {"date": "2075-10-09", "key": "mahalaya_amavasya"}, {"date": "2075-10-19", "key": "vijaya_dashami"}, {"date": "2075-11-08", "key": "deepavali"}, {"date": "2075-11-12", "key": "nagula_chavithi"}, {"date": "2075-11-19", "key": "bakrid_eid_al_adha"}, {"date": "2075-11-22", "key": "karthika_pournami"}, {"date": "2075-12-18", "key": "vaikuntha_ekadashi"}, {"date": "2075-12-25", "key": "christmas_day"}]};
      
      (function populateRegionalTsApFestivalsAllYears() {
        for (let y = 2026; y <= 2075; y++) {
          const yStr = String(y);
          if (!FEST_50YR[yStr]) FEST_50YR[yStr] = [];
          const list = FEST_50YR[yStr];
          const addIfMissing = (dateStr, key) => {
            if (!dateStr) return;
            if (!list.some(x => x.key === key)) list.push({ date: dateStr, key });
          };
          const shiftIso = (iso, deltaDays) => {
            const d = new Date(iso + 'T12:00:00');
            d.setDate(d.getDate() + deltaDays);
            return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
          };
  
          // Fixed solar & national/public holidays in every year
          addIfMissing(`${yStr}-01-14`, 'bhogi');
          addIfMissing(`${yStr}-01-15`, 'sankranti');
          addIfMissing(`${yStr}-01-16`, 'kanuma');
          addIfMissing(`${yStr}-01-26`, 'republic_day');
          addIfMissing(`${yStr}-08-15`, 'independence_day');
          addIfMissing(`${yStr}-10-02`, 'gandhi_jayanti');
          addIfMissing(`${yStr}-12-16`, 'dhanurmasam_begins');
          addIfMissing(`${yStr}-12-25`, 'christmas_day');
  
          // Derive lunar-anchored TS & AP festivals relative to existing anchors in that year
          const ratha = list.find(x => x.key === 'ratha_saptami')?.date;
          if (ratha) {
            addIfMissing(shiftIso(ratha, -2), 'vasant_panchami');
            addIfMissing(shiftIso(ratha, 4), 'bhishma_ekadashi');
            if (y % 2 === 0) addIfMissing(shiftIso(ratha, 8), 'sammakka_jatara');
          }
          const rama = list.find(x => x.key === 'rama_navami')?.date;
          if (rama) {
            addIfMissing(shiftIso(rama, 24), 'akshaya_tritiya');
            addIfMissing(shiftIso(rama, 35), 'narasimha_jayanti');
          }
          const vara = list.find(x => x.key === 'varalakshmi')?.date;
          if (vara) {
            addIfMissing(shiftIso(vara, -36), 'toli_ekadashi');
            addIfMissing(shiftIso(vara, -23), 'guru_purnima');
            addIfMissing(shiftIso(vara, -19), 'telangana_bonalu');
            addIfMissing(shiftIso(vara, -4), 'naga_panchami');
            addIfMissing(shiftIso(vara, 7), 'raksha_bandhan');
          }
          const dasara = list.find(x => x.key === 'vijaya_dashami')?.date;
          if (dasara) {
            addIfMissing(shiftIso(dasara, -9), 'bathukamma_start');
            addIfMissing(shiftIso(dasara, -2), 'saddula_bathukamma');
            addIfMissing(shiftIso(dasara, 8), 'atla_tadde');
          }
          const karthika = list.find(x => x.key === 'karthika_pournami')?.date;
          if (karthika) {
            addIfMissing(shiftIso(karthika, -4), 'utthana_ekadashi');
            addIfMissing(shiftIso(karthika, 21), 'subrahmanya_shashthi');
            addIfMissing(shiftIso(karthika, 29), 'datta_jayanti');
          }
          list.sort((a, b) => a.date.localeCompare(b.date));
        }
      })();
  
      const FEST_META = {"bhogi": {"emoji": "🔥", "te": "భోగి పండుగ (Bhogi Panduga)", "en": "Bhogi Panduga — First Day of Sankranti", "category": "religious", "desc": "Dawn Bhogi Mantalu bonfire, Gobbemmalu rangoli & evening Regi Pallu blessings.", "story": ["Bhogi marks the final day of Dhanurmasam and the Sun's transition into Uttarayanam, honoring Lord Indra and Andal's Thiruppavai vrata."], "teStory": ["భోగి పండుగ ధనుర్మాస ముగింపును మరియు ఉత్తరాయణ ఆగమనాన్ని సూచిస్తుంది."]}, "kanuma": {"emoji": "🐂", "te": "కనుమ పండుగ (Kanuma Panduga)", "en": "Kanuma — Cattle & Harvest Gratitude Festival", "category": "religious", "desc": "Worship of Gomata, farm cattle & Govardhana Puja on the third day of Sankranti.", "story": ["Kanuma honors Gomata and farm cattle, celebrating Lord Krishna's Govardhana Giri protection."], "teStory": ["సంక్రాంతి మరుసటి రోజు కనుమ పండుగ నాడు గోవులకు, ఎద్దులకు ప్రత్యేక పూజలు నిర్వహిస్తారు."]}, "vasant_panchami": {"emoji": "🎶", "te": "వసంత పంచమి (Vasant Panchami)", "en": "Vasant Panchami — Saraswati Puja & Aksharabhyasam", "category": "religious", "desc": "Magha Shukla Panchami worship of Goddess Saraswati & Aksharabhyasam at Basara.", "story": ["Celebrated on Magha Shukla Panchami honoring Goddess Saraswati, deity of learning, music, and wisdom."], "teStory": ["మాఘ శుద్ధ పంచమి నాడు బాసర జ్ఞాన సరస్వతీ ఆలయంలో మరియు ఇళ్లలో చిన్నారులకు అక్షరాభ్యాసం నిర్వహిస్తారు."]}, "bhishma_ekadashi": {"emoji": "📿", "te": "భీష్మ ఏకాదశి (Bhishma Ekadashi)", "en": "Bhishma Ekadashi — Vishnu Sahasranama Parayanam", "category": "religious", "desc": "Magha Shukla Ekadashi; sacred recitation of Sri Vishnu Sahasranama.", "story": ["On Magha Shukla Ekadashi, Bhishma Pitamaha imparted the thousand names of Lord Vishnu (Vishnu Sahasranama) to Yudhishthira."], "teStory": ["మాఘ శుద్ధ ఏకాదశి నాడు భీష్మ పితామహుడు ధర్మరాజుకు శ్రీ విష్ణు సహస్రనామ స్తోత్రాన్ని ఉపదేశించిన పుణ్యదినం."]}, "akshaya_tritiya": {"emoji": "🪙", "te": "అక్షయ తృతీయ (Akshaya Tritiya)", "en": "Akshaya Tritiya — Eternal Prosperity & Chandanotsavam", "category": "religious", "desc": "Vaishakha Shukla Tritiya; Simhachalam Nijaroopa Darshanam & auspicious charity.", "story": ["Vaishakha Shukla Tritiya brings imperishable merit for charity and marks Simhachalam Varaha Lakshmi Narasimha Swamy's annual Nijaroopa Darshanam."], "teStory": ["వైశాఖ శుద్ధ తదియ నాడు సింహాచలంలో శ్రీ వరాహ లక్ష్మీ నృసింహ స్వామి నిజరూప దర్శనం మరియు అక్షయ పుణ్యఫల దానాలు నిర్వహిస్తారు."]}, "narasimha_jayanti": {"emoji": "🦁", "te": "నృసింహ జయంతి (Sri Narasimha Jayanti)", "en": "Sri Narasimha Jayanti — Appearance of Ugra Narasimha", "category": "religious", "desc": "Vaishakha Shukla Chaturdashi twilight worship of Prahlada Varada Narasimha.", "story": ["At twilight on Vaishakha Shukla Chaturdashi, Lord Maha Vishnu manifested from a pillar as Sri Narasimha to protect Bhakta Prahlada."], "teStory": ["వైశాఖ శుద్ధ చతుర్దశి సంధ్యా సమయంలో భక్త ప్రహ్లాదుని రక్షణార్థం శ్రీమహావిష్ణువు స్తంభం నుండి శ్రీ నృసింహ స్వామిగా ఆవిర్భవించిన పవిత్ర దినం."]}, "toli_ekadashi": {"emoji": "🙏", "te": "తొలి ఏకాదశి (Toli Ekadashi)", "en": "Toli Ekadashi — Chaturmasya Vratam Begins", "category": "religious", "desc": "Ashadha Shukla Ekadashi; Lord Vishnu enters Yoga Nidra & Pelala Pindi naivedyam.", "story": ["Ashadha Shukla Ekadashi inaugurates Chaturmasya Vratam as Lord Vishnu enters Yoga Nidra; Telugu households offer Pelala Pindi."], "teStory": ["ఆషాఢ శుద్ధ ఏకాదశి నుండి చాతుర్మాస్య వ్రతం ప్రారంభమవుతుంది; తెలుగు ఇళ్లలో పేలాల పిండి నివేదిస్తారు."]}, "guru_purnima": {"emoji": "📖", "te": "గురు పూర్ణిమ (Guru Purnima)", "en": "Guru Purnima — Vyasa Purnima", "category": "religious", "desc": "Ashadha Pournami worship of Maharshi Veda Vyasa & spiritual Gurus.", "story": ["Ashadha Pournami celebrates the birth of Maharshi Veda Vyasa and honors spiritual teachers."], "teStory": ["ఆషాఢ పౌర్ణమి నాడు వేదవ్యాస మహర్షి జయంతి మరియు గురుపూజోత్సవం నిర్వహిస్తారు."]}, "telangana_bonalu": {"emoji": "🏺", "te": "తెలంగాణ బోనాలు (Telangana Bonalu)", "en": "Telangana Ashadha Bonalu — Mahankali Jatara", "category": "religious", "desc": "Traditional Bonam pot offering to Goddess Mahankali across Hyderabad & Secunderabad.", "story": ["Women offer decorated Bonam pots of cooked rice, jaggery, and neem leaves to Goddess Mahankali across Secunderabad and Hyderabad."], "teStory": ["ఆషాఢ మాసంలో సికింద్రాబాద్ ఉజ్జయిని మహంకాళి, గోల్కొండ, లాల్ దర్వాజా ఆలయాలలో అమ్మవారికి భక్తిశ్రద్ధలతో బోనాలు సమర్పిస్తారు."]}, "naga_panchami": {"emoji": "🐍", "te": "నాగ పంచమి (Naga Panchami)", "en": "Naga Panchami — Naga Devata & Subrahmanya Puja", "category": "religious", "desc": "Shravana Shukla Panchami milk & turmeric offerings at Valmikam.", "story": ["Celebrated on Shravana Shukla Panchami honoring Naga Devatas and Lord Subrahmanya."], "teStory": ["శ్రావణ శుద్ధ పంచమి నాడు నాగదేవతలకు పాలు, పసుపు కుంకుమలతో పూజలు నిర్వహిస్తారు."]}, "raksha_bandhan": {"emoji": "🧵", "te": "రాఖీ పౌర్ణమి (Raksha Bandhan & Hayagriva Jayanti)", "en": "Raksha Bandhan & Jandhyala Purnima", "category": "religious", "desc": "Shravana Pournami Upakarma, Hayagriva Jayanti & sibling bond festival.", "story": ["Shravana Pournami celebrates sacred Raksha threads, Vedic Upakarma (Jandhyala Purnima), and Sri Hayagriva Jayanti."], "teStory": ["శ్రావణ పౌర్ణమి నాడు రాఖీ పండుగ, జంధ్యాల పూర్ణిమ (ఉపాకర్మ) మరియు హయగ్రీవ జయంతి జరుపుకుంటారు."]}, "bathukamma_start": {"emoji": "💐", "te": "ఎంగిలి పూల బతుకమ్మ & దేవీ నవరాత్రులు (Bathukamma Begins)", "en": "Engili Pula Bathukamma & Sharad Navaratri Begins", "category": "religious", "desc": "Ashwayuja Shukla Padyami Ghatasthapana & 9-day floral Bathukamma festival.", "story": ["Marks the start of 9-day Sharad Navaratri and Telangana's floral Bathukamma festival honoring Goddess Gauri."], "teStory": ["ఆశ్వయుజ శుద్ధ పాడ్యమి నుండి దేవీ శరన్నవరాత్రులు మరియు తెలంగాణ పూల పండుగ బతుకమ్మ సంబరాలు ప్రారంభమవుతాయి."]}, "saddula_bathukamma": {"emoji": "🌺", "te": "సద్దుల బతుకమ్మ & దుర్గాష్టమి (Saddula Bathukamma)", "en": "Saddula Bathukamma & Maha Durgashtami", "category": "religious", "desc": "Grand 9th-day Bathukamma immersion with five varieties of Saddulu prasadam.", "story": ["Grand finale of Bathukamma on Durgashtami with seven-tiered floral stacks, rhythmic dances, and five varieties of Saddulu."], "teStory": ["దుర్గాష్టమి నాడు సద్దుల బతుకమ్మ వేడుకలలో భాగంగా ఐదు రకాల సద్దులు నివేదించి చెరువులలో బతుకమ్మలను నిమజ్జనం చేస్తారు."]}, "atla_tadde": {"emoji": "🌕", "te": "అట్ల తద్ది (Atla Tadde)", "en": "Atla Tadde — Goddess Gauri Vratam", "category": "religious", "desc": "Ashwayuja Krishna Tritiya moonrise vrata & Atlu (dosa) naivedyam.", "story": ["Observed by Telugu women on Ashwayuja Krishna Tritiya for marital harmony and family well-being, breaking fast after moonrise."], "teStory": ["ఆశ్వయుజ బహుళ తదియ నాడు తెలుగు మహిళలు గౌరీ దేవిని పూజించి చంద్రోదయ దర్శనంతో అట్ల తద్ది వ్రతం ఆచరిస్తారు."]}, "utthana_ekadashi": {"emoji": "🪔", "te": "ఉత్థాన ఏకాదశి (Utthana Ekadashi)", "en": "Utthana / Prabodhini Ekadashi & Tulasi Kalyanam", "category": "religious", "desc": "Kartika Shukla Ekadashi end of Chaturmasya & Tulasi Brindavanam puja.", "story": ["Marks the awakening of Lord Maha Vishnu from Yoga Nidra on Kartika Shukla Ekadashi, concluding Chaturmasya Vratam."], "teStory": ["కార్తీక శుద్ధ ఏకాదశి నాడు శ్రీమహావిష్ణువు యోగనిద్ర నుండి మేల్కొనే పుణ్యదినం మరియు తులసీ కల్యాణ ప్రారంభం."]}, "sankranti": { "emoji": "🪁","te": "మకర సంక్రాంతి (Makara Sankranti)", "en": "Makara Sankranti — Pedda Panduga", "category": "religious", "desc": "Sun enters Makara Rashi; Uttarayanam Punya Kalam, Ariselu, Haridasulu & harvest blessings.", "story": ["Astronomical & Puranic Significance: Makara Sankranti marks Surya Bhagavan entering Makara Rashi (Capricorn), beginning the six-month Uttarayanam northward journey.", "Surya, Shani & Bhishma Pitamaha: Surya visits his son Shani's house in Makara, symbolizing harmony; Bhishma Pitamaha awaited Uttarayanam before attaining Moksha.", "Telugu Cultural Celebrations: Celebrated as Pedda Panduga with muggulu, Ariselu, Til-Gud, and gratitude toward farmers and cattle."], "teStory": ["ఖగోళ & పురాణ విశేషం: సూర్యభగవానుడు మకర రాశిలోకి ప్రవేశించే పుణ్యకాలమే మకర సంక్రాంతి. ఇక్కడి నుండి దేవతల పగలు అయిన ఆరు నెలల ఉత్తరాయణ పుణ్యకాలం ప్రారంభమవుతుంది.", "సూర్య-శని & భీష్మ పితామహ కథ: ఈ రోజు సూర్యుడు తన కుమారుడు శని ఇంటికి వస్తాడని పురాణ కథనం. మహాభారతంలో అంపశయ్యపై ఉన్న భీష్మ పితామహుడు ఉత్తరాయణ పుణ్యకాలం కోసం వేచి ఉండి సంక్రాంతి వేళ మోక్షం పొందారు.", "తెలుగు సంస్కృతి: పెద్ద పండుగగా జరుపుకునే సంక్రాంతి వేళ అరిసెలు, సకినాలు, బొబ్బట్లు, నువ్వుల ఉండలు, హరిదాసుల కీర్తనలు, గంగిరెద్దుల సందడి మరియు గాలిపటాల వేడుకలు ఘనంగా జరుగుతాయి."], "hiStory": ["पर्व का महत्व: మకర సంక్రాంతి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "ratha_saptami": { "emoji": "☀️","te": "రథ సప్తమి (Ratha Saptami)", "en": "Ratha Saptami — Surya Jayanti", "category": "religious", "desc": "Magha Shukla Saptami; sacred Jilledu leaf/Akshata bath and Surya Namaskaram.", "story": ["Origin & Meaning: Celebrated on Magha Shukla Saptami as Surya Bhagavan's sacred manifestation day guiding health, clarity, and vitality.", "Observances: Devotees place seven Calotropis (Jilledu) leaves and rice grains on the head and shoulders during morning abhyangana bath and chant Aditya Hridayam."], "teStory": ["సూర్య జయంతి విశేషం: మాఘ శుద్ధ సప్తమి నాడు కశ్యప ప్రజాపతి, అదితి దంపతులకు సూర్యభగవానుడు జన్మించి ఏడు గుర్రాల రథంపై ఉత్తర దిశగా పయనించిన పుణ్యదినం.", "అర్క పత్ర స్నానం: ఉదయాన్నే తల, భుజాలు, మోకాళ్లపై ఏడు జిల్లేడు ఆకులు, రేగు పళ్లు ఉంచుకుని స్నానం చేసి, ఆరుబయట పొంగలి వండి సూర్యునికి నివేదిస్తారు. తిరుమలలో మలయప్ప స్వామి ఏడు వాహనాలపై ఊరేగుతారు."], "hiStory": ["पर्व का महत्व: రథ సప్తమి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "maha_shivaratri": { "emoji": "🔱","te": "మహా శివరాత్రి (Maha Shivaratri)", "en": "Maha Shivaratri — Rudra Ratri", "category": "religious", "desc": "Magha Krishna Chaturdashi; four-yama Rudrabhishekam, Bilva archana & night jagarana.", "story": ["Puranic Significance: Marks the sacred union of Lord Shiva and Parvati Devi and the manifestation of the infinite Lingodbhava jyoti.", "Observances: Full-day fasting, four-prahar abhishekam with panchamritam and Bilva leaves, and night-long Shiva nama smarana."], "teStory": ["లింగోద్భవ పురాణ గాథ: మాఘ బహుళ చతుర్దశి అర్ధరాత్రి (లింగోద్భవ కాలం) పరమశివుడు ఆద్యంతాలు లేని జ్యోతిర్లింగ రూపంలో ఆవిర్భవించిన మహా పర్వదినం.", "హాలాహల పానం & శివపార్వతుల కల్యాణం: క్షీరసాగర మథనంలో వెలువడిన హాలాహల విషాన్ని లోక రక్షణార్థం శివుడు కంఠంలో దాచుకుని నీలకంఠుడైన రాత్రి, అలాగే శివపార్వతుల దివ్య కల్యాణం జరిగిన పవిత్ర రాత్రి.", "జాగరణ & రుద్రాభిషేకం: భక్తులు ఉపవాసం, రాత్రంతా జాగరణ, నాలుగు యామాలలో పంచామృత రుద్రాభిషేకం, బిల్వార్చన నిర్వహిస్తారు."], "hiStory": ["पर्व का महत्व: మహా శివరాత్రి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "holi": { "emoji": "🌈","te": "హోలీ పండుగ (Holi)", "en": "Holi — Kamadahanam & Rang Panchami", "category": "religious", "desc": "Phalguna Purnima celebration of devotion (Prahlada) and spring renewal.", "story": ["Puranic Legend: Celebrates Prahlada's unshakeable devotion to Lord Narayana and the triumph of truth over ego.", "Observances: Evening bonfire and joyous spring colors symbolizing warmth and renewal."], "teStory": ["భక్త ప్రహ్లాద & హోళికా దహనం: విష్ణుభక్తుడైన ప్రహ్లాదుని అగ్నిలో దహించబోయిన హోళిక అగ్నికి ఆహుతై, నారాయణ స్మరణతో ప్రహ్లాదుడు క్షేమంగా బయటపడిన ధర్మ విజయానికి ప్రతీక.", "వసంతోత్సవం: రాధాకృష్ణుల దివ్య ప్రేమకు, వసంత ఆగమనానికి గుర్తుగా సహజ రంగులతో ఆనందంగా జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: హోలీ పండుగ एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "ugadi": { "emoji": "🥭","te": "ఉగాది పండుగ (Ugadi)", "en": "Ugadi — Telugu & Kannada New Year", "category": "religious", "desc": "Chaitra Shukla Pratipada; Ugadi Pachadi (six tastes), Panchanga Sravanam & new Samvatsaram.", "story": ["Yugadi & New Samvatsaram: 'Yuga-adi' marks the dawn of a new lunar year cycle in the Chaitra Shukla Pratipada under the Amanta calendar.", "Ugadi Pachadi (Shad-Ruchulu): Neem buds, jaggery, tamarind, raw mango, salt, and chili represent life's sorrow, joy, tang, surprise, fear, and anger accepted with equanimity.", "Panchanga Sravanam: Families gather at temples and homes to listen to the year's Samvatsara, Rashi, and rainfall forecast."], "teStory": ["యుగాది & సృష్టి ఆరంభం: చైత్ర శుద్ధ పాడ్యమి నాడు బ్రహ్మదేవుడు సృష్టిని ప్రారంభించిన శుభ ముహూర్తమే ఉగాది. తెలుగు నూతన సంవత్సరం ఈ రోజుతో మొదలవుతుంది.", "ఉగాది పచ్చడి (షడ్రుచులు): వేపపువ్వు (చేదు), బెల్లం (తీపి), మామిడికాయ (వగరు), చింతపండు (పులుపు), ఉప్పు, మిరియాలు/కారం కలిపిన ఉగాది పచ్చడి జీవితంలోని కష్టసుఖాలను సమభావంతో స్వీకరించాలని బోధిస్తుంది.", "పంచాంగ శ్రవణం: సాయంత్రం ఆలయాలలో, ఇళ్లలో పండితుల ద్వారా నూతన సంవత్సర పంచాంగ శ్రవణం వింటారు."], "hiStory": ["पर्व का महत्व: ఉగాది పండుగ एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "rama_navami": { "emoji": "🏹","te": "శ్రీరామ నవమి (Sri Rama Navami)", "en": "Sri Rama Navami — Sita Rama Kalyanam", "category": "religious", "desc": "Chaitra Shukla Navami; birth of Maryada Purushottama Sri Rama, Panakam & Vadapappu.", "story": ["Sacred Birth: Lord Sri Rama was born on Chaitra Shukla Navami in Punarvasu Nakshatra to King Dasharatha and Queen Kausalya.", "Traditions: Sita Rama Kalyanam, Panakam (jaggery-pepper drink), Vadapappu (soaked moong dal), and Ramayana parayanam."], "teStory": ["శ్రీరామ జననం: చైత్ర శుద్ధ నవమి, పునర్వసు నక్షత్రం, అభిజిత్ లగ్నంలో అయోధ్యలో దశరథ కౌసల్యలకు శ్రీరామచంద్రుడు అవతరించిన పవిత్ర తిథి.", "సీతారామ కల్యాణం: భద్రాచలం, ఒంటిమిట్ట ఆలయాలలో ముత్యాల తలంబ్రాలతో సీతారాముల కల్యాణ మహోత్సవం, వడపప్పు, పానకం, చలిమిడి ప్రసాదాల పంపిణీ ఘనంగా జరుగుతాయి."], "hiStory": ["पर्व का महत्व: శ్రీరామ నవమి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "hanuman_jayanti": { "emoji": "🐒","te": "హనుమాన్ జయంతి (Hanuman Jayanti)", "en": "Hanuman Jayanti (Telugu Tradition)", "category": "religious", "desc": "Vaishakha Krishna Dashami; Sindoora archana, Vada mala & Hanuman Chalisa.", "story": ["Devotion & Strength: Reveres Sri Anjaneya Swamy—chiranjeevi, embodiment of bhakti, intellect, and selfless service to Sri Rama.", "Observances: Morning abhishekam, sindoora and betel-leaf mala offerings, and Sundara Kanda / Hanuman Chalisa recitation."], "teStory": ["వాయుపుత్ర హనుమంతుని జననం: అంజనాదేవి, కేసరి దంపతులకు జన్మించిన చిరంజీవి శ్రీ ఆంజనేయ స్వామి జయంతి.", "సిందూర అర్చన: శ్రీరాముని దీర్ఘాయుష్షు కోసం సీతమ్మ నుదుట సిందూరం ధరించడం చూసి, హనుమంతుడు ఒళ్లంతా సిందూరం పూసుకున్న భక్తి తత్వానికి గుర్తుగా సిందూర పూజ, తమలపాకుల ఆకుపూజ, వడమాల సమర్పిస్తారు."], "hiStory": ["पर्व का महत्व: హనుమాన్ జయంతి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "varalakshmi": { "emoji": "🪷","te": "వరలక్ష్మీ వ్రతం (Varalakshmi Vratam)", "en": "Varalakshmi Vratam — Shravana Shukravaram", "category": "religious", "desc": "Friday before Shravana Pournami; Ashta Lakshmi puja, toramu & sacred vratam.", "story": ["Sacred Vratam: Observed on the Friday preceding Shravana Pournami to invoke Ashtalakshmi—Adilakshmi, Dhanya, Dhairya, Gaja, Santana, Vijaya, Vidya, and Dhana.", "Observances: Kalasha sthapana, nine-knotted sacred thread (Toramu) tying, and traditional naivedyam."], "teStory": ["చారుమతి వ్రత కథ: శ్రావణ పౌర్ణమికి ముందు వచ్చే శుక్రవారం వరలక్ష్మీ వ్రతం ఆచరిస్తే అష్టలక్ష్ముల అనుగ్రహం లభిస్తుందని పరమశివుడు పార్వతీదేవికి వివరించారు.", "కలశ & తోర పూజ: ముత్తయిదువులు కలశ స్థాపన చేసి తొమ్మిది ముడుల తోరం కట్టుకుని తొమ్మిది రకాల పిండివంటలు నివేదిస్తారు."], "hiStory": ["पर्व का महत्व: వరలక్ష్మీ వ్రతం एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "janmashtami": { "emoji": "🦚","te": "శ్రీకృష్ణాష్టమి (Krishna Janmashtami)", "en": "Sri Krishna Janmashtami (Gokulashtami)", "category": "religious", "desc": "Shravana Krishna Ashtami in Rohini; midnight Krishna puja & Gopashtami/Utla traditions.", "story": ["Divine Advent: Lord Sri Krishna appeared at midnight on Shravana Krishna Ashtami to restore Dharma and protect devotees.", "Observances: Fasting, Bhagavad Gita / Bhagavatam recitation, and midnight puja with butter/makhan offerings."], "teStory": ["శ్రీకృష్ణావతారం: శ్రావణ బహుళ అష్టమి అర్ధరాత్రి రోహిణి నక్షత్రంలో మధురలో దేవకీ వసుదేవులకు శ్రీకృష్ణుడు జన్మించిన పవిత్ర తిథి.", "ఉట్ల పండుగ: ఇళ్లలో చిన్ని కృష్ణుని పాదాలు వేసి వెన్న, అటుకులు, పాలు నివేదించి ఉట్ల పండుగ వేడుకలు జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: శ్రీకృష్ణాష్టమి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "vinayaka_chavithi": { "emoji": "🐘","te": "వినాయక చవితి (Vinayaka Chavithi)", "en": "Vinayaka Chavithi (Ganesh Chaturthi)", "category": "religious", "desc": "Bhadrapada Shukla Chaturthi; clay Vinayaka puja, 21 Patri leaves & Undrallu/Kudumulu.", "story": ["Vighnaharta: Lord Vigneshwara is worshipped first before every auspicious undertaking to remove obstacles and bestow wisdom.", "Observances: Eco-friendly clay idol puja with Ekavimsati Patri (21 sacred leaves), modak/undrallu naivedyam, and immersion."], "teStory": ["విఘ్నేశ్వరుని ఆవిర్భావం: భాద్రపద శుద్ధ చవితి నాడు పార్వతీదేవి నలుగుపిండితో బాలుడిని సృష్టించి, శివుని అనుగ్రహంతో గజాననుడిగా గణాధిపత్యం పొందిన శుభదినం.", "ఏకవింశతి పత్ర పూజ: మట్టి వినాయకుడిని ప్రతిష్ఠించి 21 రకాల పత్రాలతో పూజించి ఉండ్రాళ్లు, కుడుములు నివేదిస్తారు."], "hiStory": ["पर्व का महत्व: వినాయక చవితి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "mahalaya_amavasya": { "emoji": "🌾","te": "మహాలయ అమావాస్య (Mahalaya Amavasya)", "en": "Mahalaya Amavasya (Pitru Paksha Samapti)", "category": "religious", "desc": "Bhadrapada Amavasya; sacred Pitru Tarpanam, Shraddha & ancestral gratitude.", "story": ["Ancestral Gratitude: Marks the culmination of Pitru Paksha, honoring ancestors and elders with water libations (Tarpanam) and charity.", "Observances: Morning river/home tarpanam and annadanam before welcoming Devi Navaratri."], "teStory": ["పితృ పక్ష సమాప్తి: భాద్రపద అమావాస్య నాడు పితృదేవతలకు తర్పణాలు, శ్రాద్ధ విధులు, అన్నదానం నిర్వహించి పూర్వీకుల ఆశీస్సులు పొందుతారు."], "hiStory": ["पर्व का महत्व: మహాలయ అమావాస్య एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "vijaya_dashami": { "emoji": "🏹","te": "విజయదశమి / దసరా (Vijaya Dashami)", "en": "Vijaya Dashami (Dasara)", "category": "religious", "desc": "Ashwayuja Shukla Dashami; Devi triumph, Ayudha/Vidya puja & Shami Vriksha darshanam.", "story": ["Victory of Dharma: Marks Goddess Durga's victory over Mahishasura and Lord Rama's triumph, celebrated across Andhra & Telangana as Pedda Panduga.", "Observances: Ayudha/books/tools puja, Shami leaf exchange with elders, and evening Devi procession."], "teStory": ["ధర్మ విజయం: మహిషాసురునిపై దుర్గాదేవి మరియు రావణునిపై శ్రీరాముడు విజయం సాధించిన పవిత్ర దినం.", "శమీ పూజ & పాలపిట్ట: అజ్ఞాతవాసంలో పాండవులు ఆయుధాలు దాచిన జమ్మి చెట్టుకు 'శమీ శమయతే పాపం' అంటూ పూజ చేసి జమ్మి ఆకులను బంగారంగా పంచుకుంటారు."], "hiStory": ["पर्व का महत्व: విజయదశమి / దసరా एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "deepavali": { "emoji": "🪔","te": "దీపావళి పండుగ (Deepavali)", "en": "Deepavali — Festival of Lamps", "category": "religious", "desc": "Ashwayuja Krishna Amavasya (following Naraka Chaturdashi); oil lamps & Lakshmi-Kubera puja.", "story": ["Light Over Darkness: Celebrates Naraka Chaturdashi triumph and evening Lakshmi-Ganesha-Kubera puja with rows of earthen oil lamps (Deepalu).", "Observances: Dawn oil bath, evening deeparadhana around home and courtyard, and family gatherings."], "teStory": ["నరకాసుర వధ & దీపోత్సవం: శ్రీకృష్ణ సత్యభామలు నరకాసురుని సంహరించిన నరక చతుర్దశి మరుసటి రోజు అమావాస్య సాయంత్రం ఇళ్లంతా దీపాలతో అలంకరించి ధనలక్ష్మీ పూజ, కేదారేశ్వర వ్రతం నిర్వహిస్తారు."], "hiStory": ["पर्व का महत्व: దీపావళి పండుగ एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "nagula_chavithi": { "emoji": "🐍","te": "నాగుల చవితి (Nagula Chavithi)", "en": "Nagula Chavithi — Naga Devata Puja", "category": "religious", "desc": "Karthika Shukla Chaturthi; milk/chalimidi/sesame offering at ant-hills & Naga shrines.", "story": ["Ecological & Puranic Harmony: Honors Naga Devatas—guardians of subterranean waters, fertility, and balance in nature.", "Observances: Offering milk, chalimidi, and chimili at sacred anthills or Nagendra shrines."], "teStory": ["నాగుల చవితి: కార్తీక శుద్ధ చవితి నాడు పుట్టలో పాలు, చలిమిడి, చిమ్మిలి సమర్పించి నాగేంద్ర స్వామిని ఆరాధిస్తారు."], "hiStory": ["पर्व का महत्व: నాగుల చవితి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "karthika_pournami": { "emoji": "🌕","te": "కార్తీక పౌర్ణమి (Karthika Pournami)", "en": "Karthika Pournami & Deeparadhana", "category": "religious", "desc": "Karthika Shukla Purnima; 365 oil lamps, Karthika Deepam, Jwala Toranam & Shiva/Vishnu puja.", "story": ["Sacred Full Moon of Karthika: Considered one of the holiest Pournamis in Telugu tradition for lighting 365 wicks/lamps and temple deeparadhana.", "Observances: Evening lamp lighting at temples and river ghats, Satyanarayana Vratam, and Jwala Toranam."], "teStory": ["త్రిపురాసుర సంహారం & 365 ఒత్తుల దీపం: కార్తీక పౌర్ణమి నాడు పరమశివుడు త్రిపురాసురులను సంహరించిన సందర్భంగా శివాలయాలలో జ్వాలా తోరణం నిర్వహిస్తారు. భక్తులు ఉసిరికాయ లేదా మట్టి ప్రమిదలలో 365 ఒత్తుల దీపం వెలిగించి నదులలో దీపాలు వదులుతారు."], "hiStory": ["पर्व का महत्व: కార్తీక పౌర్ణమి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "vaikuntha_ekadashi": { "emoji": "🚪","te": "వైకుంఠ ఏకాదశి (Vaikuntha Ekadashi)", "en": "Vaikuntha Ekadashi (Mukkoti Ekadashi)", "category": "religious", "desc": "Margashirsha Shukla Ekadashi; Uttara Dwaram (Vaikuntha Dwaram) darshan & Vishnu worship.", "story": ["Vaikuntha Dwaram: Revered in Vaishnava agamas as the day the celestial gateway to Vaikuntha opens for devotees.", "Observances: Early morning Uttara Dwaram darshan, fasting/upavasam, and Vishnu sahasranama / Tiruppavai chanting."], "teStory": ["ఉత్తర ద్వార దర్శనం: మార్గశిర శుద్ధ ఏకాదశి నాడు తిరుమల, శ్రీరంగం, భద్రాచలం, యాదాద్రి ఆలయాలలో ఉత్తర ద్వారం (వైకుంఠ ద్వారం) తెరిచి భక్తులకు దర్శనం కల్పిస్తారు."], "hiStory": ["पर्व का महत्व: వైకుంఠ ఏకాదశి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "republic_day": { "emoji": "🇮🇳","te": "గణతంత్ర దినోత్సవం (Republic Day)", "en": "Republic Day of India", "category": "national", "desc": "Adoption of the Constitution of India on 26 January 1950.", "story": ["Constitutional Milestone: Commemorates January 26, 1950, when India's Constitution came into effect establishing a sovereign, socialist, secular, democratic republic."], "teStory": ["గణతంత్ర దినోత్సవం: 1950 జనవరి 26న భారత రాజ్యాంగం అమలులోకి వచ్చిన చారిత్రక దినోత్సవాన్ని జాతీయ పతాక వందనంతో ఘనంగా జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: గణతంత్ర దినోత్సవం एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "independence_day": { "emoji": "🇮🇳","te": "స్వాతంత్ర్య దినోత్సవం (Independence Day)", "en": "Independence Day of India", "category": "national", "desc": "National celebration of India's independence on 15 August 1947.", "story": ["Freedom & Sovereignty: Marks August 15, 1947, honoring freedom fighters and celebrating India's sovereignty with flag hoisting and cultural programs."], "teStory": ["స్వాతంత్ర్య దినోత్సవం: 1947 ఆగస్టు 15న భారతదేశానికి స్వాతంత్ర్యం సిద్ధించిన శుభదినాన్ని దేశభక్తి గీతాలు, జాతీయ పతాకావిష్కరణతో జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: స్వాతంత్ర్య దినోత్సవం एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "gandhi_jayanti": { "emoji": "🕊️","te": "గాంధీ జయంతి (Gandhi Jayanti)", "en": "Gandhi Jayanti — Birth Anniversary of Mahatma Gandhi", "category": "national", "desc": "2 October birth anniversary of Mahatma Gandhi celebrating truth, ahimsa & service.", "story": ["Truth & Non-Violence: Honors Mahatma Gandhi (born October 2, 1869) and his ideals of Satya, Ahimsa, Swadeshi, and community service."], "teStory": ["గాంధీ జయంతి: జాతిపిత మహాత్మా గాంధీ జన్మదినం (అక్టోబర్ 2) సందర్భంగా సత్యం, అహింస, స్వచ్ఛత ఆశయాలను స్మరించుకుంటారు."], "hiStory": ["पर्व का महत्व: గాంధీ జయంతి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "good_friday": { "emoji": "✝️","te": "గుడ్ ఫ్రైడే (Good Friday)", "en": "Good Friday (Public Holiday)", "category": "religious", "desc": "Christian public holiday commemorating the crucifixion and sacrificial love of Jesus Christ.", "story": ["Observance & Meaning: Observed on the Friday before Easter Sunday as a public holiday across India and worldwide.", "Reflection: A solemn day of prayer, meditation, and reflection on compassion, sacrifice, and forgiveness."], "teStory": ["గుడ్ ఫ్రైడే: ఏసుక్రీస్తు త్యాగం, కరుణ మరియు క్షమాగుణాన్ని స్మరించుకుంటూ ప్రార్థనలు, ఉపవాసాలతో ఆచరించే పవిత్ర దినం."], "hiStory": ["पर्व का महत्व: గుడ్ ఫ్రైడే एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "christmas_day": { "emoji": "🎄","te": "క్రిస్మస్ పండుగ (Christmas Day)", "en": "Christmas Day (Public Holiday)", "category": "religious", "desc": "25 December public holiday celebrating the birth of Jesus Christ with peace, charity & family.", "story": ["Celebration & Spirit: Celebrated on December 25 every year as a national public holiday across India.", "Traditions: Carol singing, prayers, sharing gifts and sweets, and goodwill across communities."], "teStory": ["క్రిస్మస్ పండుగ: డిసెంబర్ 25న ఏసుక్రీస్తు జన్మదినాన్ని పురస్కరించుకుని చర్చిలలో ప్రత్యేక ప్రార్థనలు, క్యారల్స్, శాంతి మరియు ప్రేమ సందేశాలతో ఆనందంగా జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: క్రిస్మస్ పండుగ एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "eid_ul_fitr": { "emoji": "🌙","te": "రంజాన్ / ఈద్-ఉల్-ఫితర్ (Eid-ul-Fitr)", "en": "Eid-ul-Fitr / Ramzan (Public Holiday)", "category": "religious", "desc": "Public holiday marking the end of Ramadan fasting with Eid prayers, charity (Zakat) & festive greetings.", "story": ["Sacred Significance: Marks 1st Shawwal following the month of Ramadan fasting, self-discipline, and reflection.", "Traditions: Morning Eid namaz, giving Zakat-ul-Fitr / charity to those in need, and sharing festive meals with family and neighbors."], "teStory": ["రంజాన్ (ఈద్-ఉల్-ఫితర్): పవిత్ర రంజాన్ మాస ఉపవాస దీక్షల అనంతరం ఈద్గాలలో సామూహిక ప్రార్థనలు, దానధర్మాలు (జకాత్) మరియు షీర్ ఖుర్మాతో ఆనందంగా జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: రంజాన్ / ఈద్-ఉల్-ఫితర్ एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "bakrid_eid_al_adha": { "emoji": "🕌","te": "బక్రీద్ / ఈద్-ఉల్-అదా (Bakrid / Eid-ul-Adha)", "en": "Bakrid / Eid-ul-Adha (Public Holiday)", "category": "religious", "desc": "Public holiday honoring Prophet Ibrahim's devotion, obedience, and sharing with the community.", "story": ["Heritage & Meaning: Observed on 10th Dhul Hijjah during the Hajj season, commemorating devotion and submission to God.", "Observances: Special morning prayers, charity, and sharing festive food with relatives and neighbors."], "teStory": ["బక్రీద్ (ఈద్-ఉల్-అదా): త్యాగనిరతి, దైవభక్తి మరియు దాతృత్వానికి ప్రతీకగా ప్రత్యేక ప్రార్థనలు, పంచుకునే సంప్రదాయంతో జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: బక్రీద్ / ఈద్-ఉల్-అదా एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "subrahmanya_shashthi": { "emoji": "🦚","te": "సుబ్రహ్మణ్య షష్ఠి (Subrahmanya Shashthi)", "en": "Subrahmanya Shashthi — Skanda Shashthi", "category": "religious", "desc": "Margashira Shukla Shashthi; sacred worship of Lord Subrahmanya Swamy (Kartikeya) at Mopidevi, Kukke & Tiruttani.", "story": ["Victory of Devasenapati Kartikeya: Celebrated on Margashira Shukla Shashthi, honoring Lord Subrahmanya Swamy's triumph over Tarakasura and protection of devotees.", "Telugu Observances: Devotees visit Mopidevi, Biccavolu, and Kukke Subramanya temples, offering milk, panakam, and Subrahmanya Bhujangam prayers."], "teStory": ["సుబ్రహ్మణ్య షష్ఠి: మార్గశిర శుద్ధ షష్ఠి నాడు తారకాసురుని సంహరించిన దేవసేనాని శ్రీ సుబ్రహ్మణ్య స్వామిని మోపిదేవి, కుక్కే సుబ్రహ్మణ్య, తిరుత్తణి క్షేత్రాలలో భక్తులు ఆరాధిస్తారు."] }, "dhanurmasam_begins": { "emoji": "🌅","te": "ధనుర్మాస ప్రారంభం (Dhanurmasam Begins)", "en": "Dhanussankramanam — Dhanurmasam Begins", "category": "religious", "desc": "Sun enters Dhanus Rashi; dawn Tiruppavai parayanam and Vishnu temple worship.", "story": ["Sacred Month of Devotion: Begins when Surya Bhagavan enters Dhanus Rashi (Sagittarius). Dedicated entirely to Lord Maha Vishnu and Andal's 30 Tiruppavai hymns at dawn."], "teStory": ["ధనుర్మాస వ్రతం: సూర్యుడు ధనుస్సు రాశిలోకి ప్రవేశించినప్పటి నుండి మకర సంక్రాంతి వరకు తెల్లవారుజామున గోదాదేవి తిరుప్పావై పాశురాలతో శ్రీ మహావిష్ణువును ఆరాధిస్తారు."] }, "datta_jayanti": { "emoji": "🔱","te": "శ్రీ దత్త జయంతి (Sri Datta Jayanti)", "en": "Sri Datta Jayanti — Birth of Sri Dattatreya Swamy", "category": "religious", "desc": "Margashira Pournami birth anniversary of Trimurti Avatara Sri Dattatreya Swamy (Pithapuram & Ganagapur).", "story": ["Incarnation of Brahma, Vishnu & Maheshwara: Born on Margashira Pournami to Sage Atri and Mata Anasuya, Sri Dattatreya is revered as the Adi Guru across Pithapuram, Ganagapur, and Kuravapuram.", "Observances: Devotees recite Sri Guru Charitra, Dattatreya Vajra Kavacham, and perform Paduka Puja."], "teStory": ["శ్రీ దత్త జయంతి: మార్గశిర పౌర్ణమి నాడు అత్రి మహర్షి, అనసూయా దేవిలకు త్రిమూర్తి స్వరూపులుగా శ్రీ దత్తాత్రేయ స్వామి అవతరించిన పవిత్ర దినం."] }};
  
      function getMoonPhaseInfoFromTithi(tithiIdx, elongationDeg = null) {
        const elong = typeof elongationDeg === 'number' ? elongationDeg : ((tithiIdx + 0.5) * 12.0);
        // Illumination fraction from phase angle (pi - elongRad): 0.5 * (1 - cos(elongRad))
        const illumFrac = Math.max(0, Math.min(1, 0.5 * (1 - Math.cos(elong * Math.PI / 180))));
        const illumPct = Math.round(illumFrac * 100);
  
        if (tithiIdx === 14 || illumPct >= 99) {
          return { emoji: '🌕', labelEn: `Pournami (Full Moon • ${Math.max(99, illumPct)}%)`, labelTe: `పౌర్ణమి (పూర్ణ చంద్రుడు • ${Math.max(99, illumPct)}%)`, illum: 1.0, waxing: true, stage: 'Full Moon' };
        }
        if (tithiIdx === 29 || illumPct <= 1) {
          return { emoji: '🌑', labelEn: `Amavasya (New Moon • ${Math.min(1, illumPct)}%)`, labelTe: `అమావాస్య (అమావాస్య • ${Math.min(1, illumPct)}%)`, illum: 0.0, waxing: false, stage: 'New Moon' };
        }
        if (tithiIdx < 14) {
          const emoji = tithiIdx < 3 ? '🌒' : tithiIdx < 7 ? '🌓' : '🌔';
          const stage = tithiIdx < 6 ? 'Waxing Crescent' : (tithiIdx < 8 ? 'First Quarter' : 'Waxing Gibbous');
          return {
            emoji,
            labelEn: `Shukla Tithi ${tithiIdx + 1} (${illumPct}% Waxing)`,
            labelTe: `శుక్ల తిథి ${tithiIdx + 1} (${illumPct}% వృద్ధి)`,
            illum: illumFrac,
            waxing: true,
            stage
          };
        }
        const kDay = tithiIdx - 14;
        const emoji = kDay < 7 ? '🌖' : kDay < 11 ? '🌗' : '🌘';
        const stage = kDay < 6 ? 'Waning Gibbous' : (kDay < 8 ? 'Last Quarter' : 'Waning Crescent');
        return {
          emoji,
          labelEn: `Krishna Tithi ${kDay} (${illumPct}% Waning)`,
          labelTe: `కృష్ణ తిథి ${kDay} (${illumPct}% క్షీణత)`,
          illum: illumFrac,
          waxing: false,
          stage
        };
      }
  
      function updateMoonPhaseFromTithi(tithiIdx, elongationDeg = null) {
        const info = getMoonPhaseInfoFromTithi(tithiIdx, elongationDeg);
        const isTe = currentLang === 'te';
        const iconEl = document.getElementById('moonPhaseIcon');
        if (iconEl) iconEl.textContent = info.emoji;
        const badgeEl = document.getElementById('moonPhaseBadge');
        if (badgeEl) badgeEl.textContent = `${info.emoji} ${isTe ? info.labelTe : info.labelEn}`;
  
        const moonDot = document.getElementById('moonDot');
        const overlay = document.getElementById('moonPhaseOverlay');
        if (moonDot && overlay) {
          const cx = parseFloat(moonDot.getAttribute('cx') || '180');
          const cy = parseFloat(moonDot.getAttribute('cy') || '48');
          const r = parseFloat(moonDot.getAttribute('r') || '7.5');
          // Shade ONLY the unlit portion accurately:
          // Waxing (Shukla): lit on RIGHT, dark shadow on LEFT (sweep=1 goes left from top to bottom).
          // Waning (Krishna): lit on LEFT, dark shadow on RIGHT (sweep=0 goes right from top to bottom).
          if (tithiIdx === 14 || info.illum >= 0.99) {
            moonDot.setAttribute('fill', '#fef08a');
            overlay.setAttribute('d', '');
          } else if (tithiIdx === 29 || info.illum <= 0.01) {
            moonDot.setAttribute('fill', '#1e293b');
            overlay.setAttribute('d', '');
          } else if (info.waxing) {
            moonDot.setAttribute('fill', '#fef9c3');
            const darkFrac = 1 - info.illum;
            const rx = Math.max(0.4, Math.abs(1 - 2 * darkFrac) * r);
            const bulgeSweep = darkFrac > 0.5 ? 0 : 1;
            overlay.setAttribute('d', `M ${cx},${cy - r} A ${r},${r} 0 0,1 ${cx},${cy + r} A ${rx.toFixed(2)},${r} 0 0,${bulgeSweep} ${cx},${cy - r} Z`);
          } else {
            moonDot.setAttribute('fill', '#fef9c3');
            const darkFrac = 1 - info.illum;
            const rx = Math.max(0.4, Math.abs(1 - 2 * darkFrac) * r);
            const bulgeSweep = darkFrac > 0.5 ? 1 : 0;
            overlay.setAttribute('d', `M ${cx},${cy - r} A ${r},${r} 0 0,0 ${cx},${cy + r} A ${rx.toFixed(2)},${r} 0 0,${bulgeSweep} ${cx},${cy - r} Z`);
          }
        }
      }
  
      
      function syncLocationAcrossAllTabs(lat, lon, name, tz = 'Asia/Kolkata') {
        const cleanName = stripWardOrDivision(name) || name;
        userOrigin = {
          lat: Number(lat),
          lon: Number(lon),
          name: cleanName,
          cityCode: detectNearestHubCode(Number(lat), Number(lon))
        };
        // Also update or insert into `cities` so Clock & Panchangam use the exact same location
        const existingIdx = cities.findIndex(c => c.name.toLowerCase() === cleanName.toLowerCase());
        if (existingIdx !== -1) {
          selectedCityIndex = existingIdx;
        } else {
          const gpsSlot = cities.findIndex(c => c.label === 'Live GPS' || c.label === 'Selected Location');
          const entry = { name: cleanName, tz: tz || 'Asia/Kolkata', lat: Number(lat), lon: Number(lon), label: 'Selected Location' };
          if (gpsSlot !== -1) {
            cities[gpsSlot] = entry;
            selectedCityIndex = gpsSlot;
          } else {
            cities.unshift(entry);
            selectedCityIndex = 0;
          }
        }
        const o1 = document.getElementById('originLabel');
        if (o1) o1.textContent = cleanName;
        if (typeof fetchLiveNearestRailwayStationFromGps === 'function') {
          fetchLiveNearestRailwayStationFromGps(Number(lat), Number(lon)).then((st) => {
            if (st) {
              if (typeof updateOriginTerminalsDropdown === 'function') updateOriginTerminalsDropdown();
              const mSel = document.getElementById('modalBoardingSelect');
              const activeId = document.getElementById('templeModal')?.dataset?.activeTempleId;
              if (mSel && activeId && typeof window.openTempleModal === 'function') {
                const focusMode = document.getElementById('templeModal')?.dataset?.activeFocus || 'trains';
                window.openTempleModal(activeId, focusMode);
              }
            }
          }).catch(() => {});
        }
        if (typeof updateOriginTerminalsDropdown === 'function') updateOriginTerminalsDropdown();
        try {
          localStorage.setItem('panchtattva_shared_loc_v1', JSON.stringify({ lat: Number(lat), lon: Number(lon), name: cleanName, tz }));
        } catch (e) {}
        fetchCityTemperatures();
        if (typeof fetchOriginLiveTemp === 'function') fetchOriginLiveTemp();
        tickClocks();
        renderAll();
      }
  
      window.selectHomeIndiaCity = (val) => {
        if (!val) return;
        const [name, tz, latStr, lonStr] = val.split('|');
        const presetEl = document.getElementById('userLocationPreset');
        if (presetEl) {
          const matchOpt = Array.from(presetEl.options).find(o => o.value.toLowerCase().includes(name.toLowerCase()));
          if (matchOpt) presetEl.value = matchOpt.value;
        }
        syncLocationAcrossAllTabs(parseFloat(latStr), parseFloat(lonStr), name, tz || 'Asia/Kolkata');
      };
  
      let use24HourClock = false;
      try {
        use24HourClock = localStorage.getItem('panchtattva_24h_clock') === '1';
      } catch (e) {}
  
      window.toggleClockFormatSlider = (val) => {
        use24HourClock = String(val) === '1';
        try { localStorage.setItem('panchtattva_24h_clock', use24HourClock ? '1' : '0'); } catch (e) {}
        const lbl = document.getElementById('clockModeLabel');
        const sl = document.getElementById('clockFormatSlider');
        if (sl) sl.value = use24HourClock ? '1' : '0';
        if (lbl) lbl.textContent = use24HourClock ? '24h' : '12h';
        tickClocks();
      };
  
      const INDIAN_CITY_LANDMARKS = [
        { name: 'Bolarum, Secunderabad', lat: 17.5125, lon: 78.5110 },
        { name: 'Secunderabad', lat: 17.4948, lon: 78.5011 },
        { name: 'Hyderabad', lat: 17.3850, lon: 78.4867 },
        { name: 'Vijayawada', lat: 16.5062, lon: 80.6480 },
        { name: 'Visakhapatnam', lat: 17.6868, lon: 83.2185 },
        { name: 'Tirupati', lat: 13.6288, lon: 79.4192 },
        { name: 'Warangal', lat: 17.9689, lon: 79.5941 },
        { name: 'Bengaluru', lat: 12.9716, lon: 77.5946 },
        { name: 'Chennai', lat: 13.0827, lon: 80.2707 },
        { name: 'Mumbai', lat: 19.0760, lon: 72.8777 },
        { name: 'New Delhi', lat: 28.6139, lon: 77.2090 }
      ];
  
      function findNearestKnownPlace(lat, lon) {
        let best = INDIAN_CITY_LANDMARKS[0];
        let bestD = Infinity;
        for (const item of INDIAN_CITY_LANDMARKS) {
          const d = haversineKm(lat, lon, item.lat, item.lon);
          if (d < bestD) { bestD = d; best = item; }
        }
        return best.name;
      }
  
      function stripWardOrDivision(str) {
        if (!str) return '';
        return str
          .replace(/\b(ward|division|div)\s*[-#:]*\s*\d+\b/gi, '')
          .replace(/\s{2,}/g, ' ')
          .replace(/^[,\s-]+|[,\s-]+$/g, '')
          .trim();
      }
  
      async function resolvePlaceNameFromCoords(lat, lon) {
        const fallback = stripWardOrDivision(findNearestKnownPlace(lat, lon));
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&zoom=14&addressdetails=1`, {
            headers: { 'Accept': 'application/json' }
          });
          if (!res.ok) return fallback;
          const data = await res.json();
          const addr = data.address || {};
          const rawLoc = addr.suburb || addr.neighbourhood || addr.residential || addr.village || addr.town || addr.city_district || '';
          const rawCity = addr.city || addr.county || addr.state_district || '';
          const locality = stripWardOrDivision(rawLoc);
          const city = stripWardOrDivision(rawCity);
          if (locality && city && locality.toLowerCase() !== city.toLowerCase()) {
            return `${locality}, ${city}`;
          }
          return locality || city || fallback;
        } catch (e) {
          return fallback;
        }
      }
  
      window.useHomeGpsLocation = () => {
        const subEl = document.getElementById('heroCitySub');
        if (!navigator.geolocation) {
          if (subEl) subEl.textContent = 'GPS not supported on this browser';
          return;
        }
        if (subEl) subEl.textContent = 'Acquiring GPS & resolving exact place name...';
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            const lat = +pos.coords.latitude.toFixed(4);
            const lon = +pos.coords.longitude.toFixed(4);
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
            const [resolvedName] = await Promise.all([
              resolvePlaceNameFromCoords(lat, lon),
              fetchLiveNearestRailwayStationFromGps(lat, lon).catch(() => null)
            ]);
            syncLocationAcrossAllTabs(lat, lon, resolvedName, tz);
          },
          () => {
            if (subEl) subEl.textContent = 'GPS permission denied — select city from list';
          },
          { enableHighAccuracy: true, timeout: 10000 }
        );
      };
  
      function formatLocalizedDateShort(isoStr) {
        const d = new Date(isoStr + 'T12:00:00');
        if (currentLang === 'te') {
          const teMonths = ['జనవరి', 'ఫిబ్రవరి', 'మార్చి', 'ఏప్రిల్', 'మే', 'జూన్', 'జూలై', 'ఆగస్టు', 'సెప్టెంబర్', 'అక్టోబర్', 'నవంబర్', 'డిసెంబర్'];
          return `${String(d.getDate()).padStart(2, '0')} ${teMonths[d.getMonth()]} ${d.getFullYear()}`;
        }
        if (false) {
          const hiMonths = ['जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
          return `${String(d.getDate()).padStart(2, '0')} ${hiMonths[d.getMonth()]} ${d.getFullYear()}`;
        }
        return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
      }
  
      function findNextLunarMilestone(refDateObj, targetTithiIdx) {
        const isTe = currentLang === 'te';
        const isHi = false;
        const base = new Date(refDateObj.getFullYear(), refDateObj.getMonth(), refDateObj.getDate(), 12, 0, 0);
        for (let d = 0; d <= 32; d++) {
          const probe = new Date(base.getTime() + d * 86400000);
          const p = getPanchangam(probe, 'Asia/Kolkata');
          if (p.tithiIdx === targetTithiIdx) {
            const iso = `${probe.getFullYear()}-${String(probe.getMonth() + 1).padStart(2, '0')}-${String(probe.getDate()).padStart(2, '0')}`;
            const dp = formatLocalizedDateShort(iso);
            if (isTe) {
              return d === 0 ? `నేడు (${dp})` : d === 1 ? `రేపు (${dp})` : `${dp} (${d} రోజుల్లో)`;
            }
            if (isHi) {
              return d === 0 ? `आज (${dp})` : d === 1 ? `कल (${dp})` : `${dp} (${d} दिन में)`;
            }
            return d === 0 ? `Today (${dp})` : d === 1 ? `Tomorrow (${dp})` : `${dp} (in ${d}d)`;
          }
        }
        return '--';
      }
  
      function findNextUpcomingFestival(refDateObj) {
        const isTe = currentLang === 'te';
        const isHi = false;
        const isoRef = `${refDateObj.getFullYear()}-${String(refDateObj.getMonth() + 1).padStart(2, '0')}-${String(refDateObj.getDate()).padStart(2, '0')}`;
        const yr = refDateObj.getFullYear();
        const candidates = [
          ...(FEST_50YR[String(yr)] || []),
          ...(FEST_50YR[String(yr + 1)] || [])
        ].sort((a, b) => a.date.localeCompare(b.date));
  
        for (const item of candidates) {
          if (item.date >= isoRef) {
            const meta = FEST_META[item.key] || { te: item.key, en: item.key };
            const f = formatDateWithDay(item.date);
            const dp = formatLocalizedDateShort(item.date);
            const dayShort = isTe ? f.dayName.slice(0, 3) : isHi ? f.dayName.slice(0, 2) : f.dayName.slice(0, 3);
            const todayLbl = isTe ? 'నేడు' : isHi ? 'आज' : 'Today';
            return {
              name: pureScriptText(meta.te, meta.hi, meta.en),
              when: item.date === isoRef ? `${todayLbl} • ${dp}` : `${dp} (${dayShort})`
            };
          }
        }
        return { name: '--', when: '--' };
      }
  
      function updateCelestialTelemetry(nowDate, activeCity, panchang) {
        if (!panchang) return;
        const refDate = selectedDate || nowDate;
        const nextFest = findNextUpcomingFestival(refDate);
        const festNameEl = document.getElementById('celestialNextFestName');
        const festDateEl = document.getElementById('celestialNextFestDate');
        if (festNameEl) festNameEl.textContent = nextFest.name;
        if (festDateEl) festDateEl.textContent = nextFest.when;
  
        const nextFullEl = document.getElementById('celestialNextFull');
        if (nextFullEl) nextFullEl.textContent = findNextLunarMilestone(refDate, 14);
  
        const nextAmaEl = document.getElementById('celestialNextAmavasya');
        if (nextAmaEl) nextAmaEl.textContent = findNextLunarMilestone(refDate, 29);
  
        const stageEl = document.getElementById('celestialPhaseName');
        if (stageEl) stageEl.textContent = currentLang === 'te' ? 'రాబోయే విశేషాలు' : 'Upcoming Milestones';
      }
  
      // Classical Telugu Muhurtha Shastra & Vakya / Surya Siddhanta (Tangirala Lineage • Venkatrama & Co) Event Evaluator
      function getRecommendedTimeWindows(dateObj, activeCity) {
        const sun = calcSunTimes(dateObj, activeCity.lat, activeCity.lon, activeCity.tz);
        const span = (sun.ss.total - sun.sr.total + 1440) % 1440;
        const part = span / 8;
        const noon = sun.sr.total + span / 2;
        const dow = dateObj.getDay();
  
        // Identify forbidden Ashta-part slots (1-indexed 1..8) for Rahu Kalam & Yamagandam
        const rahuSlot = [8, 2, 7, 5, 6, 4, 3][dow];
        const yamaSlot = [5, 4, 3, 2, 1, 7, 6][dow];
        const gulikaSlot = [7, 6, 5, 4, 3, 2, 1][dow];
  
        const goodSlots = [];
        for (let s = 1; s <= 8; s++) {
          if (s !== rahuSlot && s !== yamaSlot) {
            goodSlots.push({ slot: s, start: sun.sr.total + (s - 1) * part, end: sun.sr.total + s * part });
          }
        }
        const abhijitStr = `${formatMin12(noon - 24)} – ${formatMin12(noon + 24)}`;
        const gulikaStr = `${formatMin12(sun.sr.total + (gulikaSlot - 1) * part)} – ${formatMin12(sun.sr.total + gulikaSlot * part)}`;
        const rahuStr = `${formatMin12(sun.sr.total + (rahuSlot - 1) * part)} – ${formatMin12(sun.sr.total + rahuSlot * part)}`;
        const primaryWindow = goodSlots[0] ? `${formatMin12(goodSlots[0].start)} – ${formatMin12(goodSlots[0].end)}` : abhijitStr;
        const secondaryWindow = goodSlots[1] ? `${formatMin12(goodSlots[1].start)} – ${formatMin12(goodSlots[1].end)}` : abhijitStr;
  
        return { primaryWindow, secondaryWindow, abhijitStr, gulikaStr, rahuStr };
      }
  
      function renderTeluguRitualSuitability(dateObj, panchang) {
        const gridEl = document.getElementById('teluguRitualSuitabilityGrid');
        const badgeEl = document.getElementById('muhurthamOverallBadge');
        const noteEl = document.getElementById('muhurthamShastraNote');
        if (!gridEl || !panchang) return;
  
        const activeCity = cities[selectedCityIndex] || cities[0];
        const win = getRecommendedTimeWindows(dateObj, activeCity);
  
        const dow = dateObj.getDay();
        const tIdx = panchang.tithiIdx;
        const tNum = (tIdx % 15) + 1;
        const isShukla = tIdx < 15;
        const nIdx = panchang.nakIdx;
        const sunRashi = panchang.sunRashiIdx;
  
        const isRikta = (tNum === 4 || tNum === 9 || tNum === 14);
        const isAmavasya = (tIdx === 29);
        const isAshtami = (tNum === 8);
        const isDhanurOrShunyaMasa = (sunRashi === 8 || sunRashi === 11);
  
        const dhruvaNak = [3, 11, 20, 25].includes(nIdx);
        const mriduNak = [4, 13, 16, 26].includes(nIdx);
        const kshipraNak = [0, 7, 12].includes(nIdx);
        const charaNak = [6, 14, 21, 22, 23].includes(nIdx);
        const avoidMajorCeremonyNak = [1, 8, 17, 18].includes(nIdx);
  
        const goodWeekday = [1, 3, 4, 5].includes(dow);
        const tithiClean = !isRikta && !isAmavasya && !isAshtami && tNum !== 1;
  
        const isTe = currentLang === 'te';
        const isHi = false;
  
        const mHdr = gridEl.closest('.glass')?.querySelector('h3');
        if (mHdr) {
          mHdr.textContent = isTe
            ? 'ముహూర్త & శుభకార్య అనుకూలత & సమయాలు'
            : isHi
              ? 'मुहूर्त एवं शुभ कार्य अनुकूलता व समय'
              : 'Ritual & Event Suitability & Time Windows';
        }
  
        // 1. Vivaham
        let marriageStatus = 'AVOID', marriageReason = '', marriageTime = '';
        if (isDhanurOrShunyaMasa) {
          marriageStatus = 'AVOID';
          marriageTime = isTe ? 'వివాహ ముహూర్తాలు నిషిద్ధం' : isHi ? 'विवाह समय वर्जित' : 'No wedding muhurtham';
          marriageReason = isTe
            ? (sunRashi === 8 ? 'ధనుర్మాసంలో వివాహ ముహూర్తాలు నిషిద్ధం; విష్ణు ఆరాధనకు ప్రశస్తం.' : 'మీన / శూన్య మాసంలో వివాహ, ఉపనయన కార్యక్రమాలు నిషిద్ధం.')
            : isHi
              ? (sunRashi === 8 ? 'धनुर्मास में विवाह कार्य वर्जित हैं; विष्णु आराधना श्रेष्ठ है।' : 'मीन / शून्य मास में विवाह व उपनयन वर्जित हैं।')
              : (sunRashi === 8 ? 'Dhanurmasam — Telugu tradition avoids weddings this month.' : 'Meena / Shunya Masam — Avoided for Vivaha per Telugu Panchangam.');
        } else if (!tithiClean || avoidMajorCeremonyNak) {
          marriageStatus = 'AVOID';
          marriageTime = isTe ? 'ప్రధాన వివాహానికి అనుకూలం కాదు' : isHi ? 'विवाह हेतु अनुकूल नहीं' : 'Not recommended for weddings';
          marriageReason = isTe
            ? `తిథి (${panchang.tithi}) లేదా నక్షత్రం (${panchang.nakshatra}) వివాహానికి అనుకూలం కాదు.`
            : isHi
              ? `तिथि (${panchang.tithi}) या नक्षत्र (${panchang.nakshatra}) विवाह हेतु अनुकूल नहीं है।`
              : `Tithi (${panchang.tithi}) or Nakshatra (${panchang.nakshatra}) is non-Vivaha.`;
        } else if ((dhruvaNak || mriduNak || [12, 14].includes(nIdx)) && goodWeekday) {
          marriageStatus = 'AUSPICIOUS';
          marriageTime = `${win.primaryWindow} (${isTe ? 'అభిజిత్' : 'Abhijit'}: ${win.abhijitStr})`;
          marriageReason = isTe
            ? `శుభ తిథి (${panchang.tithi}) + ${panchang.nakshatra} అనుకూలం; పురోహితుల నిర్దేశిత లగ్నంలో, రాహుకాలం (${win.rahuStr}) వర్జించి నిర్వహించండి.`
            : isHi
              ? `शुभ तिथि (${panchang.tithi}) + ${panchang.nakshatra} अनुकूल; राहुकाल (${win.rahuStr}) त्यागकर पुरोहित द्वारा तय लग्न में करें।`
              : `Shubha Tithi (${panchang.tithi}) + ${panchang.nakshatra}; confirm exact Lagna with Purohit outside Rahu Kalam (${win.rahuStr}).`;
        } else {
          marriageStatus = 'MODERATE';
          marriageTime = `${win.primaryWindow} / ${win.abhijitStr}`;
          marriageReason = isTe
            ? `రాహుకాలం (${win.rahuStr}), దుర్ముహూర్తం వర్జించి ఈ శుభ సమయంలో పురోహితుల సలహాతో లగ్నం నిర్ణయించవచ్చు.`
            : isHi
              ? `राहुकाल (${win.rahuStr}) व दुर्मुहूर्त छोड़कर इस समय में पुरोहित परामर्श से लग्न देखें।`
              : `In this window (outside Rahu Kalam ${win.rahuStr}), confirm exact Lagna with a Siddhanti.`;
        }
  
        // 2. Nischitartham
        let engStatus = 'MODERATE', engReason = '', engTime = '';
        if (isAmavasya || isRikta || avoidMajorCeremonyNak) {
          engStatus = 'AVOID';
          engTime = isTe ? 'నిశ్చితార్థానికి వర్జ్యం' : isHi ? 'सगाई हेतु वर्ज्य' : 'Avoid engagement';
          engReason = isTe
            ? 'రిక్తా తిథులు, అమావాస్య లేదా భరణి/ఆశ్లేష/జ్యేష్ఠ/మూల నక్షత్రాలలో నిశ్చితార్థం నిషిద్ధం.'
            : isHi
              ? 'रिक्ता तिथि, अमावस्या या भरणी/आश्लेषा/ज्येष्ठा/मूल में सगाई वर्जित है।'
              : 'Avoid engagement on Rikta Tithi, Amavasya, or Bharani/Ashlesha/Jyeshtha/Moola.';
        } else if (isShukla && tithiClean && (dhruvaNak || mriduNak || kshipraNak)) {
          engStatus = 'AUSPICIOUS';
          engTime = `${win.primaryWindow} / ${win.abhijitStr}`;
          engReason = isTe
            ? `శుక్ల పక్ష ${panchang.tithi} + ${panchang.nakshatra} తాంబూల/నిశ్చితార్థాలకు అనుకూలం; రాహుకాలం (${win.rahuStr}) మినహాయించండి.`
            : isHi
              ? `शुक्ल पक्ष ${panchang.tithi} + ${panchang.nakshatra} सगाई हेतु शुभ; राहुकाल (${win.rahuStr}) छोड़कर करें।`
              : `Shukla Paksha ${panchang.tithi} + ${panchang.nakshatra} favors engagement; avoid Rahu Kalam (${win.rahuStr}).`;
        } else {
          engStatus = 'MODERATE';
          engTime = `${win.abhijitStr} / ${win.secondaryWindow}`;
          engReason = isTe
            ? `రాహుకాలం (${win.rahuStr}) మరియు యమగండం మినహాయించి ఈ సమయంలో నిర్వహించవచ్చు.`
            : isHi
              ? `राहुकाल (${win.rahuStr}) व यमगंड को छोड़कर इस समय में किया जा सकता है।`
              : `Favorable during Abhijit/day window excluding Rahu Kalam (${win.rahuStr}) & Yamagandam.`;
        }
  
        // 3. Gruhapravesham
        let gruhaStatus = 'AVOID', gruhaReason = '', gruhaTime = '';
        if (isDhanurOrShunyaMasa || isAmavasya || isRikta || avoidMajorCeremonyNak) {
          gruhaStatus = 'AVOID';
          gruhaTime = isTe ? 'గృహప్రవేశానికి నిషిద్ధం' : isHi ? 'गृहप्रवेश वर्जित' : 'Avoid housewarming';
          gruhaReason = isTe
            ? (isDhanurOrShunyaMasa ? 'ధనుర్మాస / శూన్య మాసాలలో గృహప్రవేశం, వాస్తు హోమం నిషిద్ధం.' : `${panchang.tithi} / ${panchang.nakshatra} గృహప్రవేశానికి అనుకూలం కాదు.`)
            : isHi
              ? (isDhanurOrShunyaMasa ? 'धनुर्मास / शून्य मास में गृहप्रवेश व वास्तु पूजन वर्जित है।' : `${panchang.tithi} / ${panchang.nakshatra} गृहप्रवेश हेतु अनुकूल नहीं।`)
              : (isDhanurOrShunyaMasa ? 'Dhanurmasam / Shunya Masam — Gruhapravesham is avoided.' : `Avoid housewarming on ${panchang.tithi} / ${panchang.nakshatra}.`);
        } else if (isShukla && (dhruvaNak || mriduNak || nIdx === 7 || nIdx === 12) && goodWeekday) {
          gruhaStatus = 'AUSPICIOUS';
          gruhaTime = `${win.primaryWindow} (${isTe ? 'ఉదయ శుభ వేళ' : 'Morning Window'})`;
          gruhaReason = isTe
            ? `${panchang.nakshatra} + ${panchang.tithi} వాస్తు పూజ, పాలు పొంగించడం, గృహప్రవేశానికి శుభప్రదం; రాహుకాలం (${win.rahuStr}) వద్దు.`
            : isHi
              ? `${panchang.nakshatra} + ${panchang.tithi} वास्तु पूजन व गृहप्रवेश हेतु शुभ; राहुकाल (${win.rahuStr}) से बचें।`
              : `${panchang.nakshatra} + ${panchang.tithi} favors Vastu Puja & Gruhapravesham; avoid Rahu Kalam (${win.rahuStr}).`;
        } else {
          gruhaStatus = 'MODERATE';
          gruhaTime = `${win.primaryWindow}`;
          gruhaReason = isTe
            ? `శుభ లగ్నంలో తాత్కాలిక/అద్దె గృహ ప్రవేశానికి ఈ సమయంలో పరిశీలించవచ్చు; నూతన గృహానికి రోహిణి/పుష్యమి/ఉత్తర/రేవతి శ్రేష్టం.`
            : isHi
              ? `शुभ लग्न में अस्थायी प्रवेश इस समय विचारणीय; नए घर के लिए रोहिणी/पुष्य/उत्तरा/रेवती श्रेष्ठ।`
              : `Consider in this window for temporary/rented entry; for new homes prefer Rohini/Pushya/Uttara/Revati.`;
        }
  
        // 4. New Beginnings
        let newStartStatus = 'MODERATE', newStartReason = '', newStartTime = '';
        if (isAmavasya || isRikta) {
          newStartStatus = 'AVOID';
          newStartTime = isTe ? 'కొత్త కార్యక్రమాలకు వర్జ్యం' : isHi ? 'नए कार्य वर्ज्य' : 'Avoid new launches';
          newStartReason = isTe
            ? `రిక్తా తిథి (${panchang.tithi}) లేదా అమావాస్య కొత్త వ్యాపార/కార్యారంభాలకు తగినది కాదు.`
            : isHi
              ? `रिक्ता तिथि (${panchang.tithi}) या अमावस्या नए कार्य आरंभ हेतु अनुपयुक्त।`
              : `Rikta Tithi (${panchang.tithi}) or Amavasya is unsuitable for new ventures.`;
        } else if (isShukla && (kshipraNak || dhruvaNak || mriduNak)) {
          newStartStatus = 'AUSPICIOUS';
          newStartTime = `${win.primaryWindow} / ${win.abhijitStr}`;
          newStartReason = isTe
            ? `శుక్ల పక్ష ${panchang.tithi} + ${panchang.nakshatra} నూతన కార్యాలు, వ్యాపారం, అక్షరాభ్యాసానికి శుభం.`
            : isHi
              ? `शुक्ल पक्ष ${panchang.tithi} + ${panchang.nakshatra} नए कार्य व व्यापार के लिए शुभ।`
              : `Shukla Paksha ${panchang.tithi} + ${panchang.nakshatra} favors new business & learning.`;
        } else {
          newStartStatus = 'MODERATE';
          newStartTime = `${win.abhijitStr} (${isTe ? 'గుళిక' : 'Gulika'}: ${win.gulikaStr})`;
          newStartReason = isTe
            ? `ఈ సమయంలో లేదా గుళిక కాలంలో ప్రారంభించవచ్చు; రాహుకాలం (${win.rahuStr}) తప్పక వర్జించాలి.`
            : isHi
              ? `इस समय या गुलिक काल में आरंभ करें; राहुकाल (${win.rahuStr}) वर्जित रखें।`
              : `Suitable during this window or Gulika Kalam; strictly avoid Rahu Kalam (${win.rahuStr}).`;
        }
  
        // 5. Prayanam
        let travelStatus = 'MODERATE', travelReason = '', travelTime = '';
        if (isAmavasya || tNum === 14 || [1, 2, 8].includes(nIdx)) {
          travelStatus = 'AVOID';
          travelTime = isTe ? 'దూర ప్రయాణం వాయిదా మేలు' : isHi ? 'लंबी यात्रा टालें' : 'Postpone long travel';
          travelReason = isTe
            ? 'చతుర్దశి/అమావాస్య లేదా భరణి/కృత్తిక/ఆశ్లేష నక్షత్రాలలో దూర ప్రయాణాలు వాయిదా వేయడం మంచిది.'
            : isHi
              ? 'चतुर्दशी/अमावस्या या भरणी/कृत्तिका/आश्लेषा में लंबी यात्रा टालना उचित है।'
              : 'Chaturdashi/Amavasya or Bharani/Krittika/Ashlesha suggests postponing long journeys.';
        } else if (kshipraNak || charaNak || mriduNak) {
          travelStatus = 'AUSPICIOUS';
          travelTime = `${win.primaryWindow} / ${win.secondaryWindow}`;
          travelReason = isTe
            ? `${panchang.nakshatra} ప్రయాణాలు, తీర్థయాత్రలు మరియు వాహన కొనుగోలుకు శుభప్రదం (రాహుకాలం ${win.rahuStr} తప్పించి).`
            : isHi
              ? `${panchang.nakshatra} यात्रा, तीर्थयात्रा व वाहन कार्य हेतु शुभ (राहुकाल ${win.rahuStr} छोड़कर)।`
              : `${panchang.nakshatra} favors travel, Yatra & vehicles (avoid Rahu Kalam ${win.rahuStr}).`;
        } else {
          travelStatus = 'MODERATE';
          travelTime = `${win.secondaryWindow} / ${win.abhijitStr}`;
          travelReason = isTe
            ? `సాధారణ ప్రయాణాలకు ఈ సమయం అనుకూలం; బయలుదేరే ముందు దిశ శూల & రాహుకాలం (${win.rahuStr}) చూడండి.`
            : isHi
              ? `सामान्य यात्रा के लिए यह समय अनुकूल; प्रस्थान से पूर्व दिशा शूल व राहुकाल (${win.rahuStr}) देखें।`
              : `Good in this window for routine travel; check Disha Shoola & avoid Rahu Kalam (${win.rahuStr}).`;
        }
  
        const items = [
          { icon: '💍', title: isTe ? 'వివాహం' : isHi ? 'विवाह' : 'Vivaham (Marriage)', status: marriageStatus, time: marriageTime, reason: marriageReason },
          { icon: '🤝', title: isTe ? 'నిశ్చితార్థం' : isHi ? 'सगाई / निश्चय' : 'Nischitartham (Engagement)', status: engStatus, time: engTime, reason: engReason },
          { icon: '🏠', title: isTe ? 'గృహప్రవేశం' : isHi ? 'गृहप्रवेश' : 'Gruhapravesham (Housewarming)', status: gruhaStatus, time: gruhaTime, reason: gruhaReason },
          { icon: '🚀', title: isTe ? 'నూతన కార్యాలు & వ్యాపారం' : isHi ? 'नए कार्य एवं व्यापार' : 'New Beginnings & Business', status: newStartStatus, time: newStartTime, reason: newStartReason },
          { icon: '🚆', title: isTe ? 'ప్రయాణం & యాత్ర' : isHi ? 'यात्रा एवं तीर्थाटन' : 'Prayanam (Travel & Yatra)', status: travelStatus, time: travelTime, reason: travelReason }
        ];
  
        const goodCount = items.filter(i => i.status === 'AUSPICIOUS').length;
        if (badgeEl) {
          badgeEl.textContent = goodCount >= 3
            ? (isTe ? '✅ శుభ దినం' : isHi ? '✅ शुभ दिन' : '✅ Shubha Dinam')
            : goodCount >= 1
              ? (isTe ? '⚖️ మిశ్రమ / ఎంపిక' : isHi ? '⚖️ मिश्रित / चयनित' : '⚖️ Mixed / Selective')
              : (isTe ? '⚠️ వర్జ్యం / జాగ్రత్త' : isHi ? '⚠️ वर्ज्य / सावधानी' : '⚠️ Varjya / Avoid Major');
          badgeEl.className = `text-[10px] font-mono px-2 py-0.5 rounded-full border ${
            goodCount >= 3
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
              : goodCount >= 1
                ? 'bg-amber-500/20 text-amber-200 border-amber-400/30'
                : 'bg-rose-500/20 text-rose-300 border-rose-400/30'
          }`;
        }
  
        if (noteEl) {
          noteEl.textContent = isTe
            ? `తెలుగు ముహూర్త శాస్త్ర ప్రకారం (${panchang.teluguMonth}, ${panchang.paksha}, ${panchang.tithi}, ${panchang.nakshatra}) • రాహుకాలం: ${win.rahuStr} • అభిజిత్: ${win.abhijitStr}.`
            : isHi
              ? `मुहूर्त शास्त्र के अनुसार (${panchang.teluguMonth}, ${panchang.paksha}, ${panchang.tithi}, ${panchang.nakshatra}) • राहुकाल: ${win.rahuStr} • अभिजीत: ${win.abhijitStr}।`
              : `Evaluated per Telugu Muhurtha Shastra (${panchang.teluguMonth}, ${panchang.paksha}, ${panchang.tithi}, ${panchang.nakshatra}) • Rahu Kalam: ${win.rahuStr} • Abhijit: ${win.abhijitStr}.`;
        }
  
        gridEl.innerHTML = items.map(it => {
          const badgeCls = it.status === 'AUSPICIOUS'
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35'
            : it.status === 'MODERATE'
              ? 'bg-amber-500/20 text-amber-200 border-amber-400/35'
              : 'bg-rose-500/20 text-rose-300 border-rose-400/35';
          const statusLbl = it.status === 'AUSPICIOUS'
            ? (isTe ? '✅ శుభం' : isHi ? '✅ शुभ' : '✅ Auspicious')
            : it.status === 'MODERATE'
              ? (isTe ? '⚖️ ఎంపిక' : isHi ? '⚖️ चयनित' : '⚖️ Selective')
              : (isTe ? '🚫 వర్జ్యం' : isHi ? '🚫 वर्ज्य' : '🚫 Avoid');
          return `
            <div class="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div class="flex items-center justify-between gap-2">
                <span class="font-bold text-white">${it.icon} ${it.title}</span>
                <span class="text-[10px] font-mono px-2 py-0.5 rounded-full border ${badgeCls}">${statusLbl}</span>
              </div>
              <div class="text-[10px] font-mono text-sky-300">🕒 ${it.time}</div>
              <p class="text-[11px] text-slate-300 leading-snug">${it.reason}</p>
            </div>
          `;
        }).join('');
      }
  
      function populateLocationCascades() {
        const stSel = document.getElementById('stateFilter');
        const distSel = document.getElementById('districtFilter');
        const mandSel = document.getElementById('mandalFilter');
        if (!stSel || !distSel || !mandSel) return;
  
        const stVal = stSel.value;
        const prevDist = distSel.value;
        const prevMand = mandSel.value;
  
        const districts = new Set();
        BASE_TEMPLES.forEach(t => {
          if (stVal === 'ALL' || t.state === stVal) {
            if (t.district) districts.add(t.district);
          }
        });
        if (stVal !== 'ALL' && INDIA_DIVISIONS[stVal]) {
          Object.keys(INDIA_DIVISIONS[stVal]).forEach(d => districts.add(d));
        }
        const sortedDist = Array.from(districts).sort();
        distSel.innerHTML = `<option value="ALL">🏛️ All Districts (${sortedDist.length})</option>` +
          sortedDist.map(d => `<option value="${d}">${d}</option>`).join('');
        distSel.value = sortedDist.includes(prevDist) ? prevDist : 'ALL';
  
        const distVal = distSel.value;
        const mandals = new Set();
        BASE_TEMPLES.forEach(t => {
          if ((stVal === 'ALL' || t.state === stVal) && (distVal === 'ALL' || t.district === distVal)) {
            if (t.mandal) mandals.add(t.mandal);
          }
        });
        if (stVal !== 'ALL' && distVal !== 'ALL' && INDIA_DIVISIONS[stVal]?.[distVal]) {
          Object.keys(INDIA_DIVISIONS[stVal][distVal]).forEach(m => mandals.add(m));
        }
        const sortedMand = Array.from(mandals).sort();
        mandSel.innerHTML = `<option value="ALL">🌿 All Mandals (${sortedMand.length})</option>` +
          sortedMand.map(m => `<option value="${m}">${m}</option>`).join('');
        mandSel.value = sortedMand.includes(prevMand) ? prevMand : 'ALL';
      }
  
      window.onStateFilterChange = () => {
        const distSel = document.getElementById('districtFilter');
        const mandSel = document.getElementById('mandalFilter');
        if (distSel) distSel.value = 'ALL';
        if (mandSel) mandSel.value = 'ALL';
        populateLocationCascades();
        renderTemples();
      };
  
      window.onDistrictFilterChange = () => {
        const mandSel = document.getElementById('mandalFilter');
        if (mandSel) mandSel.value = 'ALL';
        populateLocationCascades();
        renderTemples();
      };
  
      let selectedFiftyYear = 2026;
  
      window.selectFestivalYear = (yr) => {
        selectedFiftyYear = yr;
        renderFiftyYearArchive();
      };
  
      window.jumpToFestivalDate = (isoDate) => {
        if (!isoDate) return;
        datePicker.value = isoDate;
        selectedDate = new Date(isoDate + 'T12:00:00');
        calViewYear = selectedDate.getFullYear();
        calViewMonth = selectedDate.getMonth();
        expandedFestivalDate = isoDate;
        renderAll();
        const card = document.getElementById('selectedDateDetailCard');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
  
  
      function normalizeFestDedupKey(dateStr, fObj) {
        const teBase = (fObj.te || '').replace(/\s*\([^)]*\)/g, '').replace(/[&·•\-–—]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
        return `${dateStr}|${teBase}`;
      }
  
      function getFestivalsForDate(isoStr) {
        const yrStr = (isoStr || '').slice(0, 4);
        const out = [];
        const seen = new Set();
  
        (ALL_FESTIVALS || []).forEach(f => {
          if (f.date === isoStr) {
            const keyId = normalizeFestDedupKey(f.date, f);
            if (!seen.has(keyId)) {
              seen.add(keyId);
              out.push(f);
            }
          }
        });
  
        const yrList = FEST_50YR[yrStr] || [];
        yrList.forEach(item => {
          if (item.date === isoStr) {
            const meta = FEST_META[item.key] || { te: item.key, en: item.key, category: 'religious', desc: '', story: [] };
            const cand = {
              date: item.date,
              te: meta.te,
              en: meta.en,
              category: meta.category || 'religious',
              desc: meta.desc || '',
              story: meta.story || [],
              teStory: meta.teStory,
              hiStory: meta.hiStory
            };
            const keyId = normalizeFestDedupKey(item.date, cand);
            if (!seen.has(keyId)) {
              seen.add(keyId);
              out.push(cand);
            }
          }
        });
  
        return out;
      }
  
      window.jumpCalendarYear = (yrVal) => {
        const yNum = parseInt(yrVal, 10);
        if (!isNaN(yNum) && yNum >= 2026 && yNum <= 2075) {
          calViewYear = yNum;
          selectedFiftyYear = yNum;
          renderCalendar();
        if (currentLang === "te") enforcePureTeluguDom();
          renderFiftyYearArchive();
        }
      };
  
      
      function formatFestivalDisplayTitle(rawStr) {
        if (!rawStr) return '';
        const cleaned = String(rawStr)
          .replace(/_/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        return cleaned.replace(/(^|[\s(\u2014–-])([a-z])/g, (m, sep, ch) => sep + ch.toUpperCase());
      }
  
      function renderFiftyYearArchive() {
        const btnGrid = document.getElementById('fiftyYearButtonsGrid');
        const panel = document.getElementById('fiftyYearFestivalsPanel');
        const titleEl = document.getElementById('fiftyYearTitle');
        const badgeEl = document.getElementById('fiftyYearCountBadge');
        if (!btnGrid || !panel) return;
  
        const years = [];
        for (let y = 2026; y <= 2075; y++) years.push(y);
  
        btnGrid.innerHTML = years.map(y => {
          const active = y === selectedFiftyYear;
          return `<button type="button" onclick="selectFestivalYear(${y})" class="px-2.5 py-1 rounded-lg text-[11px] font-mono shrink-0 ${active ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-white/10 text-slate-200 hover:bg-white/15'}">${y}</button>`;
        }).join('');
  
        const list = FEST_50YR[String(selectedFiftyYear)] || [];
        if (titleEl) titleEl.textContent = `Festivals & Pandugalu in ${selectedFiftyYear} (${list.length} dates)`;
        if (badgeEl) badgeEl.textContent = String(selectedFiftyYear);
  
        panel.innerHTML = list.map(item => {
          const meta = FEST_META[item.key] || { te: item.key, en: item.key, category: 'religious' };
          const dtInfo = formatDateWithDay(item.date);
          const label = pureScriptText(meta.te, meta.hi, meta.en);
          const fEmoji = meta.emoji || (meta.category === 'national' ? '🇮🇳' : '🪔');
          return `
            <div onclick="jumpToFestivalDate('${item.date}')" class="cursor-pointer flex items-center justify-between gap-2 p-2.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-white/5 to-orange-500/10 hover:from-amber-500/20 hover:to-orange-500/20 border border-amber-400/20 text-xs">
              <div class="min-w-0 truncate flex items-center gap-1.5">
                <span class="text-base shrink-0">${fEmoji}</span>
                <span class="font-sans font-bold text-white truncate">${formatFestivalDisplayTitle(label)}</span>
              </div>
              <div class="text-right font-mono shrink-0">
                <span class="text-amber-300 font-bold">${item.date}</span>
                <span class="text-slate-400 text-[10px] ml-1">(${dtInfo.dayName.slice(0, 3)})</span>
              </div>
            </div>
          `;
        }).join('');
      }
  
      function tickClocks() {
        const now = new Date();
        const activeCity = cities[selectedCityIndex] || cities[0];
        const slEl = document.getElementById('clockFormatSlider');
        const mLblEl = document.getElementById('clockModeLabel');
        if (slEl && String(slEl.value) !== (use24HourClock ? '1' : '0')) slEl.value = use24HourClock ? '1' : '0';
        if (mLblEl) mLblEl.textContent = use24HourClock ? '24h' : '12h';
        document.getElementById('heroTime').textContent = now.toLocaleTimeString(use24HourClock ? 'en-GB' : 'en-US', { timeZone: activeCity.tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: !use24HourClock });
        document.getElementById('heroDate').textContent = now.toLocaleDateString('en-IN', { timeZone: activeCity.tz, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
        const heroTempEl = document.getElementById('heroCityTemp');
        if (heroTempEl) heroTempEl.textContent = getCityTempLabel(activeCity);
  
        // Update Sun Dot position along Quadratic Bezier M 32 108 Q 180 -12 328 108
        const sun = calcSunTimes(selectedDate, activeCity.lat, activeCity.lon, activeCity.tz);
        const cityParts = new Date(now.toLocaleString('en-US', { timeZone: activeCity.tz }));
        const curMin = cityParts.getHours() * 60 + cityParts.getMinutes();
        const progress = Math.max(0.02, Math.min(0.98, (curMin - sun.sr.total) / Math.max(1, sun.spanMin)));
        const bx = (1 - progress) * (1 - progress) * 32 + 2 * (1 - progress) * progress * 180 + progress * progress * 328;
        const by = (1 - progress) * (1 - progress) * 108 + 2 * (1 - progress) * progress * (-12) + progress * progress * 108;
        const sunDot = document.getElementById('sunDot');
        const sunHalo = document.getElementById('sunHalo');
        if (sunDot) { sunDot.setAttribute('cx', bx.toFixed(1)); sunDot.setAttribute('cy', by.toFixed(1)); }
        if (sunHalo) { sunHalo.setAttribute('cx', bx.toFixed(1)); sunHalo.setAttribute('cy', by.toFixed(1)); }
        const dayTagEl = document.getElementById('heroDayRel');
        if (dayTagEl) dayTagEl.textContent = getRelativeDayTag(now, activeCity.tz);
        try { updateSkyAndLunarArcs(activeCity, now, sun, curMin); } catch (e) {}
        try { updateGoldenHourAndOverlap(now, activeCity, sun); } catch (e) {}
        try { const pNow = getPanchangam(now, activeCity.tz); updateMoonPhaseFromTithi(pNow.tithiIdx, ((pNow.moonSid - pNow.sunSid) % 360 + 360) % 360); updateCelestialTelemetry(now, activeCity, pNow); } catch (e) {}
  
        document.getElementById('cityList').innerHTML = cities.map((c, idx) => `
          <div onclick="pickCity(${idx})" class="${idx===selectedCityIndex?'gold-border bg-amber-500/10':'glass'} rounded-2xl p-3 cursor-pointer relative">
            <div class="flex items-center justify-between gap-1">
              <div class="text-xs font-bold text-white truncate">${localizePlaceName(c.name)}</div>
              ${cities.length > 1 ? `<button type="button" onclick="deleteCity(event, ${idx})" title="Remove city" class="w-5 h-5 rounded-full bg-white/10 hover:bg-rose-500/30 text-slate-300 hover:text-rose-200 text-[10px] flex items-center justify-center shrink-0">✕</button>` : ''}
            </div>
            <div class="flex items-center justify-between gap-1 mt-1"><span class="text-base font-mono font-bold text-amber-300">${now.toLocaleTimeString('en-US',{timeZone:c.tz,hour:'2-digit',minute:'2-digit',hour12:true})}</span><span class="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-slate-300">${getRelativeDayTag(now, c.tz)}</span></div>
            <div class="mt-1.5 space-y-1">
              <div class="text-[10px] text-slate-400 truncate">${currentLang === 'te' ? c.label.replace('IST • Home', 'భారత సమయం • స్వస్థానం').replace('Selected Location', 'ఎంచుకున్న ప్రదేశం') : c.label}</div>
              <div class="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-rose-500/15 text-rose-200 leading-snug break-words">${getCityTempLabel(c)}</div>
            </div>
          </div>
        `).join('');
      }
  
      // 4. TRADITIONAL VAKYA / SURYA SIDDHANTA PANCHANGAM ENGINE (Tangirala Family Lineage • Sri Venkatrama & Co)
      const TITHIS_EN = ['Padyami','Vidiya','Tadiya','Chavithi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi','Pournami','Padyami','Vidiya','Tadiya','Chavithi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi','Amavasya'];
      const TITHIS_TE = ['పాడ్యమి','విదియ','తదియ','చవితి','పంచమి','షష్ఠి','సప్తమి','అష్టమి','నవమి','దశమి','ఏకాదశి','ద్వాదశి','త్రయోదశి','చతుర్దశి','పౌర్ణమి','పాడ్యమి','విదియ','తదియ','చవితి','పంచమి','షష్ఠి','సప్తమి','అష్టమి','నవమి','దశమి','ఏకాదశి','ద్వాదశి','త్రయోదశి','చతుర్దశి','అమావాస్య'];
      const TITHIS_HI = ['प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी','षष्ठी','सप्तमी','अष्टमी','नवमी','दशमी','एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी','पूर्णिमा','प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी','षष्ठी','सप्तमी','अष्टमी','नवमी','दशमी','एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी','अमावस्या'];
  
      const NAK_EN = ['Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushyami','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Moola','Purvashadha','Uttarashadha','Shravanam','Dhanishtha','Shatabhisha','Purvabhadra','Uttarabhadra','Revati'];
      const NAK_TE = ['అశ్విని','భరణి','కృత్తిక','రోహిణి','మృగశిర','ఆర్ద్ర','పునర్వసు','పుష్యమి','ఆశ్లేష','మఖ','పుబ్బ','ఉత్తర','హస్త','చిత్త','స్వాతి','విశాఖ','అనూరాధ','జ్యేష్ఠ','మూల','పూర్వాషాఢ','ఉత్తరాషాఢ','శ్రవణం','ధనిష్ఠ','శతభిషం','పూర్వాభాద్ర','ఉత్తరాభాద్ర','రేవతి'];
      const NAK_HI = ['अश्विनी','भरणी','कृत्तिका','रोहिणी','मृगशिरा','आर्द्रा','पुनर्वसु','पुष्य','आश्लेषा','मघा','पूर्वा फाल्गुनी','उत्तरा फाल्गुनी','हस्त','चित्रा','स्वाति','विशाखा','अनुराधा','ज्येष्ठा','मूल','पूर्वाषाढ़ा','उत्तराषाढ़ा','श्रवण','धनिष्ठा','शतभिषा','पूर्वाभाद्रपद','उत्तराभाद्रपद','रेवती'];
  
      const YOGAS_EN = ['Vishkambha','Priti','Ayushman','Saubhagya','Shobhana','Atiganda','Sukarma','Dhriti','Shoola','Ganda','Vriddhi','Dhruva','Vyaghata','Harshana','Vajra','Siddhi','Vyatipata','Variyan','Parigha','Shiva','Siddha','Sadhya','Shubha','Shukla','Brahma','Indra','Vaidhriti'];
      const YOGAS_TE = ['విష్కంభ','ప్రీతి','ఆయుష్మాన్','సౌభాగ్య','శోభన','అతిగండ','సుకర్మ','ధృతి','శూల','గండ','వృద్ధి','ధ్రువ','వ్యాఘాత','హర్షణ','వజ్ర','సిద్ధి','వ్యతీపాత','వరీయాన్','పరిఘ','శివ','సిద్ధ','సాధ్య','శుభ','శుక్ల','బ్రహ్మ','ఇంద్ర','వైధృతి'];
  
      const KARANAS_EN = ['Bava','Balava','Kaulava','Taitila','Garaja','Vanija','Vishti (Bhadra)'];
      const KARANAS_TE = ['బవ','బాలవ','కౌలవ','తైతిల','గరజ','వణిజ','విష్టి (భద్ర)'];
  
      const RASHIS_EN = ['Mesha (Aries)','Vrishabha (Taurus)','Mithuna (Gemini)','Karkataka (Cancer)','Simha (Leo)','Kanya (Virgo)','Tula (Libra)','Vrischika (Scorpio)','Dhanus (Sagittarius)','Makara (Capricorn)','Kumbha (Aquarius)','Meena (Pisces)'];
      const RASHIS_TE = ['మేష రాశి','వృషభ రాశి','మిథున రాశి','కర్కాటక రాశి','సింహ రాశి','కన్యా రాశి','తులా రాశి','వృశ్చిక రాశి','ధనుస్సు రాశి','మకర రాశి','కుంభ రాశి','మీన రాశి'];
      const RASHIS_HI = ['मेष राशि','वृषभ राशि','मिथुन राशि','कर्क राशि','सिंह राशि','कन्या राशि','तुला राशि','वृश्चिक राशि','धनु राशि','मकर राशि','कुंभ राशि','मीन राशि'];
  
      const RASHI_LORDS = ['Kuja (Mars)','Shukra (Venus)','Budha (Mercury)','Chandra (Moon)','Surya (Sun)','Budha (Mercury)','Shukra (Venus)','Kuja (Mars)','Guru (Jupiter)','Shani (Saturn)','Shani (Saturn)','Guru (Jupiter)'];
      const MONTHS_EN = ['Chaitra Masam','Vaishakha Masam','Jyeshtha Masam','Ashadha Masam','Shravana Masam','Bhadrapada Masam','Ashwayuja Masam','Kartika Masam','Margashira Masam','Pushya Masam','Magha Masam','Phalguna Masam'];
      const MONTHS_TE = ['చైత్ర మాసం','వైశాఖ మాసం','జ్యేష్ఠ మాసం','ఆషాఢ మాసం','శ్రావణ మాసం','భాద్రపద మాసం','ఆశ్వయుజ మాసం','కార్తీక మాసం','మార్గశిర మాసం','పుష్య మాసం','మాఘ మాసం','ఫాల్గుణ మాసం'];
  
      function getJulianDay(dateObj) {
        let y = dateObj.getUTCFullYear();
        let m = dateObj.getUTCMonth() + 1;
        const d = dateObj.getUTCDate() + (dateObj.getUTCHours() + dateObj.getUTCMinutes() / 60 + dateObj.getUTCSeconds() / 3600) / 24;
        if (m <= 2) { y -= 1; m += 12; }
        const A = Math.floor(y / 100);
        const B = 2 - A + Math.floor(A / 4);
        return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
      }
  
      const SS_MAHAYUGA_DAYS = 1577917828.0;
      const SS_KALI_EPOCH_JD = 588465.28954; // Kali Yuga Epoch (Feb 17/18, 3102 BCE Ujjain midnight)
  
      let currentAyanamshaMode = 'lahiri';
      let currentSampradayaMode = 'smarta';
      let currentMasamMode = 'amanta';
      try {
        currentAyanamshaMode = localStorage.getItem('panchtattva_ayanamsha') || 'lahiri';
        currentSampradayaMode = localStorage.getItem('panchtattva_sampradaya') || 'smarta';
        currentMasamMode = localStorage.getItem('panchtattva_masam') || 'amanta';
      } catch (e) {}
  
      function getActiveAyanamsha(jd) {
        if (currentAyanamshaMode === 'surya') {
          const yearsSinceZeroAyan = (jd - 1903396.8) / 365.25875648;
          return yearsSinceZeroAyan * (54.0 / 3600.0) - 1.35;
        }
        // Chitrapaksha (Lahiri • Drik Siddhanta): 23°51'25.5" at J2000.0 + 50.288"/year
        const yearsFromJ2000 = (jd - 2451545.0) / 365.25;
        return 23.857083 + yearsFromJ2000 * (50.288 / 3600.0);
      }
  global.calcSunTimes = calcSunTimes;
      function getPanchangam(dateObj, tz = 'Asia/Kolkata') {
        const minuteBucket = Math.floor(dateObj.getTime() / 60000);
        const memoKey = `${minuteBucket}|${tz}|${currentAyanamshaMode}|${currentSampradayaMode}|${currentMasamMode}|${currentLang}`;
        if (__ptPanchMemo.has(memoKey)) return __ptPanchMemo.get(memoKey);
        const targetUTC = dateObj.getTime();
        const jd = getJulianDay(dateObj);
        const ayan = getSuryaSiddhantaAyanamsha(jd);
        const sunSid = getSuryaSiddhantaSunLon(jd);
        const moonSid = getSuryaSiddhantaMoonLon(jd);
  
        const jdPlus = jd + (1 / 24);
        const sunRate = (((getSuryaSiddhantaSunLon(jdPlus) - sunSid) % 360 + 540) % 360) - 180;
        const moonRate = (((getSuryaSiddhantaMoonLon(jdPlus) - moonSid) % 360 + 540) % 360) - 180;
  
        const elongation = ((moonSid - sunSid) % 360 + 360) % 360;
        const tithiFloat = elongation / 12.0;
        let tithiIdx = Math.floor(tithiFloat);
        const remTithiDeg = (tithiIdx + 1) * 12.0 - elongation;
        const relRate = Math.max(0.35, moonRate - sunRate);
        let tithiEndStr = formatTransitionTime(targetUTC, remTithiDeg / relRate, tz);
  
        const nakSpan = 360.0 / 27.0;
        const padaSpan = 360.0 / 108.0;
        let nakIdx = Math.floor(moonSid / nakSpan);
        let pada = Math.floor((moonSid % nakSpan) / padaSpan) + 1;
        const remNakDeg = (nakIdx + 1) * nakSpan - moonSid;
        let nakEndStr = formatTransitionTime(targetUTC, remNakDeg / Math.max(0.45, moonRate), tz);
  
        let nextTithiIdx = (tithiIdx + 1) % 30;
        let nextNakIdx = (nakIdx + 1) % 27;
  
        // Apply printed Venkatrama & Co full 2027 calendar entries (Jan–Dec 2027)
        const VENKATRAMA_2027 = {"2027-01-01": {"tithiIdx": 23, "nextTithiIdx": 24, "tithiEnd": "05:08 PM (till evening)", "nakIdx": 13, "nextNakIdx": 14, "nakEnd": "09:30 PM (till night)"}, "2027-01-02": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "05:21 PM (till evening)", "nakIdx": 14, "nextNakIdx": 15, "nakEnd": "10:23 PM (till night)"}, "2027-01-03": {"tithiIdx": 25, "nextTithiIdx": 26, "tithiEnd": "06:03 PM (till evening)", "nakIdx": 15, "nextNakIdx": 16, "nakEnd": "11:42 PM (till night)"}, "2027-01-04": {"tithiIdx": 26, "nextTithiIdx": 27, "tithiEnd": "07:16 PM (till evening)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "01:32 AM (till tomorrow early morning)"}, "2027-01-05": {"tithiIdx": 27, "nextTithiIdx": 28, "tithiEnd": "08:54 PM (till night)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "03:43 AM (till tomorrow early morning)"}, "2027-01-06": {"tithiIdx": 28, "nextTithiIdx": 29, "tithiEnd": "10:52 PM (till night)", "nakIdx": 18, "nextNakIdx": 19, "nakEnd": "06:12 AM (till tomorrow morning)"}, "2027-01-07": {"tithiIdx": 29, "nextTithiIdx": 0, "tithiEnd": "01:02 AM (till tomorrow early morning)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "08:30 AM (till morning)"}, "2027-01-08": {"tithiIdx": 0, "nextTithiIdx": 1, "tithiEnd": "03:14 AM (till early morning)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "08:51 AM (till morning)"}, "2027-01-09": {"tithiIdx": 1, "nextTithiIdx": 2, "tithiEnd": "05:19 AM (till early morning)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "11:27 AM (till morning)"}, "2027-01-10": {"tithiIdx": 2, "nextTithiIdx": 3, "tithiEnd": "07:08 AM (till morning)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "01:50 PM (till afternoon)"}, "2027-01-11": {"tithiIdx": 3, "nextTithiIdx": 4, "tithiEnd": "06:57 AM (till morning)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "03:53 PM (till afternoon)"}, "2027-01-12": {"tithiIdx": 4, "nextTithiIdx": 5, "tithiEnd": "08:15 AM (till morning)", "nakIdx": 23, "nextNakIdx": 24, "nakEnd": "05:31 PM (till evening)"}, "2027-01-13": {"tithiIdx": 5, "nextTithiIdx": 6, "tithiEnd": "09:03 AM (till morning)", "nakIdx": 24, "nextNakIdx": 25, "nakEnd": "06:41 PM (till evening)"}, "2027-01-14": {"tithiIdx": 6, "nextTithiIdx": 7, "tithiEnd": "09:22 AM (till morning)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "07:20 PM (till evening)"}, "2027-01-15": {"tithiIdx": 7, "nextTithiIdx": 8, "tithiEnd": "09:09 AM (till morning)", "nakIdx": 26, "nextNakIdx": 0, "nakEnd": "07:31 PM (till evening)"}, "2027-01-16": {"tithiIdx": 8, "nextTithiIdx": 9, "tithiEnd": "08:28 AM (till morning)", "nakIdx": 0, "nextNakIdx": 1, "nakEnd": "07:12 PM (till evening)"}, "2027-01-17": {"tithiIdx": 9, "nextTithiIdx": 10, "tithiEnd": "07:18 AM (till morning)", "nakIdx": 1, "nextNakIdx": 2, "nakEnd": "05:52 PM (till evening)"}, "2027-01-18": {"tithiIdx": 11, "nextTithiIdx": 12, "tithiEnd": "04:00 AM (till early morning)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "05:29 PM (till evening)"}, "2027-01-19": {"tithiIdx": 12, "nextTithiIdx": 13, "tithiEnd": "01:51 AM (till early morning)", "nakIdx": 3, "nextNakIdx": 4, "nakEnd": "04:10 PM (till afternoon)"}, "2027-01-20": {"tithiIdx": 13, "nextTithiIdx": 14, "tithiEnd": "11:35 PM (till night)", "nakIdx": 4, "nextNakIdx": 5, "nakEnd": "02:39 PM (till afternoon)"}, "2027-01-21": {"tithiIdx": 14, "nextTithiIdx": 15, "tithiEnd": "09:13 PM (till night)", "nakIdx": 5, "nextNakIdx": 6, "nakEnd": "01:01 PM (till afternoon)"}, "2027-01-22": {"tithiIdx": 14, "nextTithiIdx": 15, "tithiEnd": "06:51 AM (till morning)", "nakIdx": 6, "nextNakIdx": 7, "nakEnd": "11:20 AM (till morning)"}, "2027-01-23": {"tithiIdx": 15, "nextTithiIdx": 16, "tithiEnd": "04:35 PM (till afternoon)", "nakIdx": 7, "nextNakIdx": 8, "nakEnd": "09:44 AM (till morning)"}, "2027-01-24": {"tithiIdx": 16, "nextTithiIdx": 17, "tithiEnd": "02:28 PM (till afternoon)", "nakIdx": 8, "nextNakIdx": 9, "nakEnd": "08:14 AM (till morning)"}, "2027-01-25": {"tithiIdx": 17, "nextTithiIdx": 18, "tithiEnd": "12:36 PM (till afternoon)", "nakIdx": 9, "nextNakIdx": 10, "nakEnd": "06:58 AM (till morning)"}, "2027-01-26": {"tithiIdx": 18, "nextTithiIdx": 19, "tithiEnd": "11:00 AM (till morning)", "nakIdx": 11, "nextNakIdx": 12, "nakEnd": "05:10 AM (till early morning)"}, "2027-01-27": {"tithiIdx": 19, "nextTithiIdx": 20, "tithiEnd": "09:48 AM (till morning)", "nakIdx": 12, "nextNakIdx": 13, "nakEnd": "04:59 AM (till early morning)"}, "2027-01-28": {"tithiIdx": 20, "nextTithiIdx": 21, "tithiEnd": "09:03 AM (till morning)", "nakIdx": 13, "nextNakIdx": 14, "nakEnd": "05:10 AM (till early morning)"}, "2027-01-29": {"tithiIdx": 21, "nextTithiIdx": 22, "tithiEnd": "08:46 AM (till morning)", "nakIdx": 14, "nextNakIdx": 15, "nakEnd": "05:57 AM (till early morning)"}, "2027-01-30": {"tithiIdx": 22, "nextTithiIdx": 23, "tithiEnd": "08:58 AM (till morning)", "nakIdx": 15, "nextNakIdx": 16, "nakEnd": "07:12 AM (till morning)"}, "2027-01-31": {"tithiIdx": 23, "nextTithiIdx": 24, "tithiEnd": "09:43 AM (till morning)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "07:16 AM (till morning)"}, "2027-02-01": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "10:57 AM (till morning)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "08:59 AM (till morning)"}, "2027-02-02": {"tithiIdx": 25, "nextTithiIdx": 26, "tithiEnd": "12:37 PM (till afternoon)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "11:06 AM (till morning)"}, "2027-02-03": {"tithiIdx": 26, "nextTithiIdx": 27, "tithiEnd": "02:34 PM (till afternoon)", "nakIdx": 18, "nextNakIdx": 19, "nakEnd": "01:30 PM (till afternoon)"}, "2027-02-04": {"tithiIdx": 27, "nextTithiIdx": 28, "tithiEnd": "04:44 PM (till evening)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "03:56 PM (till afternoon)"}, "2027-02-05": {"tithiIdx": 28, "nextTithiIdx": 29, "tithiEnd": "06:54 PM (till evening)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "06:43 PM (till evening)"}, "2027-02-06": {"tithiIdx": 29, "nextTithiIdx": 0, "tithiEnd": "08:51 PM (till night)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "09:09 PM (till night)"}, "2027-02-07": {"tithiIdx": 0, "nextTithiIdx": 1, "tithiEnd": "10:33 PM (till night)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "11:20 PM (till night)"}, "2027-02-08": {"tithiIdx": 1, "nextTithiIdx": 2, "tithiEnd": "11:46 PM (till night)", "nakIdx": 23, "nextNakIdx": 24, "nakEnd": "01:03 AM (till tomorrow early morning)"}, "2027-02-09": {"tithiIdx": 2, "nextTithiIdx": 3, "tithiEnd": "12:35 PM (till afternoon)", "nakIdx": 24, "nextNakIdx": 25, "nakEnd": "02:22 AM (till tomorrow early morning)"}, "2027-02-10": {"tithiIdx": 3, "nextTithiIdx": 4, "tithiEnd": "12:47 PM (till afternoon)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "03:06 AM (till tomorrow early morning)"}, "2027-02-11": {"tithiIdx": 4, "nextTithiIdx": 5, "tithiEnd": "12:32 PM (till afternoon)", "nakIdx": 26, "nextNakIdx": 0, "nakEnd": "03:25 AM (till tomorrow early morning)"}, "2027-02-12": {"tithiIdx": 5, "nextTithiIdx": 6, "tithiEnd": "11:45 AM (till morning)", "nakIdx": 0, "nextNakIdx": 1, "nakEnd": "03:12 AM (till tomorrow early morning)"}, "2027-02-13": {"tithiIdx": 6, "nextTithiIdx": 7, "tithiEnd": "10:34 AM (till morning)", "nakIdx": 1, "nextNakIdx": 2, "nakEnd": "02:36 AM (till tomorrow early morning)"}, "2027-02-14": {"tithiIdx": 7, "nextTithiIdx": 8, "tithiEnd": "08:55 AM (till morning)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "01:34 AM (till tomorrow early morning)"}, "2027-02-15": {"tithiIdx": 8, "nextTithiIdx": 9, "tithiEnd": "07:03 AM (till morning)", "nakIdx": 3, "nextNakIdx": 4, "nakEnd": "12:19 AM (till tomorrow early morning)"}, "2027-02-16": {"tithiIdx": 9, "nextTithiIdx": 10, "tithiEnd": "04:55 AM (till early morning)", "nakIdx": 4, "nextNakIdx": 5, "nakEnd": "10:49 PM (till night)"}, "2027-02-17": {"tithiIdx": 10, "nextTithiIdx": 11, "tithiEnd": "02:37 AM (till early morning)", "nakIdx": 5, "nextNakIdx": 6, "nakEnd": "09:11 PM (till night)"}, "2027-02-18": {"tithiIdx": 12, "nextTithiIdx": 13, "tithiEnd": "12:15 PM (till afternoon)", "nakIdx": 6, "nextNakIdx": 7, "nakEnd": "07:31 PM (till evening)"}, "2027-02-19": {"tithiIdx": 13, "nextTithiIdx": 14, "tithiEnd": "09:52 AM (till morning)", "nakIdx": 7, "nextNakIdx": 8, "nakEnd": "05:51 PM (till evening)"}, "2027-02-20": {"tithiIdx": 14, "nextTithiIdx": 15, "tithiEnd": "07:36 AM (till morning)", "nakIdx": 8, "nextNakIdx": 9, "nakEnd": "04:20 PM (till afternoon)"}, "2027-02-21": {"tithiIdx": 15, "nextTithiIdx": 16, "tithiEnd": "03:31 PM (till afternoon)", "nakIdx": 9, "nextNakIdx": 10, "nakEnd": "03:01 AM (till tomorrow early morning)"}, "2027-02-22": {"tithiIdx": 16, "nextTithiIdx": 17, "tithiEnd": "01:53 PM (till afternoon)", "nakIdx": 10, "nextNakIdx": 11, "nakEnd": "01:55 PM (till afternoon)"}, "2027-02-23": {"tithiIdx": 17, "nextTithiIdx": 18, "tithiEnd": "12:44 PM (till afternoon)", "nakIdx": 11, "nextNakIdx": 12, "nakEnd": "01:12 PM (till afternoon)"}, "2027-02-24": {"tithiIdx": 18, "nextTithiIdx": 19, "tithiEnd": "11:56 AM (till morning)", "nakIdx": 12, "nextNakIdx": 13, "nakEnd": "12:51 PM (till afternoon)"}, "2027-02-25": {"tithiIdx": 19, "nextTithiIdx": 20, "tithiEnd": "11:42 AM (till morning)", "nakIdx": 13, "nextNakIdx": 14, "nakEnd": "12:58 PM (till afternoon)"}, "2027-02-26": {"tithiIdx": 20, "nextTithiIdx": 21, "tithiEnd": "11:54 AM (till morning)", "nakIdx": 14, "nextNakIdx": 15, "nakEnd": "01:34 PM (till afternoon)"}, "2027-02-27": {"tithiIdx": 21, "nextTithiIdx": 22, "tithiEnd": "12:41 PM (till afternoon)", "nakIdx": 15, "nextNakIdx": 16, "nakEnd": "02:11 PM (till afternoon)"}, "2027-02-28": {"tithiIdx": 22, "nextTithiIdx": 23, "tithiEnd": "01:53 PM (till afternoon)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "04:16 PM (till evening)"}, "2027-03-01": {"tithiIdx": 23, "nextTithiIdx": 24, "tithiEnd": "03:31 PM (till afternoon)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "06:16 PM (till evening)"}, "2027-03-02": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "05:30 PM (till evening)", "nakIdx": 18, "nextNakIdx": 19, "nakEnd": "08:38 PM (till night)"}, "2027-03-03": {"tithiIdx": 25, "nextTithiIdx": 26, "tithiEnd": "07:40 PM (till evening)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "11:12 PM (till night)"}, "2027-03-04": {"tithiIdx": 26, "nextTithiIdx": 27, "tithiEnd": "09:47 PM (till night)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "01:51 AM (till tomorrow early morning)"}, "2027-03-05": {"tithiIdx": 27, "nextTithiIdx": 28, "tithiEnd": "11:42 PM (till night)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "04:21 AM (till tomorrow early morning)"}, "2027-03-06": {"tithiIdx": 28, "nextTithiIdx": 29, "tithiEnd": "01:46 AM (till early morning)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "06:57 AM (till morning)"}, "2027-03-07": {"tithiIdx": 29, "nextTithiIdx": 0, "tithiEnd": "02:30 AM (till early morning)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "08:20 AM (till morning)"}, "2027-03-08": {"tithiIdx": 0, "nextTithiIdx": 1, "tithiEnd": "03:10 AM (till early morning)", "nakIdx": 23, "nextNakIdx": 24, "nakEnd": "09:43 AM (till morning)"}, "2027-03-09": {"tithiIdx": 1, "nextTithiIdx": 2, "tithiEnd": "03:21 AM (till early morning)", "nakIdx": 24, "nextNakIdx": 25, "nakEnd": "10:35 AM (till morning)"}, "2027-03-10": {"tithiIdx": 2, "nextTithiIdx": 3, "tithiEnd": "02:59 AM (till early morning)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "10:58 AM (till morning)"}, "2027-03-11": {"tithiIdx": 3, "nextTithiIdx": 4, "tithiEnd": "02:08 AM (till early morning)", "nakIdx": 26, "nextNakIdx": 0, "nakEnd": "10:50 AM (till morning)"}, "2027-03-12": {"tithiIdx": 4, "nextTithiIdx": 5, "tithiEnd": "12:56 PM (till afternoon)", "nakIdx": 1, "nextNakIdx": 2, "nakEnd": "10:21 AM (till morning)"}, "2027-03-13": {"tithiIdx": 5, "nextTithiIdx": 6, "tithiEnd": "11:18 AM (till morning)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "09:28 AM (till morning)"}, "2027-03-14": {"tithiIdx": 6, "nextTithiIdx": 7, "tithiEnd": "09:23 AM (till morning)", "nakIdx": 3, "nextNakIdx": 4, "nakEnd": "08:16 AM (till morning)"}, "2027-03-15": {"tithiIdx": 7, "nextTithiIdx": 8, "tithiEnd": "07:13 AM (till morning)", "nakIdx": 4, "nextNakIdx": 5, "nakEnd": "04:55 PM (till afternoon)"}, "2027-03-16": {"tithiIdx": 9, "nextTithiIdx": 10, "tithiEnd": "02:28 PM (till afternoon)", "nakIdx": 6, "nextNakIdx": 7, "nakEnd": "03:32 PM (till afternoon)"}, "2027-03-17": {"tithiIdx": 10, "nextTithiIdx": 11, "tithiEnd": "12:04 PM (till afternoon)", "nakIdx": 7, "nextNakIdx": 8, "nakEnd": "01:51 PM (till afternoon)"}, "2027-03-18": {"tithiIdx": 11, "nextTithiIdx": 12, "tithiEnd": "09:47 AM (till morning)", "nakIdx": 8, "nextNakIdx": 9, "nakEnd": "12:18 PM (till afternoon)"}, "2027-03-19": {"tithiIdx": 12, "nextTithiIdx": 13, "tithiEnd": "07:37 AM (till morning)", "nakIdx": 9, "nextNakIdx": 10, "nakEnd": "10:54 AM (till morning)"}, "2027-03-20": {"tithiIdx": 13, "nextTithiIdx": 14, "tithiEnd": "05:43 AM (till early morning)", "nakIdx": 10, "nextNakIdx": 11, "nakEnd": "09:45 AM (till morning)"}, "2027-03-21": {"tithiIdx": 14, "nextTithiIdx": 15, "tithiEnd": "04:09 PM (till afternoon)", "nakIdx": 11, "nextNakIdx": 12, "nakEnd": "08:57 AM (till morning)"}, "2027-03-22": {"tithiIdx": 15, "nextTithiIdx": 16, "tithiEnd": "02:56 PM (till afternoon)", "nakIdx": 12, "nextNakIdx": 13, "nakEnd": "08:30 AM (till morning)"}, "2027-03-23": {"tithiIdx": 16, "nextTithiIdx": 17, "tithiEnd": "02:10 PM (till afternoon)", "nakIdx": 13, "nextNakIdx": 14, "nakEnd": "08:31 AM (till morning)"}, "2027-03-24": {"tithiIdx": 17, "nextTithiIdx": 18, "tithiEnd": "01:52 PM (till afternoon)", "nakIdx": 14, "nextNakIdx": 15, "nakEnd": "08:59 AM (till morning)"}, "2027-03-25": {"tithiIdx": 18, "nextTithiIdx": 19, "tithiEnd": "02:06 PM (till afternoon)", "nakIdx": 15, "nextNakIdx": 16, "nakEnd": "10:00 AM (till morning)"}, "2027-03-26": {"tithiIdx": 19, "nextTithiIdx": 20, "tithiEnd": "02:49 PM (till afternoon)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "11:26 AM (till morning)"}, "2027-03-27": {"tithiIdx": 20, "nextTithiIdx": 21, "tithiEnd": "04:02 PM (till afternoon)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "01:24 PM (till afternoon)"}, "2027-03-28": {"tithiIdx": 21, "nextTithiIdx": 22, "tithiEnd": "05:38 PM (till evening)", "nakIdx": 18, "nextNakIdx": 19, "nakEnd": "03:39 PM (till afternoon)"}, "2027-03-29": {"tithiIdx": 22, "nextTithiIdx": 23, "tithiEnd": "07:35 PM (till evening)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "06:00 PM (till evening)"}, "2027-03-30": {"tithiIdx": 23, "nextTithiIdx": 24, "tithiEnd": "09:39 PM (till night)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "06:13 AM (till tomorrow morning)"}, "2027-04-01": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "11:44 AM (till morning)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "08:50 AM (till morning)"}, "2027-04-02": {"tithiIdx": 25, "nextTithiIdx": 26, "tithiEnd": "01:39 PM (till afternoon)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "11:22 AM (till morning)"}, "2027-04-03": {"tithiIdx": 26, "nextTithiIdx": 27, "tithiEnd": "03:13 PM (till afternoon)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "01:40 PM (till afternoon)"}, "2027-04-04": {"tithiIdx": 27, "nextTithiIdx": 28, "tithiEnd": "04:26 PM (till evening)", "nakIdx": 23, "nextNakIdx": 24, "nakEnd": "03:37 PM (till afternoon)"}, "2027-04-05": {"tithiIdx": 28, "nextTithiIdx": 29, "tithiEnd": "05:03 PM (till evening)", "nakIdx": 24, "nextNakIdx": 25, "nakEnd": "05:06 PM (till evening)"}, "2027-04-06": {"tithiIdx": 29, "nextTithiIdx": 0, "tithiEnd": "05:14 AM (till early morning)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "06:07 PM (till evening)"}, "2027-04-07": {"tithiIdx": 0, "nextTithiIdx": 1, "tithiEnd": "04:46 AM (till early morning)", "nakIdx": 26, "nextNakIdx": 0, "nakEnd": "06:34 PM (till evening)"}, "2027-04-08": {"tithiIdx": 1, "nextTithiIdx": 2, "tithiEnd": "03:56 AM (till early morning)", "nakIdx": 0, "nextNakIdx": 1, "nakEnd": "06:37 PM (till evening)"}, "2027-04-09": {"tithiIdx": 2, "nextTithiIdx": 3, "tithiEnd": "02:34 AM (till early morning)", "nakIdx": 1, "nextNakIdx": 2, "nakEnd": "06:10 PM (till evening)"}, "2027-04-10": {"tithiIdx": 3, "nextTithiIdx": 4, "tithiEnd": "12:54 PM (till afternoon)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "05:21 PM (till evening)"}, "2027-04-11": {"tithiIdx": 4, "nextTithiIdx": 5, "tithiEnd": "10:53 AM (till morning)", "nakIdx": 3, "nextNakIdx": 4, "nakEnd": "04:11 PM (till afternoon)"}, "2027-04-12": {"tithiIdx": 5, "nextTithiIdx": 6, "tithiEnd": "08:43 AM (till morning)", "nakIdx": 4, "nextNakIdx": 5, "nakEnd": "02:49 PM (till afternoon)"}, "2027-04-13": {"tithiIdx": 6, "nextTithiIdx": 7, "tithiEnd": "06:20 AM (till morning)", "nakIdx": 5, "nextNakIdx": 6, "nakEnd": "01:15 PM (till afternoon)"}, "2027-04-14": {"tithiIdx": 7, "nextTithiIdx": 8, "tithiEnd": "03:54 AM (till early morning)", "nakIdx": 6, "nextNakIdx": 7, "nakEnd": "11:35 AM (till morning)"}, "2027-04-15": {"tithiIdx": 8, "nextTithiIdx": 9, "tithiEnd": "01:29 AM (till early morning)", "nakIdx": 7, "nextNakIdx": 8, "nakEnd": "09:55 AM (till morning)"}, "2027-04-16": {"tithiIdx": 9, "nextTithiIdx": 10, "tithiEnd": "11:10 AM (till morning)", "nakIdx": 8, "nextNakIdx": 9, "nakEnd": "08:19 AM (till morning)"}, "2027-04-17": {"tithiIdx": 10, "nextTithiIdx": 11, "tithiEnd": "08:59 AM (till morning)", "nakIdx": 9, "nextNakIdx": 10, "nakEnd": "06:52 AM (till morning)"}, "2027-04-18": {"tithiIdx": 11, "nextTithiIdx": 12, "tithiEnd": "07:04 AM (till morning)", "nakIdx": 11, "nextNakIdx": 12, "nakEnd": "04:40 AM (till early morning)"}, "2027-04-19": {"tithiIdx": 12, "nextTithiIdx": 13, "tithiEnd": "05:30 AM (till early morning)", "nakIdx": 12, "nextNakIdx": 13, "nakEnd": "04:11 AM (till early morning)"}, "2027-04-20": {"tithiIdx": 14, "nextTithiIdx": 15, "tithiEnd": "03:18 AM (till early morning)", "nakIdx": 13, "nextNakIdx": 14, "nakEnd": "04:03 AM (till early morning)"}, "2027-04-21": {"tithiIdx": 15, "nextTithiIdx": 16, "tithiEnd": "02:56 PM (till afternoon)", "nakIdx": 14, "nextNakIdx": 15, "nakEnd": "04:23 AM (till early morning)"}, "2027-04-22": {"tithiIdx": 16, "nextTithiIdx": 17, "tithiEnd": "03:10 PM (till afternoon)", "nakIdx": 15, "nextNakIdx": 16, "nakEnd": "05:18 AM (till early morning)"}, "2027-04-23": {"tithiIdx": 17, "nextTithiIdx": 18, "tithiEnd": "03:49 PM (till afternoon)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "06:47 AM (till morning)"}, "2027-04-24": {"tithiIdx": 18, "nextTithiIdx": 19, "tithiEnd": "05:04 PM (till evening)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "06:47 AM (till morning)"}, "2027-04-25": {"tithiIdx": 19, "nextTithiIdx": 20, "tithiEnd": "06:44 PM (till evening)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "08:37 AM (till morning)"}, "2027-04-26": {"tithiIdx": 20, "nextTithiIdx": 21, "tithiEnd": "08:37 PM (till night)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "01:19 AM (till tomorrow early morning)"}, "2027-04-27": {"tithiIdx": 21, "nextTithiIdx": 22, "tithiEnd": "10:39 PM (till night)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "03:56 AM (till tomorrow early morning)"}, "2027-04-28": {"tithiIdx": 22, "nextTithiIdx": 23, "tithiEnd": "12:41 PM (till afternoon)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "06:31 AM (till morning)"}, "2027-04-29": {"tithiIdx": 23, "nextTithiIdx": 24, "tithiEnd": "02:31 PM (till afternoon)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "08:53 AM (till morning)"}, "2027-05-01": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "04:04 PM (till evening)", "nakIdx": 23, "nextNakIdx": 24, "nakEnd": "10:57 AM (till morning)"}, "2027-05-02": {"tithiIdx": 25, "nextTithiIdx": 26, "tithiEnd": "05:10 PM (till evening)", "nakIdx": 24, "nextNakIdx": 25, "nakEnd": "12:32 PM (till afternoon)"}, "2027-05-03": {"tithiIdx": 26, "nextTithiIdx": 27, "tithiEnd": "05:48 PM (till evening)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "01:42 PM (till afternoon)"}, "2027-05-04": {"tithiIdx": 27, "nextTithiIdx": 28, "tithiEnd": "05:53 PM (till evening)", "nakIdx": 26, "nextNakIdx": 0, "nakEnd": "02:17 PM (till afternoon)"}, "2027-05-05": {"tithiIdx": 28, "nextTithiIdx": 29, "tithiEnd": "05:55 PM (till evening)", "nakIdx": 0, "nextNakIdx": 1, "nakEnd": "02:50 AM (till tomorrow early morning)"}, "2027-05-06": {"tithiIdx": 29, "nextTithiIdx": 0, "tithiEnd": "04:36 PM (till evening)", "nakIdx": 1, "nextNakIdx": 2, "nakEnd": "02:03 AM (till tomorrow early morning)"}, "2027-05-07": {"tithiIdx": 0, "nextTithiIdx": 1, "tithiEnd": "03:19 AM (till early morning)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "01:21 AM (till tomorrow early morning)"}, "2027-05-08": {"tithiIdx": 1, "nextTithiIdx": 2, "tithiEnd": "01:38 AM (till early morning)", "nakIdx": 3, "nextNakIdx": 4, "nakEnd": "12:15 PM (till afternoon)"}, "2027-05-09": {"tithiIdx": 2, "nextTithiIdx": 3, "tithiEnd": "11:39 AM (till morning)", "nakIdx": 4, "nextNakIdx": 5, "nakEnd": "10:55 AM (till morning)"}, "2027-05-10": {"tithiIdx": 3, "nextTithiIdx": 4, "tithiEnd": "09:26 AM (till morning)", "nakIdx": 5, "nextNakIdx": 6, "nakEnd": "09:21 AM (till morning)"}, "2027-05-11": {"tithiIdx": 4, "nextTithiIdx": 5, "tithiEnd": "07:03 AM (till morning)", "nakIdx": 6, "nextNakIdx": 7, "nakEnd": "07:42 AM (till morning)"}, "2027-05-12": {"tithiIdx": 6, "nextTithiIdx": 7, "tithiEnd": "02:08 AM (till early morning)", "nakIdx": 7, "nextNakIdx": 8, "nakEnd": "06:02 AM (till morning)"}, "2027-05-13": {"tithiIdx": 7, "nextTithiIdx": 8, "tithiEnd": "11:46 AM (till morning)", "nakIdx": 8, "nextNakIdx": 9, "nakEnd": "04:25 AM (till early morning)"}, "2027-05-14": {"tithiIdx": 8, "nextTithiIdx": 9, "tithiEnd": "09:35 AM (till morning)", "nakIdx": 9, "nextNakIdx": 10, "nakEnd": "02:57 AM (till early morning)"}, "2027-05-15": {"tithiIdx": 9, "nextTithiIdx": 10, "tithiEnd": "07:38 AM (till morning)", "nakIdx": 10, "nextNakIdx": 11, "nakEnd": "01:41 AM (till early morning)"}, "2027-05-16": {"tithiIdx": 10, "nextTithiIdx": 11, "tithiEnd": "06:00 AM (till morning)", "nakIdx": 11, "nextNakIdx": 12, "nakEnd": "12:44 PM (till afternoon)"}, "2027-05-17": {"tithiIdx": 11, "nextTithiIdx": 12, "tithiEnd": "04:42 AM (till early morning)", "nakIdx": 12, "nextNakIdx": 13, "nakEnd": "12:06 PM (till afternoon)"}, "2027-05-18": {"tithiIdx": 12, "nextTithiIdx": 13, "tithiEnd": "03:53 AM (till early morning)", "nakIdx": 13, "nextNakIdx": 14, "nakEnd": "11:55 AM (till morning)"}, "2027-05-19": {"tithiIdx": 13, "nextTithiIdx": 14, "tithiEnd": "03:31 AM (till early morning)", "nakIdx": 14, "nextNakIdx": 15, "nakEnd": "12:11 PM (till afternoon)"}, "2027-05-20": {"tithiIdx": 14, "nextTithiIdx": 15, "tithiEnd": "03:40 PM (till afternoon)", "nakIdx": 15, "nextNakIdx": 16, "nakEnd": "12:57 PM (till afternoon)"}, "2027-05-21": {"tithiIdx": 15, "nextTithiIdx": 16, "tithiEnd": "04:19 PM (till evening)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "02:13 AM (till tomorrow early morning)"}, "2027-05-22": {"tithiIdx": 16, "nextTithiIdx": 17, "tithiEnd": "05:26 PM (till evening)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "03:57 AM (till tomorrow early morning)"}, "2027-05-23": {"tithiIdx": 17, "nextTithiIdx": 18, "tithiEnd": "07:00 PM (till evening)", "nakIdx": 18, "nextNakIdx": 19, "nakEnd": "06:06 AM (till morning)"}, "2027-05-24": {"tithiIdx": 18, "nextTithiIdx": 19, "tithiEnd": "08:50 PM (till night)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "08:32 AM (till morning)"}, "2027-05-25": {"tithiIdx": 19, "nextTithiIdx": 20, "tithiEnd": "10:52 PM (till night)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "11:09 AM (till morning)"}, "2027-05-26": {"tithiIdx": 20, "nextTithiIdx": 21, "tithiEnd": "12:55 PM (till afternoon)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "01:48 PM (till afternoon)"}, "2027-05-27": {"tithiIdx": 21, "nextTithiIdx": 22, "tithiEnd": "02:45 PM (till afternoon)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "04:14 PM (till evening)"}, "2027-05-28": {"tithiIdx": 22, "nextTithiIdx": 23, "tithiEnd": "04:20 PM (till evening)", "nakIdx": 23, "nextNakIdx": 24, "nakEnd": "06:17 AM (till morning)"}, "2027-05-29": {"tithiIdx": 23, "nextTithiIdx": 24, "tithiEnd": "05:26 PM (till evening)", "nakIdx": 23, "nextNakIdx": 24, "nakEnd": "06:17 AM (till morning)"}, "2027-05-30": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "05:56 PM (till evening)", "nakIdx": 24, "nextNakIdx": 25, "nakEnd": "09:12 AM (till morning)"}, "2027-05-31": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "05:56 PM (till evening)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "09:12 AM (till morning)"}, "2027-06-01": {"tithiIdx": 25, "nextTithiIdx": 26, "tithiEnd": "06:02 PM (till evening)", "nakIdx": 26, "nextNakIdx": 0, "nakEnd": "09:56 AM (till morning)"}, "2027-06-02": {"tithiIdx": 26, "nextTithiIdx": 27, "tithiEnd": "05:39 PM (till evening)", "nakIdx": 0, "nextNakIdx": 1, "nakEnd": "10:11 AM (till morning)"}, "2027-06-03": {"tithiIdx": 27, "nextTithiIdx": 28, "tithiEnd": "03:35 PM (till afternoon)", "nakIdx": 1, "nextNakIdx": 2, "nakEnd": "09:58 AM (till morning)"}, "2027-06-04": {"tithiIdx": 29, "nextTithiIdx": 0, "tithiEnd": "01:49 AM (till early morning)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "09:19 AM (till morning)"}, "2027-06-05": {"tithiIdx": 0, "nextTithiIdx": 1, "tithiEnd": "11:50 AM (till morning)", "nakIdx": 3, "nextNakIdx": 4, "nakEnd": "08:20 AM (till morning)"}, "2027-06-06": {"tithiIdx": 1, "nextTithiIdx": 2, "tithiEnd": "09:34 AM (till morning)", "nakIdx": 4, "nextNakIdx": 5, "nakEnd": "07:04 AM (till morning)"}, "2027-06-07": {"tithiIdx": 2, "nextTithiIdx": 3, "tithiEnd": "07:13 AM (till morning)", "nakIdx": 5, "nextNakIdx": 6, "nakEnd": "05:36 AM (till early morning)"}, "2027-06-08": {"tithiIdx": 3, "nextTithiIdx": 4, "tithiEnd": "04:44 PM (till afternoon)", "nakIdx": 7, "nextNakIdx": 8, "nakEnd": "02:17 AM (till tomorrow early morning)"}, "2027-06-09": {"tithiIdx": 4, "nextTithiIdx": 5, "tithiEnd": "02:16 PM (till afternoon)", "nakIdx": 8, "nextNakIdx": 9, "nakEnd": "12:37 PM (till afternoon)"}, "2027-06-10": {"tithiIdx": 5, "nextTithiIdx": 6, "tithiEnd": "11:54 AM (till morning)", "nakIdx": 9, "nextNakIdx": 10, "nakEnd": "11:08 AM (till morning)"}, "2027-06-11": {"tithiIdx": 6, "nextTithiIdx": 7, "tithiEnd": "09:41 AM (till morning)", "nakIdx": 10, "nextNakIdx": 11, "nakEnd": "09:48 AM (till morning)"}, "2027-06-12": {"tithiIdx": 7, "nextTithiIdx": 8, "tithiEnd": "07:42 AM (till morning)", "nakIdx": 11, "nextNakIdx": 12, "nakEnd": "08:47 AM (till morning)"}, "2027-06-13": {"tithiIdx": 8, "nextTithiIdx": 9, "tithiEnd": "06:00 AM (till morning)", "nakIdx": 12, "nextNakIdx": 13, "nakEnd": "08:04 AM (till morning)"}, "2027-06-14": {"tithiIdx": 10, "nextTithiIdx": 11, "tithiEnd": "03:44 AM (till early morning)", "nakIdx": 13, "nextNakIdx": 14, "nakEnd": "07:49 AM (till morning)"}, "2027-06-15": {"tithiIdx": 11, "nextTithiIdx": 12, "tithiEnd": "03:18 AM (till early morning)", "nakIdx": 14, "nextNakIdx": 15, "nakEnd": "07:58 AM (till morning)"}, "2027-06-16": {"tithiIdx": 12, "nextTithiIdx": 13, "tithiEnd": "03:26 AM (till early morning)", "nakIdx": 15, "nextNakIdx": 16, "nakEnd": "08:38 AM (till morning)"}, "2027-06-17": {"tithiIdx": 13, "nextTithiIdx": 14, "tithiEnd": "03:59 AM (till early morning)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "09:46 AM (till morning)"}, "2027-06-18": {"tithiIdx": 14, "nextTithiIdx": 15, "tithiEnd": "05:07 AM (till morning)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "11:25 AM (till morning)"}, "2027-06-19": {"tithiIdx": 15, "nextTithiIdx": 16, "tithiEnd": "06:51 AM (till morning)", "nakIdx": 18, "nextNakIdx": 19, "nakEnd": "01:28 PM (till afternoon)"}, "2027-06-20": {"tithiIdx": 16, "nextTithiIdx": 17, "tithiEnd": "06:41 AM (till morning)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "03:53 PM (till afternoon)"}, "2027-06-21": {"tithiIdx": 17, "nextTithiIdx": 18, "tithiEnd": "08:30 AM (till morning)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "06:28 PM (till evening)"}, "2027-06-22": {"tithiIdx": 18, "nextTithiIdx": 19, "tithiEnd": "10:30 AM (till morning)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "09:06 AM (till morning)"}, "2027-06-23": {"tithiIdx": 19, "nextTithiIdx": 20, "tithiEnd": "12:30 PM (till afternoon)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "11:34 AM (till morning)"}, "2027-06-24": {"tithiIdx": 20, "nextTithiIdx": 21, "tithiEnd": "02:20 PM (till afternoon)", "nakIdx": 23, "nextNakIdx": 24, "nakEnd": "01:46 PM (till afternoon)"}, "2027-06-25": {"tithiIdx": 21, "nextTithiIdx": 22, "tithiEnd": "03:52 PM (till afternoon)", "nakIdx": 24, "nextNakIdx": 25, "nakEnd": "03:36 PM (till afternoon)"}, "2027-06-26": {"tithiIdx": 22, "nextTithiIdx": 23, "tithiEnd": "05:01 PM (till evening)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "04:56 PM (till evening)"}, "2027-06-27": {"tithiIdx": 23, "nextTithiIdx": 24, "tithiEnd": "05:38 PM (till evening)", "nakIdx": 26, "nextNakIdx": 0, "nakEnd": "05:49 PM (till evening)"}, "2027-06-28": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "05:49 PM (till evening)", "nakIdx": 0, "nextNakIdx": 1, "nakEnd": "06:08 PM (till evening)"}, "2027-06-29": {"tithiIdx": 25, "nextTithiIdx": 26, "tithiEnd": "05:24 PM (till evening)", "nakIdx": 1, "nextNakIdx": 2, "nakEnd": "06:02 PM (till evening)"}, "2027-06-30": {"tithiIdx": 26, "nextTithiIdx": 27, "tithiEnd": "04:34 PM (till evening)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "05:36 PM (till evening)"}, "2027-07-01": {"tithiIdx": 27, "nextTithiIdx": 28, "tithiEnd": "03:15 PM (till afternoon)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "05:29 AM (till early morning)"}, "2027-07-02": {"tithiIdx": 28, "nextTithiIdx": 29, "tithiEnd": "01:35 AM (till early morning)", "nakIdx": 3, "nextNakIdx": 4, "nakEnd": "04:33 AM (till early morning)"}, "2027-07-03": {"tithiIdx": 29, "nextTithiIdx": 0, "tithiEnd": "11:36 AM (till morning)", "nakIdx": 4, "nextNakIdx": 5, "nakEnd": "03:19 AM (till early morning)"}, "2027-07-04": {"tithiIdx": 0, "nextTithiIdx": 1, "tithiEnd": "09:25 AM (till morning)", "nakIdx": 5, "nextNakIdx": 6, "nakEnd": "01:53 AM (till early morning)"}, "2027-07-05": {"tithiIdx": 1, "nextTithiIdx": 2, "tithiEnd": "07:03 AM (till morning)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "04:34 AM (till early morning)"}, "2027-07-06": {"tithiIdx": 3, "nextTithiIdx": 4, "tithiEnd": "02:04 AM (till early morning)", "nakIdx": 7, "nextNakIdx": 8, "nakEnd": "10:37 AM (till morning)"}, "2027-07-07": {"tithiIdx": 2, "nextTithiIdx": 3, "tithiEnd": "11:41 AM (till morning)", "nakIdx": 8, "nextNakIdx": 9, "nakEnd": "08:59 AM (till morning)"}, "2027-07-08": {"tithiIdx": 4, "nextTithiIdx": 5, "tithiEnd": "09:25 AM (till morning)", "nakIdx": 9, "nextNakIdx": 10, "nakEnd": "07:26 AM (till morning)"}, "2027-07-09": {"tithiIdx": 5, "nextTithiIdx": 6, "tithiEnd": "07:26 AM (till morning)", "nakIdx": 10, "nextNakIdx": 11, "nakEnd": "06:04 AM (till morning)"}, "2027-07-10": {"tithiIdx": 6, "nextTithiIdx": 7, "tithiEnd": "05:43 AM (till early morning)", "nakIdx": 12, "nextNakIdx": 13, "nakEnd": "04:04 AM (till early morning)"}, "2027-07-11": {"tithiIdx": 7, "nextTithiIdx": 8, "tithiEnd": "04:23 AM (till early morning)", "nakIdx": 13, "nextNakIdx": 14, "nakEnd": "03:43 AM (till early morning)"}, "2027-07-12": {"tithiIdx": 8, "nextTithiIdx": 9, "tithiEnd": "03:27 AM (till early morning)", "nakIdx": 14, "nextNakIdx": 15, "nakEnd": "03:43 AM (till early morning)"}, "2027-07-13": {"tithiIdx": 9, "nextTithiIdx": 10, "tithiEnd": "03:00 AM (till early morning)", "nakIdx": 15, "nextNakIdx": 16, "nakEnd": "04:18 AM (till early morning)"}, "2027-07-14": {"tithiIdx": 10, "nextTithiIdx": 11, "tithiEnd": "03:03 AM (till early morning)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "05:17 AM (till early morning)"}, "2027-07-15": {"tithiIdx": 11, "nextTithiIdx": 12, "tithiEnd": "03:37 AM (till early morning)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "06:30 PM (till evening)"}, "2027-07-16": {"tithiIdx": 12, "nextTithiIdx": 13, "tithiEnd": "04:40 PM (till evening)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "06:59 AM (till morning)"}, "2027-07-17": {"tithiIdx": 13, "nextTithiIdx": 14, "tithiEnd": "06:08 PM (till evening)", "nakIdx": 18, "nextNakIdx": 19, "nakEnd": "08:56 AM (till morning)"}, "2027-07-18": {"tithiIdx": 14, "nextTithiIdx": 15, "tithiEnd": "07:55 PM (till evening)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "11:15 AM (till morning)"}, "2027-07-19": {"tithiIdx": 15, "nextTithiIdx": 16, "tithiEnd": "09:54 PM (till night)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "01:48 PM (till afternoon)"}, "2027-07-20": {"tithiIdx": 16, "nextTithiIdx": 17, "tithiEnd": "11:56 PM (till night)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "04:26 PM (till evening)"}, "2027-07-21": {"tithiIdx": 17, "nextTithiIdx": 18, "tithiEnd": "01:48 AM (till early morning)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "06:58 AM (till morning)"}, "2027-07-22": {"tithiIdx": 18, "nextTithiIdx": 19, "tithiEnd": "03:25 AM (till early morning)", "nakIdx": 23, "nextNakIdx": 24, "nakEnd": "09:16 AM (till morning)"}, "2027-07-23": {"tithiIdx": 19, "nextTithiIdx": 20, "tithiEnd": "04:37 AM (till early morning)", "nakIdx": 24, "nextNakIdx": 25, "nakEnd": "11:12 AM (till morning)"}, "2027-07-24": {"tithiIdx": 20, "nextTithiIdx": 21, "tithiEnd": "05:17 AM (till early morning)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "12:39 PM (till afternoon)"}, "2027-07-25": {"tithiIdx": 21, "nextTithiIdx": 22, "tithiEnd": "05:31 AM (till early morning)", "nakIdx": 26, "nextNakIdx": 0, "nakEnd": "01:39 PM (till afternoon)"}, "2027-07-26": {"tithiIdx": 22, "nextTithiIdx": 23, "tithiEnd": "05:07 AM (till early morning)", "nakIdx": 0, "nextNakIdx": 1, "nakEnd": "02:04 PM (till afternoon)"}, "2027-07-27": {"tithiIdx": 23, "nextTithiIdx": 24, "tithiEnd": "04:20 AM (till early morning)", "nakIdx": 1, "nextNakIdx": 2, "nakEnd": "02:05 PM (till afternoon)"}, "2027-07-28": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "03:00 AM (till early morning)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "01:34 PM (till afternoon)"}, "2027-07-29": {"tithiIdx": 25, "nextTithiIdx": 26, "tithiEnd": "01:22 AM (till early morning)", "nakIdx": 3, "nextNakIdx": 4, "nakEnd": "12:44 PM (till afternoon)"}, "2027-07-30": {"tithiIdx": 26, "nextTithiIdx": 27, "tithiEnd": "11:23 AM (till morning)", "nakIdx": 4, "nextNakIdx": 5, "nakEnd": "11:33 AM (till morning)"}, "2027-07-31": {"tithiIdx": 27, "nextTithiIdx": 28, "tithiEnd": "09:11 AM (till morning)", "nakIdx": 5, "nextNakIdx": 6, "nakEnd": "10:09 AM (till morning)"}, "2027-08-01": {"tithiIdx": 28, "nextTithiIdx": 29, "tithiEnd": "06:48 AM (till morning)", "nakIdx": 6, "nextNakIdx": 7, "nakEnd": "08:34 AM (till morning)"}, "2027-08-02": {"tithiIdx": 29, "nextTithiIdx": 0, "tithiEnd": "04:21 AM (till early morning)", "nakIdx": 7, "nextNakIdx": 8, "nakEnd": "06:54 AM (till morning)"}, "2027-08-03": {"tithiIdx": 0, "nextTithiIdx": 1, "tithiEnd": "01:48 AM (till early morning)", "nakIdx": 8, "nextNakIdx": 9, "nakEnd": "05:10 AM (till early morning)"}, "2027-08-04": {"tithiIdx": 2, "nextTithiIdx": 3, "tithiEnd": "11:29 AM (till morning)", "nakIdx": 9, "nextNakIdx": 10, "nakEnd": "03:38 AM (till early morning)"}, "2027-08-05": {"tithiIdx": 3, "nextTithiIdx": 4, "tithiEnd": "09:14 AM (till morning)", "nakIdx": 10, "nextNakIdx": 11, "nakEnd": "02:14 AM (till early morning)"}, "2027-08-06": {"tithiIdx": 4, "nextTithiIdx": 5, "tithiEnd": "07:14 AM (till morning)", "nakIdx": 11, "nextNakIdx": 12, "nakEnd": "01:04 AM (till early morning)"}, "2027-08-07": {"tithiIdx": 5, "nextTithiIdx": 6, "tithiEnd": "04:01 AM (till early morning)", "nakIdx": 12, "nextNakIdx": 13, "nakEnd": "12:11 PM (till afternoon)"}, "2027-08-08": {"tithiIdx": 6, "nextTithiIdx": 7, "tithiEnd": "03:02 AM (till early morning)", "nakIdx": 13, "nextNakIdx": 14, "nakEnd": "11:42 AM (till morning)"}, "2027-08-09": {"tithiIdx": 7, "nextTithiIdx": 8, "tithiEnd": "02:37 AM (till early morning)", "nakIdx": 14, "nextNakIdx": 15, "nakEnd": "11:40 AM (till morning)"}, "2027-08-10": {"tithiIdx": 8, "nextTithiIdx": 9, "tithiEnd": "02:36 AM (till early morning)", "nakIdx": 15, "nextNakIdx": 16, "nakEnd": "12:05 PM (till afternoon)"}, "2027-08-11": {"tithiIdx": 9, "nextTithiIdx": 10, "tithiEnd": "03:10 AM (till early morning)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "01:00 PM (till afternoon)"}, "2027-08-12": {"tithiIdx": 10, "nextTithiIdx": 11, "tithiEnd": "04:12 AM (till early morning)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "02:27 PM (till afternoon)"}, "2027-08-13": {"tithiIdx": 12, "nextTithiIdx": 13, "tithiEnd": "05:41 AM (till early morning)", "nakIdx": 18, "nextNakIdx": 19, "nakEnd": "04:18 PM (till evening)"}, "2027-08-14": {"tithiIdx": 13, "nextTithiIdx": 14, "tithiEnd": "07:30 PM (till evening)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "06:31 AM (till morning)"}, "2027-08-15": {"tithiIdx": 12, "nextTithiIdx": 13, "tithiEnd": "07:29 AM (till morning)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "09:04 AM (till morning)"}, "2027-08-16": {"tithiIdx": 13, "nextTithiIdx": 14, "tithiEnd": "09:31 PM (till night)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "11:40 AM (till morning)"}, "2027-08-17": {"tithiIdx": 15, "nextTithiIdx": 16, "tithiEnd": "11:33 AM (till morning)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "02:15 PM (till afternoon)"}, "2027-08-18": {"tithiIdx": 15, "nextTithiIdx": 16, "tithiEnd": "01:25 PM (till afternoon)", "nakIdx": 23, "nextNakIdx": 24, "nakEnd": "04:37 PM (till evening)"}, "2027-08-19": {"tithiIdx": 16, "nextTithiIdx": 17, "tithiEnd": "03:02 PM (till afternoon)", "nakIdx": 24, "nextNakIdx": 25, "nakEnd": "06:40 PM (till evening)"}, "2027-08-20": {"tithiIdx": 17, "nextTithiIdx": 18, "tithiEnd": "04:14 PM (till evening)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "06:33 AM (till morning)"}, "2027-08-21": {"tithiIdx": 18, "nextTithiIdx": 19, "tithiEnd": "04:57 PM (till evening)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "08:07 AM (till morning)"}, "2027-08-22": {"tithiIdx": 19, "nextTithiIdx": 20, "tithiEnd": "05:11 PM (till evening)", "nakIdx": 26, "nextNakIdx": 0, "nakEnd": "09:09 AM (till morning)"}, "2027-08-23": {"tithiIdx": 20, "nextTithiIdx": 21, "tithiEnd": "04:56 PM (till evening)", "nakIdx": 0, "nextNakIdx": 1, "nakEnd": "09:44 AM (till morning)"}, "2027-08-24": {"tithiIdx": 21, "nextTithiIdx": 22, "tithiEnd": "03:42 PM (till afternoon)", "nakIdx": 1, "nextNakIdx": 2, "nakEnd": "09:49 AM (till morning)"}, "2027-08-25": {"tithiIdx": 22, "nextTithiIdx": 23, "tithiEnd": "02:55 PM (till afternoon)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "09:26 AM (till morning)"}, "2027-08-26": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "01:18 AM (till early morning)", "nakIdx": 3, "nextNakIdx": 4, "nakEnd": "08:41 AM (till morning)"}, "2027-08-27": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "11:23 AM (till morning)", "nakIdx": 4, "nextNakIdx": 5, "nakEnd": "07:35 AM (till morning)"}, "2027-08-28": {"tithiIdx": 25, "nextTithiIdx": 26, "tithiEnd": "09:14 AM (till morning)", "nakIdx": 5, "nextNakIdx": 6, "nakEnd": "06:14 AM (till morning)"}, "2027-08-29": {"tithiIdx": 26, "nextTithiIdx": 27, "tithiEnd": "06:53 AM (till morning)", "nakIdx": 6, "nextNakIdx": 7, "nakEnd": "04:28 AM (till early morning)"}, "2027-08-30": {"tithiIdx": 28, "nextTithiIdx": 29, "tithiEnd": "01:58 AM (till early morning)", "nakIdx": 8, "nextNakIdx": 9, "nakEnd": "01:20 AM (till early morning)"}, "2027-08-31": {"tithiIdx": 29, "nextTithiIdx": 0, "tithiEnd": "11:34 PM (till night)", "nakIdx": 9, "nextNakIdx": 10, "nakEnd": "11:42 AM (till morning)"}, "2027-09-01": {"tithiIdx": 0, "nextTithiIdx": 1, "tithiEnd": "09:19 AM (till morning)", "nakIdx": 10, "nextNakIdx": 11, "nakEnd": "10:14 AM (till morning)"}, "2027-09-02": {"tithiIdx": 1, "nextTithiIdx": 2, "tithiEnd": "07:19 AM (till morning)", "nakIdx": 11, "nextNakIdx": 12, "nakEnd": "09:00 AM (till morning)"}, "2027-09-03": {"tithiIdx": 2, "nextTithiIdx": 3, "tithiEnd": "05:36 AM (till early morning)", "nakIdx": 12, "nextNakIdx": 13, "nakEnd": "08:05 AM (till morning)"}, "2027-09-04": {"tithiIdx": 3, "nextTithiIdx": 4, "tithiEnd": "05:26 AM (till early morning)", "nakIdx": 13, "nextNakIdx": 14, "nakEnd": "07:29 AM (till morning)"}, "2027-09-05": {"tithiIdx": 4, "nextTithiIdx": 5, "tithiEnd": "03:18 AM (till early morning)", "nakIdx": 14, "nextNakIdx": 15, "nakEnd": "07:21 AM (till morning)"}, "2027-09-06": {"tithiIdx": 5, "nextTithiIdx": 6, "tithiEnd": "02:49 AM (till early morning)", "nakIdx": 15, "nextNakIdx": 16, "nakEnd": "07:38 AM (till morning)"}, "2027-09-07": {"tithiIdx": 6, "nextTithiIdx": 7, "tithiEnd": "02:52 AM (till early morning)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "08:28 AM (till morning)"}, "2027-09-08": {"tithiIdx": 7, "nextTithiIdx": 8, "tithiEnd": "03:24 AM (till early morning)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "09:24 AM (till morning)"}, "2027-09-09": {"tithiIdx": 8, "nextTithiIdx": 9, "tithiEnd": "04:27 AM (till early morning)", "nakIdx": 18, "nextNakIdx": 19, "nakEnd": "11:33 AM (till morning)"}, "2027-09-10": {"tithiIdx": 9, "nextTithiIdx": 10, "tithiEnd": "05:55 AM (till early morning)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "01:41 PM (till afternoon)"}, "2027-09-11": {"tithiIdx": 10, "nextTithiIdx": 11, "tithiEnd": "07:43 AM (till morning)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "04:09 PM (till evening)"}, "2027-09-12": {"tithiIdx": 11, "nextTithiIdx": 12, "tithiEnd": "09:44 AM (till morning)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "06:46 AM (till morning)"}, "2027-09-13": {"tithiIdx": 12, "nextTithiIdx": 13, "tithiEnd": "11:48 AM (till morning)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "06:46 AM (till morning)"}, "2027-09-14": {"tithiIdx": 13, "nextTithiIdx": 14, "tithiEnd": "01:46 PM (till afternoon)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "09:20 AM (till morning)"}, "2027-09-15": {"tithiIdx": 14, "nextTithiIdx": 15, "tithiEnd": "03:25 AM (till early morning)", "nakIdx": 23, "nextNakIdx": 24, "nakEnd": "11:45 AM (till morning)"}, "2027-09-16": {"tithiIdx": 16, "nextTithiIdx": 17, "tithiEnd": "04:43 PM (till evening)", "nakIdx": 24, "nextNakIdx": 25, "nakEnd": "01:49 PM (till afternoon)"}, "2027-09-17": {"tithiIdx": 16, "nextTithiIdx": 17, "tithiEnd": "05:28 AM (till early morning)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "03:28 PM (till afternoon)"}, "2027-09-18": {"tithiIdx": 17, "nextTithiIdx": 18, "tithiEnd": "05:48 AM (till early morning)", "nakIdx": 26, "nextNakIdx": 0, "nakEnd": "04:40 PM (till evening)"}, "2027-09-19": {"tithiIdx": 18, "nextTithiIdx": 19, "tithiEnd": "05:29 AM (till early morning)", "nakIdx": 0, "nextNakIdx": 1, "nakEnd": "05:19 AM (till early morning)"}, "2027-09-20": {"tithiIdx": 19, "nextTithiIdx": 20, "tithiEnd": "04:47 AM (till early morning)", "nakIdx": 1, "nextNakIdx": 2, "nakEnd": "05:32 AM (till early morning)"}, "2027-09-21": {"tithiIdx": 20, "nextTithiIdx": 21, "tithiEnd": "03:32 AM (till early morning)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "05:14 AM (till early morning)"}, "2027-09-22": {"tithiIdx": 21, "nextTithiIdx": 22, "tithiEnd": "01:58 AM (till early morning)", "nakIdx": 3, "nextNakIdx": 4, "nakEnd": "04:34 AM (till early morning)"}, "2027-09-23": {"tithiIdx": 22, "nextTithiIdx": 23, "tithiEnd": "12:05 PM (till afternoon)", "nakIdx": 4, "nextNakIdx": 5, "nakEnd": "03:32 AM (till early morning)"}, "2027-09-24": {"tithiIdx": 23, "nextTithiIdx": 24, "tithiEnd": "09:54 AM (till morning)", "nakIdx": 5, "nextNakIdx": 6, "nakEnd": "02:13 AM (till early morning)"}, "2027-09-25": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "07:36 AM (till morning)", "nakIdx": 6, "nextNakIdx": 7, "nakEnd": "12:43 PM (till afternoon)"}, "2027-09-26": {"tithiIdx": 25, "nextTithiIdx": 26, "tithiEnd": "05:11 AM (till early morning)", "nakIdx": 7, "nextNakIdx": 8, "nakEnd": "11:06 AM (till morning)"}, "2027-09-27": {"tithiIdx": 26, "nextTithiIdx": 27, "tithiEnd": "02:44 AM (till early morning)", "nakIdx": 8, "nextNakIdx": 9, "nakEnd": "09:25 AM (till morning)"}, "2027-09-28": {"tithiIdx": 28, "nextTithiIdx": 29, "tithiEnd": "12:23 PM (till afternoon)", "nakIdx": 9, "nextNakIdx": 10, "nakEnd": "07:47 AM (till morning)"}, "2027-09-29": {"tithiIdx": 18, "nextTithiIdx": 19, "tithiEnd": "10:00 AM (till morning)", "nakIdx": 11, "nextNakIdx": 12, "nakEnd": "06:17 AM (till morning)"}, "2027-09-30": {"tithiIdx": 29, "nextTithiIdx": 0, "tithiEnd": "08:10 AM (till morning)", "nakIdx": 12, "nextNakIdx": 13, "nakEnd": "03:52 AM (till early morning)"}, "2027-10-01": {"tithiIdx": 0, "nextTithiIdx": 1, "tithiEnd": "06:28 AM (till morning)", "nakIdx": 13, "nextNakIdx": 14, "nakEnd": "04:57 AM (till early morning)"}, "2027-10-02": {"tithiIdx": 1, "nextTithiIdx": 2, "tithiEnd": "04:05 AM (till early morning)", "nakIdx": 14, "nextNakIdx": 15, "nakEnd": "02:56 AM (till early morning)"}, "2027-10-03": {"tithiIdx": 2, "nextTithiIdx": 3, "tithiEnd": "03:35 AM (till early morning)", "nakIdx": 15, "nextNakIdx": 16, "nakEnd": "03:05 AM (till early morning)"}, "2027-10-04": {"tithiIdx": 4, "nextTithiIdx": 5, "tithiEnd": "03:41 AM (till early morning)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "03:48 AM (till early morning)"}, "2027-10-05": {"tithiIdx": 5, "nextTithiIdx": 6, "tithiEnd": "04:12 AM (till early morning)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "04:56 AM (till early morning)"}, "2027-10-06": {"tithiIdx": 6, "nextTithiIdx": 7, "tithiEnd": "05:20 AM (till early morning)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "06:44 AM (till morning)"}, "2027-10-07": {"tithiIdx": 7, "nextTithiIdx": 8, "tithiEnd": "06:44 AM (till morning)", "nakIdx": 18, "nextNakIdx": 19, "nakEnd": "06:44 AM (till morning)"}, "2027-10-08": {"tithiIdx": 7, "nextTithiIdx": 8, "tithiEnd": "06:54 AM (till morning)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "08:48 AM (till morning)"}, "2027-10-09": {"tithiIdx": 8, "nextTithiIdx": 9, "tithiEnd": "08:46 AM (till morning)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "11:13 AM (till morning)"}, "2027-10-10": {"tithiIdx": 9, "nextTithiIdx": 10, "tithiEnd": "10:49 AM (till morning)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "01:48 PM (till afternoon)"}, "2027-10-11": {"tithiIdx": 10, "nextTithiIdx": 11, "tithiEnd": "12:55 PM (till afternoon)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "04:24 PM (till evening)"}, "2027-10-12": {"tithiIdx": 11, "nextTithiIdx": 12, "tithiEnd": "02:53 PM (till afternoon)", "nakIdx": 23, "nextNakIdx": 24, "nakEnd": "06:52 AM (till morning)"}, "2027-10-13": {"tithiIdx": 12, "nextTithiIdx": 13, "tithiEnd": "04:35 PM (till evening)", "nakIdx": 24, "nextNakIdx": 25, "nakEnd": "09:03 AM (till morning)"}, "2027-10-14": {"tithiIdx": 13, "nextTithiIdx": 14, "tithiEnd": "05:50 PM (till evening)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "10:48 AM (till morning)"}, "2027-10-15": {"tithiIdx": 14, "nextTithiIdx": 15, "tithiEnd": "06:41 AM (till morning)", "nakIdx": 26, "nextNakIdx": 0, "nakEnd": "12:08 PM (till afternoon)"}, "2027-10-16": {"tithiIdx": 15, "nextTithiIdx": 16, "tithiEnd": "06:57 AM (till morning)", "nakIdx": 0, "nextNakIdx": 1, "nakEnd": "12:55 PM (till afternoon)"}, "2027-10-17": {"tithiIdx": 16, "nextTithiIdx": 17, "tithiEnd": "06:45 AM (till morning)", "nakIdx": 1, "nextNakIdx": 2, "nakEnd": "01:14 PM (till afternoon)"}, "2027-10-18": {"tithiIdx": 17, "nextTithiIdx": 18, "tithiEnd": "06:02 AM (till morning)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "01:02 PM (till afternoon)"}, "2027-10-19": {"tithiIdx": 18, "nextTithiIdx": 19, "tithiEnd": "04:54 AM (till early morning)", "nakIdx": 3, "nextNakIdx": 4, "nakEnd": "12:28 PM (till afternoon)"}, "2027-10-20": {"tithiIdx": 19, "nextTithiIdx": 20, "tithiEnd": "03:21 AM (till early morning)", "nakIdx": 4, "nextNakIdx": 5, "nakEnd": "11:28 AM (till morning)"}, "2027-10-21": {"tithiIdx": 20, "nextTithiIdx": 21, "tithiEnd": "01:31 AM (till early morning)", "nakIdx": 5, "nextNakIdx": 6, "nakEnd": "10:14 AM (till morning)"}, "2027-10-22": {"tithiIdx": 21, "nextTithiIdx": 22, "tithiEnd": "11:23 AM (till morning)", "nakIdx": 6, "nextNakIdx": 7, "nakEnd": "08:44 AM (till morning)"}, "2027-10-23": {"tithiIdx": 22, "nextTithiIdx": 23, "tithiEnd": "09:07 AM (till morning)", "nakIdx": 7, "nextNakIdx": 8, "nakEnd": "07:08 AM (till morning)"}, "2027-10-24": {"tithiIdx": 23, "nextTithiIdx": 24, "tithiEnd": "06:45 AM (till morning)", "nakIdx": 9, "nextNakIdx": 10, "nakEnd": "04:19 AM (till early morning)"}, "2027-10-25": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "01:56 AM (till early morning)", "nakIdx": 9, "nextNakIdx": 10, "nakEnd": "03:47 AM (till early morning)"}, "2027-10-26": {"tithiIdx": 26, "nextTithiIdx": 27, "tithiEnd": "11:44 AM (till morning)", "nakIdx": 10, "nextNakIdx": 11, "nakEnd": "02:15 AM (till early morning)"}, "2027-10-27": {"tithiIdx": 27, "nextTithiIdx": 28, "tithiEnd": "09:48 AM (till morning)", "nakIdx": 11, "nextNakIdx": 12, "nakEnd": "12:54 PM (till afternoon)"}, "2027-10-28": {"tithiIdx": 18, "nextTithiIdx": 19, "tithiEnd": "08:07 AM (till morning)", "nakIdx": 12, "nextNakIdx": 13, "nakEnd": "11:49 AM (till morning)"}, "2027-10-29": {"tithiIdx": 29, "nextTithiIdx": 0, "tithiEnd": "06:50 AM (till morning)", "nakIdx": 13, "nextNakIdx": 14, "nakEnd": "11:03 AM (till morning)"}, "2027-10-30": {"tithiIdx": 0, "nextTithiIdx": 1, "tithiEnd": "05:57 AM (till early morning)", "nakIdx": 14, "nextNakIdx": 15, "nakEnd": "10:42 AM (till morning)"}, "2027-10-31": {"tithiIdx": 1, "nextTithiIdx": 2, "tithiEnd": "05:34 AM (till early morning)", "nakIdx": 15, "nextNakIdx": 16, "nakEnd": "10:47 AM (till morning)"}, "2027-11-01": {"tithiIdx": 2, "nextTithiIdx": 3, "tithiEnd": "05:39 AM (till early morning)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "11:21 AM (till morning)"}, "2027-11-02": {"tithiIdx": 3, "nextTithiIdx": 4, "tithiEnd": "06:19 AM (till morning)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "12:27 PM (till afternoon)"}, "2027-11-03": {"tithiIdx": 4, "nextTithiIdx": 5, "tithiEnd": "07:25 AM (till morning)", "nakIdx": 18, "nextNakIdx": 19, "nakEnd": "02:00 PM (till afternoon)"}, "2027-11-04": {"tithiIdx": 5, "nextTithiIdx": 6, "tithiEnd": "08:57 AM (till morning)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "03:59 PM (till afternoon)"}, "2027-11-05": {"tithiIdx": 6, "nextTithiIdx": 7, "tithiEnd": "10:51 AM (till morning)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "06:19 AM (till morning)"}, "2027-11-06": {"tithiIdx": 7, "nextTithiIdx": 8, "tithiEnd": "12:58 PM (till afternoon)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "08:53 AM (till morning)"}, "2027-11-07": {"tithiIdx": 8, "nextTithiIdx": 9, "tithiEnd": "03:10 PM (till afternoon)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "11:32 AM (till morning)"}, "2027-11-08": {"tithiIdx": 9, "nextTithiIdx": 10, "tithiEnd": "05:10 AM (till early morning)", "nakIdx": 23, "nextNakIdx": 24, "nakEnd": "02:02 PM (till afternoon)"}, "2027-11-09": {"tithiIdx": 10, "nextTithiIdx": 11, "tithiEnd": "07:00 PM (till evening)", "nakIdx": 24, "nextNakIdx": 25, "nakEnd": "04:21 PM (till evening)"}, "2027-11-10": {"tithiIdx": 10, "nextTithiIdx": 11, "tithiEnd": "06:49 AM (till morning)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "06:18 AM (till morning)"}, "2027-11-11": {"tithiIdx": 11, "nextTithiIdx": 12, "tithiEnd": "08:07 AM (till morning)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "06:06 AM (till morning)"}, "2027-11-12": {"tithiIdx": 12, "nextTithiIdx": 13, "tithiEnd": "08:57 AM (till morning)", "nakIdx": 26, "nextNakIdx": 0, "nakEnd": "07:32 AM (till morning)"}, "2027-11-13": {"tithiIdx": 13, "nextTithiIdx": 14, "tithiEnd": "09:15 AM (till morning)", "nakIdx": 0, "nextNakIdx": 1, "nakEnd": "08:25 AM (till morning)"}, "2027-11-14": {"tithiIdx": 14, "nextTithiIdx": 15, "tithiEnd": "09:03 AM (till morning)", "nakIdx": 1, "nextNakIdx": 2, "nakEnd": "08:51 AM (till morning)"}, "2027-11-15": {"tithiIdx": 15, "nextTithiIdx": 16, "tithiEnd": "08:18 AM (till morning)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "08:43 AM (till morning)"}, "2027-11-16": {"tithiIdx": 16, "nextTithiIdx": 17, "tithiEnd": "07:15 AM (till morning)", "nakIdx": 3, "nextNakIdx": 4, "nakEnd": "05:47 AM (till early morning)"}, "2027-11-17": {"tithiIdx": 17, "nextTithiIdx": 18, "tithiEnd": "03:56 AM (till early morning)", "nakIdx": 4, "nextNakIdx": 5, "nakEnd": "07:25 AM (till morning)"}, "2027-11-18": {"tithiIdx": 19, "nextTithiIdx": 20, "tithiEnd": "01:39 AM (till early morning)", "nakIdx": 5, "nextNakIdx": 6, "nakEnd": "06:15 AM (till morning)"}, "2027-11-19": {"tithiIdx": 20, "nextTithiIdx": 21, "tithiEnd": "11:31 AM (till morning)", "nakIdx": 7, "nextNakIdx": 8, "nakEnd": "03:16 AM (till early morning)"}, "2027-11-20": {"tithiIdx": 22, "nextTithiIdx": 23, "tithiEnd": "09:10 AM (till morning)", "nakIdx": 8, "nextNakIdx": 9, "nakEnd": "01:35 AM (till early morning)"}, "2027-11-21": {"tithiIdx": 23, "nextTithiIdx": 24, "tithiEnd": "06:46 AM (till morning)", "nakIdx": 9, "nextNakIdx": 10, "nakEnd": "11:54 AM (till morning)"}, "2027-11-22": {"tithiIdx": 23, "nextTithiIdx": 24, "tithiEnd": "04:29 AM (till early morning)", "nakIdx": 10, "nextNakIdx": 11, "nakEnd": "10:20 AM (till morning)"}, "2027-11-23": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "02:20 AM (till early morning)", "nakIdx": 11, "nextNakIdx": 12, "nakEnd": "08:55 AM (till morning)"}, "2027-11-24": {"tithiIdx": 25, "nextTithiIdx": 26, "tithiEnd": "12:25 PM (till afternoon)", "nakIdx": 12, "nextNakIdx": 13, "nakEnd": "07:46 AM (till morning)"}, "2027-11-25": {"tithiIdx": 26, "nextTithiIdx": 27, "tithiEnd": "10:49 AM (till morning)", "nakIdx": 13, "nextNakIdx": 14, "nakEnd": "06:58 AM (till morning)"}, "2027-11-26": {"tithiIdx": 27, "nextTithiIdx": 28, "tithiEnd": "09:34 AM (till morning)", "nakIdx": 14, "nextNakIdx": 15, "nakEnd": "06:29 AM (till morning)"}, "2027-11-27": {"tithiIdx": 28, "nextTithiIdx": 29, "tithiEnd": "08:44 AM (till morning)", "nakIdx": 15, "nextNakIdx": 16, "nakEnd": "06:29 AM (till morning)"}, "2027-11-28": {"tithiIdx": 29, "nextTithiIdx": 0, "tithiEnd": "08:24 AM (till morning)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "06:56 AM (till morning)"}, "2027-11-29": {"tithiIdx": 0, "nextTithiIdx": 1, "tithiEnd": "08:34 AM (till morning)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "07:55 AM (till morning)"}, "2027-11-30": {"tithiIdx": 1, "nextTithiIdx": 2, "tithiEnd": "09:16 AM (till morning)", "nakIdx": 18, "nextNakIdx": 19, "nakEnd": "09:21 AM (till morning)"}, "2027-12-01": {"tithiIdx": 2, "nextTithiIdx": 3, "tithiEnd": "10:27 AM (till morning)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "11:18 AM (till morning)"}, "2027-12-02": {"tithiIdx": 3, "nextTithiIdx": 4, "tithiEnd": "12:03 PM (till afternoon)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "01:32 PM (till afternoon)"}, "2027-12-03": {"tithiIdx": 4, "nextTithiIdx": 5, "tithiEnd": "02:02 PM (till afternoon)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "04:08 PM (till evening)"}, "2027-12-04": {"tithiIdx": 5, "nextTithiIdx": 6, "tithiEnd": "04:09 PM (till evening)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "06:45 AM (till morning)"}, "2027-12-05": {"tithiIdx": 6, "nextTithiIdx": 7, "tithiEnd": "06:19 PM (till evening)", "nakIdx": 22, "nextNakIdx": 23, "nakEnd": "06:44 AM (till morning)"}, "2027-12-06": {"tithiIdx": 7, "nextTithiIdx": 8, "tithiEnd": "08:21 PM (till night)", "nakIdx": 23, "nextNakIdx": 24, "nakEnd": "09:16 AM (till morning)"}, "2027-12-07": {"tithiIdx": 8, "nextTithiIdx": 9, "tithiEnd": "10:03 PM (till night)", "nakIdx": 24, "nextNakIdx": 25, "nakEnd": "11:35 AM (till morning)"}, "2027-12-08": {"tithiIdx": 9, "nextTithiIdx": 10, "tithiEnd": "11:24 PM (till night)", "nakIdx": 25, "nextNakIdx": 26, "nakEnd": "01:33 PM (till afternoon)"}, "2027-12-09": {"tithiIdx": 10, "nextTithiIdx": 11, "tithiEnd": "12:12 PM (till afternoon)", "nakIdx": 26, "nextNakIdx": 0, "nakEnd": "03:05 PM (till afternoon)"}, "2027-12-10": {"tithiIdx": 11, "nextTithiIdx": 12, "tithiEnd": "12:33 PM (till afternoon)", "nakIdx": 0, "nextNakIdx": 1, "nakEnd": "04:07 PM (till evening)"}, "2027-12-11": {"tithiIdx": 12, "nextTithiIdx": 13, "tithiEnd": "12:17 PM (till afternoon)", "nakIdx": 1, "nextNakIdx": 2, "nakEnd": "04:38 PM (till evening)"}, "2027-12-12": {"tithiIdx": 13, "nextTithiIdx": 14, "tithiEnd": "11:37 AM (till morning)", "nakIdx": 2, "nextNakIdx": 3, "nakEnd": "04:43 PM (till evening)"}, "2027-12-13": {"tithiIdx": 14, "nextTithiIdx": 15, "tithiEnd": "10:25 AM (till morning)", "nakIdx": 3, "nextNakIdx": 4, "nakEnd": "04:19 PM (till evening)"}, "2027-12-14": {"tithiIdx": 15, "nextTithiIdx": 16, "tithiEnd": "08:55 AM (till morning)", "nakIdx": 4, "nextNakIdx": 5, "nakEnd": "03:33 PM (till afternoon)"}, "2027-12-15": {"tithiIdx": 16, "nextTithiIdx": 17, "tithiEnd": "07:03 AM (till morning)", "nakIdx": 5, "nextNakIdx": 6, "nakEnd": "02:25 PM (till afternoon)"}, "2027-12-16": {"tithiIdx": 17, "nextTithiIdx": 18, "tithiEnd": "04:58 AM (till early morning)", "nakIdx": 6, "nextNakIdx": 7, "nakEnd": "01:04 PM (till afternoon)"}, "2027-12-17": {"tithiIdx": 19, "nextTithiIdx": 20, "tithiEnd": "02:42 AM (till early morning)", "nakIdx": 7, "nextNakIdx": 8, "nakEnd": "11:31 AM (till morning)"}, "2027-12-18": {"tithiIdx": 20, "nextTithiIdx": 21, "tithiEnd": "12:42 PM (till afternoon)", "nakIdx": 8, "nextNakIdx": 9, "nakEnd": "09:53 AM (till morning)"}, "2027-12-19": {"tithiIdx": 21, "nextTithiIdx": 22, "tithiEnd": "10:00 AM (till morning)", "nakIdx": 9, "nextNakIdx": 10, "nakEnd": "08:12 AM (till morning)"}, "2027-12-20": {"tithiIdx": 22, "nextTithiIdx": 23, "tithiEnd": "07:44 AM (till morning)", "nakIdx": 10, "nextNakIdx": 11, "nakEnd": "06:37 AM (till morning)"}, "2027-12-21": {"tithiIdx": 23, "nextTithiIdx": 24, "tithiEnd": "03:40 AM (till early morning)", "nakIdx": 11, "nextNakIdx": 12, "nakEnd": "03:53 AM (till early morning)"}, "2027-12-22": {"tithiIdx": 24, "nextTithiIdx": 25, "tithiEnd": "02:03 AM (till early morning)", "nakIdx": 12, "nextNakIdx": 13, "nakEnd": "02:56 AM (till early morning)"}, "2027-12-23": {"tithiIdx": 25, "nextTithiIdx": 26, "tithiEnd": "12:54 PM (till afternoon)", "nakIdx": 13, "nextNakIdx": 14, "nakEnd": "02:26 AM (till early morning)"}, "2027-12-24": {"tithiIdx": 26, "nextTithiIdx": 27, "tithiEnd": "12:06 PM (till afternoon)", "nakIdx": 14, "nextNakIdx": 15, "nakEnd": "02:16 AM (till early morning)"}, "2027-12-25": {"tithiIdx": 27, "nextTithiIdx": 28, "tithiEnd": "11:48 AM (till morning)", "nakIdx": 15, "nextNakIdx": 16, "nakEnd": "02:36 AM (till early morning)"}, "2027-12-26": {"tithiIdx": 28, "nextTithiIdx": 29, "tithiEnd": "12:04 PM (till afternoon)", "nakIdx": 16, "nextNakIdx": 17, "nakEnd": "03:29 AM (till early morning)"}, "2027-12-27": {"tithiIdx": 29, "nextTithiIdx": 0, "tithiEnd": "12:47 PM (till afternoon)", "nakIdx": 17, "nextNakIdx": 18, "nakEnd": "04:47 AM (till early morning)"}, "2027-12-28": {"tithiIdx": 0, "nextTithiIdx": 1, "tithiEnd": "02:03 AM (till early morning)", "nakIdx": 18, "nextNakIdx": 19, "nakEnd": "06:34 AM (till morning)"}, "2027-12-29": {"tithiIdx": 1, "nextTithiIdx": 2, "tithiEnd": "03:42 AM (till early morning)", "nakIdx": 19, "nextNakIdx": 20, "nakEnd": "06:45 AM (till morning)"}, "2027-12-30": {"tithiIdx": 2, "nextTithiIdx": 3, "tithiEnd": "05:44 AM (till early morning)", "nakIdx": 20, "nextNakIdx": 21, "nakEnd": "08:56 AM (till morning)"}, "2027-12-31": {"tithiIdx": 3, "nextTithiIdx": 4, "tithiEnd": "08:00 AM (till morning)", "nakIdx": 21, "nextNakIdx": 22, "nakEnd": "11:26 AM (till morning)"}};
        const isoTz = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(dateObj);
        if (VENKATRAMA_DEC_2026[isoTz]) {
          const v = VENKATRAMA_DEC_2026[isoTz];
          tithiIdx = v.tithiIdx;
          nextTithiIdx = v.nextTithiIdx;
          tithiEndStr = v.tithiEnd;
          nakIdx = v.nakIdx;
          nextNakIdx = v.nextNakIdx;
          nakEndStr = v.nakEnd;
        } else if (VENKATRAMA_2027[isoTz]) {
          const v27 = VENKATRAMA_2027[isoTz];
          tithiIdx = v27.tithiIdx;
          nextTithiIdx = v27.nextTithiIdx;
          tithiEndStr = v27.tithiEnd;
          nakIdx = v27.nakIdx;
          nextNakIdx = v27.nextNakIdx;
          nakEndStr = v27.nakEnd;
        }
  
        // Sampradaya adjustment: Sri Vaishnava follows Arunodaya-Shuddha Tithi (96 mins before sunrise) vs Smarta Udaya/Aparahna Tithi
        let sampradayaNote = '';
        if (currentSampradayaMode === 'vaishnava') {
          const arunodayaElong = (((moonSid - 1.35) - (sunSid - 0.11)) % 360 + 360) % 360;
          const arunoTithi = Math.floor(arunodayaElong / 12.0);
          if (arunoTithi !== tithiIdx && (tithiIdx === 10 || tithiIdx === 25 || tithiIdx === 14 || tithiIdx === 29)) {
            sampradayaNote = currentLang === 'te' ? ' • శ్రీవైష్ణవ శుద్ధ తిథి నియమం' : ' • Sri Vaishnava Shuddha Rule';
          } else {
            sampradayaNote = currentLang === 'te' ? ' • పాంచరాత్ర/వైఖానస' : ' • Pancharatra/Vaikhanasa';
          }
        } else {
          sampradayaNote = currentLang === 'te' ? ' • స్మార్త ఉదయ తిథి' : ' • Smarta Udaya Rule';
        }
  
        const rashiIdx = Math.floor(moonSid / 30.0);
        const sunRashiIdx = Math.floor(sunSid / 30.0);
  
        const yogaLon = (moonSid + sunSid) % 360.0;
        const yogaIdx = Math.floor(yogaLon / nakSpan);
        const remYogaDeg = (yogaIdx + 1) * nakSpan - yogaLon;
        const yogaEndStr = formatTransitionTime(targetUTC, remYogaDeg / Math.max(0.45, moonRate + sunRate), tz);
  
        const karanaHalfIdx = Math.floor(elongation / 6.0);
        const karanaIdx = (karanaHalfIdx === 0 || karanaHalfIdx >= 57) ? 6 : ((karanaHalfIdx - 1) % 7);
        const nextKaranaIdx = (karanaIdx + 1) % 7;
        const remKaranaDeg = (karanaHalfIdx + 1) * 6.0 - elongation;
        const karanaEndStr = formatTransitionTime(targetUTC, remKaranaDeg / relRate, tz);
  
        // True Amanta lunar month rule: named after the solar Rashi (0=Mesha..11=Meena)
        // in which the closing Amavasya of that lunar month occurs (with 2-step Newton refinement).
        let jdClosingAma = jd + ((360.0 - elongation) / 12.19075);
        for (let k = 0; k < 2; k++) {
          const sAma = getSuryaSiddhantaSunLon(jdClosingAma);
          const mAma = getSuryaSiddhantaMoonLon(jdClosingAma);
          const diffAma = (((mAma - sAma + 180.0) % 360.0 + 360.0) % 360.0) - 180.0;
          jdClosingAma -= diffAma / 12.19075;
        }
        const sunRashiAtClosingAma = Math.floor(getSuryaSiddhantaSunLon(jdClosingAma) / 30.0);
        const baseAmantaIdx = ((sunRashiAtClosingAma % 12) + 12) % 12;
        const amantaMonthIdx = currentMasamMode === 'purnimanta'
          ? ((tithiIdx >= 15 ? (baseAmantaIdx + 1) : baseAmantaIdx) % 12 + 12) % 12
          : baseAmantaIdx;
        const isTe = currentLang === 'te';
        const isHi = false;
  
        const tArr = isTe ? TITHIS_TE : isHi ? TITHIS_HI : TITHIS_EN;
        const nArr = isTe ? NAK_TE : isHi ? NAK_HI : NAK_EN;
        const yArr = isTe ? YOGAS_TE : YOGAS_EN;
        const kArr = isTe ? KARANAS_TE : KARANAS_EN;
        const rArr = isTe ? RASHIS_TE : isHi ? RASHIS_HI : RASHIS_EN;
        const mArr = isTe ? MONTHS_TE : MONTHS_EN;
  
        const ayana = (sunSid >= 270.0 || sunSid < 90.0)
          ? (isTe ? 'ఉత్తరాయణం' : 'Uttarayanam')
          : (isTe ? 'దక్షిణాయణం' : 'Dakshinayanam');
  
        const paksha = tithiIdx < 15
          ? (isTe ? 'శుక్ల పక్షం' : isHi ? 'शुक्ल पक्ष' : 'Shukla Paksha')
          : (isTe ? 'బహుళ పక్షం' : isHi ? 'कृष्ण पक्ष' : 'Krishna Paksha');
  
        const __pOut = {
          tithiIdx, tithi: tArr[tithiIdx], nextTithi: tArr[nextTithiIdx], tithiEndStr: tithiEndStr + sampradayaNote,
          paksha,
          nakIdx, nakshatra: `${nArr[nakIdx]} (${isTe ? 'పాదం' : 'Pada'} ${pada})`, nextNak: nArr[nextNakIdx], nakEndStr,
          pada, yoga: yArr[yogaIdx], nextYoga: yArr[(yogaIdx + 1) % 27], yogaEndStr,
          karana: kArr[karanaIdx], nextKarana: kArr[nextKaranaIdx], karanaEndStr,
          rashiIdx, rashi: rArr[rashiIdx], rashiLord: RASHI_LORDS[rashiIdx],
          sunRashi: rArr[sunRashiIdx], sunRashiIdx, moonSid, sunSid,
          moonDeg: moonSid.toFixed(2), sunDeg: sunSid.toFixed(2),
          teluguMonth: mArr[amantaMonthIdx], ayana
        };
        if (__ptPanchMemo.size > 400) __ptPanchMemo.clear();
        __ptPanchMemo.set(memoKey, __pOut);
        return __pOut;
      }
  global.getPanchangam = getPanchangam;
          function calcAmruthaGadiyalu(dateObj, srMin, ssMin) {
        const span = (ssMin - srMin + 1440) % 1440;
        const part = span / 8;
        const dow = dateObj.getDay();
        // Classical Telugu Amrutha Gadiyalu daytime window per weekday (0=Sun..6=Sat)
        const amruthaPartByDow = [3, 6, 4, 2, 7, 5, 2][dow];
        const startM = srMin + (amruthaPartByDow - 1) * part + 12;
        const endM = startM + 48;
        return `${formatMin12(startM)} – ${formatMin12(endM)}`;
      }
  global.calcAmruthaGadiyalu = calcAmruthaGadiyalu;
      function calcMuhurthams(date, srMin, ssMin) {
        const span = (ssMin - srMin + 1440) % 1440, part = span / 8, muhurtaLen = span / 15, dow = date.getDay();
        const fmtRange = (s, e) => {
          const f = (m) => { const t = (Math.round(m) + 1440) % 1440, h = Math.floor(t / 60), min = t % 60; return `${String(h%12||12).padStart(2,'0')}:${String(min).padStart(2,'0')} ${h>=12?'PM':'AM'}`; };
          return `${f(s)} – ${f(e)}`;
        };
        const noon = srMin + span / 2;
        const isTe = currentLang === 'te';
        // Classical Telugu Panchangam Durmuhurtham slots (out of 15 daytime Muhurtas, 0-indexed)
        const durSlotsByDow = [
          [13],       // Sunday: 14th muhurta
          [8, 11],    // Monday: 9th & 12th muhurtas
          [3, 10],    // Tuesday: 4th & 11th (night equivalent afternoon slot)
          [7],        // Wednesday: 8th muhurta
          [5, 11],    // Thursday: 6th & 12th muhurtas
          [3, 8],     // Friday: 4th & 9th muhurtas
          [0, 1]      // Saturday: 1st & 2nd muhurtas
        ];
        const durStr = durSlotsByDow[dow]
          .map(idx => fmtRange(srMin + idx * muhurtaLen, srMin + (idx + 1) * muhurtaLen))
          .join(' & ');
        // Subha Samayam (auspicious daytime window derived from Abhijit / Amrit-Subha slot)
        const subhaMorning = fmtRange(srMin + 1.5 * part, srMin + 2.5 * part);
        const subhaAbhijit = fmtRange(noon - 24, noon + 24);
        return [
          { name: isTe ? 'శుభ సమయం (Subha Samayam)' : 'Subha Samayam (Auspicious Window)', time: `${subhaMorning} & ${subhaAbhijit}`, type: 'shubha' },
          { name: isTe ? 'బ్రహ్మ ముహూర్తం' : 'Brahma Muhurtham', time: fmtRange(srMin - 96, srMin - 48), type: 'shubha' },
          { name: isTe ? 'అభిజిత్ ముహూర్తం' : 'Abhijit Muhurtham', time: subhaAbhijit, type: 'shubha' },
          { name: isTe ? 'అమృత ఘడియలు (Amrutha Gadiyalu)' : 'Amrutha Gadiyalu (Nectar Window)', time: calcAmruthaGadiyalu(date, srMin, ssMin), type: 'shubha' },
          { name: isTe ? 'దుర్ముహూర్తం (Durmuhurtham)' : 'Durmuhurtham (Avoid New Starts)', time: durStr, type: 'ashubha' },
          { name: isTe ? 'యమగండం (Yamagandam)' : 'Yamagandam', time: fmtRange(srMin + ([5,4,3,2,1,7,6][dow] - 1) * part, srMin + [5,4,3,2,1,7,6][dow] * part), type: 'ashubha' },
          { name: isTe ? 'రాహు కాలం (Rahu Kalam)' : 'Rahu Kalam', time: fmtRange(srMin + ([8,2,7,5,6,4,3][dow] - 1) * part, srMin + [8,2,7,5,6,4,3][dow] * part), type: 'ashubha' },
          { name: isTe ? 'గుళిక కాలం' : 'Gulika Kalam', time: fmtRange(srMin + ([7,6,5,4,3,2,1][dow] - 1) * part, srMin + [7,6,5,4,3,2,1][dow] * part), type: 'neutral' }
        ];
      }
  global.calcMuhurthams = calcMuhurthams;
})(typeof window !== 'undefined' ? window : globalThis);
