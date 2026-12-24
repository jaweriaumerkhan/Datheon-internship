'use strict';
// SkyCast - live weather using the free Open-Meteo API (no API key needed)
const $ = id => document.getElementById(id);
const GEO = 'https://geocoding-api.open-meteo.com/v1/search';
const API = 'https://api.open-meteo.com/v1/forecast';
const POPULAR = ['London', 'New York', 'Tokyo', 'Dubai', 'Karachi', 'Sydney'];

// WMO weather codes -> label + visual theme
const CODES = {};
[[0,'Clear sky','clear'],[1,'Mainly clear','clear'],[2,'Partly cloudy','cloud'],[3,'Overcast','cloud'],
 [45,'Fog','fog'],[48,'Freezing fog','fog'],[51,'Light drizzle','rain'],[53,'Drizzle','rain'],[55,'Heavy drizzle','rain'],
 [56,'Freezing drizzle','rain'],[57,'Freezing drizzle','rain'],[61,'Light rain','rain'],[63,'Rain','rain'],[65,'Heavy rain','rain'],
 [66,'Freezing rain','rain'],[67,'Freezing rain','rain'],[71,'Light snow','snow'],[73,'Snow','snow'],[75,'Heavy snow','snow'],
 [77,'Snow grains','snow'],[80,'Rain showers','rain'],[81,'Rain showers','rain'],[82,'Violent showers','rain'],
 [85,'Snow showers','snow'],[86,'Heavy snow showers','snow'],[95,'Thunderstorm','storm'],[96,'Thunderstorm with hail','storm'],
 [99,'Severe thunderstorm','storm']].forEach(([c, l, k]) => CODES[c] = { l, k });
const info = c => CODES[c] || { l: 'Unknown', k: 'cloud' };
const ICONS = { fog: '🌫️', rain: '🌧️', snow: '❄️', storm: '⛈️', cloud: '☁️' };
function icon(code, day = true) {
  const k = info(code).k;
  if (k === 'clear') return day ? '☀️' : '🌙';
  if (code === 2) return day ? '⛅' : '☁️';
  if (code >= 80 && code <= 82 && day) return '🌦️';
  return ICONS[k];
}

const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v } catch (e) { return d } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let unit = store.get('wx_unit', 'C'), state = null, token = 0;
const T = c => unit === 'C' ? Math.round(c) + '°' : Math.round(c * 9 / 5 + 32) + '°';
const WIND = k => unit === 'C' ? Math.round(k) + ' km/h' : Math.round(k * 0.621) + ' mph';

// ---------- network (async / await, try / catch, timeout) ----------
async function getJSON(url) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 10000);
  try {
    const r = await fetch(url, { signal: ctl.signal });
    if (!r.ok) throw new Error(`The weather service returned an error (${r.status}). Please try again later.`);
    return await r.json();
  } finally { clearTimeout(timer) }
}
function friendly(e) {
  if (e.name === 'AbortError') return 'The request took too long. Check your connection and try again.';
  if (e instanceof TypeError) return 'Network problem. Please check your internet connection and try again.';
  return e.message || 'Something went wrong. Please try again.';
}
async function findCity(text) {
  const parts = text.split(',').map(s => s.trim()).filter(Boolean);
  const data = await getJSON(`${GEO}?name=${encodeURIComponent(parts[0])}&count=10&language=en&format=json`);
  const list = data.results || [];
  if (!list.length) throw new Error(`City "${parts[0]}" was not found. Check the spelling and try again.`);
  const rest = parts.slice(1).join(' ').toLowerCase();
  const match = rest && list.find(c => ((c.country || '') + ' ' + (c.admin1 || '')).toLowerCase().includes(rest) || rest.includes((c.country || '').toLowerCase()));
  return match || list[0];
}
const forecastURL = p => `${API}?latitude=${p.latitude}&longitude=${p.longitude}` +
  '&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m' +
  '&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max&timezone=auto&forecast_days=6';
const gps = () => new Promise((res, rej) => {
  if (location.protocol === 'file:') return rej(new Error('Browsers block exact location when the page is opened as a file. Open it with VS Code "Go Live" (localhost) or from your https website.'));
  if (!navigator.geolocation) return rej(new Error('Your browser does not support location.'));
  navigator.geolocation.getCurrentPosition(
    pos => res({ name: 'Your location', country: '', latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
    err => rej(new Error(err.code === 1 ? 'Location is blocked. Click the 🔒 icon next to the address bar, set Location to Allow, and reload. Also check Windows Settings > Privacy > Location is On.'
      : err.code === 3 ? 'Finding your location took too long. Please try again.' : 'Your device could not find its location. Turn on Windows/phone location services.')),
    { timeout: 10000, maximumAge: 60000 });
});
// Try exact GPS/Wi-Fi location first; if that fails, fall back to an approximate location from the internet connection (IP address)
async function locate() {
  try { return await gps() }
  catch (e) {
    try {
      const j = await getJSON('https://ipwho.is/');
      if (!j.success) throw e;
      return { name: j.city || 'Your area', admin1: j.region, country: j.country, latitude: j.latitude, longitude: j.longitude, approx: true };
    } catch (_) { throw e }
  }
}

function setStatus(type, msg) {
  const s = $('status');
  s.hidden = !type; s.className = 'status' + (type === 'error' ? ' error' : '');
  s.innerHTML = type === 'loading' ? `<div class="spin"></div><span>${esc(msg)}</span>` : type ? `<span>⚠️ ${esc(msg)}</span>` : '';
}
async function go(getPlace) {
  const my = ++token;
  setStatus('loading', 'Fetching live weather…'); $('out').hidden = true;
  try {
    const p = await getPlace();
    const w = await getJSON(forecastURL(p));
    if (my !== token) return;               // a newer search replaced this one
    state = { p, w }; render(); remember(p); setStatus('');
  } catch (e) { if (my === token) setStatus('error', friendly(e)) }
}

// ---------- rendering ----------
const r = (a, b) => (Math.random() * (b - a) + a).toFixed(2);
function fx(kind, night) {
  const box = $('fx'); box.innerHTML = '';
  const add = (n, cls, f) => { let h = ''; for (let i = 0; i < n; i++) h += `<i class="${cls}" style="${f(i)}"></i>`; box.insertAdjacentHTML('beforeend', h) };
  if (kind === 'rain' || kind === 'storm') add(kind === 'storm' ? 120 : 80, 'drop', () => `left:${r(0, 100)}%;animation-duration:${r(.5, 1)}s;animation-delay:-${r(0, 1)}s`);
  if (kind === 'snow') add(60, 'flake', () => `left:${r(0, 100)}%;font-size:${r(6, 16)}px;animation-duration:${r(5, 10)}s;animation-delay:-${r(0, 8)}s`);
  if (kind === 'storm') add(1, 'flash', () => '');
  if (kind === 'clear' && night) add(70, 'star', () => { const z = r(1, 3); return `left:${r(0, 100)}%;top:${r(0, 70)}%;width:${z}px;height:${z}px;animation-delay:-${r(0, 3)}s` });
  if (kind === 'clear' && !night) add(1, 'sun', () => '');
  if (kind === 'cloud' || kind === 'fog' || kind === 'rain' || kind === 'storm') add(5, 'cloud', i => `top:${4 + i * 13}%;animation-duration:${r(45, 90)}s;animation-delay:-${r(0, 45)}s`);
}
const uvLabel = u => u < 3 ? 'Low' : u < 6 ? 'Moderate' : u < 8 ? 'High' : u < 11 ? 'Very high' : 'Extreme';
const compass = d => ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(d / 45) % 8];

function render() {
  const { p, w } = state, c = w.current, d = w.daily, day = !!c.is_day, i = info(c.weather_code);
  document.body.className = 't-' + i.k + (day ? '' : ' night');
  fx(i.k, !day);
  const place = [p.name, p.admin1, p.country].filter(Boolean).filter((x, k, a) => a.indexOf(x) === k).join(', ');
  const now = new Date().toLocaleString('en', { timeZone: w.timezone, weekday: 'long', hour: '2-digit', minute: '2-digit' });
  $('hero').innerHTML = `<div><h2>${esc(p.name)}</h2><p>${esc(place)} · ${esc(now)}${p.approx ? ' · approximate location' : ''}</p>
    <div class="temp">${T(c.temperature_2m)}</div><div class="cond">${i.l}</div>
    <div class="hl">Feels like ${T(c.apparent_temperature)} · H ${T(d.temperature_2m_max[0])} · L ${T(d.temperature_2m_min[0])}</div></div>
    <div class="ico">${icon(c.weather_code, day)}</div>`;
  const items = [['💧', 'Humidity', c.relative_humidity_2m + '%'], ['💨', 'Wind', `${WIND(c.wind_speed_10m)} ${compass(c.wind_direction_10m)}`],
    ['🧭', 'Pressure', Math.round(c.surface_pressure) + ' hPa'], ['☔', 'Rain chance', (d.precipitation_probability_max[0] ?? 0) + '%'],
    ['🌡️', 'Feels like', T(c.apparent_temperature)], ['🕶️', 'UV index', `${Math.round(d.uv_index_max[0])} · ${uvLabel(d.uv_index_max[0])}`],
    ['🌅', 'Sunrise', d.sunrise[0].slice(11, 16)], ['🌇', 'Sunset', d.sunset[0].slice(11, 16)]];
  $('details').innerHTML = items.map(([e, l, v]) => `<div class="card"><small>${e} ${l}</small><b>${v}</b></div>`).join('');
  $('days').innerHTML = d.time.slice(1, 6).map((t, k) => {
    const j = k + 1, dt = new Date(t + 'T00:00');
    return `<div class="card fc"><b>${dt.toLocaleDateString('en', { weekday: 'short' })}</b><small>${dt.toLocaleDateString('en', { month: 'short', day: 'numeric' })}</small>
      <div class="e">${icon(d.weather_code[j])}</div><b>${T(d.temperature_2m_max[j])}</b> <small style="display:inline">${T(d.temperature_2m_min[j])}</small>
      <small>☔ ${d.precipitation_probability_max[j] ?? 0}%</small></div>`;
  }).join('');
  $('out').hidden = false; $('unit').textContent = '°' + unit;
}

// ---------- recent searches ----------
function remember(p) {
  if (p.name === 'Your location' || p.approx) return;
  const list = [p, ...store.get('wx_recent', []).filter(x => !(x.name === p.name && x.country === p.country))].slice(0, 5);
  store.set('wx_recent', list); store.set('wx_last', p); drawChips();
}
function drawChips() {
  const rec = store.get('wx_recent', []);
  const items = rec.length ? rec : POPULAR.map(n => ({ name: n, pop: true }));
  $('recent').innerHTML = `<span>${rec.length ? 'Recent:' : 'Try:'}</span>` + items.map((p, i) => `<button class="pill" data-i="${i}">${esc(p.name)}</button>`).join('');
  $('recent').onclick = e => { const b = e.target.closest('button'); if (!b) return; const p = items[b.dataset.i]; go(p.pop ? () => findCity(p.name) : async () => p) };
}

// ---------- events ----------
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const text = $('q').value.trim();
  if (!text) return setStatus('error', 'Please type a city name first.');
  go(() => findCity(text));
});
$('loc').onclick = () => go(locate);
$('unit').onclick = () => { unit = unit === 'C' ? 'F' : 'C'; store.set('wx_unit', unit); state ? render() : ($('unit').textContent = '°' + unit) };
let tm;
$('q').addEventListener('input', () => {     // city suggestions while typing
  clearTimeout(tm); const v = $('q').value.trim();
  if (v.length < 2 || v.includes(',')) return;
  tm = setTimeout(async () => {
    try {
      const d = await getJSON(`${GEO}?name=${encodeURIComponent(v)}&count=6&language=en&format=json`);
      $('sug').innerHTML = (d.results || []).map(c => `<option value="${esc([c.name, c.admin1, c.country].filter(Boolean).join(', '))}">`).join('');
    } catch (e) { /* suggestions are optional */ }
  }, 300);
});
$('unit').textContent = '°' + unit; drawChips();
const last = store.get('wx_last', null);
last ? go(async () => last) : go(() => findCity('London'));
