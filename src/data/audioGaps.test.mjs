import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { itemsWithoutItemAudio } from './lessons.ts';

test('docs/audio-gaps.md liste chaque item sans audio propre', () => {
  const doc = readFileSync(new URL('../../docs/audio-gaps.md', import.meta.url), 'utf8');
  const gaps = itemsWithoutItemAudio();
  assert.equal(gaps.length, 251);
  assert.match(doc, /Items sans audio propre : 251/);
  for (const g of gaps) {
    const line = `| ${g.lessonId} | ${g.n} | ${g.dialect} | ${g.pu} |`;
    assert.ok(doc.includes(line), line);
  }
  const none = gaps.filter((g) => g.lessonAudio === 'none');
  assert.equal((doc.match(/\| aucun \|/g) ?? []).length, none.length);
  assert.equal(none.every((g) => g.lessonId === 'pc-9' || g.lessonId === 'pc-10'), true);
});
