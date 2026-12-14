// Prints a 30-minute login link to the members area, without a purchase.
// Use it to preview the guide in dev, or to give a free copy (run it with the production .env).
// Usage: npm run login-link -- [lang]
import { sign } from '../src/lib/token.ts';

const { ACCESS_SECRET, SITE_URL } = process.env;
if (!ACCESS_SECRET || !SITE_URL) throw new Error('Set ACCESS_SECRET and SITE_URL in .env');
const lang = process.argv[2] ?? 'en';
const token = sign({ kind: 'login', sub: 'manual', lang, exp: Date.now() + 30 * 60 * 1000 }, ACCESS_SECRET);
console.log(`${SITE_URL}/api/login?t=${encodeURIComponent(token)}`);
