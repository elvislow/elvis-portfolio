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
  ["Toyota Alphard Hybrid 2.5 Z", "https://youtube.com/shorts/1lJpSJ4g43w"],
  ["CHING KAI · paper art, digital design, scenography", "https://youtube.com/shorts/WxNbgg-dmYw"],
  ["Namewee MV · behind the scenes", "https://youtu.be/rxSHWOfRCD8"],
  ["Behind the Hustle · Sam Lo, Ep 1", "https://youtube.com/shorts/BuTPC0dPAds"],
  ["MacPherson Noodles Journey", "https://www.youtube.com/shorts/GttJwAdVTwM"],
  ["Behind the Hustle · Sam Lo, Ep 2", "https://youtube.com/shorts/QAgDhBgd5ws"],
  ["Stop doing random workouts. Start sculpting.", "https://youtube.com/shorts/Y7J-W6hf-WA"],
  ["Vivian's Singapore Colour Walk", "https://youtube.com/shorts/zdxdfsjBAWM"],
  ["Jamila's Dance Class", "https://youtube.com/shorts/OoSPR1vrPe4"]
];

const ACCOUNTS = [
  { icon: "tt", short: "TT", name: "@angbrothersfuneral", desc: "TikTok for Ang Brothers Funeral Services", url: "https://www.tiktok.com/@angbrothersfuneral" },
  { icon: "tt", short: "TT", name: "@seonghoefuneral", desc: "TikTok for Seong Hoe Funeral Service", url: "https://www.tiktok.com/@seonghoefuneral" },
  { icon: "xhs", short: "小红书", name: "拍视频的阿杰", desc: "My own Xiaohongshu account", url: "https://www.xiaohongshu.com/user/profile/633fc41a000000001901d571" }
];

const PRESS = [
  { src: "Mediacorp 8world", title: "马国青年拍出丧礼之美", url: "https://www.facebook.com/share/v/1BUpwg9M9Q/", img: "https://www.orientaldaily.com.my/images/uploads/news/2020/AUG_2020/20200805/200802hy04_(2).jpg", cta: "Watch ↗" },
  { src: "HK01", title: "马来西亚青年定格阴阳的爱", url: "https://www.hk01.com/article/508533", img: "https://cdn.hk01.com/di/media/images/dw/20200808/368819266214039552.jpeg/v5MtRLp9lB111-hN2dOGsmZjw96sj2qOlxPB_pcTwf4?v=w1280r16_9", cta: "Read ↗" },
  { src: "Sin Chew Daily", title: "刘铭杰用影像记下最后告别", url: "https://johor.sinchew.com.my/news/20200819/johor/3108571", img: "https://www.orientaldaily.com.my/storage/resize_cache/images/uploads/news-cover/2020/AUG_2020/20200805/200802hy03_(2).jpg/669ff3e81c5e2ef64084e4ae9186e040.jpg", cta: "Read ↗" },
  { src: "Oriental Daily", title: "丧礼记录师不忌讳 记下告别最后时光", url: "https://www.orientaldaily.com.my/news/nation/2020/08/06/356046", img: "img/press/oriental.jpg", cta: "Read ↗" },
  { src: "Feminine", title: "刘铭杰：从生死之间 体悟绽放生命", url: "https://feminine.com.my/news/%e4%b8%a7%e7%a4%bc%e8%ae%b0%e5%bd%95%e5%b8%88%e5%88%98%e9%93%ad%e6%9d%b0%ef%bc%9a%e4%bb%8e%e7%94%9f%e6%ad%bb%e4%b9%8b%e9%97%b4-%e4%bd%93%e6%82%9f%e7%bb%bd%e6%94%be%e7%94%9f%e5%91%bd/", img: "img/press/feminine.jpg", cta: "Read ↗" }
];

const BTS = [
  "https://static.wixstatic.com/media/0f4e8c_68c0cad4a55741beaba38a6be7fa010a~mv2.jpg/v1/fill/w_1600,h_1011,al_c,q_85,enc_avif,quality_auto/0f4e8c_68c0cad4a55741beaba38a6be7fa010a~mv2.jpg",
  "https://static.wixstatic.com/media/0f4e8c_b41ddd28d4ee4b92ac2e4aaffeb53941~mv2.jpg/v1/fill/w_1600,h_1011,al_c,q_85,enc_avif,quality_auto/0f4e8c_b41ddd28d4ee4b92ac2e4aaffeb53941~mv2.jpg",
  "https://static.wixstatic.com/media/0f4e8c_3bfa2fef2c9542bd85706d6dfcc7b49e~mv2.jpg/v1/fill/w_1600,h_1011,al_c,q_85,enc_avif,quality_auto/0f4e8c_3bfa2fef2c9542bd85706d6dfcc7b49e~mv2.jpg",
  "https://static.wixstatic.com/media/0f4e8c_c6caebdafdae416a9922674c65d696ec~mv2.jpg/v1/fill/w_1792,h_1075,al_c,q_85,enc_avif,quality_auto/0f4e8c_c6caebdafdae416a9922674c65d696ec~mv2.jpg",
  "https://static.wixstatic.com/media/0f4e8c_41643477465e49f9847136cb53b1b4f8~mv2.jpg/v1/fill/w_2048,h_1229,al_c,q_90,enc_avif,quality_auto/0f4e8c_41643477465e49f9847136cb53b1b4f8~mv2.jpg",
  "https://static.wixstatic.com/media/0f4e8c_1c7cdae9a00d41a29ba586163cb84873~mv2.jpg/v1/fill/w_2680,h_1608,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/0f4e8c_1c7cdae9a00d41a29ba586163cb84873~mv2.jpg"
];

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

/* work tabs */
const tabs = document.getElementById("workTabs");
const grid = document.getElementById("workGrid");
function showWork(i) {
  const w = WORK[i];
  [...tabs.children].forEach((b, j) => b.setAttribute("aria-selected", j === i));
  document.getElementById("workNote").textContent = w.note;
  document.getElementById("workFile").textContent = w.file;
  grid.className = "grid stagger" + (w.wide ? " wide" : "") + (grid.classList.contains("in") ? " in" : "");
  grid.innerHTML = w.items.map(it => tile(it, w.wide ? "YOUTUBE" : (/instagram/.test(it[1]) ? "REEL" : "SHORT"))).join("");
  if (grid.classList.contains("in")) { grid.classList.remove("in"); void grid.offsetWidth; grid.classList.add("in"); }
}
tabs.innerHTML = WORK.map(w => `<button role="tab" aria-selected="false">${w.label}<span>${w.items.length}</span></button>`).join("");
[...tabs.children].forEach((b, i) => b.addEventListener("click", () => showWork(i)));
showWork(0);

/* IP */
document.getElementById("ipGrid").className = "grid ip stagger";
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
  document.querySelectorAll(".step, .press-card, .acct").forEach(el => {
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
