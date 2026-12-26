/* The visit log, kept in a private Vercel Blob store.
   Each visit is one tiny file whose name holds the whole record: <env>/<ISO time>_<base64url JSON>.
   Reading the log is then a single list call instead of one download per visit, which matters because the
   free plan allows 2,000 writes and lists a month. Past that Blob stops for 30 days; it never costs money. */
import { put, list, del } from '@vercel/blob';
import { createHash, timingSafeEqual } from 'node:crypto';

export const KEEP_DAYS = 90;
const PREFIX = (process.env.VERCEL_ENV || 'development') + '/';
const cutoff = () => new Date(Date.now() - KEEP_DAYS * 864e5).toISOString();

export function save(visit) {
  const name = PREFIX + new Date().toISOString() + '_' + Buffer.from(JSON.stringify(visit)).toString('base64url');
  return put(name, '-', { access: 'private', addRandomSuffix: false, contentType: 'text/plain' });
}

async function* entries() {
  let cursor;
  do {
    const page = await list({ prefix: PREFIX, limit: 1000, cursor });
    for (const blob of page.blobs) {
      const [time, data] = blob.pathname.slice(PREFIX.length).split(/_(.*)/s);
      yield { time, data, pathname: blob.pathname };
    }
    cursor = page.hasMore ? page.cursor : null;
  } while (cursor);
}

/* Newest first. */
export async function readAll() {
  const from = cutoff(), out = [];
  for await (const { time, data } of entries()) {
    if (time < from) continue;
    try { out.push({ ...JSON.parse(Buffer.from(data, 'base64url')), time }); } catch {}
  }
  return out.reverse();
}

export async function purge() {
  const before = cutoff(), old = [];
  for await (const { time, pathname } of entries()) {
    if (time >= before) break;   // names sort by time, so the rest are newer
    old.push(pathname);
  }
  for (let i = 0; i < old.length; i += 100) await del(old.slice(i, i + 100));
  return old.length;
}

const sha = s => createHash('sha256').update(s).digest();
export const same = (a, b) => timingSafeEqual(sha(a), sha(b));

/* The browser keeps a hash of the password, never the password itself. */
export const COOKIE = 'syl_visits';
export const session = () => sha('visits:' + process.env.VISITS_PASSWORD).toString('hex');
export function isOwner(request) {
  if (!process.env.VISITS_PASSWORD) return false;
  const c = (request.headers.get('cookie') || '').split(/;\s*/).find(x => x.startsWith(COOKIE + '='));
  return !!c && same(c.slice(COOKIE.length + 1), session());
}
