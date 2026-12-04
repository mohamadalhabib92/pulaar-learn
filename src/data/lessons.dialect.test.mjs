import assert from 'node:assert/strict';
import test from 'node:test';
import { LESSONS, continueTarget, itemsWithoutItemAudio, lessonsForPack } from './lessons.ts';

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
  assert.equal(continueTarget('gambia', () => false), null);
  assert.equal(continueTarget('mauritania', () => false)?.id, 'pc-1');
  assert.equal(continueTarget('mauritania', (id) => id === 'pc-1')?.id, 'pc-2');
  assert.equal(continueTarget('mauritania', () => true)?.dialect, 'mr');
  assert.equal(continueTarget('all', () => false)?.id, 'pc-1');
  const gaps = itemsWithoutItemAudio();
  assert.equal(gaps.length, LESSONS.reduce((n, l) => n + l.items.length, 0));
  const none = gaps.filter((g) => g.lessonAudio === 'none');
  assert.ok(none.length > 0);
  assert.equal(none.every((g) => g.lessonId === 'pc-9' || g.lessonId === 'pc-10'), true);
  assert.equal(gaps.some((g) => g.dialect === 'gm'), false);
});
