import { test, assert, calls, reset, fx } from './harness.js';
import { message, keep, run } from '../index.js';

test('message', () => { const m = message(fx['stream-recent'].events[0]); assert.match(m.embeds[0].title, /New launch/); assert.ok(m.embeds[0].description.includes(fx['stream-recent'].events[0].mint)); });
test('dev buy filter', () => { assert.ok(!keep({ type: 'launch', creator_bought_sol: 0.1 }, { minDevBuy: 1 })); assert.ok(keep({ type: 'graduation' }, { minDevBuy: 1 })); });
test('--once posts every event to the webhook', async () => { reset(); await run({ _: [], once: true, webhook: 'https://discord.example/api/webhooks/1/x' }); const posts = calls.filter((c) => c.url.startsWith('https://discord.example')); assert.equal(posts.length, fx['stream-recent'].events.length); });
