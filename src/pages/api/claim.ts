import type { APIRoute } from 'astro';
import { SITE_URL } from 'astro:env/server';
import { stripe, isPaidKit, grantAccess, hasAccess, canEmail, sendEmail, loginToken, MINUTE } from '../../lib/access';
import { buildEmail } from '../../lib/email';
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
    const firstVisit = !hasAccess(cookies); // a reload of this URL in the same browser sends no second email
    grantAccess(cookies, s.customer);
    const to = s.customer_details?.email;
    if (firstVisit && canEmail && to) {
      try {
        // Welcome email with a 30-day login link: the buyer's way back in on any device.
        const link = `${SITE_URL}/api/login?t=${encodeURIComponent(loginToken(s.customer, lang, 30 * 24 * 60 * MINUTE))}`;
        await sendEmail(to, buildEmail('welcome', lang, link, SITE_URL));
      } catch (err) {
        console.error('welcome email failed', err); // never block access because of email
      }
    }
    return redirect(`/${lang}/guide?welcome=1`, 303);
  } catch (err) {
    console.error('claim failed', err);
    return redirect('/en/guide?e=claim', 303);
  }
};
