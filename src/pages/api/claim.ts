import type { APIRoute } from 'astro';
import { stripe, isPaidKit, grantAccess } from '../../lib/access';
import { isLang } from '../../i18n';

export const prerender = false;

// Stripe sends the buyer here after payment. We ask Stripe (not the URL) whether the session is paid.
export const GET: APIRoute = async ({ url, cookies, redirect }) => {
  const id = url.searchParams.get('session_id') ?? '';
  if (!/^cs_[A-Za-z0-9_]+$/.test(id)) return redirect('/', 303);
  try {
    const s = await stripe.checkout.sessions.retrieve(id);
    const lang = isLang(s.metadata?.lang) ? s.metadata.lang : 'en';
    if (!isPaidKit(s) || typeof s.customer !== 'string') return redirect(`/${lang}/guide?e=claim`, 303);
    grantAccess(cookies, s.customer);
    return redirect(`/${lang}/guide?welcome=1`, 303);
  } catch (err) {
    console.error('claim failed', err);
    return redirect('/en/guide?e=claim', 303);
  }
};
