# Star Catcher — the agent builds a game from one prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/kunala23/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/kunala23/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

One prompt, one agent, one tiny browser game — built live and filmed for
[the $100 bounty on make.fun](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800).

## The prompt

> Build me a tiny browser game: catch the falling stars with a paddle.
> One HTML file, no libraries.

## The game

**Star Catcher** — a neon catch-the-stars game in a single HTML file
(`game.html` + `game.js`, vanilla JavaScript, zero dependencies):

- Stars fall from the night sky; slide the paddle under them to catch.
- Every catch is +10 points and a spark burst; every 10 catches the level
  — and the fall speed — goes up.
- Miss three stars and the round ends, then restarts by itself.
- No human around? It plays itself: autoplay chases the lowest star until
  you take over with the mouse or the arrow keys.

Open `game.html` in any browser and play. No build step, no server, no
network.

## The video

The entry is a short video posted on X: the prompt, the agent writing the
game, and the finished game running — ending on make.fun's referral end
card. The video file is `video.mp4` in this repository; the post that
carries it is named in `POST.json`.

## Files

- `game.html` — the game page (fullscreen canvas)
- `game.js` — the whole game: spawning, physics, catches, levels, HUD
- `main.ts` — entrypoint: copies `POST.json` to the grader's output dir
- `POST.json` — the X post carrying the video (filled in once posted)
- `video.mp4` — the video as posted on X

## Run it

```sh
# play it
open game.html

# the entrypoint, as the grader runs it
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
