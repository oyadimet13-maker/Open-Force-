// Loading bar, then the lobby with an animated fighter preview.
function drawStanding(ctx, fighter, time) {
  const canvas = ctx.canvas;
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const bob = Math.sin(time / 350) * 3;
  ctx.save();
  ctx.translate(w / 2, h * 0.76 + bob);
  ctx.fillStyle = "rgba(0,0,0,.25)";
  ctx.beginPath(); ctx.ellipse(0, 4, 48, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#27303a";
  ctx.fillRect(-20, -54, 15, 48); ctx.fillRect(5, -54, 15, 48);
  ctx.fillStyle = fighter.shirt || "#8e44ad";
  ctx.fillRect(-29, -112, 58, 60);
  ctx.fillStyle = fighter.skin || "#8b5738";
  ctx.fillRect(-20, -153, 40, 40);
  ctx.fillStyle = fighter.hair || "#171717";
  ctx.fillRect(-22, -159, 44, 13);
  ctx.fillStyle = "#171717";
  ctx.fillRect(-10, -137, 4, 4); ctx.fillRect(7, -137, 4, 4);
  ctx.fillStyle = fighter.skin || "#8b5738";
  ctx.fillRect(-43, -108, 14, 48); ctx.fillRect(29, -108, 14, 48);
  ctx.restore();
}
let pct = 0;
const timer = setInterval(() => {
  pct = Math.min(100, pct + 4);
  $("fill").style.width = pct + "%";
  $("pct").textContent = pct + "%";
  if (pct === 100) {
    clearInterval(timer);
    $("loading").hidden = true;
    $("lobby").hidden = false;
  }
}, 80);
FIGHTERS.forEach(f => {
  const b = document.createElement("button");
  b.textContent = f.name;
  if (f === chosen) b.className = "on";
  b.onclick = () => {
    chosen = f;
    [...$("picks").children].forEach(x => x.className = "");
    b.className = "on";
  };
  $("picks").append(b);
});
const pv = $("preview").getContext("2d");
(function animate(t) {
  drawStanding(pv, chosen, t || 0);
  requestAnimationFrame(animate);
})();
