import assert from 'node:assert/strict';
import test from 'node:test';
import { LESSONS } from '../data/lessons.ts';
import { createPersistedStoreCore } from './persistCore.ts';
import { initCrashReporting, captureException, sentryEnabled } from './crash.ts';
import { screenForBoot } from './offlineBoot.ts';

test('l’app s’ouvre hors ligne : leçons locales, aucun fetch, disque non réécrit', async () => {
  assert.equal(sentryEnabled(), false);
  const calls = [];
  const writes = [];
  const prev = globalThis.fetch;
  globalThis.fetch = (...args) => {
    calls.push(args);
    return Promise.resolve(new Response());
  };
  const store = createPersistedStoreCore('pulaar:v1', { lang: 'fr', xp: 0 }, {
    timeoutMs: 20,
    saveDelayMs: 0,
    storage: {
      getItem: () => new Promise(() => undefined),
      setItem: async (key, value) => {
        writes.push([key, value]);
      },
      removeItem: async () => undefined,
    },
  });
  try {
    initCrashReporting();
    captureException(new Error('hors ligne'));
    assert.equal(screenForBoot(store.getStatus()), 'skeleton');
    await new Promise((r) => setTimeout(r, 40));
    assert.equal(store.getStatus(), 'timedOut');
    assert.equal(screenForBoot(store.getStatus()), 'fallback');
    store.continueOffline();
    assert.equal(store.getStatus(), 'offline');
    assert.equal(screenForBoot(store.getStatus()), 'app');
    assert.equal(store.isStorageReady(), false);
    store.set({ xp: 5 });
    await new Promise((r) => setTimeout(r, 20));
    assert.deepEqual(writes, []);
    assert.equal(LESSONS.length, 10);
    assert.ok(LESSONS.every((l) => l.items.length > 0));
    assert.deepEqual(calls, []);
  } finally {
    globalThis.fetch = prev;
  }
});
