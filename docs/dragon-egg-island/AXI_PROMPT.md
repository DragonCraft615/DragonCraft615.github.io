# Prompt for Axi (ChatGPT): Dragon Egg Island, Round 2 build

> Paste everything below the line into ChatGPT. It doesn't need anything else, but if Axi can browse,
> point it at https://github.com/DragonCraft615/DragonCraft615.github.io so it can match the house style.

---

You're building a new browser game for **Dragonia** (https://github.com/DragonCraft615/DragonCraft615.github.io). It's a family GitHub Pages site of hand-made, single-file HTML games. This is Round 2 of a four-round collaboration: Claude wrote this design (Round 1), you build it (Round 2), Claude rebuilds and improves it (Round 3), then you polish it (Round 4). Build it so the next person can extend it easily.

## 1. Who it's for (read this first; it drives every decision)

A **7-year-old** (UK Year 2/3) who loves Minecraft-style bosses, collecting Pokémon-style cards, pizza endings and silly jokes. Their 9-year-old brother will play too, and he'll go for 100%.

Difficulty rules (must-follow):
- **One action button.** Move, plus one button: **Puff**. Puff is context-sensitive: it attacks, burns, sprays and so on. There are no other combat or ability buttons.
- **Almost no reading.** Instructions are an icon plus at most 6 short words ("Push the block!"). Every story or hint text has a 🔊 button that reads it aloud with `speechSynthesis`, where available.
- **You can't lose progress.** No game over. Losing all hearts means "Oops! Back to the nest!": you reappear at the room's last nest checkpoint with full hearts, and you keep everything you've collected.
- **Short.** Each island takes 3–8 minutes for a 7-year-old. Rooms are one screen each, so there's no scrolling camera.
- **Easy to finish, hard to 100%.** Finishing an island = 1 egg (the main dragon). Getting all 3 eggs needs some thinking. The **Golden Sausage** on each island is a real secret: a hidden path, or a bramble wall that looks like scenery.
- **No time pressure.** No countdowns, and no reflex sections that can't be retried at once.
- **Maths is a key, not a test.** Maths gates use Year 2/3 content. A wrong answer does no damage: the gate wobbles, plays a friendly "hmm!", and after 2 misses shows a picture hint (dots, ten-frames, groups).

## 2. The game

**Story (3 short read-aloud panels):** "The Grumble Goblins stole the Dragon Queen's eggs! 🥚" → "They hid them on five islands." → "You're a baby dragon. Bring them home!"

**Core loop:** choose an island on the hub map, explore its 4–6 rooms, solve small puzzles, find 3 eggs, hatch them (card reveal), and the main dragon's power opens the next island.

**Hatched dragons follow you** in a little line, up to 3 visible. That's pure cuteness; they do nothing.

### Islands

| # | Island | New mechanic it teaches | Main dragon and power | Maths gate content |
|---|---|---|---|---|
| 1 | Meadow | Walk, Puff stuns enemies, push blocks into holes | 🔥 **Ember**: Puff burns **brambles** | Count up to 10 (light stones to match a number) |
| 2 | Frosty Peaks | Slippery ice floor (you slide until you hit something); Ember melts **ice walls** | 💧 **Splash**: Puff puts out **fire tiles** | Number bonds to 10 |
| 3 | Jungle | Hidden paths behind leaves, vines | 🌱 **Sprout**: Puff grows a **vine bridge** over a chasm (2–3 tiles) | Count in 2s |
| 4 | Lava Hollow | Moving platforms (slow, generous), fire tiles | 🪨 **Boulder**: Puff smashes **cracked rock** | 5s and 10s |
| 5 | Sky Castle | Uses every power | 🌪️ **Zephyr**: Puff spins **fans** that open wind gaps | Mixed |
| ★ | King Grumble's throne | Boss | 👑 Golden trophy, then a pizza party | — |

**Smart Puff:** once you have several powers, Puff uses whichever power fits the tile you're facing (bramble → fire, fire → water, chasm edge → vines, cracked rock → smash, fan → wind). Against enemies, any Puff works. Nothing to switch, so there's nothing for a 7-year-old to get wrong.

### The 15 dragon cards (3 per island; the main dragon is first)

1. Meadow: **Ember**, **Pip** (sneezes bubbles), **Clover** (lucky, obviously)
2. Frosty: **Splash**, **Snowpuff**, **Icicle**
3. Jungle: **Sprout**, **Mango**, **Snapvine**
4. Lava: **Boulder**, **Cinder**, **Pebble**
5. Sky: **Zephyr**, **Nimbus**, **Sparky**

Each card has a drawn portrait (canvas, no images), a type colour, and three silly 1–5 star stats: **Speed**, **Snore Volume** and **Sausage Appetite**. It also has a one-line fact ("Pip once sneezed a bubble so big a goblin lived in it for a week."). There's a **Card Book** screen showing all 15 slots, with silhouettes for ones you haven't found.

### Enemies (all slow and readable)

- **Gloop** (slime): wanders randomly. 1 Puff defeats it.
- **Grumble Goblin**: walks back and forth on a fixed patrol. When you're within 3 tiles it chases, but slower than you. 2 Puffs defeat it.
- **Snowball goblin** (island 2+): throws a slow, visible snowball in a straight line every 3s.
- Touching an enemy or projectile costs **1 heart**, knocks you back, and makes you blink invulnerable for 1.5s. Defeated enemies drop a heart 30% of the time.
- **Hearts:** you start with 3, get +1 max per main dragon hatched, and refill to full at every nest.

### Puzzle types (use these; mix and match)

1. **Push block → hole:** push a block into a hole to make floor. Every room has a **swirl stone** that resets the room's blocks, and the pause menu has **"I'm stuck!"** (Zombie Ross does the same thing). That way a block wedged in a corner is never a soft-lock.
2. **Power gates:** brambles, ice walls, fire, chasms, cracked rock and fans that need a dragon power. The earlier islands should show you glimpses of later-power obstacles, so the 7-year-old thinks "I'll come back for that!" Some bonus eggs and sausages need a later power, which is what makes going back to old islands worth it.
3. **Number gates:**
   - *Sum gate:* the gate shows a target (e.g. **10**, with a ten-frame picture). Nearby number stones (1–9) light up when you Puff them. When the lit stones add up to the target, it opens. Lit stones can be Puffed off again.
   - *Skip-count path:* stepping stones labelled with numbers (2, 4, ?, 8...). Step on the right next number; a wrong stone wobbles and slides you back to the start of the path. No damage.
   - *Gem gate:* "Pay 15 gems". Gems are shown in groups of 5 and 10, so counting them is part of the fun.
4. **Ice sliding (island 2+):** classic slide-until-you-hit puzzles, kept small (at most 6×6). The swirl stone resets them.

### Boss (stretch goal, see §5)

King Grumble has 3 phases, each needing a different power: burn his bramble shield, put out his fire moat, smash his rock armour. Between hits he throws big, slow, well-signposted attacks. When he's beaten: the golden trophy, all 15 dragons dancing, and a pizza party ending.

## 3. Level format (data-driven; important for Rounds 3 and 4)

Rooms are **16 × 10 tiles**. Islands are a small grid of rooms, and you walk off an edge to go to the next room (screen flip). Author them as ASCII arrays in one `ISLANDS` data object so new rooms are easy to add:

```
Legend
#  wall / tree / rock (solid)      .  floor               N  nest (checkpoint + full hearts)
K  push block                      O  hole (block fills it)  R  swirl stone (reset room)
B  bramble (Ember)                 I  ice wall (Ember)    _  slippery ice floor
F  fire tile (Splash)              :  chasm (Sprout bridge across)  C  cracked rock (Boulder)
W  fan (Zephyr) / wind gap         ~  water (solid)       %  leafy wall that you can walk through (secret)
E  egg (main)    e  egg (bonus)    S  Golden Sausage      G  gem     H  heart
g  goblin        s  gloop          b  snowball goblin
1–9 number stone   =  number gate (its target is set in the room's data)
```

An illustrative room (don't copy it as a real level; design and **check every room can be solved**):

```
################
#N....#........#
#.....#........#
#..G..#..K..O..#
#.....=....OOO..
#..s..#.........
#.....#......BB#
#R....#......BE#
#.....#........#
################
```

Each room's data: `{ map: [...], gates: { '=': { type:'sum', target:10 } }, hint: 'Make 10!' }`.

## 4. Tech constraints (match the house style)

- **One file:** `dragon_egg_island.html` at the repo root. Vanilla JS + `<canvas>`. **No libraries, no CDN, no image or audio files, no network calls.** Draw everything in code (chunky pixel-art style is perfect). Use WebAudio for sound effects, and add a mute toggle.
- **Theme:** menus use the Dragonia palette: `--bg:#0a0a14; --surface:#0f0f1e; --gold:#f5a623; --text:#f0ede6`, plus the gold→orange→red gradient title. The game world itself can be bright and colourful.
- **A "← Adventure Games" link** on the title screen goes to `adventure-games.html`.
- **Controls:** arrows/WASD + Space/Enter = Puff; P/Esc = pause. On touch: an on-screen D-pad (left) and a big Puff button (right), at least 64px, shown automatically on touch devices. The canvas scales to fit both phone landscape and desktop. Pause when the tab is hidden.
- **Save:** `localStorage` key `dragonEggIsland.v1` holds `{ version, eggs:{id:true}, sausages:{island:true}, gems, unlocked, settings:{muted} }`. It loads automatically and survives refresh. The settings have a "Start again" with a confirm step.
- **Testable logic:** put the pure rules between `// ===== PURE LOGIC (copied verbatim into tests/dragon-egg-island.test.js) =====` and `// ===== END PURE LOGIC =====`, the same pattern as `zombie_ross.html`. At least:
  `puffEffect(tile, powers)`, `canPush(room, x, y, dx, dy)`, `sumGateOpen(litValues, target)`, `nextSkipCount(seq)`, `slideOnIce(room, x, y, dx, dy)`, `takeHit(state)`, `islandUnlocked(save, n)`, `islandStars(save, n)`, `migrateSave(raw)`.
- **Tests:** `tests/dragon-egg-island.test.js` uses the repo's micro runner (`tests/runner.js`: `describe/it/expect` with `toBe`, `toEqual`, `toBeTrue`, `toBeFalse`...). Register it in `tests/index.html`. Include a **solvability test** that, for every authored room, checks you can reach the exits/eggs with the powers you could have by then (a BFS that treats blocks and holes simply is fine).
- **Site wiring:** add a card to `adventure-games.html` (🥚 Dragon Egg Island, "Find the stolen dragon eggs and hatch 15 dragons.", meta "5 islands · No game over"). Update the Adventure count on `index.html` (currently "4 adventure games").
- **No copyrighted characters, names or art:** no Pokémon, Minecraft, Zelda and so on. The look and feel can be similar, but everything must be our own.

## 5. Scope for this round

**Must have (Round 2):**
- Title → story panels → hub map → islands → card reveal → card book, with save/load working.
- **Islands 1–3 fully playable**: each has 4–6 rooms, 3 eggs, 1 Golden Sausage, at least 1 number gate, at least 1 push-block puzzle, nests, enemies, and its main dragon's power.
- Islands 4–5 and the boss appear on the hub map as locked "Coming soon!" islands, with their data stubs in `ISLANDS`.
- Keyboard and touch both work. Sound with mute. Read-aloud buttons. Tests pass when you open `tests/index.html`.

**Stretch (only if Must is solid):** islands 4–5 and the King Grumble boss.

**Handoff:** write `docs/dragon-egg-island/ROUND2_NOTES.md`. List what you built, any deviations from this spec and why, known bugs or rough edges, and your top 5 ideas for Round 3. Be honest; Claude will read it before rebuilding.

**Delivery:** if you can push to GitHub, use branch `dragon-egg-island-r2` and open a PR. If not, output every new or changed file in full.

## 6. Acceptance checks (go through these before you hand off)

- [ ] A 7-year-old can start Island 1 and work out what to do with **no adult reading to them**.
- [ ] Island 1's main egg takes about 3–5 minutes; getting all 3 eggs on Island 3 needs some head-scratching but no reflexes.
- [ ] Losing all hearts never loses progress; "I'm stuck!" and the swirl stones fix every push-block or ice room.
- [ ] Every room is solvable (the solvability test passes).
- [ ] At least one bonus egg or sausage on Islands 1–2 needs a power from a later island (a reason to go back).
- [ ] Two wrong answers at a number gate always show a picture hint.
- [ ] It works on a phone in landscape with touch, and on a laptop with a keyboard.
- [ ] Refreshing the page keeps all progress.
- [ ] No console errors; there are no external requests at all.
