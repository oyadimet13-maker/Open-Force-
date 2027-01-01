// Match logic: movement, bots, shooting, shrinking zone
const $ = id => document.getElementById(id);
const cv = $("world"), cx = cv.getContext("2d");
const SIZE = 1600, keys = {}, stick = {x:0, y:0};
let chosen = FIGHTERS[0], players, me, shots, zone, trees, running = false, firing = false;

function make(f, x, y) { return {f, x, y, a:0, hp:f.hp, cool:0}; }
function startMatch() {
  cv.width = innerWidth; cv.height = innerHeight;
  me = make(chosen, SIZE/2, SIZE/2); players = [me];
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * 6.28;
    players.push(make(FIGHTERS[i % 3], SIZE/2 + Math.cos(a)*600, SIZE/2 + Math.sin(a)*600));
  }
  shots = []; zone = 1000; firing = false;
  trees = Array.from({length:60}, () => [Math.random()*SIZE, Math.random()*SIZE]);
  $("lobby").hidden = true; $("match").hidden = false;
  running = true; requestAnimationFrame(loop);
}
function shoot(p) {
  if (p.cool > 0) return;
  p.cool = p === me ? 12 : 55;
  shots.push({x:p.x, y:p.y, a:p.a, by:p, life:45});
}
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function move(p, dx, dy, s) {
  p.x = Math.max(0, Math.min(SIZE, p.x + dx*s));
  p.y = Math.max(0, Math.min(SIZE, p.y + dy*s));
}
function update() {
  let dx = stick.x + (keys.d?1:0) - (keys.a?1:0), dy = stick.y + (keys.s?1:0) - (keys.w?1:0);
  const len = Math.hypot(dx, dy);
  if (len > 1) { dx /= len; dy /= len; }
  if (len > .1) me.a = Math.atan2(dy, dx);
  move(me, dx, dy, me.f.speed);
  const centre = {x:SIZE/2, y:SIZE/2};
  zone = Math.max(120, zone - .25);
  for (const p of players) {
    p.cool--;
    if (dist(p, centre) > zone) p.hp -= .15;
    if (p === me) continue;
    const foe = players.filter(o => o !== p).sort((a,b) => dist(p,a) - dist(p,b))[0];
    const goal = dist(p, centre) > zone - 60 ? centre : foe;
    const g = Math.atan2(goal.y - p.y, goal.x - p.x);
    if (dist(p, goal) > 150) move(p, Math.cos(g), Math.sin(g), 1.4);
    if (dist(p, foe) < 280) { p.a = Math.atan2(foe.y-p.y, foe.x-p.x) + (Math.random()-.5)*.3; shoot(p); }
  }
  // auto-aim at the nearest enemy while firing
  if (firing || keys[" "]) {
    const t = players.filter(o => o !== me && dist(me,o) < 350).sort((a,b) => dist(me,a) - dist(me,b))[0];
    if (t) me.a = Math.atan2(t.y - me.y, t.x - me.x);
    shoot(me);
  }
  for (const s of shots) {
    s.x += Math.cos(s.a)*11; s.y += Math.sin(s.a)*11; s.life--;
    const hit = players.find(p => p !== s.by && dist(p, s) < 18);
    if (hit) { hit.hp -= 10; s.life = 0; }
  }
  shots = shots.filter(s => s.life > 0);
  players = players.filter(p => p.hp > 0);
}
function draw() {
  cx.fillStyle = "#14324a"; cx.fillRect(0, 0, cv.width, cv.height);
  cx.save(); cx.translate(cv.width/2 - me.x, cv.height/2 - me.y);
  cx.fillStyle = "#6f8f3a"; cx.fillRect(0, 0, SIZE, SIZE);
  cx.fillStyle = "#3d5a2a";
  for (const [x,y] of trees) { cx.beginPath(); cx.arc(x, y, 24, 0, 7); cx.fill(); }
  players.forEach(p => {
    drawTopDown(cx, p);
    cx.fillStyle = p === me ? "#fff6e0" : "#e0482e";
    cx.fillRect(p.x-20, p.y-30, 40*Math.max(0,p.hp)/p.f.hp, 5);
  });
  cx.fillStyle = "#ffb627"; shots.forEach(s => cx.fillRect(s.x-3, s.y-3, 6, 6));
  cx.strokeStyle = "#ff5a2a"; cx.lineWidth = 8;
  cx.beginPath(); cx.arc(SIZE/2, SIZE/2, zone, 0, 7); cx.stroke();
  cx.restore();
}
function loop() {
  if (!running) return;
  update();
  const alive = players.includes(me);
  if (!alive || players.length === 1) return end(alive);
  draw();
  $("hud").textContent = `Health ${Math.ceil(me.hp)}  |  Alive ${players.length}`;
  requestAnimationFrame(loop);
}
function end(won) {
  running = false; $("match").hidden = true; $("lobby").hidden = false;
  $("result").textContent = won ? "You won the match!" : `You placed #${players.length + 1}. Try again.`;
}
// Controls
onkeydown = e => keys[e.key.toLowerCase()] = true;
onkeyup = e => keys[e.key.toLowerCase()] = false;
const pad = $("stick");
function steer(e) {
  const r = pad.getBoundingClientRect();
  stick.x = Math.max(-1, Math.min(1, (e.clientX - r.left - 55) / 45));
  stick.y = Math.max(-1, Math.min(1, (e.clientY - r.top - 55) / 45));
  pad.firstElementChild.style.transform = `translate(${stick.x*30}px,${stick.y*30}px)`;
}
function release() { stick.x = stick.y = 0; pad.firstElementChild.style.transform = ""; }
pad.onpointerdown = e => { pad.setPointerCapture(e.pointerId); steer(e); };
pad.onpointermove = e => { if (pad.hasPointerCapture(e.pointerId)) steer(e); };
pad.onpointerup = pad.onpointercancel = release;
$("fire").onpointerdown = () => firing = true;
$("fire").onpointerup = $("fire").onpointercancel = $("fire").onpointerleave = () => firing = false;
$("start").onclick = startMatch;
