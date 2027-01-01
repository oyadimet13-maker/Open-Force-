// Fighters and how they are drawn
const FIGHTERS = [
  {name:"Kola", shirt:"#e0482e", hair:"#1b120c", skin:"#7a4a2b", speed:3,   hp:100},
  {name:"Zee",  shirt:"#8e44ad", hair:"#ffb627", skin:"#a8683f", speed:3.6, hp:80},
  {name:"Rex",  shirt:"#2e8b57", hair:"#333333", skin:"#d9a37a", speed:2.5, hp:130},
  {name:"TIMZZY", shirt:"#f0b429", hair:"#171717", skin:"#8b5738", speed:3.4, hp:110}
];
// 3D building blocks
const mat = c => new THREE.MeshLambertMaterial({color:c});
function part(group, geo, color, x, y, z) {
  const m = new THREE.Mesh(geo, mat(color)); m.position.set(x, y, z); group.add(m); return m;
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
// A fighter faces the +x direction
function buildFighter(f) {
  const g = new THREE.Group();
  g.legs = [-7, 7].map(z => {
    const hip = new THREE.Group(); hip.position.set(0, 24, z); g.add(hip);
    part(hip, box(10, 24, 10), "#27303a", 0, -12, 0); return hip;
  });
  part(g, box(15, 26, 26), f.shirt, 0, 37, 0);
  part(g, box(10, 24, 7), f.skin, 4, 37, -17);
  part(g, box(10, 24, 7), f.skin, 4, 37, 17);
  part(g, box(16, 16, 16), f.skin, 0, 59, 0);
  part(g, box(18, 6, 18), f.hair, 0, 69, 0);
  part(g, box(2, 3, 3), "#111111", 9, 61, -4);
  part(g, box(2, 3, 3), "#111111", 9, 61, 4);
  part(g, box(34, 6, 6), "#222222", 20, 37, 12);
  return g;
}
function makeScene(canvas, sky) {
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true});
  const scene = new THREE.Scene(); scene.background = new THREE.Color(sky);
  scene.add(new THREE.HemisphereLight("#ffffff", "#47603a", .8));
  const sun = new THREE.DirectionalLight("#ffe2b0", .6); sun.position.set(1, 2, 1); scene.add(sun);
  return {renderer, scene};
}
