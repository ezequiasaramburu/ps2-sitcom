import type { APIRoute } from 'astro';
import { SITE_URL } from 'astro:env/server';
import { findBuyer, loginToken, sendEmail, canEmail } from '../../lib/access';
import { UI, isLang } from '../../i18n';

export const prerender = false;

// No quotes, backslashes or spaces: the value goes into a Stripe search query.
const EMAIL = /^[^\s@"'\\]+@[^\s@"'\\]+\.[^\s@"'\\]+$/;

// shortcut: no rate limit. Emails only go to real buyers, so abuse is limited to Stripe API calls; add Vercel Firewall rate limiting if it gets hit.
export const POST: APIRoute = async ({ request, redirect }) => {
  const form = await request.formData();
  const lang = isLang(form.get('lang')) ? (form.get('lang') as keyof typeof UI) : 'en';
  const email = String(form.get('email') ?? '').trim().toLowerCase();
  if (canEmail && email.length <= 254 && EMAIL.test(email)) {
    try {
      const customer = await findBuyer(email);
      if (customer) {
        const t = UI[lang];
        const link = `${SITE_URL}/api/login?t=${encodeURIComponent(loginToken(customer, lang))}`;
        await sendEmail(email, t.mail_subject, t.mail_body.replace('{link}', link));
      }
    } catch (err) {
      console.error('restore failed', err);
    }
  }
  // Same answer whether or not the email bought, so nobody can probe who your customers are.
  return redirect(`/${lang}/guide?sent=1`, 303);
};
