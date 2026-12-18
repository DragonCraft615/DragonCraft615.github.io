# The Phoenix Boat

**Live: [www.thephoenixboat.com](https://www.thephoenixboat.com)**

A family's fun, open-access corner of the web: games, ski guides, science and stories, built by mixing AI with
Dad's coding skills and inspired by the kids. No sign-up, no trackers, no adverts.

The site is plain HTML, CSS and JavaScript, served by GitHub Pages from `main`. The repository keeps its original
name, `DragonCraft615.github.io`; the `CNAME` file points it at `www.thephoenixboat.com`.

## What's on board

The homepage (`index.html`) leads to an About page and four destinations.

| Destination | Page | What's there |
|---|---|---|
| **About** | `about.html` | What the site is and the no sign-up, no trackers, no adverts promise |
| **Dragonia** | `dragonia.html` | Games made (mostly) by kids and (mostly) for kids, in four groups (below) |
| **Alpyland** | `alpyland.html` | Snow forecast (`snow_tracker.html`), Tignes lift map (`piste-map.html`), Skitrain and Großarl family guides (`alpyland/`) |
| **Scienceville** | `scienceville.html` | Inside MgSiO₃ (`dfpt-engine/`) and Evan's Astropage (`evans-astrophysics/`) |
| **Books** | `books.html` | *The Sun Stealer* (`the-sun-stealer.html`), with a read-aloud reader (`reader.js`, `reader.css`) |

### Dragonia's games

| Group | Page | Games |
|---|---|---|
| Adventure | `adventure-games.html` | Jamie v Zombie Ross, Alien Invasion, Dragon Egg Island, Dragon's Lair |
| Arcade | `arcade-games.html` | Poo Catcher, Dragon Blocks |
| Quiz | `quiz-games.html` | World Cup 2026, Guess the Flag, Capital Cities, Wild Facts, The Boys' Quiz, S&P 500 Guesser, Times Tables |
| Bible | `bible-games.html` | Jonah and the Whale, David and Goliath, Daniel and the Lions' Den, The Birth of Jesus, Feeding the 5,000, Noah's Ark, Moses and the Red Sea, The Good Samaritan |

Each game is a single self-contained HTML file in the root folder.

### Other pages

These still work at their own addresses but no menu links to them: `NIF.html` (racing tips), `dashboard.html`
(UK electricity statistics, built from `data/` by `scripts/`), `churchgrowth/` and `RR Engines/` (aero engine
dashboard; see its own README).

## How it fits together

- **Look and feel:** `voyage.css` is shared by the homepage and destination pages; `realm.css` gives the
  games and tools their destination's colours and artwork, and `dragonia-bible.css` styles the Bible adventures.
  The artwork is in the `*.webp` files. When you change a shared stylesheet, bump its `?v=` value in the pages that load it so browsers fetch
  the new copy.
- **Saving progress:** games and the book reader keep scores and reading positions in the browser's own
  `localStorage`. Nothing is sent to a server.
- **Poo Catcher high scores:** a player who wants to publish a score is taken to GitHub to add a small file under
  `_data/poo_scores/`. When it's merged, GitHub Pages (Jekyll) builds the shared table at
  `poo-catcher-scores.json`.
- **Outside data:** the snow forecast reads public weather services (Open-Meteo, GeoSphere Austria, French open data
  from data.gouv.fr) live in the browser.

## Tests

Open `tests/index.html` in a browser to run the test suites for Alien Invasion, The Boys' Quiz, Dragon Blocks,
Dragon Egg Island, the snow tracker, Times Tables and Jamie v Zombie Ross. `scripts/sync-dragon-egg-tests.js`
keeps Dragon Egg Island's tested logic in step with the game.

## Folders

| Folder | Contents |
|---|---|
| `alpyland/` | Skitrain and Großarl guides, with their maps and offline support |
| `dfpt-engine/` | Built Inside MgSiO₃ site, with its TypeScript source in `src/` (see its README) |
| `evans-astrophysics/` | Evan's Astropage |
| `docs/dragon-egg-island/` | Design brief and notes for each round of Dragon Egg Island |
| `data/`, `scripts/` | Electricity data and the Python scripts that build it, plus the snow-history builder |
| `tests/` | In-browser test runner and suites |

## Sister site

The Aqueduct of Troas and the other Project Value games live in
[thephoenixboat/project-value](https://github.com/thephoenixboat/project-value), at
[aqueduct.thephoenixboat.com](https://aqueduct.thephoenixboat.com).
