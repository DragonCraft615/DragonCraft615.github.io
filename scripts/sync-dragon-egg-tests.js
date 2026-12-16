#!/usr/bin/env node
/**
 * Copies the marked logic blocks from dragon_egg_island.html into
 * tests/dragon-egg-island.test.js, so the browser test suite always runs the
 * game's real rules (the test page can't load the game file over file://).
 *
 *   node scripts/sync-dragon-egg-tests.js          rewrite the test copies
 *   node scripts/sync-dragon-egg-tests.js --check  exit 1 if they have drifted
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const gameFile = path.join(root, 'dragon_egg_island.html');
const testFile = path.join(root, 'tests', 'dragon-egg-island.test.js');
const blocks = ['PURE LOGIC', 'ROOM LOGIC'];

const game = fs.readFileSync(gameFile, 'utf8');
let tests = fs.readFileSync(testFile, 'utf8');
const original = tests;

for (const name of blocks) {
  const start = `// ===== ${name} (copied verbatim into tests/dragon-egg-island.test.js) =====`;
  const end = `// ===== END ${name} =====`;
  const pick = (text, file) => {
    const a = text.indexOf(start), b = text.indexOf(end);
    if (a < 0 || b < a) throw new Error(`${file} has no ${name} block`);
    return [a, b + end.length];
  };
  const [ga, gb] = pick(game, 'dragon_egg_island.html');
  const [ta, tb] = pick(tests, 'tests/dragon-egg-island.test.js');
  tests = tests.slice(0, ta) + game.slice(ga, gb) + tests.slice(tb);
}

if (process.argv.includes('--check')) {
  if (tests !== original) {
    console.error('tests/dragon-egg-island.test.js is out of date: run node scripts/sync-dragon-egg-tests.js');
    process.exit(1);
  }
  console.log('Dragon Egg Island test copies are in sync.');
} else {
  fs.writeFileSync(testFile, tests);
  console.log(tests === original ? 'Already in sync.' : 'Updated tests/dragon-egg-island.test.js');
}
