const $ = (q, el=document) => el.querySelector(q);

/* Screens */
const gate = $("#gate");
const love = $("#love");
const songs = $("#songs");
const gallery = $("#gallery");
const valentine = $("#valentine");
const screens = [gate, love, songs, gallery, valentine];

function show(id){
  screens.forEach(s => s.classList.toggle("show", s && s.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if(id === "love") startTypewriter();
}

/* Gate */
const form = $("#gateForm");
const input = $("#gateAnswer");
const msg = $("#gateMsg");
const gateCard = $("#gateCard");
const bg = $("#bg");

function normalize(v){
  return (v||"")
    .toLowerCase()
    .replace(/\s+/g,"")
    .replace("kgs","kg")
    .replace("kilograms","kg")
    .replace("kilogram","kg");
}
function ok(v){
  const x = normalize(v);
  return x === "45" || x === "45kg";
}
function shake(el){
  el.animate(
    [
      { transform:"translateX(0)" },
      { transform:"translateX(-10px)" },
      { transform:"translateX(10px)" },
      { transform:"translateX(-7px)" },
      { transform:"translateX(7px)" },
      { transform:"translateX(0)" },
    ],
    { duration: 420, easing:"ease-in-out" }
  );
}

function unlock(){
  // cinematic dissolve
  gateCard.classList.add("unlocking");

  setTimeout(()=>{
    gate.style.display = "none";
    document.body.classList.remove("locked");
    show("love");
  }, 650);
}

form.addEventListener("submit", (e)=>{
  e.preventDefault();
  msg.textContent = "";
  const v = input.value.trim();

  if(!v){
    msg.textContent = "Type something for me 🙂";
    shake(form);
    input.focus();
    return;
  }

  if(ok(v)){
    msg.textContent = "Perfect… 🖤";
    input.value = "";
    setTimeout(()=>{
      msg.textContent = "";
      unlock();
    }, 520);
  }else{
    msg.textContent = "Not the one I know 😅 Try again.";
    shake(form);
    input.focus();
  }
});

/* Navigation */
document.addEventListener("click", (e)=>{
  const btn = e.target.closest("[data-next]");
  if(!btn) return;
  show(btn.dataset.next);
});

/* Love typewriter */
const typeTarget = $("#typeTarget");
const loveText =
`My madam,
I don’t know how you do it… the way you carry softness and strength at the same time.
You make small moments feel like home.
You make silence feel safe.

If love is supposed to be loud, then mine is quiet but stubborn.
It stays. It learns you. It chooses you again.

So this is me, being simple and honest…
I like you. I admire you.
And I want you close, not in a rushed way… in a real way.`;

let typingStarted = false;
function startTypewriter(){
  if(typingStarted) return;
  typingStarted = true;

  typeTarget.textContent = "";
  let i = 0;

  const tick = () => {
    typeTarget.textContent += loveText[i] || "";
    i++;
    if(i <= loveText.length) setTimeout(tick, 18);
  };
  tick();
}

/* Gallery lightbox */
const lightbox = $("#lightbox");
const lbImg = $("#lbImg");
const lbClose = $("#lbClose");

function openLightbox(src){
  lbImg.src = src;
  lightbox.classList.add("show");
  lightbox.setAttribute("aria-hidden","false");
}
function closeLightbox(){
  lightbox.classList.remove("show");
  lightbox.setAttribute("aria-hidden","true");
  lbImg.src = "";
}

gallery.addEventListener("click", (e)=>{
  const tile = e.target.closest(".tile.click");
  if(!tile) return;
  openLightbox(tile.dataset.img);
});
lbClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e)=>{
  if(e.target === lightbox) closeLightbox();
});

/* Valentine: flying NO */
const choiceArea = $("#choiceArea");
const noBtn = $("#noBtn");
const yesBtn = $("#yesBtn");
const finalMsg = $("#finalMsg");

function moveNo(){
  const rect = choiceArea.getBoundingClientRect();
  const pad = 10;

  const bw = noBtn.offsetWidth;
  const bh = noBtn.offsetHeight;

  const x = Math.random() * (rect.width - bw - pad*2) + pad;
  const y = Math.random() * (rect.height - bh - pad*2) + pad;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.transform = `translate(0,0)`;
}

["mouseenter","touchstart","pointerdown"].forEach(ev=>{
  noBtn.addEventListener(ev, (e)=>{
    e.preventDefault();
    moveNo();
    const lines = ["Nice try 😌", "No is not available 😭", "Not today 😅", "You’re persistent…"];
    finalMsg.textContent = lines[Math.floor(Math.random()*lines.length)];
  }, { passive:false });
});

/* YES: everything becomes animated */
const celebrate = $("#celebrate");
const celebrateText = $("#celebrateText");
const closeCelebrate = $("#closeCelebrate");
const hearts = $("#hearts");

function typeCelebrate(text){
  celebrateText.textContent = "";
  let i = 0;
  const tick = () => {
    celebrateText.textContent += text[i] || "";
    i++;
    if(i <= text.length) setTimeout(tick, 18);
  };
  tick();
}

function spawnHearts(ms=2600){
  const icons = ["❤️","💘","🖤","💞","✨"];
  const start = Date.now();

  const makeOne = () => {
    const h = document.createElement("div");
    h.className = "heart";
    h.textContent = icons[Math.floor(Math.random()*icons.length)];
    h.style.left = Math.random()*100 + "vw";
    h.style.top = (60 + Math.random()*30) + "vh";
    h.style.fontSize = (16 + Math.random()*18) + "px";
    hearts.appendChild(h);
    setTimeout(()=> h.remove(), 2800);
  };

  const loop = setInterval(()=>{
    makeOne();
    makeOne();
    if(Date.now() - start > ms) clearInterval(loop);
  }, 160);
}

yesBtn.addEventListener("click", ()=>{
  finalMsg.textContent = "Yesss 🖤";

  document.body.classList.add("celebrating");
  celebrate.classList.add("show");
  celebrate.setAttribute("aria-hidden","false");

  // disable the chase
  noBtn.style.display = "none";

  const bigMessage =
`You just made my whole day 🖤
Happy Valentine, my madam.

If love had a sound, it would be the way you make peace look effortless.
Thank you for being you.`;

  typeCelebrate(bigMessage);
  spawnHearts(3200);
  startConfetti();
});

/* Close celebration overlay */
closeCelebrate.addEventListener("click", ()=>{
  celebrate.classList.remove("show");
  celebrate.setAttribute("aria-hidden","true");
});

/* Restart */
$("#restartBtn").addEventListener("click", ()=>{
  finalMsg.textContent = "";
  typingStarted = false;
  typeTarget.textContent = "";
  document.body.classList.remove("celebrating");
  noBtn.style.display = "";
  celebrate.classList.remove("show");
  celebrate.setAttribute("aria-hidden","true");
  show("love");
});

/* Confetti */
const confettiCanvas = $("#confetti");
const cctx = confettiCanvas.getContext("2d");
let confettiOn = false;
let confetti = [];

function resizeConfetti(){
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeConfetti);

function startConfetti(){
  resizeConfetti();
  confettiCanvas.classList.add("show");
  confettiOn = true;

  confetti = Array.from({length: 190}, () => ({
    x: Math.random()*confettiCanvas.width,
    y: -20 - Math.random()*confettiCanvas.height*0.4,
    r: 3 + Math.random()*4,
    vy: 2 + Math.random()*4.5,
    vx: -1.2 + Math.random()*2.4,
    a: Math.random()*Math.PI*2,
    va: -0.08 + Math.random()*0.16
  }));

  const t0 = performance.now();
  function frame(t){
    if(!confettiOn) return;
    cctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);

    confetti.forEach(p=>{
      p.y += p.vy;
      p.x += p.vx;
      p.a += p.va;

      cctx.save();
      cctx.translate(p.x,p.y);
      cctx.rotate(p.a);
      cctx.fillStyle = (Math.random() > 0.6) ? "rgba(255,255,255,.9)" : "rgba(255,28,59,.9)";
      cctx.fillRect(-p.r, -p.r, p.r*2, p.r*2);
      cctx.restore();
    });

    confetti = confetti.filter(p => p.y < confettiCanvas.height + 40);

    if(t - t0 > 3600){
      confettiOn = false;
      confettiCanvas.classList.remove("show");
      cctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
      return;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* Ambient dust */
const dust = $("#dust");
const dctx = dust.getContext("2d");
let particles = [];

function initDust(){
  dust.width = window.innerWidth;
  dust.height = window.innerHeight;

  const count = Math.min(120, Math.floor((dust.width*dust.height)/18000));
  particles = Array.from({length: count}, () => ({
    x: Math.random()*dust.width,
    y: Math.random()*dust.height,
    r: 0.7 + Math.random()*1.6,
    vx: -0.15 + Math.random()*0.3,
    vy: -0.10 + Math.random()*0.25,
    a: 0.10 + Math.random()*0.24
  }));
}
window.addEventListener("resize", initDust);

function dustLoop(){
  dctx.clearRect(0,0,dust.width,dust.height);
  particles.forEach(p=>{
    p.x += p.vx; p.y += p.vy;
    if(p.x < -10) p.x = dust.width + 10;
    if(p.x > dust.width + 10) p.x = -10;
    if(p.y < -10) p.y = dust.height + 10;
    if(p.y > dust.height + 10) p.y = -10;

    dctx.beginPath();
    dctx.fillStyle = `rgba(255,28,59,${p.a})`;
    dctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    dctx.fill();
  });
  requestAnimationFrame(dustLoop);
}

initDust();
dustLoop();

/* Start */
show("gate");
