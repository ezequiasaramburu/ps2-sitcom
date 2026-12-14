import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildEmail } from './email.ts';
import { LANGS } from '../i18n.ts';

test('every language builds both emails with the link and no leftover placeholders', () => {
  for (const lang of LANGS) for (const kind of ['welcome', 'login'] as const) {
    const m = buildEmail(kind, lang, 'https://x.test/api/login?t=abc', 'https://x.test');
    assert.ok(m.subject && m.html.includes('href="https://x.test/api/login?t=abc"') && m.text.includes('t=abc'), `${lang} ${kind}`);
    assert.ok(m.html.includes('mailto:hello@ps2.wtf') && m.text.includes('hello@ps2.wtf'), `${lang} ${kind} contact`);
    assert.ok(!m.html.includes('{guide}') && !m.html.includes('undefined'), `${lang} ${kind} placeholders`);
  }
});

test('link is escaped in HTML', () => {
  const m = buildEmail('login', 'en', 'https://x.test/?a=1&b="><script>', 'https://x.test');
  assert.ok(!m.html.includes('<script>') && m.html.includes('&amp;b=&quot;&gt;&lt;script&gt;'));
});
