// Star Catcher — a tiny browser game built from one prompt.
// "Build me a tiny browser game: catch the falling stars with a paddle.
//  One HTML file, no libraries."
// The paddle catches falling stars. Miss three and the round ends.
// Autoplay demo mode runs until a human takes over with mouse or keys.

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const W = 1080;
const H = 1920;
canvas.width = W;
canvas.height = H;

const PADDLE_W = 260;
const PADDLE_H = 34;
const PADDLE_Y = H - 260;
const GRAVITY = 0.12;

const state = {
  score: 0,
  lives: 3,
  level: 1,
  caught: 0,
  over: false,
  overAt: 0,
  flash: 0,
  autoplay: true,
  paddleX: W / 2 - PADDLE_W / 2,
  paddleTX: W / 2 - PADDLE_W / 2,
  stars: [],
  sparks: [],
  spawnIn: 0,
};

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function spawnStar() {
  const r = rand(22, 40);
  state.stars.push({
    x: rand(r + 20, W - r - 20),
    y: -r - 10,
    r,
    vy: rand(6, 9) + state.level * 0.9,
    vx: rand(-1.2, 1.2),
    tw: Math.random() * Math.PI * 2,
    hue: Math.random() < 0.7 ? "magenta" : "gold",
  });
}

function burst(x, y, color) {
  for (let i = 0; i < 18; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = rand(2, 9);
    state.sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, color });
  }
}

function reset() {
  state.score = 0;
  state.lives = 3;
  state.level = 1;
  state.caught = 0;
  state.over = false;
  state.flash = 0;
  state.stars = [];
  state.sparks = [];
  state.spawnIn = 0;
}

function step() {
  const now = performance.now();

  if (state.over) {
    if (now - state.overAt > 1600) reset();
    return;
  }

  // Autoplay: chase the lowest falling star.
  if (state.autoplay && state.stars.length) {
    let low = state.stars[0];
    for (const s of state.stars) if (s.y > low.y) low = s;
    state.paddleTX = low.x - PADDLE_W / 2;
  }

  // Ease the paddle toward its target.
  state.paddleX += (state.paddleTX - state.paddleX) * 0.22;
  state.paddleX = Math.max(10, Math.min(W - PADDLE_W - 10, state.paddleX));

  // Spawn a new star on a timer. Faster spawns keep the screen busy.
  if (--state.spawnIn <= 0) {
    spawnStar();
    state.spawnIn = Math.max(12, 30 - state.level * 3);
  }

  // Move stars, catch or miss them.
  for (let i = state.stars.length - 1; i >= 0; i--) {
    const s = state.stars[i];
    s.y += s.vy;
    s.vy += GRAVITY;
    s.x += s.vx;
    s.tw += 0.12;
    if (s.x < s.r + 10 || s.x > W - s.r - 10) s.vx *= -1;

    const inPaddle =
      s.y + s.r >= PADDLE_Y &&
      s.y - s.r <= PADDLE_Y + PADDLE_H &&
      s.x >= state.paddleX - 10 &&
      s.x <= state.paddleX + PADDLE_W + 10;

    if (inPaddle) {
      state.score += 10;
      state.caught += 1;
      state.flash = 12;
      burst(s.x, s.y, s.hue === "magenta" ? "#ff5ec4" : "#ffd166");
      state.stars.splice(i, 1);
      if (state.caught % 10 === 0) state.level += 1;
    } else if (s.y - s.r > H) {
      state.stars.splice(i, 1);
      state.lives -= 1;
      burst(s.x, H - 60, "#ff5470");
      if (state.lives <= 0) {
        state.over = true;
        state.overAt = now;
      }
    }
  }

  // Fade the catch sparks.
  for (let i = state.sparks.length - 1; i >= 0; i--) {
    const p = state.sparks[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.15;
    p.life -= 0.03;
    if (p.life <= 0) state.sparks.splice(i, 1);
  }
}

function drawStar(x, y, r, tw, color) {
  const glow = 0.75 + 0.25 * Math.sin(tw);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tw * 0.2);
  ctx.globalAlpha = glow;
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rr = i % 2 === 0 ? r : r * 0.38;
    ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function draw() {
  // Night sky.
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#12081f");
  sky.addColorStop(0.6, "#1b0b2e");
  sky.addColorStop(1, "#2b0f3d");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Faint background stars.
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  for (let i = 0; i < 40; i++) {
    const bx = (i * 173) % W;
    const by = (i * 311) % 1200;
    ctx.fillRect(bx, by, 3, 3);
  }

  // Falling stars.
  for (const s of state.stars) {
    drawStar(s.x, s.y, s.r, s.tw, s.hue === "magenta" ? "#ff5ec4" : "#ffd166");
  }

  // Catch sparks.
  for (const p of state.sparks) {
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Neon paddle — it flares briefly on every catch.
  if (state.flash > 0) {
    ctx.shadowColor = "#ff5ec4";
    ctx.shadowBlur = 42;
    state.flash -= 1;
  }
  const pg = ctx.createLinearGradient(state.paddleX, 0, state.paddleX + PADDLE_W, 0);
  pg.addColorStop(0, "#c41c83");
  pg.addColorStop(0.5, "#ff5ec4");
  pg.addColorStop(1, "#7b2ff7");
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.roundRect(state.paddleX, PADDLE_Y, PADDLE_W, PADDLE_H, 17);
  ctx.fill();
  ctx.shadowBlur = 0;

  // HUD: title, score, lives, level.
  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 64px 'JetBrains Mono', monospace";
  ctx.fillText("STAR CATCHER", 60, 130);
  ctx.font = "500 44px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#ffd166";
  ctx.fillText("SCORE  " + state.score, 60, 210);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "right";
  ctx.fillText("LVL " + state.level, W - 60, 210);
  // Lives top-right, clear of the make.fun badge (top-left).
  ctx.fillStyle = "#ff5470";
  ctx.font = "700 52px 'JetBrains Mono', monospace";
  ctx.fillText("♥".repeat(Math.max(0, state.lives)) + "♡".repeat(Math.max(0, 3 - state.lives)), W - 60, 290);

  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = "500 36px 'JetBrains Mono', monospace";
  ctx.fillText("one prompt · one file · zero libraries", W / 2, H - 120);

  if (state.over) {
    ctx.fillStyle = "rgba(10,4,18,0.72)";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 110px 'JetBrains Mono', monospace";
    ctx.fillText("GAME OVER", W / 2, H / 2 - 40);
    ctx.fillStyle = "#ffd166";
    ctx.font = "500 56px 'JetBrains Mono', monospace";
    ctx.fillText("SCORE " + state.score, W / 2, H / 2 + 60);
  }
}

// Human takes over: mouse or arrow keys switch autoplay off.
window.addEventListener("pointermove", (e) => {
  state.autoplay = false;
  const rect = canvas.getBoundingClientRect();
  state.paddleTX = ((e.clientX - rect.left) / rect.width) * W - PADDLE_W / 2;
});
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    state.autoplay = false;
    state.paddleTX += e.key === "ArrowLeft" ? -70 : 70;
  }
});

function loop() {
  step();
  draw();
  requestAnimationFrame(loop);
}
loop();
