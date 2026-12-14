import type { APIRoute } from 'astro';
import { readLoginToken, grantAccess } from '../../lib/access';
import { isLang } from '../../i18n';

export const prerender = false;

export const GET: APIRoute = ({ url, cookies, redirect }) => {
  const p = readLoginToken(url.searchParams.get('t'));
  if (!p) return redirect('/en/guide?e=link', 303);
  grantAccess(cookies, p.sub);
  return redirect(`/${isLang(p.lang) ? p.lang : 'en'}/guide?welcome=1`, 303);
};
