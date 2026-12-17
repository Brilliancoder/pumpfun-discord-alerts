import { test, assert, calls, reset, fx } from './harness.js';
import { message, keep, run } from '../index.js';

test('message', () => { const m = message(fx['stream-recent'].events[0]); assert.match(m.embeds[0].title, /New launch/); assert.ok(m.embeds[0].description.includes(fx['stream-recent'].events[0].mint)); });
test('dev buy filter', () => { assert.ok(!keep({ type: 'launch', creator_bought_sol: 0.1 }, { minDevBuy: 1 })); assert.ok(keep({ type: 'graduation' }, { minDevBuy: 1 })); });
test('--once posts every event to the webhook', async () => { reset(); await run({ _: [], once: true, webhook: 'https://discord.example/api/webhooks/1/x' }); const posts = calls.filter((c) => c.url.startsWith('https://discord.example')); assert.equal(posts.length, fx['stream-recent'].events.length); });
test('invalid numeric flags are rejected before any request', async () => {
  const webhook = 'https://discord.example/api/webhooks/1/x';
  const cases = [
    [{ 'min-dev-buy': 'abc' }, /Invalid --min-dev-buy: "abc"\. Must be a number >= 0\./],
    [{ 'min-dev-buy': '-1' }, /Invalid --min-dev-buy: "-1"\. Must be a number >= 0\./],
    [{ interval: 'abc' }, /Invalid --interval: "abc"\. Must be a number >= 1\./],
    [{ interval: '0' }, /Invalid --interval: "0"\. Must be a number >= 1\./],
    [{ interval: '-5' }, /Invalid --interval: "-5"\. Must be a number >= 1\./],
  ];
  for (const [flags, pattern] of cases) {
    reset();
    await assert.rejects(run({ _: [], once: true, webhook, ...flags }), pattern);
    assert.equal(calls.length, 0);
  }
});
