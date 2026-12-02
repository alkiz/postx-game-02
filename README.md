# postx-game-02

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/alkiz/postx-game-02/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/alkiz/postx-game-02/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

Lantern Catcher — a tiny browser game built by an AI agent from **one prompt**: a night sky over a river, glowing paper lanterns drift down, move a basket with arrow keys or mouse to catch them — +10 each, golden lanterns +25, avoid firecrackers that cost a life, 3 lives, 60 seconds, combo bonus. One file, glowing, calm, fun. The video about the agent building it was posted on X for make.fun's "The agent builds a game from one prompt" bounty — see `POST.json` for the post, `GAME.md` for the dossier, and `game.html` to play it yourself.

## Run it

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/game.html — or just open `game.html` directly in any browser. No build step, no dependencies.

To check the entry program the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=1skn9zwy&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
