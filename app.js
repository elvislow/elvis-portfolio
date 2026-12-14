/* =========================================================
   CONTENT — edit this file to add, remove or reorder work.
   YouTube (watch, youtu.be or shorts links) and Instagram
   (reel or post links) are both supported.
   ========================================================= */
const WORK = [
  {
    id: "commercial", label: "Commercials", file: "commercial.film", wide: true,
    note: "Brand films and event videos for Hyundai Motor Group, NUS Business School, Shanghai Fashion Week and more.",
    items: [
      ["Hyundai Motor Group", "https://youtu.be/AXalds_rmyE"],
      ["NUS Business School", "https://youtu.be/h7-2eXjbsDc"],
      ["DEPO Fashion · Power of Vision 2020", "https://youtu.be/k_imUIoZ7P0"],
      ["MEGALABEL · Unlocking The Power Of Us, Ep 2", "https://youtu.be/gd556LJOj8M"],
      ["MEGALABEL · Unlocking The Power Of Us, Ep 1", "https://youtu.be/apk88WlB05g"],
      ["Shanghai Fashion Week 2020 · Official film", "https://youtu.be/AzRiiFb6280"],
      ["移動的美學 · Taiwan stage truck documentary (FTV)", "https://youtu.be/AXFkoyXJdYE"],
      ["STAGE 11/11 · 羅志祥 麻將風雲", "https://youtu.be/zxkJV5KmgbA"]
    ]
  },
  {
    id: "brand", label: "Brand content", file: "brand.shorts",
    note: "Short videos for restaurants, bakeries and museums, shot to make people want to visit.",
    items: [
      ["Fireplace by Bedrock", "https://youtube.com/shorts/RqKsiFO0WaE"],
      ["Swissbake", "https://youtube.com/shorts/joESQvYVZ-k"],
      ["Flames of Bedrock", "https://youtube.com/shorts/MSj6Ix7vKjE"],
      ["Empress · Asian Civilisations Museum", "https://youtube.com/shorts/n8U7gz6RrcQ"],
      ["Bedrock Dining Experience", "https://www.youtube.com/shorts/SOdhQbEuByo"],
      ["Plant-Based Goodness", "https://youtube.com/shorts/XZ3AP_PcK8E"],
      ["MIYOSHI by Fat Cow", "https://youtube.com/shorts/G0zFtEDwMEA"]
    ]
  },
  {
    id: "social", label: "Social content", file: "social.reels",
    note: "Workplace comedy Reels for Instagram, written, shot and edited to get shared in office group chats.",
    items: [
      ["when i try to work with AI 🤡", "https://www.instagram.com/reel/DZwhlYjTt8T/"],
      ["Send to that coworker who arrives at 9 and who's never at their seat…", "https://www.instagram.com/p/DRROJmpE_Cu/"],
      ["This is corporate stability training…", "https://www.instagram.com/reel/DJZHEzUqEnf/"],
      ["Send this to your boss if you dare…", "https://www.instagram.com/reel/DUpP4uEkzlm/"],
      ["What's the answer?", "https://www.instagram.com/reel/DTcl_gsk0Xy/"],
      ["last day pretending i like everyone…", "https://www.instagram.com/reel/DJB76xChrTx/"],
      ["Grateful for the printer that supported my career transition.", "https://www.instagram.com/reel/DTxOcCiE1VL/"],
      ["Some people are chasing dreams, I'm chasing unrealistic KPI…", "https://www.instagram.com/reel/DNXZt-fS3nh/"]
    ]
  }
];

const IP = [
  ["Ang Brothers · Never bring these funeral items home", "https://www.instagram.com/reel/Dfv36fFE56_/"],
  ["Ang Brothers · Why family wear pink at a funeral", "https://www.instagram.com/reel/Dg1oSJVBcLV/"],
  ["Toyota Alphard Hybrid 2.5 Z", "https://youtube.com/shorts/1lJpSJ4g43w"],
  ["CHING KAI · paper art, digital design, scenography", "https://youtube.com/shorts/WxNbgg-dmYw"],
  ["Namewee MV · behind the scenes", "https://youtu.be/rxSHWOfRCD8"],
  ["Behind the Hustle · Sam Lo, Ep 1", "https://youtube.com/shorts/BuTPC0dPAds"],
  ["MacPherson Noodles Journey", "https://www.youtube.com/shorts/GttJwAdVTwM"],
  ["Behind the Hustle · Sam Lo, Ep 2", "https://youtube.com/shorts/QAgDhBgd5ws"],
  ["Stop doing random workouts. Start sculpting.", "https://youtube.com/shorts/Y7J-W6hf-WA"],
  ["Vivian's Singapore Colour Walk", "https://youtube.com/shorts/zdxdfsjBAWM"],
  ["Models Extraordinary · From my classroom to the GAIA stage", "https://www.instagram.com/reel/Dfi5adtyWBr/"],
  ["Bellydance Extraordinaire · Goddess Arrival", "https://www.instagram.com/reel/DbGZrTNP0w-/"]
];

const ACCOUNTS = [
  { icon: "tt", short: "TT", name: "@angbrothersfuneral", desc: "TikTok for Ang Brothers Funeral Services", url: "https://www.tiktok.com/@angbrothersfuneral" },
  { icon: "tt", short: "TT", name: "@seonghoefuneral", desc: "TikTok for Seong Hoe Funeral Service", url: "https://www.tiktok.com/@seonghoefuneral" },
  { icon: "xhs", short: "小红书", name: "拍视频的阿杰", desc: "My own Xiaohongshu account", url: "https://www.xiaohongshu.com/user/profile/633fc41a000000001901d571" }
];

const PRESS = [
  { src: "Mediacorp 8world", title: "马国青年拍出丧礼之美", url: "https://www.facebook.com/share/v/1BUpwg9M9Q/", img: "img/press/mediacorp.jpg", cta: "Watch ↗" },
  { src: "HK01", title: "马来西亚青年定格阴阳的爱", url: "https://www.hk01.com/article/508533", img: "img/press/hk01.jpg", cta: "Read ↗" },
  { src: "Sin Chew Daily", title: "刘铭杰用影像记下最后告别", url: "https://johor.sinchew.com.my/news/20200819/johor/3108571", img: "img/press/sinchew.jpg", cta: "Read ↗" },
  { src: "Oriental Daily", title: "丧礼记录师不忌讳 记下告别最后时光", url: "https://www.orientaldaily.com.my/news/nation/2020/08/06/356046", img: "img/press/oriental.jpg", cta: "Read ↗" },
  { src: "Feminine", title: "刘铭杰：从生死之间 体悟绽放生命", url: "https://feminine.com.my/news/%e4%b8%a7%e7%a4%bc%e8%ae%b0%e5%bd%95%e5%b8%88%e5%88%98%e9%93%ad%e6%9d%b0%ef%bc%9a%e4%bb%8e%e7%94%9f%e6%ad%bb%e4%b9%8b%e9%97%b4-%e4%bd%93%e6%82%9f%e7%bb%bd%e6%94%be%e7%94%9f%e5%91%bd/", img: "img/press/feminine.jpg", cta: "Read ↗" }
];

const BTS = ["img/bts/bts-1.jpg","img/bts/bts-2.jpg","img/bts/bts-3.jpg","img/bts/bts-4.jpg","img/bts/bts-5.jpg","img/bts/bts-6.jpg"];

const BRANDS = ["Hyundai Motor Group", "McLaren", "NUS Business School", "Shanghai Fashion Week", "Hustle Singapore", "MEGALABEL", "DEPO", "Bedrock", "Swissbake", "Fat Cow", "Asian Civilisations Museum"];

/* =========================================================
   RENDERING — no need to touch below this line
   ========================================================= */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function parse(url) {
  let m = url.match(/youtube\.com\/shorts\/([\w-]{11})/);
  if (m) return { kind: "yt", id: m[1], vertical: true };
  m = url.match(/(?:youtu\.be\/|[?&]v=)([\w-]{11})/);
  if (m) return { kind: "yt", id: m[1], vertical: false };
  m = url.match(/tiktok\.com\/@[\w.]+\/video\/(\d+)/);
  if (m) return { kind: "tt", id: m[1], vertical: true };
  m = url.match(/instagram\.com\/(reel|p)\/([\w-]+)/);
  if (m) return { kind: "ig", type: m[1], id: m[2], vertical: true };
  return { kind: "link" };
}

function tile([title, url], tag) {
  const v = parse(url);
  if (v.kind === "yt") {
    return `<button class="tile" data-url="${esc(url)}" aria-label="Play ${esc(title)}">
      <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">
      <span class="t-play"></span>
      <span class="t-meta"><span class="t-tag">${tag}</span><span class="t-title">${esc(title)}</span></span></button>`;
  }
  if (v.kind === "ig") {
    return `<button class="tile" data-url="${esc(url)}" aria-label="Play ${esc(title)}">
      <img src="img/ig/${v.id}.jpg" alt="" loading="lazy" onerror="this.remove()">
      <span class="t-play"></span>
      <span class="t-meta"><span class="t-tag">INSTAGRAM REEL</span><span class="t-title">${esc(title)}</span></span></button>`;
  }
  return `<button class="tile ig" data-url="${esc(url)}" aria-label="Play ${esc(title)}">
    <span class="t-quote">“${esc(title)}”</span>
    <span class="t-play"></span>
    <span class="t-meta"><span class="t-tag">${v.kind === "tt" ? "TIKTOK" : "VIDEO"}</span></span></button>`;
}

/* work: featured stage + rail */
const tabs = document.getElementById("workTabs");
const rail = document.getElementById("workRail");
const stage = document.getElementById("stage");
let cur = { cat: 0, idx: 0 };
function thumbOf(url) {
  const v = parse(url);
  if (v.kind === "yt") return `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
  if (v.kind === "ig") return `img/ig/${v.id}.jpg`;
  return "";
}
function embedOf(url) {
  const v = parse(url);
  if (v.kind === "yt") return `<iframe class="${v.vertical ? "v" : ""}" src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Video"></iframe>`;
  if (v.kind === "ig") return `<iframe class="v" src="https://www.instagram.com/${v.type}/${v.id}/embed" allow="autoplay; encrypted-media" title="Instagram video" style="background:#fff"></iframe>`;
  if (v.kind === "tt") return `<iframe class="v" src="https://www.tiktok.com/embed/v2/${v.id}" allow="autoplay; encrypted-media; fullscreen" title="TikTok video"></iframe>`;
  return "";
}
function setStage(idx, play) {
  const w = WORK[cur.cat], [title, url] = w.items[idx], v = parse(url), th = thumbOf(url);
  cur.idx = idx;
  stage.classList.toggle("playing", !!play);
  document.getElementById("stageBg").style.backgroundImage = th ? `url("${th}")` : "none";
  const ar = v.vertical ? (v.kind === "ig" ? "3/4" : "9/16") : "16/9";
  document.getElementById("stageMedia").innerHTML = play ? embedOf(url)
    : `<div class="poster" style="--ar:${ar};background-image:url('${th}')"></div><span class="big-play"></span>`;
  document.getElementById("stageTag").textContent = w.wide ? "YOUTUBE" : (v.kind === "ig" ? "INSTAGRAM REEL" : "SHORT");
  document.getElementById("stageTitle").textContent = title;
  document.getElementById("stageCount").textContent = String(idx + 1).padStart(2, "0") + " / " + String(w.items.length).padStart(2, "0");
  [...rail.children].forEach((t, j) => t.classList.toggle("on", j === idx));
}
function showWork(i) {
  cur.cat = i;
  const w = WORK[i];
  [...tabs.children].forEach((b, j) => b.setAttribute("aria-selected", j === i));
  document.getElementById("workNote").textContent = w.note;
  rail.className = "rail" + (w.wide ? " wide" : "");
  rail.innerHTML = w.items.map((it, j) => tile(it, w.wide ? "YOUTUBE" : (/instagram/.test(it[1]) ? "REEL" : "SHORT")).replace('<button class="tile', `<button data-j="${j}" class="tile`)).join("");
  rail.scrollLeft = 0;
  setStage(0, false);
}
tabs.innerHTML = WORK.map(w => `<button role="tab" aria-selected="false">${w.label}<span>${w.items.length}</span></button>`).join("");
[...tabs.children].forEach((b, i) => b.addEventListener("click", () => showWork(i)));
/* first time the tabs scroll into view, a highlight walks across them once to show they switch */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let done = false, stop = false;
  const btns = [...tabs.children];
  tabs.addEventListener("pointerdown", () => { stop = true; btns.forEach(b => b.classList.remove("demo")); }, { once: true });
  new IntersectionObserver((es, ob) => es.forEach(e => {
    if (!e.isIntersecting || done) return;
    done = true; ob.disconnect();
    const order = btns.map((_, i) => i).filter(i => i !== cur.cat);
    order.forEach((i, k) => {
      setTimeout(() => { if (!stop) btns[i].classList.add("demo"); }, 700 + k * 650);
      setTimeout(() => btns[i].classList.remove("demo"), 700 + k * 650 + 600);
    });
  }), { threshold: 0.9 }).observe(tabs);
})();
stage.addEventListener("click", () => { if (!stage.classList.contains("playing")) setStage(cur.idx, true); });
rail.addEventListener("click", e => {
  const t = e.target.closest(".tile"); if (!t) return;
  e.stopPropagation(); e.preventDefault();
  setStage(+t.dataset.j, true);
  stage.scrollIntoView({ behavior: "smooth", block: "center" });
}, true);
document.querySelectorAll(".rail-arrows button").forEach(b => b.addEventListener("click", () => rail.scrollBy({ left: b.dataset.dir * rail.clientWidth * .8, behavior: "smooth" })));
showWork(0);

/* IP */
document.getElementById("ipGrid").innerHTML = IP.map(it => tile(it, "CREATOR IP")).join("");
document.getElementById("accounts").innerHTML = ACCOUNTS.map(a => `
  <a class="acct" href="${a.url}" target="_blank" rel="noopener">
    <span class="ico ${a.icon}">${a.short}</span>
    <span><b>${esc(a.name)}</b><small>${esc(a.desc)}</small></span>
    <span class="go">↗</span></a>`).join("");

/* press */
document.getElementById("pressList").innerHTML = PRESS.map(p => `
  <a class="press-card" href="${p.url}" target="_blank" rel="noopener">
    <div class="thumb"><img src="${p.img}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()"><span class="src">${esc(p.src)}</span></div>
    <div class="body"><h3>${esc(p.title)}</h3><span class="more">${p.cta}</span></div></a>`).join("");

/* bts */
document.getElementById("bts-strip").innerHTML = BTS.map((u, i) => `<img src="${u}" alt="Elvis Low behind the scenes, photo ${i + 1}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`).join("");

/* marquee */
const row = BRANDS.map(b => `<span>${esc(b)}</span>`).join("");
document.getElementById("marquee").innerHTML = row + row;

/* modal player */
const modal = document.getElementById("modal"), box = document.getElementById("modalBox"), ext = document.getElementById("modalExt");
function openVideo(url) {
  const v = parse(url);
  box.className = "modal-box";
  if (v.kind === "yt") {
    if (v.vertical) box.classList.add("vert");
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Video"></iframe>`;
  } else if (v.kind === "ig") {
    box.classList.add("ig");
    box.innerHTML = `<iframe src="https://www.instagram.com/${v.type}/${v.id}/embed" allow="autoplay; encrypted-media" title="Instagram video"></iframe>`;
  } else if (v.kind === "tt") {
    box.classList.add("ig");
    box.innerHTML = `<iframe src="https://www.tiktok.com/embed/v2/${v.id}" allow="autoplay; encrypted-media; fullscreen" title="TikTok video"></iframe>`;
  } else { window.open(url, "_blank"); return; }
  ext.href = url;
  modal.classList.add("open");
  document.documentElement.style.overflow = "hidden";
}
function closeVideo() {
  modal.classList.remove("open");
  document.documentElement.style.overflow = "";
  setTimeout(() => { box.innerHTML = ""; }, 250);
}
document.addEventListener("click", e => {
  const t = e.target.closest(".tile");
  if (t) openVideo(t.dataset.url);
});
document.getElementById("modalClose").addEventListener("click", closeVideo);
modal.addEventListener("click", e => { if (e.target === modal) closeVideo(); });
addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeVideo(); });

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal,.lines,.stagger").forEach(el => io.observe(el));

/* footer marquee */
const fm = document.getElementById("footMarquee");
if (fm) { const r = BRANDS.map(b => `<span>${esc(b)}</span>`).join(""); fm.innerHTML = r + r; }

/* scroll-driven: proof cards fan out from a stack, work panels grow in */
const fan = document.querySelector("[data-fan]");
const panels = [...document.querySelectorAll('[data-scrub="panel"]')];
const fanBase = [[-2.2, 36], [1.2, 0], [-1, 24]];
function scrub() {
  const vh = innerHeight;
  if (fan && innerWidth > 860) {
    const r = fan.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * .75)));
    const e = 1 - Math.pow(1 - p, 3);
    [...fan.children].forEach((c, i) => {
      const dx = (1 - i) * (1 - e) * 105;           // stacked in the middle, then spread
      const rot = fanBase[i][0] * e + (i - 1) * 9 * (1 - e);
      c.style.transform = `translate(${dx}%, ${fanBase[i][1] * e + (1 - e) * 60}px) rotate(${rot}deg)`;
      c.style.opacity = .2 + .8 * Math.min(1, p * 1.6);
    });
  }
  panels.forEach(el => {
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * .6)));
    const e = 1 - Math.pow(1 - p, 3);
    el.style.transform = `perspective(1200px) rotateX(${(1 - e) * 14}deg) scale(${.9 + .1 * e})`;
  });
  requestAnimationFrame(scrub);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(scrub);

/* active dock item */
const links = [...document.querySelectorAll(".pill a")];
const secs = links.map(a => document.getElementById(a.dataset.sec));
addEventListener("scroll", () => {
  const y = scrollY + innerHeight * .4;
  let cur = "top";
  secs.forEach(s => { if (s && s.offsetTop <= y) cur = s.id; });
  links.forEach(a => a.classList.toggle("active", a.dataset.sec === cur));
}, { passive: true });

/* intro: trace -> fill -> iris open */
const nav = document.querySelector(".pill-nav");
function finishIntro() {
  document.documentElement.classList.remove("loading");
  document.body.classList.add("ready");
  setTimeout(() => nav.classList.add("shown"), 500);
}
const loader = document.getElementById("loader");
if (loader) {
  const start = () => setTimeout(() => {
    loader.classList.add("iris");
    const t0 = performance.now(), dur = 900, ease = t => 1 - Math.pow(1 - t, 3);
    let revealed = false;
    (function step(now) {
      const t = Math.min(1, (now - t0) / dur);
      loader.style.setProperty("--iris", (ease(t) * 105) + "%");
      if (!revealed && t > .15) { revealed = true; finishIntro(); }
      if (t < 1) requestAnimationFrame(step);
      else { loader.classList.add("done"); setTimeout(() => loader.remove(), 500); }
    })(t0);
    try { sessionStorage.setItem("intro", "1"); } catch (e) {}
  }, 2050);
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
} else {
  nav.classList.add("shown");
}

/* 3D tilt on cards (desktop pointers only) */
if (matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".press-card, .acct").forEach(el => {
    el.classList.add("tilt");
    const max = el.classList.contains("panel-frame") ? 3 : 9;
    let base = "";
    el.addEventListener("pointerenter", () => { base = getComputedStyle(el).transform === "none" ? "" : ""; el.style.transition = "transform .15s ease-out"; });
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateZ(0)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)"; el.style.transform = ""; });
  });
}

/* ===== count-up numbers ===== */
const fmt = n => n.toLocaleString("en-US");
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now(), dur = 1600;
  cio.unobserve(el);
  (function step(now) {
    const p = Math.min(1, (now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 4)));
    el.textContent = fmt(v) + (p === 1 ? suf : "");
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}), { threshold: .6 });
document.querySelectorAll("[data-count]").forEach(el => { el.textContent = "0"; cio.observe(el); });

/* ===== website slideshows: cycle on hover (and when visible on touch screens) ===== */
document.querySelectorAll(".site-shot.slides").forEach(box => {
  const imgs = [...box.querySelectorAll("img")], dots = [...box.querySelectorAll(".site-dots i")];
  let i = 0, timer = null;
  const show = n => {
    imgs.forEach((im, k) => { im.classList.toggle("on", k === n); im.classList.toggle("out", k === i && k !== n); });
    dots.forEach((d, k) => d.classList.toggle("on", k === n));
    i = n;
  };
  show(0);
  const start = () => { if (!timer) timer = setInterval(() => show((i + 1) % imgs.length), 1500); };
  const stop = () => { clearInterval(timer); timer = null; };
  const card = box.closest(".site");
  if (matchMedia("(hover: hover)").matches) {
    card.addEventListener("pointerenter", () => { show((i + 1) % imgs.length); start(); });
    card.addEventListener("pointerleave", () => { stop(); });
  } else {
    new IntersectionObserver(([e]) => e.isIntersecting ? start() : stop(), { threshold: .5 }).observe(box);
  }
});

/* ===== pinned horizontal sections ===== */
const hsecs = [...document.querySelectorAll(".hsec")].map(sec => ({
  sec, pin: sec.querySelector(".hpin"), track: sec.querySelector(".htrack"), bar: sec.querySelector(".hpin-progress i")
}));
function layoutH() {
  hsecs.forEach(h => {
    if (innerWidth <= 860) { h.pin.style.height = ""; h.dist = 0; return; }
    const inner = h.pin.querySelector(".hpin-inner");
    const visible = inner.clientWidth - h.track.offsetLeft;
    h.dist = Math.max(0, h.track.scrollWidth - visible);
    h.pin.style.height = (innerHeight + h.dist) + "px";
  });
}
function tickH() {
  hsecs.forEach(h => {
    if (!h.dist) { h.track.style.transform = ""; return; }
    const top = h.pin.getBoundingClientRect().top;
    const p = Math.min(1, Math.max(0, -top / h.dist));
    h.track.style.transform = `translate3d(${-p * h.dist}px,0,0)`;
    if (h.bar) h.bar.style.width = (p * 100) + "%";
  });
  requestAnimationFrame(tickH);
}
addEventListener("resize", layoutH); addEventListener("load", layoutH); layoutH(); requestAnimationFrame(tickH);

/* ===== filmstrip: drag + gentle drift ===== */
(() => {
  const film = document.getElementById("film"), track = document.getElementById("bts-strip");
  if (!film) return;
  track.innerHTML += track.innerHTML;               // loop
  let x = 0, v = -0.35, drag = false, lx = 0, vel = 0;
  film.addEventListener("pointerdown", e => { drag = true; lx = e.clientX; vel = 0; film.setPointerCapture(e.pointerId); });
  film.addEventListener("pointermove", e => { if (!drag) return; const d = e.clientX - lx; lx = e.clientX; x += d; vel = d; });
  const end = () => { drag = false; };
  film.addEventListener("pointerup", end); film.addEventListener("pointercancel", end);
  (function loop() {
    const half = track.scrollWidth / 2;
    if (!drag) { vel *= .94; x += vel + v; }
    if (x < -half) x += half; if (x > 0) x -= half;
    track.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(loop);
  })();
})();

/* ===== about: read more on phones ===== */
const rm = document.getElementById("readMore");
if (rm) rm.addEventListener("click", () => document.getElementById("aboutText").classList.add("open"));
