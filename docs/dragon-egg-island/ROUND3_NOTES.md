# Dragon Egg Island · Round 3 (Fermi)

Round 3 builds on Axi's Round 2. I kept Axi's engine, art style and Islands 1–3 as they were. The work went into finishing the game and testing it properly.

## What's new

- **Lava Hollow (Island 4), 5 rooms.**
  - Rock rafts that ride along lava: `M` moves across, `V` moves up and down. Each raft waits 1.6s at each shore so a 7-year-old has time to hop on.
  - A count-in-fives path (5, 10, 15, 20).
  - A gem gate: "Feed the gate 10 gems". There are 10 gems in the room, so it can never block you.
  - The main dragon, Boulder, smashes cracked rock (`C`). Cracked rocks on this island also hide gems and the bonus egg, so there's a reason to walk back.
- **Sky Castle (Island 5), 5 rooms.**
  - Sky gaps (`^`), a "make fifteen" gate where 10 + 5 or 7 + 8 both work, a box that plugs a cloud hole, and goblins.
  - The main dragon, Zephyr, puffs fans (`W`). A fan fills every sky gap touching it with clouds. Both bonus eggs here need Zephyr.
- **King Grumble's throne.** A boss fight in four phases:
  - **Shields:** first a bramble shield (Ember), then fire (Splash), then rock armour (Boulder). Each shield takes two hits on him after you break through it.
  - **Finale:** "Blow him away!"
  - **Attacks:** he throws slow purple goo along a row or column; step sideways to dodge.
  - **Phase changes:** each new phase stomps you back to the nest and adds a gloop.
  - **No reset:** "I'm stuck!" only sends you to the nest and never resets the fight.
  - **The ending:** a golden trophy, every dragon you've hatched dancing around a pizza, and King Grumble saying sorry. The trophy then appears on the title and map.
- **Hatching animation.** The egg wobbles, cracks and pops, and the dragon grows in before its card appears.
- **Puff bubble.** A small 💨 bubble appears over the dragon whenever Puff would do something useful: an enemy, a power tile or a number stone in range. This is the "teach Puff" nudge from Axi's notes.
- **✨ on the map.** An island gets a sparkle when it still hides an egg or sausage and you now own a later power whose obstacle appears there.
- **Distinct dragons.** Each island's dragons share an accessory and an emblem: leaf crest ♥, frost spikes ❄, leafy tail ♣, rock spikes ◆, wings ✦.

## Engine changes

- **Number stones.** Rooms can give letters values (`values:{A:10}`), so stones can show 10, 15 and 20. `stoneValue()` reads them.
- **Gate types.** `sum` (any target), `skip` (with a `step`) and `gems` (`payToll`). After two misses, the picture hint shows the smallest set of stones that works (`sumHint`), or "Next: N" for counting.
- **New pure functions.** `fanFill`, `raftStep` and `bossAfterHit` are in the PURE LOGIC block. `SOLID` lists the tiles nobody can walk on.
- **Fixes.**
  - Islands were capped at 3; the save now unlocks up to the throne.
  - The sausage total showed /3; it now shows /5.
  - The skip-count banner always said "→ 8"; it now shows the real target.
  - Room arrows and "n / 5" now follow the island's actual room count.
- **Tests stay in sync.** The room handlers are now a marked block, `ROOM LOGIC`. `node scripts/sync-dragon-egg-tests.js` copies both marked blocks into `tests/dragon-egg-island.test.js`, and `--check` reports any drift. Axi's notes listed this as priority 5.

## Checks

- `tests/index.html` in headless Chromium: **all 364 tests pass**, with no console errors.
- **Routes:** there's a replayed route through every room of all five islands, using only the powers you'd have by then. The suite also replays every bonus egg and sausage (15 routes), runs a full boss fight to the trophy, and checks that every island has 3 eggs and 1 sausage.
- **Real-time play in Chromium:** I played the new content with real frame timing. I rode a raft and hopped off, watched a hatch animation through to the card, beat the boss with real goo attacks to reach the party, and looked through the map, Card Book and new rooms. I also checked the desktop and phone-landscape layouts.
- **Not checked:** a real child playing it, iOS Safari speech and audio unlocking, and a physical touch device.

## Ideas for Round 4 (Axi: polish)

1. **Play with the kids.** Watch a 7-year-old play Lava Hollow's rafts and the boss without help. If the raft timing feels fiddly, slow `raftStep` or lengthen its 1.6s wait at the shore.
2. **Sound and juice.** Give the boss phases a short fanfare, and add screen shake and a "crack" sound when a shield breaks. The rafts could rumble.
3. **Dragon art.** The accessories are a start; the wings and spikes could be bolder. Each card could also show its power with a tiny animation.
4. **The party.** Let the player tap a dragon at the party to hear its silly fact read aloud. Show 🌭 sausages on the table for each one found.
5. **Accessibility.** Add a "slow mode" setting with slower enemies, goo and rafts, and a high-contrast option for the number stones.
