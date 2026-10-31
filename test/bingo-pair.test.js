// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
// Run: node --test   (from this folder, with the submodules checked out)
//
// THE ONE CROSS-GAME CONTRACT, END TO END. GAME.bingo (the caller) publishes
// APK.audio/Games/Bingo/Drawn retained and mirrors it into localStorage;
// GAME.BingoCard (the cards) reads either. Each child tests its own half
// against the BingoDrawn rule; this test is the consumer-driven half that only
// the parent can run, because it holds both: the real caller page publishes,
// the real cards page receives that exact text, and they must agree.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const GAMES = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(GAMES, p), 'utf8');
const inline = (html) => html.match(/<script>([\s\S]*?)<\/script>/)[1];
const CALLER = { html: read('GAME.bingo/index.html'), contract: read('GAME.bingo/vendor/apk-contracts/apk-contracts.global.js') };
const CARDS = { html: read('GAME.BingoCard/index.html'), contract: read('GAME.BingoCard/vendor/apk-contracts/apk-contracts.global.js') };

function stub() {
    return new Proxy(function () {}, {
        get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : typeof k === 'symbol' ? undefined : k === 'length' ? 0 : stub()),
        set: () => true, apply: () => stub(), construct: () => stub(),
    });
}
/* A broker in memory: retained values per topic, delivered to subscribers. */
function broker() {
    const retained = new Map(), subs = [];
    return {
        retained,
        connect: async () => ({
            publish(topic, payload, o) { if (o && o.retain) retained.set(topic, payload); subs.filter(s => s.filter === topic).forEach(s => s.cb(topic, payload)); return true; },
            subscribe(filter, cb) { subs.push({ filter, cb }); if (retained.has(filter)) cb(filter, retained.get(filter)); return () => {}; },
        }),
    };
}
function storage() {
    const mem = new Map();
    return { mem, getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
}
async function open(game, { bus, localStorage }) {
    const ctx = vm.createContext({
        document: stub(), Math, JSON, Date, Number, Array, Promise, setTimeout, setInterval: () => 0, clearInterval() {},
        addEventListener() {}, localStorage, APKBus: bus,
    });
    ctx.window = ctx;
    vm.runInContext(game.contract, ctx);
    vm.runInContext(inline(game.html), ctx);
    await new Promise(r => setImmediate(r));
    return (src) => vm.runInContext(src, ctx);
}

test('both halves carry the same contract bundle, key and TTL', () => {
    assert.equal(CALLER.contract, CARDS.contract, 'vendored apk-contracts.global.js differ: re-run .apk.scripts/vendor_contract_web.py on both');
    const key = (s) => s.match(/const DRAWN_KEY = '([^']+)'/)[1];
    const ttl = (s) => s.match(/const DRAWN_TTL_MS = ([^;]+);/)[1].replace(/\s+/g, '');
    assert.equal(key(CALLER.html), key(CARDS.html));
    assert.equal(ttl(CALLER.html), ttl(CARDS.html));
    for (const h of [CALLER.html, CARDS.html]) assert.match(h, /const DRAWN_TOPIC = Drawn\.Topics\.games\.bingoDrawn\(\);/);
});

test('over the bus: the cards read exactly what the caller drew (another machine)', async () => {
    const bus = broker();
    const caller = await open(CALLER, { bus, localStorage: storage() });
    caller('drawn = [12, 7, 64]; persist();');
    const cards = await open(CARDS, { bus, localStorage: storage() }); // opened late: retained catch-up
    assert.deepEqual([...cards('calledNumbers()')], [12, 7, 64]);
    caller('drawn.push(33); persist();');
    assert.deepEqual([...cards('calledNumbers()')], [12, 7, 64, 33]);
});

test('over the bus: the caller\'s RESET (empty retained) frees the cards', async () => {
    const bus = broker();
    const caller = await open(CALLER, { bus, localStorage: storage() });
    caller('drawn = [1]; persist();');
    const cards = await open(CARDS, { bus, localStorage: storage() });
    assert.notEqual(cards('calledNumbers()'), null);
    caller("bus.publish('');");
    assert.equal(cards('calledNumbers()'), null);
});

test('one browser, no broker: the cards read the caller\'s localStorage mirror', async () => {
    const shared = storage();
    const caller = await open(CALLER, { bus: undefined, localStorage: shared });
    caller('drawn = [45, 46]; persist();');
    const cards = await open(CARDS, { bus: undefined, localStorage: shared });
    assert.deepEqual([...cards('calledNumbers()')], [45, 46]);
});

test('what the caller publishes is BingoDrawn v1, and a restored game round-trips', async () => {
    const bus = broker();
    const ls = storage();
    const caller = await open(CALLER, { bus, localStorage: ls });
    caller('drawn = [75, 1]; persist();');
    const text = bus.retained.get('APK.audio/Games/Bingo/Drawn');
    assert.equal(JSON.parse(text).schemaVersion, 1);
    const again = await open(CALLER, { bus, localStorage: ls }); // reload: restore() republishes
    assert.deepEqual([...again('drawn')], [75, 1]);
    const cards = await open(CARDS, { bus, localStorage: storage() });
    assert.deepEqual([...cards('calledNumbers()')], [75, 1]);
});
