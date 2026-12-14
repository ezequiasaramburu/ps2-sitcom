import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { UI, LANGS, pickLang } from './i18n.ts';
import { LANDING } from './i18n-landing.ts';

test('every language has every UI and landing key, none empty', () => {
  for (const dict of [UI, LANDING]) {
    const keys = Object.keys(dict.en).sort();
    for (const l of LANGS) {
      assert.deepEqual(Object.keys(dict[l]).sort(), keys, l);
      for (const [k, v] of Object.entries(dict[l])) assert.ok(String(v).trim(), `${l}.${k} is empty`);
      if (dict === UI) assert.equal(UI[l].g_restore_manual.split('{email}').length, 2, `${l}.g_restore_manual needs one {email}`);
    }
  }
});

test('every guide has 8 chapters, the 25 ideas and the exact English prompts', () => {
  const blocks = (s: string) => s.match(/```text\n[\s\S]*?```/g);
  const en = readFileSync(new URL('./guide/en.md', import.meta.url), 'utf8');
  for (const l of LANGS) {
    const md = readFileSync(new URL(`./guide/${l}.md`, import.meta.url), 'utf8');
    assert.equal(md.match(/^## \d\d · /gm)?.length, 8, `${l} chapters`);
    const bonus = md.split(/^## B[oô]nus · /m)[1] ?? ''; // landing page promises 25 ideas
    assert.equal(bonus.match(/^\d+\. /gm)?.length, 25, `${l} episode ideas`);
    assert.deepEqual(blocks(md), blocks(en), `${l} prompts differ from en`);
  }
});

test('pickLang', () => {
  assert.equal(pickLang('de-DE,de;q=0.9,en;q=0.8'), 'de');
  assert.equal(pickLang('ja,pt-BR;q=0.8'), 'pt');
  assert.equal(pickLang(null), 'en');
});
