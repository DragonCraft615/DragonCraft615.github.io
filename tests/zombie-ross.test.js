/**
 * Tests for zombie_ross.html pure logic functions.
 *
 * Functions under test (copied verbatim from the source file):
 *   - mineTime(id, pickTier)   — seconds to break a tile, Infinity if the pickaxe is too weak
 *   - canCraft / craft         — recipe checks and the new inventory after crafting
 *   - swordDamage(tier)        — damage per swing
 *   - bossPhase(hp, max)       — Zombie Ross gets angrier at half and quarter health
 *   - nextObjective(st, flags) — the gold hint line that walks Jamie through the game
 *   - formatTime(sec)          — m:ss for the timer and win screen
 *   - aimVelocity(...)         — how Zombie Ross aims arrows and eggs
 *   - damageAfterArmour         — Jamie's armour rule
 *   - chooseFood / eatFood / exhaust / regenInterval — Minecraft-style hunger, beef and wheat
 *   - weakenedDamage, bossMaxHp, starterState — Level 2 and 3 rules
 *   - shieldBlock, diamond/gold tiers, trident recipe
 *   - Level 4: slimeSplit, poisonTick, witchPotion, potionOutcome, weakened shields, emerald gear
 *
 * Why these matter: if a pickaxe tier is wrong the game can't be finished (iron and the
 * firewall need a stone pickaxe), and a crafting bug can eat resources or give tools free.
 */

// ─── Source functions (verbatim from zombie_ross.html) ──────────────────────

// ===== PURE LOGIC (copied verbatim into tests/zombie-ross.test.js) =====

// Tile ids: 0 air, 1 grass, 2 dirt, 3 stone, 4 coal, 5 iron, 6 log, 7 leaves, 8 bedrock,
// 9 firewall, 10 glitch, 11 tall grass, 12 snow, 13 snowy leaves, 14 ice, 15 ice brick,
// 16 sand, 17 sandstone, 18 sand brick, 19 cactus, 20 diamond ore, 21 gold ore,
// 22 slime block, 23 murky water, 24 swamp grass, 25 vines, 26 swamp leaves, 27 emerald ore, 28 hut planks.
// minTier = pickaxe needed (0 = bare hands, 99 = never).
const TILE_DEF = [
  { name: 'air',      solid: false, minTier: 99 },
  { name: 'grass',    solid: true,  hard: 0.5, minTier: 0, drop: 'dirt' },
  { name: 'dirt',     solid: true,  hard: 0.5, minTier: 0, drop: 'dirt' },
  { name: 'stone',    solid: true,  hard: 1.6, minTier: 1, drop: 'stone' },
  { name: 'coal',     solid: true,  hard: 2.0, minTier: 1, drop: 'coal' },
  { name: 'iron',     solid: true,  hard: 2.4, minTier: 2, drop: 'iron' },
  { name: 'log',      solid: false, hard: 1.2, minTier: 0, drop: 'wood', n: 2 },
  { name: 'leaves',   solid: false, hard: 0.2, minTier: 0, drop: 'apple', chance: 0.25 },
  { name: 'bedrock',  solid: true,  minTier: 99 },
  { name: 'firewall', solid: true,  hard: 3.0, minTier: 2, drop: null },
  { name: 'glitch',   solid: true,  minTier: 99 },
  { name: 'tall grass', solid: false, hard: 0.1, minTier: 0, drop: 'seeds' },
  { name: 'snow',     solid: true,  hard: 0.5, minTier: 0, drop: 'dirt' },
  { name: 'snowy leaves', solid: false, hard: 0.2, minTier: 0, drop: 'apple', chance: 0.15 },
  { name: 'ice',      solid: true,  hard: 0.8, minTier: 1, drop: null },
  { name: 'ice brick', solid: true, minTier: 99 },
  { name: 'sand',     solid: true,  hard: 0.5, minTier: 0, drop: 'dirt' },
  { name: 'sandstone', solid: true, hard: 1.2, minTier: 1, drop: 'stone' },
  { name: 'sand brick', solid: true, minTier: 99 },
  { name: 'cactus',   solid: false, hard: 0.4, minTier: 0, drop: null },
  { name: 'diamond',  solid: true,  hard: 2.8, minTier: 3, drop: 'diamond' },
  { name: 'gold',     solid: true,  hard: 2.6, minTier: 3, drop: 'gold' },
  { name: 'slime block', solid: true, minTier: 99 },
  { name: 'water',    solid: false, minTier: 99 },
  { name: 'swamp grass', solid: true, hard: 0.5, minTier: 0, drop: 'dirt' },
  { name: 'vines',    solid: false, hard: 0.2, minTier: 0, drop: null },
  { name: 'swamp leaves', solid: false, hard: 0.2, minTier: 0, drop: 'apple', chance: 0.2 },
  { name: 'emerald',  solid: true,  hard: 2.8, minTier: 3, drop: 'emerald' },
  { name: 'hut planks', solid: true, minTier: 99 },
];
// Tiers: 0 hands, 1 wood, 2 stone, 3 iron, 4 diamond (a bit better than iron), 5 gold,
// 6 emerald (the best, swords and armour only: there's no emerald pickaxe).
const PICK_SPEED = [1, 2.2, 3.5, 5, 6, 7.5];
const SWORD_DAMAGE = [1, 3, 4, 6, 7, 8, 9];
const ARMOUR_NAMES = ['None', 'Leather', 'Stone', 'Iron', 'Diamond', 'Gold', 'Emerald'];
const TIER_NAMES = ['bare-hand', 'Wooden', 'Stone', 'Iron', 'Diamond', 'Gold', 'Emerald'];
// Shields soak up this much damage in total, then break. No diamond or gold shields, but there is an emerald one.
const SHIELD_NAMES = ['None', 'Wooden', 'Stone', 'Iron', 'Emerald'];
const SHIELD_HP = [0, 20, 40, 60, 100];
// The trident: a stab up close, or throw it (then go and pick it up).
const TRIDENT_STAB = 7, TRIDENT_THROW = 8;
// Emerald-tipped arrows hit harder than normal ones (4).
const EMERALD_ARROW = 7;

// Level 4, the Murky Swamp.
// Slimes: a big one splits into two medium, a medium into two small, and a small one just dies.
const SLIME_SIZE = { 3: { w: 22, hp: 12, dmg: 5 }, 2: { w: 14, hp: 6, dmg: 3 }, 1: { w: 8, hp: 2, dmg: 1 } };
// Poison: half a heart every 2 seconds for 10 seconds. Like Minecraft, it can't take your last half heart.
const POISON_EVERY = 2;
// The witch's potions. Harming does 5 damage (armour and shields soak it like any hit).
const POTION_HARM = 5;
// A shield hit by a weakness potion lets 2 damage through every hit for 10 seconds.
const SHIELD_WEAK_LEAK = 2;
// How often the witch throws each potion (they add up to 1).
const WITCH_POTIONS = [['harming', 0.3], ['poison', 0.2], ['slow', 0.15], ['weak', 0.15], ['slime', 0.2]];

// Hunger works like Minecraft: 20 food points (10 drumsticks), a hidden saturation
// buffer, and "exhaustion" from jumping, fighting, mining and healing.
// Every 4 exhaustion uses 1 saturation, or 1 food point once saturation is gone.
const HUNGER_MAX = 20, START_SAT = 5;
const EXHAUSTION = { jump: 0.05, attack: 0.1, hurt: 0.1, mine: 0.005, regen: 6, hungerEffect: 1 };
const BEEF_HEAL = 5, BEEF_FOOD = 3, BEEF_SAT = 1.8, WHEAT_FOOD = 6, WHEAT_SAT = 6;

const RECIPES = [
  { id: 'wpick',  name: 'Wooden Pickaxe', icon: '⛏️', desc: 'Mines stone and coal',          cost: { wood: 3 },           give: { pick: 1 } },
  { id: 'wsword', name: 'Wooden Sword',   icon: '🗡️', desc: '3 damage',                       cost: { wood: 2 },           give: { sword: 1 } },
  { id: 'spick',  name: 'Stone Pickaxe',  icon: '⛏️', desc: 'Mines iron and FIREWALLS',      cost: { wood: 2, stone: 3 }, give: { pick: 2 } },
  { id: 'ssword', name: 'Stone Sword',    icon: '🗡️', desc: '4 damage',                       cost: { wood: 1, stone: 2 }, give: { sword: 2 } },
  { id: 'bow',    name: 'Bow',            icon: '🏹', desc: 'Shoot from a safe distance',    cost: { wood: 3, iron: 1 },  give: { bow: true } },
  { id: 'arrows', name: 'Arrows ×8',      icon: '➶',  desc: 'You can craft these again',     cost: { wood: 1, coal: 1 },  give: { arrows: 8 } },
  { id: 'isword', name: 'Iron Sword',     icon: '⚔️', desc: '6 damage',                       cost: { wood: 1, iron: 2 },  give: { sword: 3 } },
  { id: 'ipick',  name: 'Iron Pickaxe',   icon: '⛏️', desc: 'Super-fast digging',            cost: { wood: 2, iron: 3 },  give: { pick: 3 } },
  { id: 'larmour', name: 'Leather Armour', icon: '🦺', desc: 'Blocks 1 damage from every hit', cost: { leather: 4 },      give: { armour: 1 } },
  { id: 'sarmour', name: 'Stone Armour',   icon: '🛡️', desc: 'Blocks 2 damage from every hit', cost: { stone: 6 },        give: { armour: 2 } },
  { id: 'iarmour', name: 'Iron Armour',    icon: '🛡️', desc: 'Blocks 3 damage from every hit', cost: { iron: 4 },         give: { armour: 3 } },
  { id: 'wshield', name: 'Wooden Shield',  icon: '🛡️', desc: 'Hold Q / Shift to block. Soaks 20 damage', cost: { wood: 6 },         give: { shield: 1 } },
  { id: 'sshield', name: 'Stone Shield',   icon: '🛡️', desc: 'Hold Q / Shift to block. Soaks 40 damage', cost: { wood: 2, stone: 5 }, give: { shield: 2 } },
  { id: 'ishield', name: 'Iron Shield',    icon: '🛡️', desc: 'Hold Q / Shift to block. Soaks 60 damage', cost: { wood: 2, iron: 3 },  give: { shield: 3 } },
  { id: 'dsword',  name: 'Diamond Sword',  icon: '💎', desc: '7 damage',                       cost: { wood: 1, diamond: 2 }, give: { sword: 4 } },
  { id: 'dpick',   name: 'Diamond Pickaxe', icon: '💎', desc: 'Even faster digging',           cost: { wood: 2, diamond: 3 }, give: { pick: 4 } },
  { id: 'darmour', name: 'Diamond Armour', icon: '💎', desc: 'Blocks 4 damage from every hit', cost: { diamond: 4 },        give: { armour: 4 } },
  { id: 'trident', name: 'Trident',        icon: '🔱', desc: 'Stab up close (7) or throw it (8). Pick it up again!', cost: { diamond: 4, iron: 3 }, give: { trident: true } },
  { id: 'gsword',  name: 'Gold Sword',     icon: '👑', desc: '8 damage',                       cost: { wood: 1, gold: 2 },  give: { sword: 5 } },
  { id: 'gpick',   name: 'Gold Pickaxe',   icon: '👑', desc: 'The fastest digging',            cost: { wood: 2, gold: 3 },  give: { pick: 5 } },
  { id: 'garmour', name: 'Gold Armour',    icon: '👑', desc: 'Blocks 5 damage from every hit', cost: { gold: 4 },           give: { armour: 5 } },
  { id: 'esword',  name: 'Emerald Sword',  icon: '💚', desc: '9 damage, the best there is',    cost: { wood: 1, emerald: 2 }, give: { sword: 6 } },
  { id: 'earmour', name: 'Emerald Armour', icon: '💚', desc: 'Blocks 6 damage from every hit', cost: { emerald: 4 },        give: { armour: 6 } },
  { id: 'eshield', name: 'Emerald Shield', icon: '💚', desc: 'Hold Q / Shift to block. Soaks 100 damage', cost: { wood: 2, emerald: 3 }, give: { shield: 4 } },
  { id: 'earrows', name: 'Emerald Arrows ×6', icon: '💚', desc: '7 damage each. Your bow fires these first', cost: { wood: 1, emerald: 1 }, give: { earrows: 6 } },
  { id: 'wheat',   name: 'Wheat',          icon: '🌾', desc: 'Eat it (E) for 3 drumsticks',    cost: { bone: 1, seeds: 1 }, give: { wheat: 1 } },
];

// Seconds to break a tile with a pickaxe of this tier; Infinity if it can't be broken.
function mineTime(id, pickTier) {
  const d = TILE_DEF[id];
  if (!d || id === 0 || d.minTier > pickTier) return Infinity;
  return d.hard / PICK_SPEED[pickTier];
}

function canCraft(recipe, st) {
  const g = recipe.give;
  if ((g.pick && st.pick >= g.pick) || (g.sword && st.sword >= g.sword) || (g.bow && st.bow) || (g.armour && st.armour >= g.armour) ||
      (g.shield && st.shield >= g.shield) || (g.trident && st.trident)) {
    return { ok: false, reason: 'owned' };
  }
  for (const k in recipe.cost) {
    if ((st[k] || 0) < recipe.cost[k]) return { ok: false, reason: 'missing' };
  }
  return { ok: true, reason: '' };
}

// Returns a NEW state with the recipe crafted, or null if it can't be.
function craft(recipe, st) {
  if (!canCraft(recipe, st).ok) return null;
  const next = Object.assign({}, st);
  for (const k in recipe.cost) next[k] -= recipe.cost[k];
  const g = recipe.give;
  if (g.pick) next.pick = g.pick;
  if (g.sword) next.sword = g.sword;
  if (g.bow) next.bow = true;
  if (g.armour) next.armour = g.armour;
  if (g.shield) { next.shield = g.shield; next.shieldHp = SHIELD_HP[g.shield]; }
  if (g.trident) next.trident = true;
  if (g.wheat) next.wheat = (next.wheat || 0) + g.wheat;
  if (g.arrows) next.arrows = (next.arrows || 0) + g.arrows;
  if (g.earrows) next.earrows = (next.earrows || 0) + g.earrows;
  return next;
}

// What you start with. Levels 2, 3 and 4 can be picked from the home screen, so they come with a kit.
function starterState(level) {
  const st = { wood: 0, stone: 0, coal: 0, iron: 0, dirt: 0, arrows: 0, leather: 0, beef: 0, seeds: 0, bone: 0, wheat: 0, diamond: 0, gold: 0, emerald: 0, earrows: 0, sword: 0, pick: 0, bow: false, armour: 0, shield: 0, shieldHp: 0, trident: false };
  if (level >= 2) Object.assign(st, { sword: 3, pick: 2, bow: true, arrows: 24, armour: 2, beef: 3, wood: 6, stone: 6, dirt: 10 });
  if (level >= 3) Object.assign(st, { pick: 3, armour: 3, arrows: 32, wheat: 2, iron: 2 });
  if (level >= 4) Object.assign(st, { sword: 4, armour: 4, shield: 3, shieldHp: SHIELD_HP[3], arrows: 40, beef: 5, wheat: 3 });
  return st;
}

// Armour blocks 1 (leather), 2 (stone) or 3 (iron) damage, but every hit still does at least 1.
function damageAfterArmour(dmg, armour) {
  return Math.max(1, dmg - (armour || 0));
}

// A raised shield soaks up damage until it's used up; anything left over gets through.
// A weakened shield (from a weakness potion) always lets 2 damage through.
function shieldBlock(dmg, shieldHp, weakened) {
  const leak = weakened ? Math.min(SHIELD_WEAK_LEAK, dmg) : 0;
  const soaked = Math.min(dmg - leak, shieldHp);
  return { taken: dmg - soaked, shieldHp: shieldHp - soaked, broke: shieldHp > 0 && shieldHp - soaked <= 0 };
}

// Weakness (from mummy arrows): Jamie does 10% less damage.
function weakenedDamage(dmg, weak) {
  return weak ? Math.round(dmg * 9) / 10 : dmg;
}

// Minecraft exhaustion: every 4 points uses 1 saturation, then 1 food point.
function exhaust(food, sat, ex, amount) {
  ex = Math.round((ex + amount) * 1e6) / 1e6;   // tidy up float drift (80 × 0.05 should be exactly 4)
  while (ex >= 4) {
    ex = Math.round((ex - 4) * 1e6) / 1e6;
    if (sat > 0) sat = Math.max(0, sat - 1);
    else food = Math.max(0, food - 1);
  }
  return { food, sat, ex };
}

// Seconds between healing half a heart: fast with a full bar and saturation left,
// slow with 9+ drumsticks, never below that. null = no healing.
function regenInterval(food, sat) {
  if (food >= HUNGER_MAX && sat > 0) return 0.5;
  if (food >= 18) return 4;
  return null;
}

// Which food E should eat: wheat when it all fits in the bar, otherwise beef if you're
// hurt or hungry, otherwise wheat if you're a bit hungry. null = nothing to eat.
function chooseFood(hp, max, food, beef, wheat) {
  if (wheat > 0 && food <= HUNGER_MAX - WHEAT_FOOD) return 'wheat';
  if (beef > 0 && (hp < max || food < HUNGER_MAX)) return 'beef';
  if (wheat > 0 && food < HUNGER_MAX) return 'wheat';
  return null;
}

// Beef: +5 health and 1½ drumsticks. Wheat: 3 drumsticks. Saturation can't go above food.
function eatFood(kind, hp, max, food, sat) {
  const beef = kind === 'beef';
  const f = Math.min(HUNGER_MAX, food + (beef ? BEEF_FOOD : WHEAT_FOOD));
  return { hp: beef ? Math.min(max, hp + BEEF_HEAL) : hp, food: f, sat: Math.min(f, sat + (beef ? BEEF_SAT : WHEAT_SAT)) };
}

function swordDamage(tier) {
  return SWORD_DAMAGE[Math.max(0, Math.min(SWORD_DAMAGE.length - 1, tier))];
}

// Boss health: Zombie Ross 80, the Sorceress 30% more, the Giant Husk 20% more than her,
// and the Witch double the Giant Husk.
function bossMaxHp(level) {
  let hp = 80;
  if (level >= 2) hp *= 1.3;
  if (level >= 3) hp *= 1.2;
  if (level >= 4) hp *= 2;
  return Math.round(hp);
}

// The sizes a slime splits into when it's beaten.
function slimeSplit(size) {
  return size > 1 ? [size - 1, size - 1] : [];
}

// One tick of poison: lose half a heart, but never the last one.
function poisonTick(hp) {
  return hp > 1 ? hp - 1 : hp;
}

// Which potion the witch throws, from a random number 0 to 1.
function witchPotion(r) {
  let acc = 0;
  for (const [kind, w] of WITCH_POTIONS) { acc += w; if (r < acc) return kind; }
  return WITCH_POTIONS[WITCH_POTIONS.length - 1][0];
}

// What a splash potion does to Jamie. A raised shield stops every potion's effect:
// poison eats the shield's durability instead, weakness weakens the shield, slowness does nothing.
// Harming is a normal 5-damage hit (shield and armour soak it). Slime potions always make 2 small slimes.
function potionOutcome(kind, shielded) {
  const out = { damage: 0, effect: null, shieldEffect: null, slimes: 0 };
  if (kind === 'slime') out.slimes = 2;
  else if (kind === 'harming') out.damage = POTION_HARM;
  else if (!shielded) out.effect = kind;
  else if (kind === 'poison') out.shieldEffect = 'shieldPoison';
  else if (kind === 'weak') out.shieldEffect = 'shieldWeak';
  return out;
}

// 1 = normal, 2 = angry (half health), 3 = furious (quarter health).
function bossPhase(hp, max) {
  const f = hp / max;
  return f > 0.5 ? 1 : f > 0.25 ? 2 : 3;
}

function nextObjective(st, flags) {
  if (flags.bossDead) return 'You did it!';
  if (flags.arena) return 'Defeat Zombie Ross!';
  if (st.pick < 1) return st.wood < 3 ? `Hold ⛏ on a tree trunk to get wood (${st.wood}/3)` : 'Press C and craft a Wooden Pickaxe';
  if (st.sword < 1) return st.wood < 2 ? 'Get more wood from trees' : 'Press C and craft a Wooden Sword';
  if (st.pick < 2) {
    if (st.stone < 3) return `Dig down and mine stone (${st.stone}/3)`;
    return st.wood < 2 ? 'Get more wood from trees' : 'Craft a Stone Pickaxe (C)';
  }
  if (st.sword < 2) {
    if (st.stone < 2) return `Mine more stone (${st.stone}/2)`;
    return st.wood < 1 ? 'Get more wood from trees' : 'Craft a Stone Sword (C)';
  }
  if (!st.bow) {
    if (st.iron < 1) return 'Find iron ore (orange spots), try the cave';
    return st.wood < 3 ? 'Get more wood from trees' : 'Craft a Bow (C)';
  }
  if (st.arrows < 1) {
    if (st.coal < 1) return 'Mine coal (black spots) to make arrows';
    return st.wood < 1 ? 'Get more wood from trees' : 'Craft Arrows (C)';
  }
  if (!flags.firewall) return 'Head east → and smash the FIREWALL';
  return 'Go east and find Zombie Ross…';
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

// Launch velocity so a projectile under gravity g lands dx,dy away (screen y points down).
function aimVelocity(dx, dy, speed, g) {
  const t = Math.max(0.3, Math.abs(dx) / speed);
  const vx = dx / t;
  let vy = (dy - 0.5 * g * t * t) / t;
  vy = Math.max(-600, Math.min(300, vy));
  return { vx, vy };
}

// ===== END PURE LOGIC =====

// ─── Tests ──────────────────────────────────────────────────────────────────

const fresh = () => ({ wood: 0, stone: 0, coal: 0, iron: 0, dirt: 0, arrows: 0, leather: 0, beef: 0, seeds: 0, bone: 0, wheat: 0, diamond: 0, gold: 0, emerald: 0, earrows: 0, sword: 0, pick: 0, bow: false, armour: 0, shield: 0, shieldHp: 0, trident: false });
const R = (id) => RECIPES.find(r => r.id === id);

describe('Zombie Ross — mineTime', () => {
  it('bare hands can mine wood and dirt', () => {
    expect(mineTime(6, 0)).toBe(1.2);
    expect(mineTime(2, 0)).toBe(0.5);
  });
  it('stone needs a wooden pickaxe', () => {
    expect(mineTime(3, 0)).toBe(Infinity);
    expect(mineTime(3, 1)).toBe(1.6 / 2.2);
  });
  it('iron and the firewall need a stone pickaxe', () => {
    expect(mineTime(5, 1)).toBe(Infinity);
    expect(mineTime(9, 1)).toBe(Infinity);
    expect(mineTime(5, 2)).toBe(2.4 / 3.5);
    expect(mineTime(9, 2)).toBe(3.0 / 3.5);
  });
  it('air, bedrock and glitch blocks can never be mined', () => {
    expect(mineTime(0, 3)).toBe(Infinity);
    expect(mineTime(8, 3)).toBe(Infinity);
    expect(mineTime(10, 3)).toBe(Infinity);
  });
  it('better pickaxes dig faster', () => {
    expect(mineTime(3, 3) < mineTime(3, 2)).toBeTrue();
    expect(mineTime(3, 2) < mineTime(3, 1)).toBeTrue();
  });
});

describe('Zombie Ross — crafting', () => {
  it('needs enough materials', () => {
    const st = fresh(); st.wood = 2;
    expect(canCraft(R('wpick'), st)).toEqual({ ok: false, reason: 'missing' });
    st.wood = 3;
    expect(canCraft(R('wpick'), st)).toEqual({ ok: true, reason: '' });
  });
  it('takes the cost and gives the tool', () => {
    const st = fresh(); st.wood = 5; st.stone = 4;
    const n = craft(R('spick'), st);
    expect(n.wood).toBe(3); expect(n.stone).toBe(1); expect(n.pick).toBe(2);
  });
  it('does not change the old inventory', () => {
    const st = fresh(); st.wood = 3;
    craft(R('wpick'), st);
    expect(st.wood).toBe(3); expect(st.pick).toBe(0);
  });
  it('returns null when it cannot craft', () => {
    expect(craft(R('bow'), fresh())).toBe(null);
  });
  it('will not craft a tool you already have, or a worse one', () => {
    const st = fresh(); st.wood = 10; st.pick = 2;
    expect(canCraft(R('wpick'), st).reason).toBe('owned');
    expect(canCraft(R('spick'), st).reason).toBe('owned');
    st.bow = true; st.iron = 5;
    expect(canCraft(R('bow'), st).reason).toBe('owned');
  });
  it('arrows can be crafted again and again', () => {
    let st = fresh(); st.wood = 2; st.coal = 2;
    st = craft(R('arrows'), st); st = craft(R('arrows'), st);
    expect(st.arrows).toBe(16); expect(st.wood).toBe(0);
  });
  it('the whole game can be geared up from a sensible haul', () => {
    let st = fresh(); st.wood = 17; st.stone = 5; st.iron = 6; st.coal = 1;
    for (const id of ['wpick', 'wsword', 'spick', 'ssword', 'bow', 'arrows', 'isword', 'ipick']) {
      const n = craft(R(id), st);
      expect(n !== null).toBeTrue();
      st = n;
    }
    expect(st.pick).toBe(3); expect(st.sword).toBe(3); expect(st.bow).toBeTrue();
  });
});

describe('Zombie Ross — combat', () => {
  it('sword damage goes up by tier', () => {
    expect(swordDamage(0)).toBe(1);
    expect(swordDamage(1)).toBe(3);
    expect(swordDamage(3)).toBe(6);
    expect(swordDamage(9)).toBe(9);   // capped at the best sword (emerald)
  });
  it('boss phases change at half and quarter health', () => {
    expect(bossPhase(80, 80)).toBe(1);
    expect(bossPhase(41, 80)).toBe(1);
    expect(bossPhase(40, 80)).toBe(2);
    expect(bossPhase(21, 80)).toBe(2);
    expect(bossPhase(20, 80)).toBe(3);
    expect(bossPhase(1, 80)).toBe(3);
  });
  it('aimVelocity lands on the target', () => {
    const dx = 120, dy = -20, g = 250, v = aimVelocity(dx, dy, 230, g);
    const t = dx / v.vx;
    const y = v.vy * t + 0.5 * g * t * t;
    expect(Math.abs(y - dy) < 0.001).toBeTrue();
  });
  it('aimVelocity works to the left too', () => {
    const v = aimVelocity(-150, 0, 170, 500);
    expect(v.vx < 0).toBeTrue();
    expect(v.vy < 0).toBeTrue();
  });
});

describe('Zombie Ross — objectives and timer', () => {
  it('starts by asking for wood', () => {
    expect(nextObjective(fresh(), {})).toContain('(0/3)');
  });
  it('walks through the crafting steps in order', () => {
    const st = fresh(); st.wood = 3;
    expect(nextObjective(st, {})).toContain('Wooden Pickaxe');
    st.pick = 1; st.wood = 2;
    expect(nextObjective(st, {})).toContain('Wooden Sword');
    st.sword = 1; st.wood = 0;
    expect(nextObjective(st, {})).toContain('stone (0/3)');
    st.pick = 2; st.sword = 2;
    expect(nextObjective(st, {})).toContain('iron');
    st.bow = true; st.coal = 1; st.wood = 1;
    expect(nextObjective(st, {})).toContain('Arrows');
    st.arrows = 8;
    expect(nextObjective(st, {})).toContain('FIREWALL');
    expect(nextObjective(st, { firewall: true })).toContain('Zombie Ross');
  });
  it('the arena and the win override everything', () => {
    expect(nextObjective(fresh(), { arena: true })).toBe('Defeat Zombie Ross!');
    expect(nextObjective(fresh(), { arena: true, bossDead: true })).toBe('You did it!');
  });
  it('formats the time as m:ss', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(65.9)).toBe('1:05');
    expect(formatTime(600)).toBe('10:00');
  });
});

describe('Zombie Ross — armour', () => {
  it('leather, stone and iron armour block 1, 2 and 3 damage', () => {
    expect(damageAfterArmour(6, 0)).toBe(6);
    expect(damageAfterArmour(6, 1)).toBe(5);
    expect(damageAfterArmour(6, 2)).toBe(4);
    expect(damageAfterArmour(6, 3)).toBe(3);
  });
  it('every hit still does at least 1 damage', () => {
    expect(damageAfterArmour(3, 3)).toBe(1);
    expect(damageAfterArmour(1, 2)).toBe(1);
  });
  it('armour recipes use leather, stone and iron', () => {
    let st = fresh(); st.leather = 4;
    st = craft(R('larmour'), st);
    expect(st.armour).toBe(1); expect(st.leather).toBe(0);
    st.stone = 6; st = craft(R('sarmour'), st);
    expect(st.armour).toBe(2);
    st.iron = 4; st = craft(R('iarmour'), st);
    expect(st.armour).toBe(3);
  });
  it('cannot craft weaker armour than you are wearing', () => {
    const st = fresh(); st.armour = 2; st.leather = 9; st.stone = 9;
    expect(canCraft(R('larmour'), st).reason).toBe('owned');
    expect(canCraft(R('sarmour'), st).reason).toBe('owned');
    st.iron = 4;
    expect(canCraft(R('iarmour'), st).ok).toBeTrue();
  });
});

describe('Zombie Ross — hunger, wheat and food', () => {
  it('hunger is 20 points (10 drumsticks), like Minecraft', () => {
    expect(HUNGER_MAX).toBe(20);
  });
  it('every 4 exhaustion uses saturation first, then a food point', () => {
    expect(exhaust(20, 2, 0, 3.9)).toEqual({ food: 20, sat: 2, ex: 3.9 });
    expect(exhaust(20, 2, 0, 4)).toEqual({ food: 20, sat: 1, ex: 0 });
    expect(exhaust(20, 0, 0, 4)).toEqual({ food: 19, sat: 0, ex: 0 });
    expect(exhaust(20, 1, 0, 8)).toEqual({ food: 19, sat: 0, ex: 0 });
  });
  it('food never goes below 0', () => {
    expect(exhaust(1, 0, 0, 40).food).toBe(0);
  });
  it('walking is free; 80 jumps cost 4 exhaustion, the same as Minecraft', () => {
    let s = { food: 20, sat: 0, ex: 0 };
    for (let i = 0; i < 80; i++) s = exhaust(s.food, s.sat, s.ex, EXHAUSTION.jump);
    expect(s.food).toBe(19);
  });
  it('healing: fast with a full bar and saturation, slow at 9 drumsticks, none below', () => {
    expect(regenInterval(20, 3)).toBe(0.5);
    expect(regenInterval(20, 0)).toBe(4);
    expect(regenInterval(18, 2)).toBe(4);
    expect(regenInterval(17, 5)).toBe(null);
  });
  it('bone + seeds craft into wheat, again and again', () => {
    let st = fresh(); st.bone = 2; st.seeds = 3;
    st = craft(R('wheat'), st); st = craft(R('wheat'), st);
    expect(st.wheat).toBe(2); expect(st.bone).toBe(0); expect(st.seeds).toBe(1);
    expect(craft(R('wheat'), st)).toBe(null);
  });
  it('wheat gives 3 drumsticks (6 points), capped at 20', () => {
    expect(eatFood('wheat', 12, 20, 10, 0)).toEqual({ hp: 12, food: 16, sat: 6 });
    expect(eatFood('wheat', 12, 20, 18, 0)).toEqual({ hp: 12, food: 20, sat: 6 });
  });
  it('beef gives 5 health and 1½ drumsticks; saturation never above food', () => {
    expect(eatFood('beef', 10, 20, 4, 0)).toEqual({ hp: 15, food: 7, sat: 1.8 });
    expect(eatFood('beef', 18, 20, 20, 19.5)).toEqual({ hp: 20, food: 20, sat: 20 });
  });
  it('E picks wheat when hungry, beef when hurt, nothing when full', () => {
    expect(chooseFood(20, 20, 10, 1, 1)).toBe('wheat');
    expect(chooseFood(10, 20, 20, 1, 1)).toBe('beef');
    expect(chooseFood(20, 20, 18, 0, 1)).toBe('wheat');
    expect(chooseFood(20, 20, 20, 3, 3)).toBe(null);
    expect(chooseFood(10, 20, 5, 0, 0)).toBe(null);
  });
  it('tall grass breaks instantly by hand and drops seeds', () => {
    expect(mineTime(11, 0) < 0.2).toBeTrue();
    expect(TILE_DEF[11].drop).toBe('seeds');
  });
});

describe('Zombie Ross — Levels 2 and 3', () => {
  it('the Sorceress has 30% more health than Ross, the Giant Husk 20% more than her', () => {
    expect(bossMaxHp(1)).toBe(80);
    expect(bossMaxHp(2)).toBe(104);
    expect(bossMaxHp(3)).toBe(125);
  });
  it('weakness takes 10% off Jamie\'s damage', () => {
    expect(weakenedDamage(6, true)).toBe(5.4);
    expect(weakenedDamage(4, true)).toBe(3.6);
    expect(weakenedDamage(6, false)).toBe(6);
  });
  it('Level 1 starts with nothing; Levels 2 and 3 come with a kit', () => {
    expect(starterState(1)).toEqual(fresh());
    const k2 = starterState(2), k3 = starterState(3);
    expect(k2.sword).toBe(3); expect(k2.bow).toBeTrue(); expect(k2.armour).toBe(2);
    expect(k3.pick).toBe(3); expect(k3.armour).toBe(3);
    expect(k3.beef >= 3).toBeTrue();
  });
  it('the new blocks: ice and sandstone need a pickaxe, fortress bricks never break', () => {
    expect(mineTime(14, 0)).toBe(Infinity);
    expect(mineTime(14, 1) < Infinity).toBeTrue();
    expect(mineTime(17, 1) < Infinity).toBeTrue();
    expect(TILE_DEF[17].drop).toBe('stone');
    expect(mineTime(15, 3)).toBe(Infinity);
    expect(mineTime(18, 3)).toBe(Infinity);
  });
  it('snow and sand are solid ground you can dig by hand', () => {
    expect(TILE_DEF[12].solid).toBeTrue(); expect(TILE_DEF[16].solid).toBeTrue();
    expect(mineTime(12, 0)).toBe(0.5); expect(mineTime(16, 0)).toBe(0.5);
  });
});

describe('Zombie Ross — diamond, gold, shields and trident', () => {
  it('diamond is a bit better than iron, gold is better than diamond', () => {
    expect(swordDamage(4)).toBe(7);
    expect(swordDamage(5)).toBe(8);
    expect(swordDamage(4) - swordDamage(3)).toBe(1);
    expect(mineTime(3, 5) < mineTime(3, 4)).toBeTrue();
    expect(mineTime(3, 4) < mineTime(3, 3)).toBeTrue();
    expect(damageAfterArmour(6, 4)).toBe(2);
    expect(damageAfterArmour(6, 5)).toBe(1);
  });
  it('diamond and gold ore need an iron pickaxe', () => {
    expect(mineTime(20, 2)).toBe(Infinity);
    expect(mineTime(21, 2)).toBe(Infinity);
    expect(mineTime(20, 3) < Infinity).toBeTrue();
    expect(TILE_DEF[20].drop).toBe('diamond');
    expect(TILE_DEF[21].drop).toBe('gold');
  });
  it('shields: wooden 20, stone 40, iron 60, emerald 100, and no diamond or gold shields', () => {
    let st = fresh(); st.wood = 20; st.stone = 10; st.iron = 5;
    st = craft(R('wshield'), st);
    expect(st.shield).toBe(1); expect(st.shieldHp).toBe(20);
    st = craft(R('ishield'), st);
    expect(st.shield).toBe(3); expect(st.shieldHp).toBe(60);
    expect(canCraft(R('sshield'), st).reason).toBe('owned');
    expect(RECIPES.filter(r => r.give.shield).length).toBe(4);
    expect(SHIELD_HP[4]).toBe(100);
  });
  it('a shield soaks damage until it breaks, then the rest gets through', () => {
    expect(shieldBlock(6, 20)).toEqual({ taken: 0, shieldHp: 14, broke: false });
    expect(shieldBlock(6, 6)).toEqual({ taken: 0, shieldHp: 0, broke: true });
    expect(shieldBlock(10, 4)).toEqual({ taken: 6, shieldHp: 0, broke: true });
  });
  it('a broken shield can be crafted again', () => {
    const st = fresh(); st.wood = 6;
    expect(canCraft(R('wshield'), st).ok).toBeTrue();
  });
  it('the trident costs 4 diamonds and 3 iron, and you only need one', () => {
    let st = fresh(); st.diamond = 4; st.iron = 3;
    st = craft(R('trident'), st);
    expect(st.trident).toBeTrue(); expect(st.diamond).toBe(0); expect(st.iron).toBe(0);
    st.diamond = 4; st.iron = 3;
    expect(canCraft(R('trident'), st).reason).toBe('owned');
    expect(TRIDENT_STAB).toBe(swordDamage(4));
  });
});

describe('Zombie Ross — Level 4: the Murky Swamp', () => {
  it('the Witch has double the Giant Husk\'s health', () => {
    expect(bossMaxHp(4)).toBe(bossMaxHp(3) * 2);
    expect(bossMaxHp(3)).toBe(125);
  });
  it('slimes split big → two medium → two small → gone', () => {
    expect(slimeSplit(3)).toEqual([2, 2]);
    expect(slimeSplit(2)).toEqual([1, 1]);
    expect(slimeSplit(1)).toEqual([]);
  });
  it('slime damage: big 5, medium 3, small 1', () => {
    expect(SLIME_SIZE[3].dmg).toBe(5); expect(SLIME_SIZE[2].dmg).toBe(3); expect(SLIME_SIZE[1].dmg).toBe(1);
    expect(SLIME_SIZE[3].w > SLIME_SIZE[2].w && SLIME_SIZE[2].w > SLIME_SIZE[1].w).toBeTrue();
  });
  it('poison takes half a heart a tick over 10 seconds, but never the last one', () => {
    expect(poisonTick(10)).toBe(9);
    expect(poisonTick(1)).toBe(1);
    expect(10 / POISON_EVERY).toBe(5);
  });
  it('without a shield, potions hit you: harming 5, the rest give their effect', () => {
    expect(potionOutcome('harming', false)).toEqual({ damage: 5, effect: null, shieldEffect: null, slimes: 0 });
    expect(potionOutcome('poison', false).effect).toBe('poison');
    expect(potionOutcome('slow', false).effect).toBe('slow');
    expect(potionOutcome('weak', false).effect).toBe('weak');
  });
  it('a raised shield stops every potion effect', () => {
    expect(potionOutcome('poison', true)).toEqual({ damage: 0, effect: null, shieldEffect: 'shieldPoison', slimes: 0 });
    expect(potionOutcome('weak', true)).toEqual({ damage: 0, effect: null, shieldEffect: 'shieldWeak', slimes: 0 });
    expect(potionOutcome('slow', true)).toEqual({ damage: 0, effect: null, shieldEffect: null, slimes: 0 });
    // harming still lands as a hit, which the shield then soaks
    expect(potionOutcome('harming', true).damage).toBe(5);
    expect(shieldBlock(5, 60)).toEqual({ taken: 0, shieldHp: 55, broke: false });
  });
  it('slime potions always make 2 small slimes, shield or not', () => {
    expect(potionOutcome('slime', false).slimes).toBe(2);
    expect(potionOutcome('slime', true).slimes).toBe(2);
  });
  it('a weakened shield lets 2 damage through every hit', () => {
    expect(shieldBlock(6, 60, true)).toEqual({ taken: 2, shieldHp: 56, broke: false });
    expect(shieldBlock(1, 60, true)).toEqual({ taken: 1, shieldHp: 60, broke: false });
    expect(shieldBlock(6, 60, false).taken).toBe(0);
  });
  it('the witch throws all five potions, and their chances add up to 1', () => {
    const total = WITCH_POTIONS.reduce((a, [, w]) => a + w, 0);
    expect(Math.abs(total - 1) < 1e-9).toBeTrue();
    const seen = new Set();
    for (let i = 0; i < 100; i++) seen.add(witchPotion(i / 100));
    expect(seen.size).toBe(5);
    expect(witchPotion(0.999999)).toBe('slime');
  });
  it('emerald ore needs an iron pickaxe; water can\'t be mined or stood on', () => {
    expect(mineTime(27, 2)).toBe(Infinity);
    expect(mineTime(27, 3) < Infinity).toBeTrue();
    expect(TILE_DEF[27].drop).toBe('emerald');
    expect(TILE_DEF[23].solid).toBe(false);
    expect(mineTime(23, 5)).toBe(Infinity);
    expect(mineTime(28, 5)).toBe(Infinity);
  });
  it('emerald gear is the best: sword 9, armour blocks 6, shield 100', () => {
    let st = fresh(); st.wood = 10; st.emerald = 20;
    st = craft(R('esword'), st); expect(st.sword).toBe(6); expect(swordDamage(st.sword)).toBe(9);
    st = craft(R('earmour'), st); expect(st.armour).toBe(6); expect(damageAfterArmour(5, 6)).toBe(1);
    st = craft(R('eshield'), st); expect(st.shield).toBe(4); expect(st.shieldHp).toBe(100);
    expect(st.emerald).toBe(20 - 2 - 4 - 3);
  });
  it('emerald arrows: 6 per craft, can be crafted again, and hit harder', () => {
    let st = fresh(); st.wood = 2; st.emerald = 2;
    st = craft(R('earrows'), st); st = craft(R('earrows'), st);
    expect(st.earrows).toBe(12); expect(st.emerald).toBe(0);
    expect(EMERALD_ARROW > 4).toBeTrue();
  });
  it('starting on Level 4 gives a strong kit with an iron pickaxe and a shield', () => {
    const st = starterState(4);
    expect(st.pick).toBe(3); expect(st.sword).toBe(4); expect(st.armour).toBe(4);
    expect(st.shield).toBe(3); expect(st.shieldHp).toBe(60); expect(st.emerald).toBe(0);
    expect(starterState(3).shield).toBe(0);
  });
});
