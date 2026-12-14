import Stripe from 'stripe';
import type { AstroCookies } from 'astro';
import { ACCESS_SECRET, STRIPE_SECRET_KEY, RESEND_API_KEY, EMAIL_FROM } from 'astro:env/server';
import { sign, verify } from './token';
import type { Mail } from './email';

export const PRODUCT = 'ps2-sitcom-kit'; // metadata.product on every Checkout Session. Never change it: existing buyers are matched by it.
const COOKIE = 'kit_access';
const YEAR = 365 * 24 * 3600 * 1000;

export const stripe = new Stripe(STRIPE_SECRET_KEY);

// 'no_payment_required' = a 100% promotion code that you created in Stripe (test orders, giveaways).
export const isPaidKit = (s: Stripe.Checkout.Session) =>
  s.status === 'complete' && ['paid', 'no_payment_required'].includes(s.payment_status) && s.metadata?.product === PRODUCT;

// shortcut: access is a signed cookie, so a refund does not revoke it until it expires (1 year). Upgrade: check Stripe for refunds on restore, or keep a revocation list.
export function grantAccess(cookies: AstroCookies, customerId: string) {
  const token = sign({ kind: 'access', sub: customerId, exp: Date.now() + YEAR }, ACCESS_SECRET);
  cookies.set(COOKIE, token, { path: '/', httpOnly: true, secure: import.meta.env.PROD, sameSite: 'lax', maxAge: YEAR / 1000 });
}

export const hasAccess = (cookies: AstroCookies) => verify(cookies.get(COOKIE)?.value, 'access', ACCESS_SECRET) !== null;

export const MINUTE = 60 * 1000;
export const loginToken = (customerId: string, lang: string, ttl = 30 * MINUTE) =>
  sign({ kind: 'login', sub: customerId, lang, exp: Date.now() + ttl }, ACCESS_SECRET);

export const readLoginToken = (token: string | null) => verify(token ?? undefined, 'login', ACCESS_SECRET);

// Returns a Stripe customer id that bought the course with this email, or null.
export async function findBuyer(email: string): Promise<string | null> {
  const { data: customers } = await stripe.customers.search({ query: `email:"${email}"`, limit: 10 });
  for (const c of customers) {
    const { data: sessions } = await stripe.checkout.sessions.list({ customer: c.id, limit: 100 });
    if (sessions.some(isPaidKit)) return c.id;
  }
  return null;
}

export const canEmail = Boolean(RESEND_API_KEY && EMAIL_FROM);

export async function sendEmail(to: string, { subject, html, text }: Mail) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: EMAIL_FROM, to, subject, html, text }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
