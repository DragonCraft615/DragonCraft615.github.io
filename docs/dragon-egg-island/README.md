# 🥚 Dragon Egg Island: Round 1 design brief (Fermi)

**Round 1 (Fermi/Claude):** idea and scaffold, this folder. **Round 2 (Axi/ChatGPT):** first build from `AXI_PROMPT.md`.
**Round 3 (Fermi):** rebuild and improve. **Round 4 (Axi):** polish.

## Who it's for

The middle child, aged 7 (UK Year 2/3). From the repo:

- **What they like:** Minecraft-style crafting and bosses (*Jamie vs Zombie Ross* has grown to 4 levels, mostly from the kids' own ideas). Pokémon cards (they come up in *The Boy's Quiz*). Pizza endings, golden trophies and silly humour (*Poo Catcher*; "may the luckiest sausage win", aged 7). Dragons, because the whole site is Dragonia.
- **What's already on the site:** a reflex arcade game (Poo Catcher), a hard crafting and survival game (Zombie Ross), a maze, a block stacker and quizzes. Nothing on the site yet combines **exploring, collecting and solving puzzles** at a 7-year-old's level.
- **Right difficulty for 7:** one action button. Hardly any reading. Short levels. You can't lose progress. Every screen has something easy to get and something harder to aim for. A little Year 2/3 maths, used as the key to a door and never as a test.

## The pitch

> The Grumble Goblins have stolen the Dragon Queen's eggs and hidden them across five islands.
> You're a baby dragon. Find the eggs, hatch them, and every dragon you hatch gives you a new power
> to reach the next island. Collect all 15 dragon cards, find the secret Golden Sausage on every
> island, then chase King Grumble out of his castle.

It's a top-down tile adventure. The structure is a small Metroidvania: each island's main dragon gives a power that opens the next island. The game looks and feels like the rest of Dragonia, but it's an original game with its own world.

| Island | New idea | Main dragon gives you | Maths flavour |
|---|---|---|---|
| 1 Meadow | Walk, puff, push blocks | 🔥 **Ember**: burn brambles | Count to 10 |
| 2 Frosty Peaks | Slippery ice, melt ice walls | 💧 **Splash**: put out fire, fill holes | Number bonds to 10 |
| 3 Jungle | Vines, hidden paths | 🌱 **Sprout**: grow vine bridges | Count in 2s |
| 4 Lava Hollow | Timing, moving platforms | 🪨 **Boulder**: smash cracked rock | 5s and 10s |
| 5 Sky Castle | Uses every power | 🌪️ **Zephyr**: blow fans, glide gaps | Mixed |
| Finale | King Grumble boss | 👑 Golden trophy + pizza party | — |

The full spec, with mechanics, difficulty rules, tech constraints and acceptance checks, is in **[AXI_PROMPT.md](AXI_PROMPT.md)**. Paste it to Axi as it is.

## Why this shape

- **Powers that open new areas** give a 7-year-old the "I can get there now!" moment without needing fast reflexes.
- **Cards and Golden Sausages** give three levels of challenge without settings: finishing an island is easy, getting all three eggs takes some thinking, and the sausage is a real secret. The older brother can play for 100%.
- **Maths gates** use what Year 2/3 is learning now (bonds to 10, counting in 2s, 5s and 10s). They give picture hints after a miss, so they never block progress.
- **Data-driven ASCII levels** let Rounds 3 and 4, or the kids with a parent, add islands or ideas the way Jamie's ideas went into Zombie Ross.
