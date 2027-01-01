// Match logic: movement, bots, shooting, shrinking zone
const $ = id => document.getElementById(id);
const view = makeScene($("world"), "#8fc7e8");
const camera = new THREE.PerspectiveCamera(55, 2, 1, 4000);
const world = new THREE.Group(); view.scene.add(world);
let ring;
const SIZE = 1600, keys = {}, stick = {x:0, y:0};
let chosen = FIGHTERS[0], chosenWeapon = WEAPONS[0], players, me, shots, zone, running = false, firing = false;

function make(f, x, y) { return {f, weapon:chosenWeapon, x, y, a:0, hp:f.hp, cool:0, shieldUntil:0, boostUntil:0, powerUntil:0, skillReadyAt:0}; }
function startMatch() {
  me = make(chosen, SIZE/2, SIZE/2); players = [me];
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * 6.28;
    players.push(make(FIGHTERS[i % 3], SIZE/2 + Math.cos(a)*600, SIZE/2 + Math.sin(a)*600));
  }
  shots = []; zone = 1000; firing = false;
  $("lobby").hidden = true; $("match").hidden = false;
  buildWorld(); resize();
  running = true; requestAnimationFrame(loop);
}
function shoot(p) {
  if (p.cool > 0) return;
  p.cool = p === me ? Math.max(5,Math.round(12 / p.weapon.rate)) : 55;
  shots.push({x:p.x, y:p.y, a:p.a, by:p, life:Math.round(45*p.weapon.range), damage:p.weapon.damage*(p===me && performance.now()<p.powerUntil ? 2 : 1)});
}
function activateSkill(){ const now=performance.now(); if(!me || now<me.skillReadyAt)return; me.skillReadyAt=now+10000; if(me.f.skill==='dash'||me.f.skill==='phase')me.boostUntil=now+2000; if(me.f.skill==='shield')me.shieldUntil=now+4000; if(me.f.skill==='blast')me.powerUntil=now+3000; }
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
  move(me, dx, dy, me.f.speed * (performance.now()<me.boostUntil?2:1));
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
    if (hit) { hit.hp -= (hit===me && performance.now()<me.shieldUntil ? s.damage*.35 : s.damage); s.life = 0; }
  }
  shots.forEach(s => { if (s.life <= 0 && s.mesh) world.remove(s.mesh); });
  shots = shots.filter(s => s.life > 0);
  players.forEach(p => { if (p.hp <= 0) world.remove(p.model, p.bar); });
  players = players.filter(p => p.hp > 0);
}
function buildWorld() {
  world.clear();
  part(world, box(SIZE, 2, SIZE), "#6f8f3a", SIZE/2, -1, SIZE/2);
  for (let i = 0; i < 70; i++) {
    const x = Math.random()*SIZE, z = Math.random()*SIZE;
    part(world, new THREE.CylinderGeometry(6, 8, 40, 6), "#6b4a2b", x, 20, z);
    part(world, new THREE.ConeGeometry(34, 80, 7), "#3d5a2a", x, 75, z);
  }
  ring = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 90, 64, 1, true),
    new THREE.MeshBasicMaterial({color:"#ff5a2a", transparent:true, opacity:.35, side:THREE.DoubleSide}));
  ring.position.set(SIZE/2, 45, SIZE/2); world.add(ring);
  for (const p of players) {
    p.model = buildFighter(p.f,p.weapon); world.add(p.model);
    p.bar = part(world, box(36, 4, 4), p === me ? "#fff6e0" : "#e0482e", 0, 0, 0);
  }
}
function resize() {
  const w = Math.max(innerWidth, innerHeight);
  const h = Math.min(innerWidth, innerHeight);
  view.renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
onresize = resize;
function draw() {
  for (const p of players) {
    const moved = Math.abs(p.model.position.x - p.x) + Math.abs(p.model.position.z - p.y) > .2;
    p.model.position.set(p.x, 0, p.y); p.model.rotation.y = -p.a;
    p.model.legs.forEach((l, i) => l.rotation.z = moved ? Math.sin(performance.now()/90 + i*3.14)*.7 : 0);
    p.bar.position.set(p.x, 86, p.y); p.bar.scale.x = Math.max(0, p.hp) / p.f.hp;
  }
  for (const s of shots) {
    if (!s.mesh) s.mesh = part(world, box(8, 4, 4), "#ffdd33", 0, 0, 0);
    s.mesh.position.set(s.x, 37, s.y); s.mesh.rotation.y = -s.a;
  }
  ring.scale.set(zone, 1, zone);
  // Close third-person camera that follows behind the selected fighter.
  const back = 210;
  camera.position.set(me.x - Math.cos(me.a) * back, 155, me.y - Math.sin(me.a) * back);
  camera.lookAt(me.x, 38, me.y);
  view.renderer.render(view.scene, camera);
}
function loop() {
  if (!running) return;
  update();
  const alive = players.includes(me);
  if (!alive || players.length === 1) return end(alive);
  draw();
  $("hud").innerHTML = `<strong class="game-title">EMBER DROP</strong><span>HEALTH ${Math.ceil(me.hp)} &nbsp; | &nbsp; ALIVE ${players.length}</span>`;
  const skillButton=$("skill"), cooldown=Math.max(0,me.skillReadyAt-performance.now()); skillButton.textContent=cooldown?Math.ceil(cooldown/1000)+"s":"SKILL"; skillButton.disabled=cooldown>0;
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
$("skill").onclick = activateSkill;
$("fire").onpointerdown = () => firing = true;
$("fire").onpointerup = $("fire").onpointercancel = $("fire").onpointerleave = () => firing = false;
$("start").onclick = startMatch;
