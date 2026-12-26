/* Runs daily (vercel.json) and deletes visits older than KEEP_DAYS, as the note on the Connect page promises. */
import { purge, same } from './_lib/log.js';

export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || !same(request.headers.get('authorization') || '', 'Bearer ' + secret)) return new Response('Unauthorized', { status: 401 });
  return Response.json({ deleted: await purge() });
}
