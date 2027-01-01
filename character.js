// Fighters and how they are drawn
const FIGHTERS = [
  {name:"Kola", shirt:"#e0482e", hair:"#1b120c", skin:"#7a4a2b", speed:3, hp:100},
  {name:"Zee", shirt:"#8e44ad", hair:"#ffb627", skin:"#a8683f", speed:3.6, hp:80},
  {name:"Rex", shirt:"#2e8b57", hair:"#333333", skin:"#d9a37a", speed:2.5, hp:130},
  {name:"TIMZZY", shirt:"#f0b429", hair:"#171717", skin:"#8b5738", speed:3.4, hp:110}
];
function drawStanding(c, f, t) {
  const bob = Math.sin(t / 350) * 4;
  c.clearRect(0, 0, 240, 260);
  const box = (col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  box("#0005", 60, 240, 120, 10);
  box("#27303a", 88, 165, 26, 78); box("#27303a", 126, 165, 26, 78);
  box(f.shirt, 78, 85 + bob, 84, 88);
  box(f.skin, 58, 90 + bob, 20, 72); box(f.skin, 162, 90 + bob, 20, 72);
  box(f.skin, 92, 30 + bob, 56, 56); box(f.hair, 88, 22 + bob, 64, 20);
  box("#111", 104, 55 + bob, 8, 8); box("#111", 130, 55 + bob, 8, 8);
  box("#222", 120, 135 + bob, 100, 14);
}
function drawTopDown(c, p) {
  c.save(); c.translate(p.x, p.y); c.rotate(p.a);
  c.fillStyle = "#222"; c.fillRect(8, 5, 28, 7);
  c.fillStyle = p.f.shirt; c.beginPath(); c.arc(0, 0, 17, 0, 7); c.fill();
  c.fillStyle = p.f.hair; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill();
  c.restore();
}