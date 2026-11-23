import assert from 'node:assert/strict';
import test from 'node:test';
import { LESSONS, lessonsForPack } from './lessons.ts';

test('les 10 leçons Peace Corps sont étiquetées Mauritanie, sans texte inventé pour la Gambie', () => {
  assert.equal(LESSONS.length, 10);
  assert.deepEqual(
    LESSONS.map((l) => l.id),
    ['pc-1', 'pc-2', 'pc-3', 'pc-4', 'pc-5', 'pc-6', 'pc-7', 'pc-8', 'pc-9', 'pc-10'],
  );
  for (const lesson of LESSONS) {
    assert.equal(lesson.dialect, 'mr');
    assert.ok(lesson.items.length > 0);
    assert.equal(lesson.items.every((it) => it.pu && it.fr && it.en), true);
  }
  assert.equal(LESSONS[0].items.length, 36);
  assert.equal(LESSONS[0].items[0].pu, 'i');
});

test('le filtre de dialecte n’enlève aucune leçon du parcours « Tous »', () => {
  assert.equal(lessonsForPack('all').length, 10);
  assert.equal(lessonsForPack('mauritania').length, 10);
  assert.equal(lessonsForPack('gambia').length, 0);
  assert.equal(lessonsForPack('uploads').length, 0);
  assert.equal(lessonsForPack('contes').length, 0);
});
