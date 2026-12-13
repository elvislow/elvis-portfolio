/* TechText: dashed outline letters that react to the pointer.
   Reveal per letter, pointer push, drag, click kick, specks, Figma-style selection, gradient sweep. */
(function () {
  const host = document.getElementById("techText");
  if (!host) return;
  const TEXT = host.dataset.text || "ELVIS";
  const NS = "http://www.w3.org/2000/svg";
  const FS = 300, TRACK = -0.05 * FS, REACH = 200, SOFT = 0.7, BOUNCE = 0.4;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (n, a = {}, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };

  const svg = el("svg", { class: "tt-svg", role: "img", "aria-label": TEXT }, host);
  const defs = el("defs", {}, svg);
  const grad = el("linearGradient", { id: "ttSweep", gradientUnits: "userSpaceOnUse", x1: 0, y1: 0, x2: 600, y2: 0 }, defs);
  [["0", "#f240b6"], [".45", "#ac2f95"], [".5", "#b8ff2e"], [".55", "#ac2f95"], ["1", "#f240b6"]]
    .forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, grad));
  grad.setAttribute("spreadMethod", "repeat");
  const gSpecks = el("g", { class: "tt-specks" }, svg);
  const gLetters = el("g", {}, svg);
  const gSel = el("g", { class: "tt-sel" }, svg);

  const letters = [...TEXT].map((ch, i) => {
    const g = el("g", { class: "tt-l" }, gLetters);
    const hit = el("rect", { class: "tt-hit", fill: "transparent" }, g);
    const ghost = el("text", { class: "tt-ghost", "font-size": FS }, g); ghost.textContent = ch;
    const t = el("text", { class: "tt-stroke", "font-size": FS, stroke: "url(#ttSweep)" }, g); t.textContent = ch;
    return { ch, i, g, t, ghost, hit, x: 0, w: 0, h: 0, ox: 0, oy: 0, vx: 0, vy: 0, r: 0, vr: 0, s: 0, drag: false, shown: false };
  });

  let W = 0, H = 0, TOP = 0;
  function layout() {
    let x = 0, top = Infinity, bottom = -Infinity;
    letters.forEach(L => {
      L.t.setAttribute("x", 0); L.ghost.setAttribute("x", 0);
      const b = L.t.getBBox();
      L.w = b.width; L.bx = b.x; top = Math.min(top, b.y); bottom = Math.max(bottom, b.y + b.height);
      L.x = x - b.x; x += b.width + TRACK + FS * 0.06;
    });
    W = x - TRACK - FS * 0.06; TOP = top; H = bottom - top;
    letters.forEach(L => {
      L.cx = L.x + L.bx + L.w / 2; L.cy = top + H / 2; L.h = H;
      L.hit.setAttribute("x", L.bx); L.hit.setAttribute("y", top); L.hit.setAttribute("width", L.w); L.hit.setAttribute("height", H);
    });
    const pad = 40;
    svg.setAttribute("viewBox", `${-pad} ${top - pad} ${W + pad * 2} ${H + pad * 2}`);
  }

  /* specks */
  const specks = Array.from({ length: 15 }, () => {
    const c = el("circle", { r: 2 + Math.random() * 3, fill: Math.random() < .3 ? "#b8ff2e" : "#f240b6" }, gSpecks);
    return { c, x: 0, y: 0, vx: 0, vy: 0, life: 0, home: Math.random() };
  });
  function placeSpeck(s) {
    s.x = Math.random() * W; s.y = TOP + Math.random() * H;
    s.vx = (Math.random() - .5) * .4; s.vy = (Math.random() - .5) * .4; s.life = 1;
  }
  function burst(L) {
    specks.forEach((s, k) => {
      if (k % 2) return;
      const a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 8;
      s.x = L.cx + L.ox; s.y = L.cy + L.oy; s.vx = Math.cos(a) * v; s.vy = Math.sin(a) * v; s.life = 1;
    });
  }

  /* Figma-style selection */
  const selRect = el("rect", { class: "tt-box" }, gSel);
  const handles = [0, 1, 2, 3].map(() => el("rect", { class: "tt-h", width: 14, height: 14 }, gSel));
  const tagBg = el("rect", { class: "tt-tag", rx: 4, height: 30 }, gSel);
  const tagTx = el("text", { class: "tt-tagtx" }, gSel);
  let sel = null;
  function drawSel() {
    if (!sel) { gSel.style.opacity = 0; return; }
    gSel.style.opacity = 1;
    const L = sel, x = L.x + L.bx + L.ox - 10, y = TOP + L.oy - 10, w = L.w + 20, h = H + 20;
    gSel.setAttribute("transform", `rotate(${L.r} ${L.cx + L.ox} ${L.cy + L.oy})`);
    selRect.setAttribute("x", x); selRect.setAttribute("y", y); selRect.setAttribute("width", w); selRect.setAttribute("height", h);
    [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].forEach(([hx, hy], k) => { handles[k].setAttribute("x", hx - 7); handles[k].setAttribute("y", hy - 7); });
    const label = `${L.ch} · ${Math.round(w)} × ${Math.round(h)}`;
    tagTx.textContent = label;
    const tw = label.length * 13 + 20;
    tagBg.setAttribute("x", x + w / 2 - tw / 2); tagBg.setAttribute("y", y + h + 14); tagBg.setAttribute("width", tw);
    tagTx.setAttribute("x", x + w / 2); tagTx.setAttribute("y", y + h + 35);
  }

  /* pointer */
  const P = { x: -9999, y: -9999, in: false };
  function toSvg(e) {
    const m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 };
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const q = pt.matrixTransform(m.inverse()); return { x: q.x, y: q.y };
  }
  let dragL = null, start = null, moved = false;
  svg.addEventListener("pointermove", e => {
    const q = toSvg(e); P.x = q.x; P.y = q.y; P.in = true;
    if (dragL) {
      dragL.ox = q.x - start.x; dragL.oy = q.y - start.y;
      if (Math.hypot(dragL.ox - start.ox, dragL.oy - start.oy) > 6) moved = true;
    } else {
      const hit = letters.find(L => q.x > L.x + L.bx + L.ox && q.x < L.x + L.bx + L.ox + L.w && q.y > TOP + L.oy && q.y < TOP + H + L.oy);
      sel = hit || null;
    }
    wake();
  });
  svg.addEventListener("pointerleave", () => { P.in = false; if (!dragL) sel = null; });
  letters.forEach(L => {
    L.g.addEventListener("pointerdown", e => {
      e.preventDefault(); svg.setPointerCapture(e.pointerId);
      const q = toSvg(e); dragL = L; sel = L; moved = false; L.drag = true;
      start = { x: q.x - L.ox, y: q.y - L.oy, ox: L.ox, oy: L.oy };
      wake();
    });
  });
  svg.addEventListener("pointerup", () => {
    if (!dragL) return;
    const L = dragL; L.drag = false; dragL = null;
    if (!moved) { /* click kick */
      L.vx += (Math.random() - .5) * 30; L.vy -= 18 + Math.random() * 14; L.vr += (Math.random() - .5) * 30; burst(L);
    } else { L.vr += (Math.random() - .5) * 10; }
    wake();
  });

  /* loop */
  let raf = 0, visible = false, t0 = performance.now(), sweep = 0, dash = 0;
  function wake() { if (!raf && visible) raf = requestAnimationFrame(tick); }
  function tick(now) {
    raf = 0;
    const dt = Math.min(.05, (now - t0) / 1000); t0 = now;
    const k = 1 - BOUNCE * 0.6;             // spring damping from bounce
    let busy = false;
    letters.forEach(L => {
      if (!L.shown) return;
      if (!L.drag) {
        let fx = -L.ox * 120, fy = -L.oy * 120;
        if (P.in && !dragL) {
          const dx = L.cx + L.ox - P.x, dy = L.cy + L.oy - P.y, d = Math.hypot(dx, dy);
          if (d < REACH * 1.6 && d > 0.1) {
            const f = Math.pow(1 - d / (REACH * 1.6), 1 / SOFT) * 5000;
            fx += dx / d * f; fy += dy / d * f;
          }
        }
        L.vx = (L.vx + fx * dt) * Math.pow(k * 0.06, dt);
        L.vy = (L.vy + fy * dt) * Math.pow(k * 0.06, dt);
        L.ox += L.vx * dt * 8; L.oy += L.vy * dt * 8;
      }
      const tr = L.drag ? (L.ox - start.ox) * 0.05 : 0;
      L.vr = (L.vr + (tr - L.r) * 90 * dt) * Math.pow(0.04, dt);
      L.r += L.vr * dt * 8;
      L.s = Math.min(1, L.s + dt * 2.2);
      const e = 1 - Math.pow(1 - L.s, 3);
      L.g.setAttribute("transform", `translate(${L.x + L.ox} ${L.oy + (1 - e) * 120}) rotate(${L.r} ${L.cx - L.x} ${L.cy})`);
      L.g.style.opacity = e;
      if (Math.abs(L.ox) + Math.abs(L.oy) + Math.abs(L.vx) + Math.abs(L.vy) + Math.abs(L.r) > .3 || L.s < 1 || L.drag) busy = true;
    });
    specks.forEach(s => {
      s.x += s.vx; s.y += s.vy; s.vx *= .96; s.vy *= .96;
      s.vx += (Math.random() - .5) * .08; s.vy += (Math.random() - .5) * .08;
      if (s.x < -30 || s.x > W + 30 || s.y < TOP - 30 || s.y > TOP + H + 30) placeSpeck(s);
      s.c.setAttribute("cx", s.x); s.c.setAttribute("cy", s.y);
    });
    if (!reduce) {
      sweep = (sweep + dt * 160) % 1200; dash = (dash - dt * 14);
      grad.setAttribute("gradientTransform", `translate(${sweep} 0)`);
      letters.forEach(L => L.t.style.strokeDashoffset = dash);
    }
    drawSel();
    if (visible) raf = requestAnimationFrame(tick);
  }

  function revealAll() {
    letters.forEach((L, i) => setTimeout(() => { L.shown = true; wake(); }, reduce ? 0 : i * 140));
  }
  const go = () => {
    layout(); specks.forEach(placeSpeck);
    letters.forEach(L => { L.g.style.opacity = 0; });
    let revealed = false;
    new IntersectionObserver(es => es.forEach(en => {
      visible = en.isIntersecting;
      if (visible && !revealed) { revealed = true; revealAll(); }
      if (visible) wake(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }), { threshold: 0.25 }).observe(host);
  };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go);
  addEventListener("resize", () => layout());
})();
