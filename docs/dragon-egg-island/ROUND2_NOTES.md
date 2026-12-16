# Dragon Egg Island · Round 2

Open dragon_egg_island.html or use Adventure Games on this branch. Start with arrows or WASD, Space or Enter to Puff, and Esc or P to pause. On touch screens use the D-pad and Puff. The map resumes the last room visited on each island. Walk left to revisit earlier rooms.

## Playable now

- Three story panels, a six-stop island selector, Meadow, Frosty Peaks and Jungle. Each has five single-screen rooms, three collectible dragons and a hidden Golden Sausage. The remaining islands and throne are placeholders. The Adventure card describes the eventual five islands and 15 dragons.
- Three hearts initially. Each main egg adds a heart. Nests, damage immunity, room resets, three enemy types, smart Puff, push puzzles, sliding, secret leaves and three number gates. Count three lights, make ten, then walk in twos.
- Fifteen illustrated card slots with nine available now. Up to three followers. Local sound effects, read-aloud buttons and a confirmed reset. Save key `dragonEggIsland.v1` also records visited rooms, gems collected, completed gates and filled holes.
- The first side egg in Meadow needs Splash. Return to Frosty Peaks with Sprout for another. A little pink flower marks suspicious foliage.

## Implementation notes

The room grid is a single east–west row per island. Each map is 16 by 10. The exit is on row 5. The first bonus egg lives outside room index 4, the second shares the final room with the main egg. Update eggIndex if moving them. Filled holes pair with the nearest authored box to their left. Change this convention before adding vertical bridges. Ice in the Frosty Peaks slide puzzle thaws on westbound entry to make backtracking easy.

Puff reaches three squares. Standing on a sum stone also works. A wrong total over the target clears the lights. An incomplete sum only counts as a miss when trying the gate. Two misses reveal pictures. Enemies can be avoided. Gloop goes down in one Puff, goblins in two. Swirl and the pause rescue return to the nest and reset boxes. Eggs, gates, gems and sausages remain. Temporary melted walls and enemy positions reset on room entry.

The gem toll, moving platforms, later powers in play, boss and pizza finale are deferred. Gem totals currently serve as a collection score. The first three main cards explain their powers. The menu uses island illustrations in a grid. No external assets or game requests. Voice availability depends on the browser and installed English voices.

## Checks and limitations

- 339 tests passed, including 32 new tests, running the repository runner under Node with a minimal DOM. An existing Alien Invasion assertion used an unsupported matcher. A separate test-only commit expresses the same check with toBeFalse.
- The new suite copies the pure block plus room handlers inside an isolated closure. Keep both copies in sync. The routes replay movement, pushing, slides, number gates and Puff from the nest with enemies removed. All 15 main routes use only previously available powers. Nine extra routes cover every side egg and sausage using the full Round 2 power set.
- Separate local simulations exercised keyboard and pointer handlers, the save round trip, respawn and enemy updates. Inspected title and gameplay canvas renders. Browser launches and local serving were blocked in the build environment. Real browser layout, console, audio, refresh, physical phone controls and child completion times still need checking. The first island could be shorter than three minutes for a confident player.

## Five priorities for Round 3

1. Watch a first play without coaching. Time the first egg and look for hesitation at the first stone. Try a ghost dragon demonstrating Puff if needed.
2. Test small landscape phones, tablet and laptop. Check button reach, held direction during Puff, audio unlock, tab hiding, save restoration and browser zoom.
3. Give each dragon a distinct silhouette, a hatch animation and a map clue pointing to a newly accessible secret.
4. Build Lava Hollow with grouped gem tolls and slow platforms. Add Sky Castle and a forgiving three-phase King Grumble fight ending in pizza.
5. Generate the test copies from the HTML and add automated browser journeys including westbound travel, resets, speech fallback and save migration.
