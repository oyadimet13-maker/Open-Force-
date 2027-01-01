// Loading bar, then the lobby with the animated fighter
let pct = 0;
const timer = setInterval(() => {
  pct = Math.min(100, pct + 4);
  $("fill").style.width = pct + "%"; $("pct").textContent = pct + "%";
  if (pct === 100) { clearInterval(timer); $("loading").hidden = true; $("lobby").hidden = false; }
}, 80);
FIGHTERS.forEach(f => {
  const b = document.createElement("button");
  b.textContent = f.name;
  if (f === chosen) b.className = "on";
  b.onclick = () => { chosen = f; [...$("picks").children].forEach(x => x.className = ""); b.className = "on"; };
  $("picks").append(b);
});
const pv = $("preview").getContext("2d");
(function animate(t) { drawStanding(pv, chosen, t || 0); requestAnimationFrame(animate); })();