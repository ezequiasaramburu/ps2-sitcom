import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { hasAccess } from '../../../lib/access';

export const prerender = false;

// Allow-list: only these files can ever be served, so no path tricks. Keep in sync with includeFiles in astro.config.mjs.
const FILES: Record<string, string> = {
  'cast.jpg': 'image/jpeg',
  'sheet.jpg': 'image/jpeg',
  'set-office.jpg': 'image/jpeg',
  'set-kitchen.jpg': 'image/jpeg',
  'ps2-sitcom-skill.zip': 'application/zip',
  'ps2-sitcom-prompt-library.md': 'text/markdown; charset=utf-8',
};

export const GET: APIRoute = async ({ params, cookies }) => {
  const name = params.name ?? '';
  if (!hasAccess(cookies)) return new Response('Members only', { status: 401 });
  if (!Object.hasOwn(FILES, name)) return new Response('Not found', { status: 404 });
  const body = await readFile(join(process.cwd(), 'private', name));
  const download = !FILES[name].startsWith('image/');
  return new Response(body, {
    headers: {
      'Content-Type': FILES[name],
      'Cache-Control': 'private, max-age=3600',
      ...(download && { 'Content-Disposition': `attachment; filename="${name}"` }),
    },
  });
};
