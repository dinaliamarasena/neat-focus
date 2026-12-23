/* ================= SETTINGS ================= */
// Supabase → Project Settings walin ganna. "publishable" (ho "anon") key eka witharai.
// "secret" / "service_role" key eka kisima welawaka methanata danna epa.
const SUPABASE_URL = "https://eemsrlpxsgnqcvfzignw.supabase.co";                 // udaharana: "https://abcdxyz.supabase.co"
const SUPABASE_KEY = "sb_publishable_mbjjm-QZFgE737OrD6if0w_nh5Wil8y";                 // publishable / anon key
const BUCKET = "photos";                 // athule folders: weddings, birthdays, baby, graduation, events

/* ================= PHOTOS ================= */
const BASE = "https://i.ibb.co/";
const CATS = {
  weddings:{title:"Wedding Photography",label:"Weddings",cover:"images/wedding-cover.jpg",photos:[   // cover eka gallery eke pennanne naha
"xt55RdXV/IMG-20260521-WA0006.jpg","8DzSKx61/IMG-20260521-WA0011.jpg","wF65LsZY/IMG-20260521-WA0012.jpg","xqcrm5MT/IMG-20260521-WA0013.jpg","vC1P4FfD/IMG-20260521-WA0014.jpg"]},
  birthdays:{title:"Birthday Shoots",label:"Birthdays",photos:[
"mFgGx4gG/IMG-20260521-WA0066.jpg","RqjCHXC/IMG-20260521-WA0067.jpg","5W3z19BS/IMG-20260521-WA0068.jpg","NnCHhX6N/IMG-20260521-WA0029.jpg","d0YLC6Q5/IMG-20260521-WA0031.jpg","vpP0THN/IMG-20260521-WA0030.jpg","S75rJhyQ/IMG-20260521-WA0032.jpg","XZyLDpHm/IMG-20260521-WA0034.jpg","Vpv7r5gr/IMG-20260521-WA0081.jpg","5gQzC8Qd/IMG-20260521-WA0083.jpg","KprVqS0G/IMG-20260521-WA0069.jpg","B2JVm5s5/IMG-20260521-WA0071.jpg","HpBhq1pW/IMG-20260521-WA0070.jpg","chYJzMvJ/IMG-20260521-WA0073.jpg","wFMg3Q2h/IMG-20260521-WA0072.jpg","TMDt4SZM/IMG-20260521-WA0074.jpg"]},
  baby:{title:"Baby Photography",label:"Baby Photography",photos:[
"rGnKVzRX/IMG-20260521-WA0027.jpg","j9RLFZ3g/IMG-20260521-WA0026.jpg","NqT8WGS/IMG-20260521-WA0028.jpg","ZzhjCgvW/IMG-20260521-WA0020.jpg","s9bJkzZ4/IMG-20260521-WA0019.jpg","67zQ5Pmc/IMG-20260521-WA0018.jpg","m5qmPc5J/IMG-20260521-WA0016.jpg","qM5v9pBF/IMG-20260521-WA0015.jpg","pvqp0rDb/IMG-20260521-WA0025.jpg","QFBFfHC3/IMG-20260521-WA0023.jpg","G3xYXB6w/IMG-20260521-WA0024.jpg","HDCCFxbN/IMG-20260521-WA0017.jpg","wNs5FVf6/IMG-20260521-WA0022.jpg","hRBBkWP5/IMG-20260521-WA0021.jpg"]},
  graduation:{title:"Graduation Shoots",label:"Graduations",photos:[
"j93rTDg1/IMG-20260521-WA0001.jpg","39tzdKdm/IMG-20260521-WA0000.jpg","nq0cPS0B/IMG-20260521-WA0002.jpg","HTsSThSK/IMG-20260521-WA0075.jpg","zVzTQBqR/IMG-20260521-WA0077.jpg","qZWGgKF/IMG-20260521-WA0079.jpg"]},
  events:{title:"Event Photography",label:"Events",photos:[
"m57Zg4kD/IMG-20260521-WA0041.jpg","9mKMswt3/IMG-20260521-WA0039.jpg","JWKdGcdh/IMG-20260521-WA0040.jpg","5hn3mZ7s/IMG-20260521-WA0038.jpg","sdSYn5TX/IMG-20260521-WA0036.jpg","0Vf4tcC6/IMG-20260521-WA0037.jpg","JwZ8bLMt/IMG-20260521-WA0062.jpg","qLLxc747/IMG-20260521-WA0060.jpg","gbz0cVcw/IMG-20260521-WA0061.jpg","1Js9BfDz/IMG-20260521-WA0059.jpg","wZg04X21/IMG-20260521-WA0057.jpg","b5Vc0n2r/IMG-20260521-WA0058.jpg","xKLVsZ44/IMG-20260521-WA0053.jpg","V0VDb1gX/IMG-20260521-WA0055.jpg","CpNbDxQg/IMG-20260521-WA0054.jpg","zTZKLRmY/IMG-20260521-WA0056.jpg","BHjQ3Z0V/IMG-20260521-WA0052.jpg","3n09C61/IMG-20260521-WA0045.jpg","JwMH68m9/IMG-20260521-WA0042.jpg","23yj708Y/IMG-20260521-WA0063.jpg","fVJbKMmz/IMG-20260521-WA0065.jpg","DJpY1Cf/IMG-20260521-WA0064.jpg","cWZ4Zn0/IMG-20260521-WA0043.jpg","NgQr6VdZ/IMG-20260521-WA0044.jpg","gXYMkJh/IMG-20260521-WA0046.jpg","tw8rVL5C/IMG-20260521-WA0047.jpg","p82FCFp/IMG-20260521-WA0048.jpg","v6Hcg4VR/IMG-20260521-WA0049.jpg","FksNvSrG/IMG-20260521-WA0050.jpg","JFw4kksw/IMG-20260521-WA0051.jpg"]}
};

const $ = id => document.getElementById(id);
const full = p => /^(https?:|images\/)/.test(p) ? p : BASE + p;
const cloud = {};                              // Supabase walin ena photos
const photosOf = k => [...CATS[k].photos.map(full), ...(cloud[k] || [])];

/* ================= CATEGORIES ================= */
const COVERS = {birthdays:0, baby:3, graduation:0, events:0};   // cover photo index per category
let activePanel = 0;
function renderCategories(){
  $("categoryGrid").innerHTML = Object.entries(CATS).map(([k,c],n) =>
    `<div class="panel${n === activePanel ? " active" : ""}" data-key="${k}" data-n="${n}">
      <img src="${full(c.cover || c.photos[COVERS[k] || 0])}" alt="${c.label}" loading="lazy">
      <span class="p-vert">${c.label}</span>
      <div class="p-info"><h3>${c.title}</h3>
        <div class="p-meta"><button class="p-open" data-open="${k}">Open gallery <i class="fas fa-arrow-right"></i></button></div>
      </div>
    </div>`).join("");
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

}
$("categoryGrid").addEventListener("click", e => {
  const p = e.target.closest(".panel"); if (!p) return;
  if (p.classList.contains("active")) return openGallery(p.dataset.key);
  setPanel(+p.dataset.n);
});
function setPanel(n){
  activePanel = n;
  document.querySelectorAll(".panel").forEach(el => el.classList.toggle("active", +el.dataset.n === n));
}
if (matchMedia("(hover:hover) and (min-width:769px)").matches)
  $("categoryGrid").addEventListener("mouseover", e => {
    const p = e.target.closest(".panel"); if (p && !p.classList.contains("active")) setPanel(+p.dataset.n);
  });

/* ================= GALLERY ================= */
let current = [], idx = 0, openKey = null;

function openGallery(k){
  openKey = k;
  $("galleryTitle").textContent = CATS[k].title;
  $("galleryPopup").classList.add("active");   // width eka ganna kalin popup eka penna one
  renderGrid();
  $("galleryPopup").scrollTop = 0;
  document.body.style.overflow = "hidden";
}
function renderGrid(){
  current = photosOf(openKey);
  $("galleryGrid").innerHTML = current.map((src,i) =>
    `<div class="ph" style="animation-delay:${Math.min(i,12)*60}ms"><img src="${src}" loading="lazy" data-i="${i}" alt=""></div>`).join("");
  layoutGallery();
  $("galleryGrid").querySelectorAll("img").forEach(img => img.addEventListener("load", () => {
    const r = img.naturalWidth / img.naturalHeight, src = img.getAttribute("src");
    if (RATIOS[src] === r) return;
    RATIOS[src] = r; queueLayout();
  }));
}

/* Photos piliwelata: order eka wenas nokara, samana usa athi sampurna rows */
const RATIOS = {};          // photo width / height
let layoutFrame = 0;
const queueLayout = () => { cancelAnimationFrame(layoutFrame); layoutFrame = requestAnimationFrame(layoutGallery); };
function layoutGallery(){
  if (!openKey) return;
  const grid = $("galleryGrid"), cards = [...grid.children], n = cards.length;
  const W = grid.clientWidth - 1;
  if (!n || W <= 0) return;
  const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
  const target = W < 600 ? 230 : 340, maxH = target * 1.45;
  const r = current.map(src => RATIOS[src] || 2/3);
  const best = [0], from = [0];                 // best[i] = mulma photos i sandaha hondama rows
  for (let end = 1; end <= n; end++){
    best[end] = Infinity;
    let sum = 0;
    for (let start = end - 1; start >= 0; start--){
      sum += r[start];
      const h = (W - gap * (end - start - 1)) / sum;
      if (h < target * .5) break;
      const cost = best[start] + ((h - target) / target) ** 2 + (h > maxH ? 4 : 0);
      if (cost < best[end]){ best[end] = cost; from[end] = start; }
    }
    if (best[end] === Infinity){ best[end] = best[end-1] + 1; from[end] = end - 1; }
  }
  for (let end = n; end > 0; end = from[end]){
    const start = from[end];
    const sum = r.slice(start, end).reduce((a,b) => a + b, 0);
    const h = Math.min((W - gap * (end - start - 1)) / sum, maxH);
    for (let i = start; i < end; i++){
      cards[i].style.width = Math.floor(h * r[i] * 100) / 100 + "px";
      cards[i].style.height = h + "px";
    }
  }
}
addEventListener("resize", queueLayout);
function closeGallery(){
  $("galleryPopup").classList.remove("active");
  document.body.style.overflow = "auto";
  openKey = null;
}

/* ================= LIGHTBOX ================= */
function showLb(i){
  idx = (i + current.length) % current.length;
  $("lbImg").src = current[idx];
  $("lightbox").classList.add("active");
}
const hideLb = () => $("lightbox").classList.remove("active");

document.addEventListener("click", e => {
  const card = e.target.closest("[data-cat]");
  if (card) return openGallery(card.dataset.cat);
  if (e.target.matches(".gallery-grid img")) return showLb(+e.target.dataset.i);
  if (e.target === $("lightbox")) hideLb();
});
$("galleryClose").onclick = closeGallery;
$("lbPrev").onclick = e => { e.stopPropagation(); showLb(idx - 1); };
$("lbNext").onclick = e => { e.stopPropagation(); showLb(idx + 1); };
document.addEventListener("keydown", e => {
  if ($("lightbox").classList.contains("active")){
    if (e.key === "Escape") hideLb();
    if (e.key === "ArrowLeft") showLb(idx - 1);
    if (e.key === "ArrowRight") showLb(idx + 1);
  } else if (e.key === "Escape"){
    closeGallery();
  }
});

/* ================= NAV + ANIMATIONS ================= */
const nav = $("nav");
addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", scrollY > 50);
  const h = document.documentElement;
  $("progress").style.width = (scrollY / (h.scrollHeight - innerHeight) * 100) + "%";
});
$("menuBtn").onclick = () => $("navLinks").classList.toggle("open");
$("navLinks").onclick = () => $("navLinks").classList.remove("open");
$("year").textContent = new Date().getFullYear();

const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting){ en.target.classList.add("show"); io.unobserve(en.target); }
}), {threshold:.15});

/* ================= SUPABASE PHOTOS ================= */
async function loadCloudPhotos(){
  if (!SUPABASE_URL || !SUPABASE_KEY) return;
  const api = SUPABASE_URL.replace(/\/+$/, "") + "/storage/v1/object/";
  await Promise.all(Object.keys(CATS).map(async k => {
    try {
      const r = await fetch(api + "list/" + BUCKET, {
        method:"POST",
        headers:Object.assign({apikey:SUPABASE_KEY, "Content-Type":"application/json"}, SUPABASE_KEY.startsWith("eyJ") ? {Authorization:"Bearer " + SUPABASE_KEY} : {}),
        body:JSON.stringify({prefix:k, limit:1000, offset:0, sortBy:{column:"created_at", order:"asc"}})
      });
      if (!r.ok) throw new Error("HTTP " + r.status);
      cloud[k] = (await r.json())
        .filter(f => f.id && /\.(jpe?g|png|webp|gif|avif)$/i.test(f.name))
        .map(f => api + "public/" + BUCKET + "/" + k + "/" + encodeURIComponent(f.name));
    } catch (err) { console.warn("Supabase load fail:", k, err); }
  }));
  renderCategories();
  if (openKey) renderGrid();
}

renderCategories();
loadCloudPhotos();

/* ================= HERO: 3D PHOTO CORRIDOR ================= */
(function(){
  const world = $("world"), hero = $("top"); if (!world) return;
  const keys = Object.keys(CATS), pool = [];
  for (let n = 0; n < 3; n++) keys.forEach(k => { const a = photosOf(k); pool.push({k, src:a[(n*2) % a.length]}); });
  const SLOTS = 7, items = pool.slice(0, SLOTS * 2);
  world.innerHTML = items.map(it =>
    `<div class="ph3d" data-cat="${it.k}" role="button" tabindex="0" aria-label="Open ${CATS[it.k].label} gallery"><img src="${it.src}" alt="${CATS[it.k].label}" decoding="async" draggable="false"></div>`).join("");
  const cards = [...world.children];

  const SP = 520, DEPTH = SLOTS * SP, NEAR = 700, FAR = NEAR - DEPTH, ANG = 68;
  const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let Wx = 400, yShift = 0, off = 0, boost = reduce ? 0 : 1100, hover = false, idle = true, running = false;
  let tx = 0, ty = 0, rx = 0, ry = 0, last = 0, t0 = 0;
  /* phone: swipe karanna puluwan 3D carousel ekak */
  const mobileMQ = matchMedia("(max-width:768px)"), corr = $("corr");
  let cw = 220, pos = 0, goal = 0, nextAuto = 0, startX = null, swiped = false;
  const wrap = d => { const n = cards.length; d = ((d % n) + n) % n; return d > n / 2 ? d - n : d; };
  function drawMobile(){
    cards.forEach((c, i) => {
      const d = wrap(i - pos), a = Math.abs(d), s = Math.sign(d);
      const x = s * (Math.min(a,1) * cw * .68 + Math.max(a - 1, 0) * cw * .34);
      const o = a <= 1 ? 1 : a <= 2 ? 1 - (a - 1) * .45 : Math.max(0, .55 - (a - 2) * .55);
      c.style.opacity = o.toFixed(3);
      c.style.pointerEvents = o < .45 ? "none" : "auto";
      c.style.transform = `translate3d(${x.toFixed(1)}px,0,${(-Math.min(a,2) * 150).toFixed(1)}px) rotateY(${(-s * Math.min(a,1) * 32).toFixed(1)}deg)`;
    });
    world.style.transform = "none";
  }
  function step(n){
    goal += n; nextAuto = performance.now() + 5000;
    if (reduce){ pos = goal; drawMobile(); }
  }
  corr.addEventListener("pointerdown", e => { startX = e.clientX; swiped = false; });
  corr.addEventListener("pointercancel", () => { startX = null; });
  corr.addEventListener("pointerup", e => {
    if (startX === null || !mobileMQ.matches) return;
    const dx = e.clientX - startX; startX = null;
    if (Math.abs(dx) > 30){ swiped = true; step(dx < 0 ? 1 : -1); }
  });
  corr.addEventListener("click", e => {
    if (!mobileMQ.matches) return;
    if (swiped){ swiped = false; return e.stopPropagation(); }
    const card = e.target.closest(".ph3d"); if (!card) return;
    const d = wrap(cards.indexOf(card) - goal);
    if (d !== 0){ e.stopPropagation(); step(d); }      // paththe photo eka mulinma medata enawa
  });

  const size = () => {
    Wx = Math.max(innerWidth * .5, 170); yShift = 0;
    if (mobileMQ.matches){
      cw = Math.max(140, Math.min(innerWidth * .66, (corr.clientHeight - 24) / 1.3));
      world.style.setProperty("--card", cw + "px");
    }
    $("hint").textContent = mobileMQ.matches ? "Swipe · Tap a photo to open" : matchMedia("(hover:none)").matches ? "Drag to look around · Tap a photo" : "Move your mouse · Click a photo to open it";
    draw();
  };
  addEventListener("resize", size);

  function draw(){
    if (mobileMQ.matches) return drawMobile();
    cards.forEach((c, i) => {
      const slot = i >> 1, side = (i & 1) ? 1 : -1;
      const z = ((slot * SP + off) % DEPTH) - DEPTH + NEAR;
      const y = ((slot * 37) % 5 - 2) * 46 + yShift;
      const o = Math.max(0, Math.min(1, (z - FAR) / 900, (NEAR - z) / 450));
      c.style.opacity = o.toFixed(3);
      c.style.pointerEvents = o < .45 ? "none" : "auto";
      c.style.transform = `translate3d(${side * Wx}px,${y}px,${z.toFixed(1)}px) rotateY(${-side * ANG}deg)`;
    });
    world.style.transform = `rotateX(${(-rx * 7).toFixed(2)}deg) rotateY(${(ry * 11).toFixed(2)}deg)`;
  }
  function frame(now){
    if (!running) return;
    const dt = Math.min((now - last) / 1000, .05); last = now;
    if (mobileMQ.matches){
      if (!nextAuto) nextAuto = now + 3200;
      if (now > nextAuto){ goal++; nextAuto = now + 3200; }
      pos += (goal - pos) * Math.min(dt * 7, 1);
      drawMobile(); return requestAnimationFrame(frame);
    }
    boost *= Math.pow(.18, dt);
    off += ((hover ? 0 : 70) + boost) * dt;
    if (idle){ tx = Math.sin((now - t0) / 2600) * .35; ty = Math.sin((now - t0) / 3300) * .2; }
    const k = Math.min(dt * 4, 1); rx += (ty - rx) * k; ry += (tx - ry) * k;
    draw(); requestAnimationFrame(frame);
  }
  function start(){ if (running || reduce) return; running = true; last = performance.now(); if (!t0) t0 = last; requestAnimationFrame(frame); }

  hero.addEventListener("pointermove", e => {
    const b = hero.getBoundingClientRect(); idle = false;
    tx = ((e.clientX - b.left) / b.width - .5) * 2; ty = ((e.clientY - b.top) / b.height - .5) * 2;
  });
  hero.addEventListener("pointerleave", () => { idle = true; });
  world.addEventListener("pointerover", e => { hover = !!e.target.closest(".ph3d"); });
  world.addEventListener("pointerout", () => { hover = false; });
  world.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList.contains("ph3d")) e.target.click(); });

  size();
  new IntersectionObserver(es => { if (es[0].isIntersecting) start(); else running = false; }, {threshold:.05}).observe(hero);
})();
