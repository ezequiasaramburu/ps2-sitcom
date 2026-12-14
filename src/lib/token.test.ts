import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sign, verify } from './token.ts';

const S = 'x'.repeat(40);
const future = Date.now() + 60_000;

test('round trip', () => {
  const t = sign({ kind: 'access', sub: 'cus_1', exp: future }, S);
  assert.equal(verify(t, 'access', S)?.sub, 'cus_1');
});

test('rejects wrong secret, tampering, expiry, wrong kind, junk', () => {
  const t = sign({ kind: 'access', sub: 'cus_1', exp: future }, S);
  assert.equal(verify(t, 'access', 'y'.repeat(40)), null);
  const [b, s] = t.split('.');
  const forged = Buffer.from(JSON.stringify({ kind: 'access', sub: 'cus_2', exp: future })).toString('base64url');
  assert.equal(verify(`${forged}.${s}`, 'access', S), null);
  assert.equal(verify(sign({ kind: 'access', sub: 'a', exp: Date.now() - 1 }, S), 'access', S), null);
  assert.equal(verify(sign({ kind: 'login', sub: 'a', exp: future }, S), 'access', S), null);
  for (const junk of [undefined, '', 'a', 'a.b', `${b}.${s}.x`]) assert.equal(verify(junk, 'access', S), null);
});
