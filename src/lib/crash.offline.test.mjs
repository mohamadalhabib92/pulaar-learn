import assert from 'node:assert/strict';
import test from 'node:test';
import { captureException, initCrashReporting, sentryEnabled } from './crash.ts';

test('le démarrage sans DSN n’appelle pas le réseau', () => {
  assert.equal(sentryEnabled(), false);
  const calls = [];
  const prev = globalThis.fetch;
  globalThis.fetch = (...args) => {
    calls.push(args);
    return Promise.resolve(new Response());
  };
  try {
    initCrashReporting();
    captureException(new Error('démarrage hors ligne'));
    assert.deepEqual(calls, []);
  } finally {
    globalThis.fetch = prev;
  }
});
