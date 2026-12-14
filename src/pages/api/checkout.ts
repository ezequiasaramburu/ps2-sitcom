import type { APIRoute } from 'astro';
import { SITE_URL, STRIPE_PRICE_ID } from 'astro:env/server';
import { stripe, PRODUCT } from '../../lib/access';
import { isLang } from '../../i18n';

export const prerender = false;

// The buy buttons are plain <form method="post"> so checkout works without JavaScript.
export const POST: APIRoute = async ({ request, redirect }) => {
  const form = await request.formData();
  const lang = isLang(form.get('lang')) ? (form.get('lang') as string) : 'en';
  let url: string;
  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price: STRIPE_PRICE_ID, quantity: 1 }],
      customer_creation: 'always', // needed so "restore access by email" can find the buyer
      allow_promotion_codes: true,
      locale: lang as 'en',
      metadata: { product: PRODUCT, lang },
      success_url: `${SITE_URL}/api/claim?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE_URL}/${lang}/#pricing`,
    });
    url = session.url!;
  } catch (err) {
    console.error('checkout failed', err);
    return redirect(`/${lang}/?checkout=error#pricing`, 303);
  }
  return redirect(url, 303);
};
