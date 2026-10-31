// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
// Run: node --test   (from this folder; it also runs every child's own tests)
//
// The group's smoke check: every GAME.* child declares a launcher tile the way
// WEB.OsApi reads it (server.py list_displays / read_app_manifest), its `app`
// is a page that exists, and every script the page carries parses and every
// local script it loads is there.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const GAMES = path.join(__dirname, '..');
const children = fs.readFileSync(path.join(GAMES, '.gitmodules'), 'utf8')
    .split('\n').map(l => l.match(/^\s*path = (.+)$/)).filter(Boolean).map(m => m[1].trim());

test('.gitmodules registers the seven games', () => {
    assert.deepEqual(children.slice().sort(), ['GAME.AmazonNameGen', 'GAME.BingoCard', 'GAME.XandO', 'GAME.bingo', 'GAME.coaster', 'GAME.dragon', 'GAME.spin']);
});

test('the parent is a folder entry with no page of its own', () => {
    const m = JSON.parse(fs.readFileSync(path.join(GAMES, 'display.json'), 'utf8'));
    assert.equal(m.tech, 'folder');
    assert.equal(m.app, undefined);
});

const ids = new Set();
for (const child of children) {
    const dir = path.join(GAMES, child);
    test(`${child}: display.json is a launcher tile`, () => {
        const m = JSON.parse(fs.readFileSync(path.join(dir, 'display.json'), 'utf8'));
        for (const k of ['id', 'name', 'icon', 'group', 'subGroup', 'kind', 'class', 'app', 'description'])
            assert.ok(typeof m[k] === 'string' && m[k].trim(), `${child}/display.json lacks ${k}`);
        assert.equal(m.group, 'Games');
        assert.equal(m.kind, 'web');
        assert.ok(['artifact', 'execution'].includes(m.class));
        assert.equal(m.app, `APK:Softapps/GAMES/${child}/index.html`);
        assert.ok(fs.existsSync(path.join(dir, 'index.html')));
        assert.equal(typeof m.autostart, 'boolean');
        /* `topic` is the shell's address for the window, Gui/Display/<id>. */
        if (m.topic !== undefined) assert.equal(m.topic, `APK.audio/Gui/Display/${m.id}`);
        assert.ok(!ids.has(m.id), `duplicate id ${m.id}`);
        ids.add(m.id);
    });
    test(`${child}: inline scripts parse, local scripts exist`, () => {
        const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
        for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(m[1]); // throws on a syntax error
        for (const m of html.matchAll(/<script src="([^"]+)"/g)) {
            const src = m[1];
            if (src.startsWith('/')) { assert.equal(src, '/FrontEnd/shared/apk-bus.js', `unexpected absolute script ${src}`); continue; }
            assert.ok(fs.existsSync(path.join(dir, src)), `${child} loads missing ${src}`);
        }
    });
}
