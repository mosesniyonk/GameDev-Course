# 05 - Market Research: What Sells on the Web (Dec 2026)

Use this when you are choosing what to build *after* the course. It is meant for publishing on web portals (CrazyGames, Poki, Y8, GameDistribution). Each figure is linked to its source; re-check them before you make big decisions, because portal terms change.

> **Bias warning:** much of the data comes from the platforms themselves (CrazyGames, Poki) or from vendors with something to sell. Trust the direction of a finding more than the exact number.

## TL;DR

1. **On the web, 2D is the default, not a niche.** Small downloads win: "for every extra megabyte... you lose a couple percent of players" ([Poki][poki-build]). Canvas 2D or a light framework fits that perfectly.
2. **Pick the genre by retention and earnings, not by what's fun to build.** On CrazyGames, puzzle games earn the most, idle games retain best, and hypercasual games get the most traffic.
3. **2D is a trap on Steam when it's the wrong 2D.** 2D platformers have very low hit rates. Pixel-art strategy, RPG, roguelite and deckbuilder games do far better.
4. **Earnings are top-heavy everywhere.** The median game earns close to nothing. Ship many small games, measure them, and keep updating the winners.

## 1. The web portal market

| Fact | Number | Source |
|---|---|---|
| Poki monthly players | 100M+ (10M in 2020) | [Poki State of Web Gaming 2026][poki-report] |
| CrazyGames monthly users | ~35-50M | [CrazyGames recap][cg-recap] / [tech-insider][cg-compare] |
| Web gamers who play several times a day | 37% (86% play at least a few times a week) | [Poki report][poki-report] |
| Typical session | 11-20 min, 2-3 games per session; 90% multitask | [Poki report][poki-report] |
| Quit a mobile game because it loaded too slowly | 46% (28% because the download was too big) | [Poki report][poki-report] |
| Bought or downloaded a game after trying it on the web | 62% | [Poki report][poki-report] |
| Players on WebGPU-capable devices (Poki) | ~68% (June 2026) | [Poki dev guide][poki-build] |

**Player behaviour:** "Web players behave more like TikTok viewers than Steam users." The first seconds have to be fun, text tutorials fail, and Poki requires games to work in portrait mode ([Poki][poki-build]).

## 2. Genres on CrazyGames (official benchmarks for top games)

| Genre | Avg playtime | Day-1 retention | Notes | Source |
|---|---|---|---|---|
| Puzzle | **21 min** | 6.2% | **Largest category in the top 100 by earnings**; 8.9 ad impressions per play | [CG puzzle][cg-puzzle] |
| Clicker / idle | 15 min | **6.6%** | ~5.5 impressions per play, half of them rewarded | [CG clicker][cg-clicker] |
| Hypercasual | 8.6 min | 6.0% | #1 genre by playtime for 79% of the year (US) | [CG hypercasual][cg-hc], [PocketGamer][pgbiz] |
| .io | 9 min | 5.7% | Needs servers or bots | [CG hypercasual][cg-hc] |

Hypercasual and puzzle together make up more than 99% of US playtime on CrazyGames ([PocketGamer.biz][pgbiz]). Puzzle peaks in the mornings.

## 3. How the money works

- **Model:** a share of ad revenue through the portal SDK, measured as **revenue per 1000 plays**. Rewarded ads have the highest eCPM and banners the lowest. Midgame ads are capped at 1 every 3 minutes. ([CG ad guide][cg-ads])
- **Revenue = playtime × retention × player geography.** Forcing ads lowers retention and therefore revenue ([CG ad guide][cg-ads]).
- **CrazyGames:** the split isn't published; €100 minimum payout; Basic Launch (no ads) → Full Launch if the metrics are good; IAP is invite-only via Xsolla ([CG requirements][cg-req], [Cinevva guide][cinevva]).
- **Y8:** 50/50 split (AdSense for Platforms or manual), non-exclusive ([Y8 revshare][y8-rev], [Y8 upload][y8-up]).
- **Comparing portals:** [Playgama: Poki vs CrazyGames vs GameDistribution][playgama].
- **CrazyGames technical limits:** initial download ≤ 50MB, total ≤ 250MB, ≤ 1500 files, SDK, mute button, PEGI 12, works with AdBlock, lands directly in gameplay ([CG requirements][cg-req]).

## 4. 2D trends (web and Steam)

**On the web**, no portal publishes a 2D vs 3D split. But the constraints favour 2D: small builds, fast loads, portrait mode and mid-range phones ([Poki][poki-build], [VIVERSE][viverse]). Canvas 2D is enough for most 2D games, and WebGL is for effects or 3D ([pixelartnerds][pan]). Poki and CrazyGames *do* promote 3D collections, so 3D is not dead on the web. It just costs more to build and to download.

**On Steam** (useful if you ever go premium):
- Indie games were ~25% of Steam revenue in 2025 ([Notebookcheck / Alinea][nbc]). 20,282 games launched in 2025 and only 608 reached 1,000 reviews ([GamesRadar][gr]).
- **Roguelikes:** ~$400M on Steam in 2025 (+80% vs 2024), approaching $500M by May 2026 ([Tech4Gamers / Alinea][rogue]). Release volume is also huge (~1,600 a year), and the top games take most of the money ([recognizing patterns][cull]).
- **Pixel art:** 5% of 6,422 pixel-art games (2023-25) reached 500+ reviews, with a median revenue of ~$349k for those. The best tags were Turn-Based Strategy, RPG, Roguelite, Deckbuilding and "Difficult". Fantasy and Cute did well; Sci-fi and Horror did worse ([OP Game Marketing][pixel]).
- **2D platformers: avoid them as a business bet.** 0.18% hit rate in 2025 ([How To Market A Game][htmag]). Only 3.1% of Steam's $1M+ games are 2D platformers ([WN Hub][wnhub]).
- **Best 2025 hit rates by genre:** Open World Survival Craft 20.8%, Farming 8.3%, Roguelike Deckbuilder 5.1%, Puzzle 0.34% (on Steam!) ([HTMAG][htmag]). Puzzle works on the web but not on Steam.
- Retro / AA style is a strength right now ([Relish Games][relish-retro], [Relish trends][relish-trends]). Indie share of new releases is rising ([PC Gamer][pcg], [PocketGamer: indie 2026][pg-indie]).

## 5. Retention (idle games specifically)

- Idle players' stickiness is 18%, against 10.5% for other hypercasual games. The top 25% of idle games hit up to 42% D1 on mobile ([GameAnalytics][ga]). This is older mobile data, but the direction holds on the web (see section 2).
- A "good" D7 varies by genre, from 15% to 40% ([Playio][playio]).
- Design levers: offline earnings + a "Welcome Back" rewarded 2x, prestige layers, and daily rewards ([Adjust: idle][adjust-idle], [GameAnalytics: idle][ga-idle]).

## 6. Engines and tools for 2D web games

| Tool | Use it when | Link |
|---|---|---|
| Plain Canvas (this course) | Smallest builds; puzzle, idle, arcade | [MDN Canvas][mdn-canvas] |
| Phaser | You want a 2D framework (physics, scenes, tweens) with no export step | [phaser.io][phaser] |
| Godot 4 | You want an editor; exports to WASM + WebGL2. C# can't target the web yet. Watch the build size. | [Godot web export][godot-web] |
| Engine comparison | Choosing between them | [Cinevva comparison][cinevva-eng], [Playgama 2D engines][playgama-eng] |
| Analytics | Find out where players quit | [ByteBrew][bytebrew] (recommended by CrazyGames), [GameAnalytics][ga-home] |

## 7. Official portal docs (keep these open while building)

- CrazyGames: [developer docs][cg-docs] · [requirements][cg-req] · [ad guide][cg-ads] · [puzzle][cg-puzzle] · [clicker][cg-clicker] · [hypercasual/io][cg-hc] · [word][cg-word]
- Poki: [building web games in 2026][poki-build] · [State of Web Gaming 2026][poki-report]
- Y8: [upload][y8-up] · [revenue share][y8-rev] · [SDK guide (dev.to)][y8-sdk]
- Marketing: [How To Market A Game][htmag-home]

## How to use this in the course

- **Portfolio capstone:** besides itch.io, ship one game to CrazyGames Basic Launch and record its playtime and D1 numbers in your post-mortem.
- **Picking your next project from [03-project-ideas.md](03-project-ideas.md):** prefer *Clicker*, *Match-3* or *Maze* (puzzle/idle) for web money. Use the *Roguelike* or *Deck-builder* ideas if you're aiming for Steam later.

[poki-report]: https://poki.com/blog/state-of-web-gaming-report-2026
[poki-build]: https://poki.com/blog/building-web-browser-games-2026
[cg-recap]: https://tr.linkedin.com/in/yagizefemertol
[cg-compare]: https://tech-insider.org/crazygames-vs-poki-vs-coolmath-games-2026/
[cg-docs]: https://docs.crazygames.com
[cg-req]: https://docs.crazygames.com/requirements/intro/
[cg-ads]: https://docs.crazygames.com/resources/ad-monetization-guide/
[cg-puzzle]: https://docs.crazygames.com/resources/monetizing-puzzle/
[cg-clicker]: https://docs.crazygames.com/resources/monetizing-clicker/
[cg-hc]: https://docs.crazygames.com/resources/monetizing-hypercasual-io/
[cg-word]: https://docs.crazygames.com/resources/monetizing-word/
[pgbiz]: https://www.pocketgamer.biz/report-hypercasual-and-puzzle-games-dominate-the-browser-gaming-space/
[cinevva]: https://app.cinevva.com/guides/publish-game-crazygames
[y8-rev]: https://www.y8.com/revshare
[y8-up]: https://www.y8.com/upload
[y8-sdk]: https://dev.to/mohamed_gani_y8/how-to-submit-your-game-to-y8com-and-integrate-the-y8-sdk-39bn
[playgama]: https://playgama.com/blog/business-faqs/poki-vs-crazygames-vs-gamedistribution-revenue-share/
[viverse]: https://news.viverse.com/post/web-games-why-browser-gaming-is-bigger-in-2026
[pan]: https://pixelartnerds.pages.dev/content/browser-games-comeback
[nbc]: https://www.notebookcheck.net/Indie-games-accounted-for-25-of-Steam-s-revenue-in-2025.1189429.0.html
[gr]: https://www.gamesradar.com/games/a-terrifying-20-282-games-were-released-on-steam-in-2025-and-just-608-managed-to-get-1-000-reviews-expert-finds-we-might-be-in-a-bit-of-an-indie-golden-age
[rogue]: https://tech4gamers.com/roguelikes-steam-500m-2026/
[cull]: https://recognizingpatterns.substack.com/p/the-roguelite-cull-hasnt-happened
[pixel]: https://opgamemarketing.substack.com/p/so-youre-making-a-pixel-art-game
[htmag]: https://howtomarketagame.com/2026/01/27/what-the-hell-happened-in-2025/
[htmag-home]: https://howtomarketagame.com/
[wnhub]: https://wnhub.io/news/other/item-52026
[relish-retro]: https://relishgames.com/journal/why-retro-style-and-aa-games-are-dominating-2026/
[relish-trends]: https://relishgames.com/journal/top-game-development-trends-of-2026/
[pcg]: https://www.pcgamer.com/gaming-industry/indies-and-non-sequels-have-exploded-in-the-last-year-and-its-not-all-friendslop/
[pg-indie]: https://www.pocketgamer.biz/is-an-indie-revolution-coming-in-2026/
[ga]: https://gameanalytics.com/?p=11021
[ga-idle]: https://www.gameanalytics.com/blog/how-to-make-an-idle-game-adjust
[ga-home]: https://gameanalytics.com/
[adjust-idle]: https://www.adjust.com/blog/how-to-make-an-idle-game
[playio]: https://blog.playio.co/retention-by-game-genre
[mdn-canvas]: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial
[phaser]: https://phaser.io/learn
[godot-web]: https://docs.godotengine.org/en/4.5/tutorials/export/exporting_for_web.html
[cinevva-eng]: https://app.cinevva.com/de/guides/web-game-engines-comparison
[playgama-eng]: https://playgama.com/blog/business-faqs/what-is-the-best-2d-html5-game-engine-for-browser-games/
[bytebrew]: https://bytebrew.io/
