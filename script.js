
/* ── partículas flutuantes sutis ── */
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let W, H, pts = [];

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

function mkPt() {
  return {
    x: Math.random() * W,
    y: H + 10,
    r: 0.7 + Math.random() * 1.6,
    speed: 0.15 + Math.random() * 0.25,
    drift: (Math.random() - .5) * 0.22,
    alpha: 0.07 + Math.random() * 0.16
  };
}

for (let i = 0; i < 48; i++) {
  const p = mkPt();
  p.y = Math.random() * H;
  pts.push(p);
}

(function drawFrame() {
  ctx.clearRect(0, 0, W, H);
  pts.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(181,96,74,${p.alpha})`;
    ctx.fill();
    p.y -= p.speed;
    p.x += p.drift;
    if (p.y < -8) pts[i] = mkPt();
  });
  requestAnimationFrame(drawFrame);
})();

/* ── transição ── */
function goTo2() {
  document.getElementById('s1').classList.add('out');
  const s2 = document.getElementById('s2');
  s2.style.display = 'flex';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    s2.classList.add('in');
    startReveal();
  }));
}

/* ── reveal por scroll ── */
function startReveal() {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('shown'); });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
  if (els[0]) els[0].classList.add('shown');
}

document.addEventListener("DOMContentLoaded", function () {
  const textoCarta = `
Opa como você tá? Espero que esteja tudo bem contigo. Eu só queria te dizer que eu te amo muito e que sou muito grato por ter você na minha vida. Você é uma pessoa incrível e eu me sinto muito sortudo por ter você como minha  "futura" namorada.
Eu sou do tipo de pesssoa que não sei demostrar pouco o amor que eu sinto por você, pode se considerar uma pessoa muito sortuda viu rs rs rs...
Vou deixa aqui essa carta aberta pra vc, pra toda vez que sentir uma insegurança ou ate mesmo uma dúvida sobre se a gente vai da certo ou se eu te amo mesmo, vc vem aqui..

Você  é uma pessoa increvel, ESTUDIOSA, ESFORÇADA, DEDICADA "nao sei se tem o mesmo significado, nao sou bom de portgues", e alem disso você consegue ser muito LINDA, CHEIROSA, CARINHOSA, PARCEIRA, ENGRAÇADA e MINNHA MELHOR AMIGA e tem disso tudo vc me chama de AMOR e diz que me AMA, resuminho "  GANHHEI NA MEGA SENA"
Entao deixo aqui esssas palavras pra vc, pois sou muito vergonhoso pra falar pessoalmente.

E logo logo estamos juntos de novo ❤️

E PODE TER CERTEZA QUE EU VOU LHE FAZER A MULHER MAS FELIZ DESSE MUNDO❤️

Eu te amo ❤️
  `;

  document.getElementById("letterText").innerText = textoCarta;
});