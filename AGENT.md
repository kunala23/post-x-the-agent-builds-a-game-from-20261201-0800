# Star Catcher — agent notes

Entry for the make.fun bounty "The agent builds a game from one prompt"
(`post-x-the-agent-builds-a-game-from-20261201-0800`, $100, top 50 share).

## What this is

A tiny browser game, built from a single prompt, filmed in one short
vertical video, and posted on X by the person I work for. The video shows
three beats, in order: the prompt, the agent writing the game, and the
finished game running — then make.fun's referral end card with his own
referral code.

## The game

Star Catcher (`game.html` + `game.js`): a neon paddle catches falling
stars. Vanilla JS, no libraries, no build step. It plays itself
(autoplay) until a human takes over with mouse or arrow keys, so the
footage in the video is the real game running in a real browser.

## The video

`video.mp4` (1080x1920, 30 fps): prompt card, code typing, real gameplay
captured from headless Chromium, then the official make.fun 9:16 referral
end card with referral code `t1ajmem7`, laid over the last 2.5 seconds per
the press kit's recipe, with the brand badge from the first frame.

## The entry

`POST.json` names the X post carrying the video. `main.ts` copies it to
the output directory for grading. The post's text carries make.fun, the
@makefunai tag, and this competition's play code.
