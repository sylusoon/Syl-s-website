/* sylusoon.com/visits: the visit log, behind a password only Sylvia has. */
import { readAll, isOwner, same, session, COOKIE, KEEP_DAYS } from './_lib/log.js';

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const t = (en, zh) => `<span class="en">${en}</span><span class="zh" lang="zh-Hans">${zh}</span>`;

const page = (body, status = 200, headers = {}) => new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Visits</title>
<script>try{if(localStorage.getItem('sl-lang')==='zh')document.documentElement.lang='zh-Hans'}catch{}</script>
<link rel="stylesheet" href="/fonts/google.css"><style>
:root{color-scheme:dark}*{box-sizing:border-box}
body{margin:0;background:#101014;color:#f5f4f0;font:17px/1.5 'EB Garamond','Noto Serif SC','Songti SC',serif;padding:clamp(24px,5vw,64px);hyphens:none}
html:lang(en) .zh,html:lang(zh-Hans) .en{display:none}
h1{font:italic 500 40px/1.1 'Cormorant Garamond','EB Garamond','Noto Serif SC','Songti SC',serif;margin:0 0 6px}html:lang(zh-Hans) h1{font-style:normal;font-size:34px}
p{margin:0 0 28px;color:#a7a9b5}.zh{word-break:keep-all}
a{color:inherit;text-underline-offset:3px;text-decoration-color:#666}
.scroll{overflow-x:auto}table{border-collapse:collapse;width:100%}
th,td{text-align:left;padding:10px 22px 10px 0;border-bottom:1px solid #2b2b33;white-space:nowrap;vertical-align:baseline}
th{font-weight:400;font-size:14px;color:#a7a9b5}td.ip{font-variant-numeric:tabular-nums}.own td{color:#77798a}
label{display:block;margin-bottom:8px}input,button{font:inherit;color:inherit;background:none;border:1px solid #55576a;padding:9px 14px;border-radius:0}
input{width:min(100%,320px);margin:0 8px 12px 0}button{cursor:pointer}.err{color:#f0a8a0;margin:14px 0 0}
</style></head><body>${body}</body></html>`, { status, headers: {
  'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY', ...headers } });

const login = (wrong, status) => page(`<h1>${t('Visits', '访问记录')}</h1><p>${t('This page is private.', '此页仅供本人查看。')}</p>
<form method="post" action="/visits"><label for="pw">${t('Password', '密码')}</label><input id="pw" name="password" type="password" autocomplete="current-password" required autofocus><button>${t('Open', '进入')}</button>
${wrong ? `<p class="err" role="alert">${t('That password isn’t right.', '密码不对。')}</p>` : ''}</form>`, status);

export async function GET(request) {
  if (!isOwner(request)) return login(false, 200);
  let visits;
  try { visits = await readAll(); }
  catch (e) {
    console.error('log not read:', e.message);
    return page(`<h1>${t('Visits', '访问记录')}</h1><p>${t('The log can’t be read right now. If this lasts, the free storage limit may have been reached.', '暂时读不到记录。如果一直这样，可能是免费存储额度用完了。')}</p>`, 503);
  }
  const rows = visits.map(v => `<tr${v.own ? ' class="own"' : ''}><td><time datetime="${esc(v.time)}">${esc(v.time.slice(0, 16).replace('T', ' '))} UTC</time></td>
<td class="ip"><a href="https://ipinfo.io/${encodeURIComponent(v.ip)}" target="_blank" rel="noopener noreferrer">${esc(v.ip)}</a>${v.own ? ' ' + t('(you)', '（你）') : ''}</td>
<td>${esc([v.city, v.region, v.country].filter(Boolean).join(', ')) || '–'}</td><td>${esc(v.from) || '–'}</td><td>${esc(v.ref) || '–'}</td><td>${esc(v.page || '/')}</td><td>${esc(v.device) || '–'}</td></tr>`).join('');
  return page(`<h1>${t('Visits', '访问记录')}</h1>
<p>${t(`${visits.length} in the last ${KEEP_DAYS} days. Click an IP to look up its network.`, `最近 ${KEEP_DAYS} 天共 ${visits.length} 次。点 IP 可查它属于哪个网络。`)}</p>
${rows ? `<div class="scroll"><table><thead><tr><th>${t('Time', '时间')}</th><th>IP</th><th>${t('Approximate location', '大致位置')}</th><th>${t('Link tag', '链接标记')}</th><th>${t('Came from', '来源网站')}</th><th>${t('First page', '进入页面')}</th><th>${t('Device', '设备')}</th></tr></thead><tbody>${rows}</tbody></table></div>
<script>document.querySelectorAll('time').forEach(e=>{e.textContent=new Date(e.dateTime).toLocaleString(document.documentElement.lang==='en'?'en-US':'zh-CN',{dateStyle:'medium',timeStyle:'short'})})</script>` : ''}`);
}

export async function POST(request) {
  const given = new URLSearchParams((await request.text()).slice(0, 500)).get('password') || '';
  if (!process.env.VISITS_PASSWORD || !same(given.trim(), process.env.VISITS_PASSWORD)) {
    await new Promise(r => setTimeout(r, 1000));
    return login(true, 401);
  }
  return new Response(null, { status: 303, headers: { Location: '/visits', 'Cache-Control': 'no-store',
    'Set-Cookie': `${COOKIE}=${session()}; Path=/; Max-Age=15552000; HttpOnly; Secure; SameSite=Lax` } });
}
