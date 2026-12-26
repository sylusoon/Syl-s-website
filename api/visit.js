/* Records one visit. Called once per browser tab by src/analytics.js. */
import { save, isOwner } from './_lib/log.js';

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|curl|wget|python|monitor/i;
const HOUR = 36e5, MAX_PER_HOUR = 20;
const recent = new Map();   // per server instance: stops one address from using up the free plan
function tooMany(ip) {
  const now = Date.now(), times = (recent.get(ip) || []).filter(t => now - t < HOUR);
  if (times.length >= MAX_PER_HOUR) return true;
  if (recent.size > 5000) recent.clear();
  recent.set(ip, [...times, now]);
  return false;
}

const text = (v, max) => typeof v === 'string' ? v.replace(/[\u0000-\u001f]/g, '').slice(0, max) : '';
function device(ua) {
  const os = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? 'Android'
    : /Windows/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'Mac' : /CrOS/.test(ua) ? 'ChromeOS' : /Linux/.test(ua) ? 'Linux' : '';
  const app = /MicroMessenger/.test(ua) ? 'WeChat' : /LinkedInApp/.test(ua) ? 'LinkedIn' : /Instagram/.test(ua) ? 'Instagram'
    : /Edg/.test(ua) ? 'Edge' : /Firefox|FxiOS/.test(ua) ? 'Firefox' : /Chrome|CriOS/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : '';
  return [os, app].filter(Boolean).join(' · ');
}

export async function POST(request) {
  const h = name => request.headers.get(name) || '';
  const done = new Response(null, { status: 204 });
  let origin = '';
  try { origin = new URL(h('origin')).host; } catch {}
  if (!origin || origin !== h('host')) return new Response(null, { status: 403 });
  const ua = h('user-agent'), ip = h('x-forwarded-for').split(',')[0].trim();
  if (!ip || !ua || BOT.test(ua) || tooMany(ip)) return done;

  let body = {};
  try { body = JSON.parse((await request.text()).slice(0, 2000)) || {}; } catch {}
  let city = h('x-vercel-ip-city');
  try { city = decodeURIComponent(city); } catch {}
  const visit = {
    ip: ip.slice(0, 45), city: text(city, 60), region: text(h('x-vercel-ip-country-region'), 10), country: text(h('x-vercel-ip-country'), 2),
    device: device(ua), page: text(body.page, 60), from: text(body.from, 40), ref: text(body.ref, 60),
    ...(isOwner(request) && { own: 1 }),
  };
  try { await save(visit); } catch (e) { console.error('visit not saved:', e.message); }
  return done;
}
