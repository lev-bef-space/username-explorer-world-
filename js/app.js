'use strict';

const MAPILLARY_API = 'https://graph.mapillary.com';
const ROUNDS_TOTAL = 5;
const MAX_ROUND_SCORE = 5000;
const SCORE_KM_SCALE = 14916;

const REGION_NAMES = {
  world: 'Весь мир',
  europe: 'Европа',
  asia: 'Азия',
  americas: 'Америки',
  africa: 'Африка',
  oceania: 'Океания',
};

const CITIES = [
  { n: 'Лондон', la: 51.51, lo: -0.13, r: 'europe' },
  { n: 'Париж', la: 48.85, lo: 2.35, r: 'europe' },
  { n: 'Берлин', la: 52.52, lo: 13.40, r: 'europe' },
  { n: 'Мадрид', la: 40.42, lo: -3.70, r: 'europe' },
  { n: 'Рим', la: 41.90, lo: 12.50, r: 'europe' },
  { n: 'Амстердам', la: 52.37, lo: 4.90, r: 'europe' },
  { n: 'Вена', la: 48.21, lo: 16.37, r: 'europe' },
  { n: 'Прага', la: 50.08, lo: 14.44, r: 'europe' },
  { n: 'Варшава', la: 52.23, lo: 21.01, r: 'europe' },
  { n: 'Будапешт', la: 47.50, lo: 19.04, r: 'europe' },
  { n: 'Стокгольм', la: 59.33, lo: 18.07, r: 'europe' },
  { n: 'Осло', la: 59.91, lo: 10.75, r: 'europe' },
  { n: 'Копенгаген', la: 55.68, lo: 12.57, r: 'europe' },
  { n: 'Хельсинки', la: 60.17, lo: 24.94, r: 'europe' },
  { n: 'Дублин', la: 53.35, lo: -6.26, r: 'europe' },
  { n: 'Лиссабон', la: 38.72, lo: -9.14, r: 'europe' },
  { n: 'Афины', la: 37.98, lo: 23.73, r: 'europe' },
  { n: 'Цюрих', la: 47.37, lo: 8.55, r: 'europe' },
  { n: 'Мюнхен', la: 48.14, lo: 11.58, r: 'europe' },
  { n: 'Милан', la: 45.46, lo: 9.19, r: 'europe' },
  { n: 'Барселона', la: 41.39, lo: 2.17, r: 'europe' },
  { n: 'Стамбул', la: 41.01, lo: 28.98, r: 'europe' },
  { n: 'Бухарест', la: 44.43, lo: 26.10, r: 'europe' },
  { n: 'София', la: 42.70, lo: 23.32, r: 'europe' },
  { n: 'Белград', la: 44.79, lo: 20.45, r: 'europe' },
  { n: 'Загреб', la: 45.81, lo: 15.98, r: 'europe' },
  { n: 'Таллин', la: 59.44, lo: 24.75, r: 'europe' },
  { n: 'Рига', la: 56.95, lo: 24.11, r: 'europe' },
  { n: 'Вильнюс', la: 54.69, lo: 25.28, r: 'europe' },
  { n: 'Краков', la: 50.06, lo: 19.94, r: 'europe' },
  { n: 'Эдинбург', la: 55.95, lo: -3.19, r: 'europe' },
  { n: 'Манчестер', la: 53.48, lo: -2.24, r: 'europe' },
  { n: 'Брюссель', la: 50.85, lo: 4.35, r: 'europe' },
  { n: 'Гамбург', la: 53.55, lo: 9.99, r: 'europe' },
  { n: 'Неаполь', la: 40.85, lo: 14.27, r: 'europe' },
  { n: 'Порту', la: 41.15, lo: -8.61, r: 'europe' },
  { n: 'Севилья', la: 37.39, lo: -5.99, r: 'europe' },
  { n: 'Рейкьявик', la: 64.15, lo: -21.94, r: 'europe' },
  { n: 'Киев', la: 50.45, lo: 30.52, r: 'europe' },
  { n: 'Минск', la: 53.90, lo: 27.57, r: 'europe' },
  { n: 'Женева', la: 46.20, lo: 6.14, r: 'europe' },
  { n: 'Зальцбург', la: 47.81, lo: 13.05, r: 'europe' },
  { n: 'Венеция', la: 45.44, lo: 12.32, r: 'europe' },
  { n: 'Санторини', la: 36.39, lo: 25.46, r: 'europe' },
  { n: 'Хальштатт', la: 47.56, lo: 13.65, r: 'europe' },
  { n: 'Гейрангер', la: 62.10, lo: 7.09, r: 'europe' },
  { n: 'Москва', la: 55.76, lo: 37.62, r: 'europe' },
  { n: 'Санкт-Петербург', la: 59.94, lo: 30.31, r: 'europe' },
  { n: 'Казань', la: 55.79, lo: 49.11, r: 'europe' },
  { n: 'Сочи', la: 43.60, lo: 39.73, r: 'europe' },
  { n: 'Нижний Новгород', la: 56.33, lo: 44.00, r: 'europe' },
  { n: 'Токио', la: 35.68, lo: 139.69, r: 'asia' },
  { n: 'Осака', la: 34.69, lo: 135.50, r: 'asia' },
  { n: 'Киото', la: 35.01, lo: 135.77, r: 'asia' },
  { n: 'Саппоро', la: 43.06, lo: 141.35, r: 'asia' },
  { n: 'Хиросима', la: 34.39, lo: 132.46, r: 'asia' },
  { n: 'Сеул', la: 37.57, lo: 126.98, r: 'asia' },
  { n: 'Пусан', la: 35.18, lo: 129.08, r: 'asia' },
  { n: 'Пекин', la: 39.90, lo: 116.40, r: 'asia' },
  { n: 'Шанхай', la: 31.23, lo: 121.47, r: 'asia' },
  { n: 'Гонконг', la: 22.32, lo: 114.17, r: 'asia' },
  { n: 'Тайбэй', la: 25.03, lo: 121.57, r: 'asia' },
  { n: 'Бангкок', la: 13.76, lo: 100.50, r: 'asia' },
  { n: 'Чиангмай', la: 18.79, lo: 98.98, r: 'asia' },
  { n: 'Сингапур', la: 1.35, lo: 103.82, r: 'asia' },
  { n: 'Куала-Лумпур', la: 3.14, lo: 101.69, r: 'asia' },
  { n: 'Джакарта', la: -6.21, lo: 106.85, r: 'asia' },
  { n: 'Денпасар', la: -8.65, lo: 115.22, r: 'asia' },
  { n: 'Манила', la: 14.60, lo: 120.98, r: 'asia' },
  { n: 'Мумбаи', la: 19.08, lo: 72.88, r: 'asia' },
  { n: 'Дели', la: 28.61, lo: 77.21, r: 'asia' },
  { n: 'Бангалор', la: 12.97, lo: 77.59, r: 'asia' },
  { n: 'Агра', la: 27.17, lo: 78.04, r: 'asia' },
  { n: 'Катманду', la: 27.72, lo: 85.32, r: 'asia' },
  { n: 'Коломбо', la: 6.93, lo: 79.86, r: 'asia' },
  { n: 'Дубай', la: 25.20, lo: 55.27, r: 'asia' },
  { n: 'Доха', la: 25.29, lo: 51.53, r: 'asia' },
  { n: 'Рияд', la: 24.71, lo: 46.68, r: 'asia' },
  { n: 'Маскат', la: 23.59, lo: 58.41, r: 'asia' },
  { n: 'Тель-Авив', la: 32.08, lo: 34.78, r: 'asia' },
  { n: 'Амман', la: 31.95, lo: 35.93, r: 'asia' },
  { n: 'Петра', la: 30.33, lo: 35.44, r: 'asia' },
  { n: 'Тбилиси', la: 41.72, lo: 44.79, r: 'asia' },
  { n: 'Ереван', la: 40.18, lo: 44.51, r: 'asia' },
  { n: 'Баку', la: 40.41, lo: 49.87, r: 'asia' },
  { n: 'Алматы', la: 43.24, lo: 76.89, r: 'asia' },
  { n: 'Ташкент', la: 41.30, lo: 69.24, r: 'asia' },
  { n: 'Улан-Батор', la: 47.89, lo: 106.91, r: 'asia' },
  { n: 'Новосибирск', la: 55.03, lo: 82.92, r: 'asia' },
  { n: 'Владивосток', la: 43.12, lo: 131.89, r: 'asia' },
  { n: 'Екатеринбург', la: 56.84, lo: 60.61, r: 'asia' },
  { n: 'Лахор', la: 31.55, lo: 74.34, r: 'asia' },
  { n: 'Карачи', la: 24.86, lo: 67.01, r: 'asia' },
  { n: 'Ангкор', la: 13.41, lo: 103.87, r: 'asia' },
  { n: 'Великая стена', la: 40.36, lo: 116.02, r: 'asia' },
  { n: 'Нью-Йорк', la: 40.71, lo: -74.01, r: 'americas' },
  { n: 'Лос-Анджелес', la: 34.05, lo: -118.24, r: 'americas' },
  { n: 'Чикаго', la: 41.88, lo: -87.63, r: 'americas' },
  { n: 'Сан-Франциско', la: 37.77, lo: -122.42, r: 'americas' },
  { n: 'Майами', la: 25.76, lo: -80.19, r: 'americas' },
  { n: 'Сиэтл', la: 47.61, lo: -122.33, r: 'americas' },
  { n: 'Лас-Вегас', la: 36.17, lo: -115.14, r: 'americas' },
  { n: 'Денвер', la: 39.74, lo: -104.99, r: 'americas' },
  { n: 'Остин', la: 30.27, lo: -97.74, r: 'americas' },
  { n: 'Вашингтон', la: 38.91, lo: -77.04, r: 'americas' },
  { n: 'Бостон', la: 42.36, lo: -71.06, r: 'americas' },
  { n: 'Новый Орлеан', la: 29.95, lo: -90.07, r: 'americas' },
  { n: 'Орландо', la: 28.54, lo: -81.38, r: 'americas' },
  { n: 'Финикс', la: 33.45, lo: -112.07, r: 'americas' },
  { n: 'Анкоридж', la: 61.22, lo: -149.90, r: 'americas' },
  { n: 'Гонолулу', la: 21.31, lo: -157.86, r: 'americas' },
  { n: 'Йеллоустоун', la: 44.60, lo: -110.50, r: 'americas' },
  { n: 'Йосемити', la: 37.87, lo: -119.54, r: 'americas' },
  { n: 'Гранд-Каньон', la: 36.10, lo: -112.11, r: 'americas' },
  { n: 'Ниагара', la: 43.08, lo: -79.07, r: 'americas' },
  { n: 'Банф', la: 51.18, lo: -115.57, r: 'americas' },
  { n: 'Торонто', la: 43.65, lo: -79.38, r: 'americas' },
  { n: 'Ванкувер', la: 49.28, lo: -123.12, r: 'americas' },
  { n: 'Монреаль', la: 45.50, lo: -73.57, r: 'americas' },
  { n: 'Мехико', la: 19.43, lo: -99.13, r: 'americas' },
  { n: 'Канкун', la: 21.16, lo: -86.85, r: 'americas' },
  { n: 'Гвадалахара', la: 20.67, lo: -103.35, r: 'americas' },
  { n: 'Гавана', la: 23.11, lo: -82.37, r: 'americas' },
  { n: 'Панама', la: 8.98, lo: -79.52, r: 'americas' },
  { n: 'Сан-Хосе', la: 9.93, lo: -84.08, r: 'americas' },
  { n: 'Богота', la: 4.71, lo: -74.07, r: 'americas' },
  { n: 'Медельин', la: 6.24, lo: -75.58, r: 'americas' },
  { n: 'Лима', la: -12.05, lo: -77.04, r: 'americas' },
  { n: 'Куско', la: -13.53, lo: -71.97, r: 'americas' },
  { n: 'Мачу-Пикчу', la: -13.16, lo: -72.55, r: 'americas' },
  { n: 'Кито', la: -0.18, lo: -78.47, r: 'americas' },
  { n: 'Ла-Пас', la: -16.50, lo: -68.15, r: 'americas' },
  { n: 'Уюни', la: -20.13, lo: -67.49, r: 'americas' },
  { n: 'Сантьяго', la: -33.45, lo: -70.67, r: 'americas' },
  { n: 'Буэнос-Айрес', la: -34.60, lo: -58.38, r: 'americas' },
  { n: 'Монтевидео', la: -34.90, lo: -56.16, r: 'americas' },
  { n: 'Торрес-дель-Пайне', la: -51.00, lo: -73.00, r: 'americas' },
  { n: 'Сан-Паулу', la: -23.55, lo: -46.63, r: 'americas' },
  { n: 'Рио-де-Жанейро', la: -22.91, lo: -43.17, r: 'americas' },
  { n: 'Куритиба', la: -25.43, lo: -49.27, r: 'americas' },
  { n: 'Салвадор', la: -12.97, lo: -38.50, r: 'americas' },
  { n: 'Сан-Хуан', la: 18.47, lo: -66.11, r: 'americas' },
  { n: 'Каир', la: 30.04, lo: 31.24, r: 'africa' },
  { n: 'Гиза', la: 29.98, lo: 31.13, r: 'africa' },
  { n: 'Кейптаун', la: -33.92, lo: 18.42, r: 'africa' },
  { n: 'Йоханнесбург', la: -26.20, lo: 28.05, r: 'africa' },
  { n: 'Дурбан', la: -29.86, lo: 31.02, r: 'africa' },
  { n: 'Найроби', la: -1.29, lo: 36.82, r: 'africa' },
  { n: 'Лагос', la: 6.52, lo: 3.38, r: 'africa' },
  { n: 'Абуджа', la: 9.06, lo: 7.49, r: 'africa' },
  { n: 'Аккра', la: 5.60, lo: -0.19, r: 'africa' },
  { n: 'Марракеш', la: 31.63, lo: -7.99, r: 'africa' },
  { n: 'Касабланка', la: 33.57, lo: -7.59, r: 'africa' },
  { n: 'Тунис', la: 36.81, lo: 10.18, r: 'africa' },
  { n: 'Алжир', la: 36.75, lo: 3.06, r: 'africa' },
  { n: 'Аддис-Абеба', la: 9.01, lo: 38.75, r: 'africa' },
  { n: 'Дар-эс-Салам', la: -6.79, lo: 39.21, r: 'africa' },
  { n: 'Кампала', la: 0.35, lo: 32.58, r: 'africa' },
  { n: 'Кигали', la: -1.94, lo: 30.06, r: 'africa' },
  { n: 'Габороне', la: -24.65, lo: 25.91, r: 'africa' },
  { n: 'Виндхук', la: -22.56, lo: 17.08, r: 'africa' },
  { n: 'Дакар', la: 14.72, lo: -17.47, r: 'africa' },
  { n: 'Порт-Луи', la: -20.16, lo: 57.50, r: 'africa' },
  { n: 'Мапуту', la: -25.97, lo: 32.57, r: 'africa' },
  { n: 'Лусака', la: -15.39, lo: 28.32, r: 'africa' },
  { n: 'Хараре', la: -17.83, lo: 31.05, r: 'africa' },
  { n: 'Антананариву', la: -18.88, lo: 47.51, r: 'africa' },
  { n: 'Сидней', la: -33.87, lo: 151.21, r: 'oceania' },
  { n: 'Мельбурн', la: -37.81, lo: 144.96, r: 'oceania' },
  { n: 'Брисбен', la: -27.47, lo: 153.03, r: 'oceania' },
  { n: 'Перт', la: -31.95, lo: 115.86, r: 'oceania' },
  { n: 'Аделаида', la: -34.93, lo: 138.60, r: 'oceania' },
  { n: 'Хобарт', la: -42.88, lo: 147.33, r: 'oceania' },
  { n: 'Кэрнс', la: -16.92, lo: 145.77, r: 'oceania' },
  { n: 'Дарвин', la: -12.46, lo: 130.84, r: 'oceania' },
  { n: 'Улуру', la: -25.34, lo: 131.03, r: 'oceania' },
  { n: 'Окленд', la: -36.85, lo: 174.76, r: 'oceania' },
  { n: 'Веллингтон', la: -41.29, lo: 174.78, r: 'oceania' },
  { n: 'Крайстчерч', la: -43.53, lo: 172.64, r: 'oceania' },
  { n: 'Куинстаун', la: -45.03, lo: 168.66, r: 'oceania' },
  { n: 'Сува', la: -18.14, lo: 178.44, r: 'oceania' },
  { n: 'Бора-Бора', la: -16.50, lo: -151.74, r: 'oceania' },
];

const $ = (id) => document.getElementById(id);

const state = {
  token: localStorage.getItem('ew_token') || '',
  region: 'world',
  round: 0,
  total: 0,
  results: [],
  current: null,
  viewer: null,
  phase: 'token',
};

let map = null;
let guessMarker = null;
let actualMarker = null;

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (x) => (x * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function fmtDist(km) {
  if (km < 1) return `${Math.round(km * 1000)} м`;
  if (km < 10) return `${km.toFixed(2)} км`;
  if (km < 100) return `${km.toFixed(1)} км`;
  return `${Math.round(km).toLocaleString('ru-RU')} км`;
}

function pickCity(region) {
  const pool = region === 'world' ? CITIES : CITIES.filter((c) => c.r === region);
  return pool[Math.floor(Math.random() * pool.length)];
}

function offsetCity(city) {
  const km = 0.3 + Math.random() * 18;
  const brg = Math.random() * Math.PI * 2;
  const dLat = (km * Math.cos(brg)) / 110.574;
  const dLon = (km * Math.sin(brg)) / (111.32 * Math.cos((city.la * Math.PI) / 180));
  return { lat: city.la + dLat, lon: city.lo + dLon };
}

async function fetchImages(minLat, minLon, maxLat, maxLon, panoOnly) {
  const params = new URLSearchParams({
    access_token: state.token,
    fields: 'id,geometry,compass_angle,captured_at,is_pano',
    bbox: `${minLon},${minLat},${maxLon},${maxLat}`,
    limit: '100',
  });
  if (panoOnly) params.set('is_pano', 'true');
  const res = await fetch(`${MAPILLARY_API}/images?${params}`);
  if (res.status === 401) {
    localStorage.removeItem('ew_token');
    throw new Error('bad-token');
  }
  if (!res.ok) throw new Error(`Mapillary API: ${res.status}`);
  const data = await res.json();
  return data.data || [];
}

async function findLocation() {
  for (let attempt = 0; attempt < 12; attempt++) {
    const pt = offsetCity(pickCity(state.region));
    let half = 0.02;
    for (let pass = 0; pass < 5; pass++) {
      const images = await fetchImages(pt.lat - half, pt.lon - half, pt.lat + half, pt.lat + half, pass < 2);
      if (images.length) {
        const f = images[Math.floor(Math.random() * images.length)];
        return { id: f.id, lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0] };
      }
      half *= 3;
    }
  }
  throw new Error('no-location');
}

async function ensureViewer(imageId) {
  if (!state.viewer) {
    state.viewer = new mapillary.Viewer({
      accessToken: state.token,
      container: $('pano'),
      imageId,
      component: { cover: false },
    });
    state.viewer.on('error', (e) => console.warn('Mapillary viewer:', e));
  } else {
    await state.viewer.moveTo(imageId);
  }
}

function initMap() {
  map = new maplibregl.Map({
    container: 'guessMap',
    center: [10, 20],
    zoom: 1.1,
    attributionControl: { compact: true },
    style: {
      version: 8,
      projection: { type: 'globe' },
      sources: {
        carto: {
          type: 'raster',
          tiles: [
            'https://a.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png',
            'https://b.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png',
            'https://c.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png',
          ],
          tileSize: 256,
          attribution: '© OpenStreetMap contributors © CARTO · Панорамы © Mapillary',
        },
      },
      layers: [
        { id: 'bg', type: 'background', paint: { 'background-color': '#0b1026' } },
        { id: 'carto', type: 'raster', source: 'carto' },
      ],
    },
  });
  map.on('load', () => {
    map.addSource('route', {
      type: 'geojson',
      data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [] } },
    });
    map.addLayer({
      id: 'route-line',
      type: 'line',
      source: 'route',
      layout: { visibility: 'none' },
      paint: { 'line-color': '#00e5ff', 'line-width': 2.5, 'line-dasharray': [2, 1.5] },
    });
  });
  map.on('click', (e) => {
    if (state.phase !== 'playing') return;
    setGuess(e.lngLat);
  });
}

function setGuess(lngLat) {
  if (!guessMarker) {
    guessMarker = new maplibregl.Marker({ color: '#e74c3c' })
      .setLngLat(lngLat)
      .addTo(map);
  } else {
    guessMarker.setLngLat(lngLat);
  }
  state.guess = lngLat;
  $('guessBtn').disabled = false;
}

function clearGuess() {
  state.guess = null;
  if (guessMarker) {
    guessMarker.remove();
    guessMarker = null;
  }
  if (actualMarker) {
    actualMarker.remove();
    actualMarker = null;
  }
  $('guessBtn').disabled = true;
  if (map.getSource('route')) {
    map.getSource('route').setData({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [] } });
    map.setLayoutProperty('route-line', 'visibility', 'none');
  }
  map.flyTo({ center: [10, 20], zoom: 1.1, duration: 900 });
}

function updateHud() {
  $('roundPill').textContent = `Раунд ${Math.min(state.round + 1, ROUNDS_TOTAL)}/${ROUNDS_TOTAL}`;
  $('scorePill').textContent = `${state.total.toLocaleString('ru-RU')} очков`;
  $('regionPill').textContent = REGION_NAMES[state.region];
}

async function startRound(retries = 0) {
  state.phase = 'loading';
  clearGuess();
  updateHud();
  $('loading').classList.remove('hidden');
  $('loadingText').textContent = 'Загружаем локацию…';
  try {
    const loc = await findLocation();
    state.current = loc;
    $('loadingText').textContent = 'Открываем панораму…';
    await ensureViewer(loc.id);
    $('loading').classList.add('hidden');
    state.phase = 'playing';
  } catch (err) {
    if (err.message === 'bad-token') {
      $('loading').classList.add('hidden');
      state.viewer = null;
      state.phase = 'token';
      $('tokenError').textContent = 'Токен недействителен. Вставь новый.';
      $('tokenOverlay').classList.remove('hidden');
      return;
    }
    console.warn(err);
    if (retries < 3) {
      setTimeout(() => startRound(retries + 1), 1200);
    } else {
      $('loading').classList.add('hidden');
      showToast('Не удалось загрузить локацию. Проверь интернет и попробуй ещё раз.');
      state.phase = 'start';
      $('startOverlay').classList.remove('hidden');
    }
  }
}

function doGuess() {
  if (!state.guess || !state.current || state.phase !== 'playing') return;
  state.phase = 'result';

  const gLat = state.guess.lat;
  const gLon = state.guess.lng;
  const d = haversineKm(gLat, gLon, state.current.lat, state.current.lon);
  const pts = Math.max(0, Math.round(MAX_ROUND_SCORE * Math.exp((-10 * d) / SCORE_KM_SCALE)));
  state.total += pts;
  state.results.push({ ...state.current, gLat, gLon, d, pts });
  updateHud();

  actualMarker = new maplibregl.Marker({ color: '#2ecc71' })
    .setLngLat([state.current.lon, state.current.lat])
    .addTo(map);

  const west = Math.min(gLon, state.current.lon);
  const east = Math.max(gLon, state.current.lon);
  const south = Math.min(gLat, state.current.lat);
  const north = Math.max(gLat, state.current.lat);
  map.getSource('route').setData({
    type: 'Feature',
    properties: {},
    geometry: { type: 'LineString', coordinates: [[gLon, gLat], [state.current.lon, state.current.lat]] },
  });
  map.setLayoutProperty('route-line', 'visibility', 'visible');
  map.fitBounds([[west, south], [east, north]], { padding: 70, maxZoom: 9, duration: 900 });

  const last = state.round === ROUNDS_TOTAL - 1;
  $('resultText').innerHTML =
    `Раунд ${state.round + 1}/${ROUNDS_TOTAL}: <span class="dist">${fmtDist(d)}</span> до точки — ` +
    `<span class="pts">+${pts.toLocaleString('ru-RU')}</span> очков`;
  $('nextBtn').textContent = last ? 'Итоги игры →' : 'Следующий раунд →';
  $('resultBanner').classList.remove('hidden');
}

function nextRound() {
  $('resultBanner').classList.add('hidden');
  state.round += 1;
  if (state.round >= ROUNDS_TOTAL) {
    showFinal();
  } else {
    startRound();
  }
}

function showFinal() {
  state.phase = 'final';
  $('guessWrap').classList.add('hidden');

  const t = $('finalTable');
  t.innerHTML = '<table><tr><th>№</th><th>Ошибка</th><th>Очки</th></tr>' +
    state.results.map((r, i) =>
      `<tr><td>${i + 1}</td><td>${fmtDist(r.d)}</td><td class="pts">${r.pts.toLocaleString('ru-RU')}</td></tr>`
    ).join('') + '</table>';

  $('finalScore').textContent = `${state.total.toLocaleString('ru-RU')} / ${(ROUNDS_TOTAL * MAX_ROUND_SCORE).toLocaleString('ru-RU')}`;

  const pct = state.total / (ROUNDS_TOTAL * MAX_ROUND_SCORE);
  let title;
  if (pct >= 0.8) title = '🏆 Уровень GeoGuessr-профи!';
  else if (pct >= 0.6) title = '🧭 Отличный результат!';
  else if (pct >= 0.4) title = '🗺️ Неплохо, ты настоящий исследователь!';
  else if (pct >= 0.2) title = '🌍 Есть куда расти!';
  else title = '🧳 Ну ты хотя бы попал на нужный континент… почти';
  $('finalTitle').textContent = title;

  $('finalOverlay').classList.remove('hidden');
}

function resetToStart() {
  $('resultBanner').classList.add('hidden');
  $('finalOverlay').classList.add('hidden');
  $('guessWrap').classList.add('hidden');
  $('hud').classList.add('hidden');
  state.round = 0;
  state.total = 0;
  state.results = [];
  state.current = null;
  state.phase = 'start';
  clearGuess();
  $('startOverlay').classList.remove('hidden');
}

function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 4000);
}

async function validateToken(token) {
  const res = await fetch(`${MAPILLARY_API}/images?access_token=${encodeURIComponent(token)}&fields=id&limit=1`);
  return res.ok;
}

function wireEvents() {
  $('tokenBtn').addEventListener('click', async () => {
    const token = $('tokenInput').value.trim();
    const errEl = $('tokenError');
    if (!token) {
      errEl.textContent = 'Вставь токен, полученный на mapillary.com';
      return;
    }
    $('tokenBtn').disabled = true;
    errEl.textContent = 'Проверяем токен…';
    try {
      const ok = await validateToken(token);
      if (!ok) throw new Error();
      state.token = token;
      localStorage.setItem('ew_token', token);
      errEl.textContent = '';
      $('tokenOverlay').classList.add('hidden');
      $('startOverlay').classList.remove('hidden');
    } catch {
      errEl.textContent = 'Токен не подошёл. Проверь его и попробуй снова.';
    } finally {
      $('tokenBtn').disabled = false;
    }
  });

  $('startBtn').addEventListener('click', () => {
    state.region = $('regionSelect').value;
    $('startOverlay').classList.add('hidden');
    $('hud').classList.remove('hidden');
    $('guessWrap').classList.remove('hidden');
    startRound();
  });

  $('guessBtn').addEventListener('click', doGuess);
  $('nextBtn').addEventListener('click', nextRound);
  $('againBtn').addEventListener('click', resetToStart);
  $('quitBtn').addEventListener('click', resetToStart);
}

async function init() {
  initMap();
  wireEvents();
  if (state.token) {
    try {
      const ok = await validateToken(state.token);
      if (ok) {
        $('tokenOverlay').classList.add('hidden');
        $('startOverlay').classList.remove('hidden');
        return;
      }
    } catch {
      localStorage.removeItem('ew_token');
    }
    $('tokenError').textContent = 'Сохранённый токен больше не работает. Вставь новый.';
  }
  state.phase = 'token';
}

init();
