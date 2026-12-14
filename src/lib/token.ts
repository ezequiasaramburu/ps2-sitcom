import { createHmac, timingSafeEqual } from 'node:crypto';

// Stateless signed tokens: "<base64url json>.<base64url hmac>". No database needed.
// `kind` keeps a 30-min email login link from being usable as a 1-year access cookie (and vice versa).
export type Kind = 'access' | 'login';
export type Payload = { kind: Kind; sub: string; exp: number; lang?: string };

const mac = (body: string, secret: string) => createHmac('sha256', secret).update(body).digest();

export function sign(payload: Payload, secret: string): string {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return `${body}.${mac(body, secret).toString('base64url')}`;
}

export function verify(token: string | undefined, kind: Kind, secret: string, now = Date.now()): Payload | null {
  const [body, sig, extra] = (token ?? '').split('.');
  if (!body || !sig || extra !== undefined) return null;
  const want = mac(body, secret);
  const got = Buffer.from(sig, 'base64url');
  if (got.length !== want.length || !timingSafeEqual(got, want)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString()) as Payload;
    if (p.kind !== kind || typeof p.exp !== 'number' || p.exp < now || typeof p.sub !== 'string') return null;
    return p;
  } catch {
    return null;
  }
}
