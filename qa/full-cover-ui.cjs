'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const code = fs.readFileSync(path.join(__dirname, '../ui545/more.js'), 'utf8');
const start = code.indexOf('const coverBubbleMasks=new Map();');
const end = code.indexOf('setInterval(()=>safe(syncCover),100);', start);
assert.ok(start >= 0 && end > start, 'full-cover adapter must exist');
const block = code.slice(start, end);
function node(mask) { return { layers: { mask, set(n) { this.mask = 1 << n; } } }; }
function avatar(mask) {
  const root = node(mask), child = node(5);
  const actor = { userData: { b: { isObject3D: true, traverse(fn) { fn(root); fn(child); } } } };
  return { actor, root, child };
}
function fixture() {
  let cover = true, coverClass = false;
  const npc = avatar(3), self = avatar(9);
  const D = {
    querySelector() { return cover ? {} : null; },
    documentElement: { classList: { toggle(name, on) { if (name === 'ui545-cover') coverClass = on; } } }
  };
  const sync = vm.runInNewContext(block + '\nsyncCover;', { D, $: () => null, NPCS: [npc.actor], me: self.actor });
  return { sync, npc, self, open(v) { cover = v; }, isCovered() { return coverClass; } };
}
test('full-cover adapter parses', () => assert.doesNotThrow(() => new vm.Script(code)));
test('cover hides both NPC and local avatar speech', () => {
  const f = fixture(); f.sync();
  assert.equal(f.isCovered(), true);
  assert.equal(f.npc.root.layers.mask, 1 << 31);
  assert.equal(f.self.root.layers.mask, 1 << 31);
});
test('closing cover restores exact layer masks, including descendants', () => {
  const f = fixture(); f.sync(); f.open(false); f.sync();
  assert.equal(f.isCovered(), false);
  assert.equal(f.npc.root.layers.mask, 3);
  assert.equal(f.self.root.layers.mask, 9);
  assert.equal(f.self.child.layers.mask, 5);
});
test('expired bubble is restored and repeated cover cycles preserve self mask', () => {
  const f = fixture(); f.sync(); f.npc.actor.userData.b = null; f.sync();
  assert.equal(f.npc.root.layers.mask, 3);
  assert.equal(f.self.root.layers.mask, 1 << 31);
  f.open(false); f.sync(); f.open(true); f.sync(); f.open(false); f.sync();
  assert.equal(f.self.root.layers.mask, 9);
});
