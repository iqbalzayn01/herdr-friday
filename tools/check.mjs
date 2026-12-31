import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const base = new URL('../mods/quiet-friday/', import.meta.url);
const {selectPose} = await import(new URL('state.js', base));
const {frames} = await import(new URL('atlas.js', base));
const png = readFileSync(new URL('friday.png', base));
assert.equal(png.readUInt32BE(16), 108 * 19);
assert.equal(png.readUInt32BE(20), 120 * 18);
const cases = {
  idle: ['idle'], running: ['working'], planning: ['working','planning'],
  reviewing: ['working','review'], delegating: ['working','delegating'],
  reporting: ['working','report'], waiting: ['blocked','approval'],
  blocked: ['blocked'], done: ['done'], unknown: ['unknown']
};
for (const [pose, [status, msg]] of Object.entries(cases)) {
  const agent = {address:'demo', status};
  assert.equal(selectPose([agent], [{...agent,report:{msg}}]), pose);
  assert.equal(frames[pose].length, 50);
  assert(frames[pose].every(i => Number.isInteger(i) && i >= 0 && i < 342));
}
console.log('All ten poses passed.');
