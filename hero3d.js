// 3D layer for the whole site:
//  1) hero: a dense, colourful field of phones, screens and 3D stickers
//  2) rails: 3D stickers floating down the page margins as you scroll
import * as THREE from "./vendor/three.module.min.js";

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile = innerWidth < 700 || matchMedia("(pointer: coarse)").matches;
function supportsGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); }
  catch (e) { return false; }
}

const PALETTE = [0xf240b6, 0xce37a6, 0xac2f95, 0x892787, 0x651f76, 0x441766, 0xffffff, 0xfbd3ee, 0xb8ff2e, 0xffd600];
const IDS = ["AXalds_rmyE", "h7-2eXjbsDc", "AzRiiFb6280", "RqKsiFO0WaE", "joESQvYVZ-k", "n8U7gz6RrcQ",
  "G0zFtEDwMEA", "rxSHWOfRCD8", "BuTPC0dPAds", "GttJwAdVTwM", "k_imUIoZ7P0", "zdxdfsjBAWM",
  "1lJpSJ4g43w", "SOdhQbEuByo", "gd556LJOj8M", "MSj6Ix7vKjE"];

/* ---------------- geometry kit ---------------- */
function rounded(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
function extrude(shape, depth, bevel = .05) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 6 });
  g.center();
  return g;
}
function screenGeo(w, h, r, z) {
  const g = new THREE.ShapeGeometry(rounded(w, h, r), 4);
  const uv = g.attributes.uv, p = g.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
  g.translate(0, 0, z);
  return g;
}
function heartShape(s = 1) {
  const h = new THREE.Shape();
  h.moveTo(0, -.9 * s);
  h.bezierCurveTo(-.2 * s, -.65 * s, -1.05 * s, -.15 * s, -1.05 * s, .35 * s);
  h.bezierCurveTo(-1.05 * s, .85 * s, -.45 * s, 1.05 * s, 0, .6 * s);
  h.bezierCurveTo(.45 * s, 1.05 * s, 1.05 * s, .85 * s, 1.05 * s, .35 * s);
  h.bezierCurveTo(1.05 * s, -.15 * s, .2 * s, -.65 * s, 0, -.9 * s);
  return h;
}
function starShape(points = 8, outer = 1, inner = .42) {
  const s = new THREE.Shape();
  for (let i = 0; i <= points * 2; i++) {
    const a = (i / (points * 2)) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? inner : outer;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    i ? s.lineTo(x, y) : s.moveTo(x, y);
  }
  return s;
}
function triShape(s = .45) {
  const t = new THREE.Shape();
  t.moveTo(-s * .7, -s); t.lineTo(s * 1.05, 0); t.lineTo(-s * .7, s); t.lineTo(-s * .7, -s);
  return t;
}

// Each type: list of parts. part.tint=true -> takes the instance colour.
function buildTypes() {
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .35, metalness: 0 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x15151c, roughness: .3, metalness: .5 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x0a0a2a, roughness: .1, metalness: .8 });
  const tint = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .32, metalness: .08 });

  const types = {};
  const device = (w, h, r) => {
    const back = screenGeo(w - .16, h - .16, r * .7, .14); back.rotateY(Math.PI);   // same picture on the back, readable from behind
    return { w, h, r, parts: [{ geo: extrude(rounded(w, h, r), .14, .05), mat: tint, tint: true }], screen: screenGeo(w - .16, h - .16, r * .7, .14), screenBack: back };
  };
  types.phone = device(1.5, 2.75, .22);
  types.screen = device(2.6, 1.55, .16);
  types.post = device(1.9, 1.9, .2);

  types.heart = { parts: [{ geo: extrude(heartShape(), .45, .12), mat: tint, tint: true }] };
  types.star = { parts: [{ geo: extrude(starShape(), .38, .08), mat: tint, tint: true }] };

  const tri = extrude(triShape(), .16, .04); tri.translate(.06, 0, .32);
  const triBack = tri.clone(); triBack.rotateY(Math.PI);
  types.play = { parts: [{ geo: extrude(rounded(2, 1.45, .42), .4, .1), mat: tint, tint: true }, { geo: tri, mat: white }, { geo: triBack, mat: white }] };

  const lens = new THREE.CylinderGeometry(.42, .48, .7, 28); lens.rotateX(Math.PI / 2); lens.translate(0, -.05, .6);
  const glassG = new THREE.CircleGeometry(.36, 28); glassG.translate(0, -.05, .96);
  const reelA = new THREE.CylinderGeometry(.42, .42, .16, 28); reelA.rotateZ(Math.PI / 2); reelA.translate(-.35, 1.05, 0);
  const reelB = reelA.clone(); reelB.translate(.85, .05, 0);
  types.camera = {
    parts: [
      { geo: extrude(rounded(1.9, 1.25, .2), .8, .08), mat: tint, tint: true },
      { geo: lens, mat: dark }, { geo: glassG, mat: glass }, { geo: reelA, mat: dark }, { geo: reelB, mat: dark }
    ]
  };
  const ring = new THREE.TorusGeometry(.8, .3, 18, 40);
  types.ring = { parts: [{ geo: ring, mat: tint, tint: true }] };

  // film reel: disc with holes + hub
  const reel = new THREE.Shape(); reel.absarc(0, 0, 1, 0, Math.PI * 2, false);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, h = new THREE.Path(); h.absarc(Math.cos(a) * .55, Math.sin(a) * .55, .2, 0, Math.PI * 2, true); reel.holes.push(h); }
  const hub = new THREE.CylinderGeometry(.18, .18, .4, 20); hub.rotateX(Math.PI / 2);
  types.reel = { parts: [{ geo: extrude(reel, .18, .05), mat: tint, tint: true }, { geo: hub, mat: dark }] };

  // clapperboard: slab + striped hinged bar
  const stripeTex = (() => {
    const c = document.createElement("canvas"); c.width = 256; c.height = 32;
    const x = c.getContext("2d"); x.fillStyle = "#111"; x.fillRect(0, 0, 256, 32); x.fillStyle = "#fff";
    for (let i = -1; i < 9; i++) { x.beginPath(); x.moveTo(i * 32, 32); x.lineTo(i * 32 + 16, 0); x.lineTo(i * 32 + 32, 0); x.lineTo(i * 32 + 16, 32); x.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const bar = new THREE.BoxGeometry(2.2, .38, .14); bar.rotateZ(.18); bar.translate(.05, 1.0, 0);
  types.clapper = { parts: [{ geo: extrude(rounded(2.2, 1.6, .1), .14, .03), mat: tint, tint: true }, { geo: bar, mat: new THREE.MeshStandardMaterial({ map: stripeTex, roughness: .4 }) }] };
  return types;
}


/* ---------------- glass look (header) ---------------- */
function studioEnv(renderer) {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 512;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#2a0f4f"); g.addColorStop(.45, "#7a2a8f"); g.addColorStop(.6, "#f240b6"); g.addColorStop(1, "#160a2e");
  x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
  // softbox strips = the bright streaks you see sliding across glass
  const strip = (cx, cy, w, h, col, a) => { x.globalAlpha = a; x.fillStyle = col; x.filter = "blur(6px)"; x.fillRect(cx, cy, w, h); x.filter = "none"; x.globalAlpha = 1; };
  strip(120, 60, 60, 300, "#ffffff", .95); strip(420, 40, 260, 40, "#ffffff", .9); strip(760, 120, 50, 260, "#d8ffef", .8);
  strip(560, 300, 180, 26, "#b8ff2e", .7); strip(40, 380, 220, 30, "#ffd3f1", .8); strip(900, 40, 40, 180, "#ffffff", .9);
  const tex = new THREE.CanvasTexture(c); tex.mapping = THREE.EquirectangularReflectionMapping; tex.colorSpace = THREE.SRGBColorSpace;
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromEquirectangular(tex).texture; tex.dispose(); pm.dispose();
  return env;
}
function glassMaterial(env, opacity = .22) {
  const m = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, roughness: .06, metalness: 0, transparent: true, opacity, depthWrite: false,
    envMap: env, envMapIntensity: 1.6, clearcoat: 1, clearcoatRoughness: .04,
    iridescence: .55, iridescenceIOR: 1.35, iridescenceThicknessRange: [180, 520],
    specularIntensity: 1, ior: 1.5, side: THREE.DoubleSide
  });
  // bright, more opaque edges (fresnel) so each piece reads as thick glass
  m.onBeforeCompile = sh => {
    sh.fragmentShader = sh.fragmentShader.replace("#include <dithering_fragment>", `#include <dithering_fragment>
      vec3 vdir = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(vViewPosition);
      float fr = pow(1.0 - abs(dot(vdir, normalize(vNormal))), 2.2);
      gl_FragColor.rgb += fr * 0.45;
      gl_FragColor.a = clamp(gl_FragColor.a + fr * 0.75, 0.0, 1.0);`);
  };
  return m;
}
function glassify(types, env, opacity) {
  const glass = glassMaterial(env, opacity);
  const frost = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .35, transmission: 0, transparent: true, opacity: .85, envMap: env, envMapIntensity: 1.2, clearcoat: 1 });
  const smoke = glassMaterial(env, Math.min(.6, (opacity || .22) + .25)); smoke.color.set(0x2a1846);
  const out = {};
  for (const k in types) {
    const T = types[k];
    out[k] = Object.assign({}, T, {
      parts: T.parts.map(p => p.tint ? Object.assign({}, p, { mat: glass }) : p.mat.map ? p : (p.mat.color && p.mat.color.getHex() === 0xffffff ? Object.assign({}, p, { mat: frost }) : Object.assign({}, p, { mat: smoke })))
    });
  }
  out._frost = frost;
  return out;
}

/* ---------------- instancing helper ---------------- */
function instanceSet(scene, types, objs, screens) {
  // group objects by type
  const byType = {};
  objs.forEach(o => (byType[o.type] = byType[o.type] || []).push(o));
  const meshes = [];
  for (const tname in byType) {
    const list = byType[tname], T = types[tname];
    T.parts.forEach(p => {
      const im = new THREE.InstancedMesh(p.geo, p.mat, list.length);
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.frustumCulled = false;
      if (p.tint) list.forEach((o, i) => im.setColorAt(i, new THREE.Color(o.color)));
      scene.add(im); meshes.push(im);
      list.forEach((o, i) => (o.slots = o.slots || []).push([im, i]));
    });
    if (T.screen && screens) {
      // one mesh per thumbnail for this device type
      const byTex = {};
      list.forEach(o => (byTex[o.tex] = byTex[o.tex] || []).push(o));
      for (const t in byTex) {
        const faces = T.screenBack ? [T.screen, T.screenBack] : [T.screen];
        // back face uses a different thumbnail so the two sides differ
        faces.forEach((geo, side) => {
          const im = new THREE.InstancedMesh(geo, screens(T, (+t + side * 5) % IDS.length), byTex[t].length);
          im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.frustumCulled = false;
          scene.add(im); meshes.push(im);
          byTex[t].forEach((o, i) => o.slots.push([im, i]));
        });
      }
    }
  }
  return meshes;
}

function lights(scene) {
  scene.add(new THREE.HemisphereLight(0xffffff, 0x6a5cff, 2.1));
  const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(5, 8, 10); scene.add(key);
  const pink = new THREE.DirectionalLight(0xff6ac1, 1.4); pink.position.set(-8, -4, 6); scene.add(pink);
  const cyan = new THREE.DirectionalLight(0x6ae8ff, 1.0); cyan.position.set(8, -6, -4); scene.add(cyan);
}

/* ---------------- HERO ---------------- */
function hero(types) {
  const host = document.getElementById("hero3d");
  if (!host) return;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, .1, 140);
  const world = new THREE.Group(); scene.add(world);
  lights(scene);
  const env = studioEnv(renderer);
  scene.environment = env;
  types = glassify(types, env);

  const loader = new THREE.TextureLoader(); loader.setCrossOrigin("anonymous");
  const cache = {};
  const screens = (T, t) => {
    const key = T.w + "_" + t;
    if (cache[key]) return cache[key];
    const m = new THREE.MeshBasicMaterial({ color: 0x1b1b6e });
    loader.load(`https://i.ytimg.com/vi/${IDS[t]}/hqdefault.jpg`, tex => {
      tex.colorSpace = THREE.SRGBColorSpace;
      const sa = (T.w - .16) / (T.h - .16);
      if (sa < 4 / 3) { const rx = sa / (4 / 3); tex.repeat.set(rx, 1); tex.offset.set((1 - rx) / 2, 0); }
      else { const ry = Math.min(.75, (4 / 3) / sa); tex.repeat.set(1, ry); tex.offset.set(0, (1 - ry) / 2); }
      m.map = tex; m.color.set(0xffffff); m.needsUpdate = true;
    });
    return (cache[key] = m);
  };

  // mostly video objects; a few decorative ones
  // only video previews (with real thumbnails) and play buttons
  const MIX = ["phone", "play", "screen", "phone", "post", "play", "screen", "phone", "play", "post"];
  const VIDEO = new Set(["play", "phone", "camera", "screen", "clapper", "reel", "post"]);
  const COUNT = mobile ? 130 : 330;
  const aspect = innerWidth / innerHeight;
  const sx = aspect < .8 ? .42 : 1, sy = aspect < .8 ? 1.35 : 1;
  const objs = [];
  for (let i = 0; i < COUNT; i++) {
    let x, y, z;
    do {
      z = 9 - Math.pow(Math.random(), .8) * 62;
      const spread = 1 + (9 - z) / 30;
      x = (Math.random() - .5) * 34 * spread * sx;
      y = (Math.random() - .5) * 20 * spread * sy;
    } while (Math.abs(x) < 10 * sx && Math.abs(y) < 5 && z > -12);
    const type = MIX[i % MIX.length];
    objs.push({
      type, tex: i % IDS.length, color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      home: new THREE.Vector3(x, y, z), size: ((type === "phone" || type === "screen" || type === "post" ? .75 : .6) + Math.random() * .45) * (VIDEO.has(type) ? 1.5 : 1) * 1.5,
      rot: new THREE.Euler((Math.random() - .5) * 1.5, (Math.random() - .5) * 2, (Math.random() - .5) * .9),
      spin: (Math.random() - .5) * .6, bob: Math.random() * Math.PI * 2, delay: Math.random() * .7,
      push: new THREE.Vector3(), pos: new THREE.Vector3()
    });
  }
  const meshes = instanceSet(world, types, objs, screens);
  meshes.forEach(m => m.instanceColor && (m.instanceColor.needsUpdate = true));

  const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  let lastMove = -1e9;
  addEventListener("pointermove", e => {
    lastMove = performance.now();
    target.x = (e.clientX / innerWidth) * 2 - 1;
    target.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.fov = w / h < .8 ? 64 : 45; camera.updateProjectionMatrix();
  }
  resize(); addEventListener("resize", resize);

  const born = performance.now() + (document.getElementById("loader") ? 1900 : 0);
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e3 = new THREE.Euler(), p3 = new THREE.Vector3(), s3 = new THREE.Vector3();
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), tmp = new THREE.Vector3(), inv = new THREE.Matrix4();
  let last = performance.now(), t = 0;

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) { last = now; return; }
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!reduce) t += dt;
    if (now - lastMove > 2500) { target.x = Math.sin(t * .35) * .55; target.y = Math.sin(t * .27 + 1) * .35; }
    const k = 1 - Math.exp(-dt * 6.5);
    cur.x += (target.x - cur.x) * k; cur.y += (target.y - cur.y) * k;

    const sp = Math.min(1.4, scrollY / innerHeight);
    camera.position.set(cur.x * 6, -cur.y * 3.6, 17 - sp * 26);
    camera.lookAt(cur.x * 1.5, -cur.y, camera.position.z - 18);
    world.rotation.y = cur.x * .32; world.rotation.x = cur.y * .18;
    world.updateMatrixWorld();

    ndc.set(cur.x, -cur.y); ray.setFromCamera(ndc, camera);
    inv.copy(world.matrixWorld).invert();
    const ro = ray.ray.origin.clone().applyMatrix4(inv), rd = ray.ray.direction.clone().transformDirection(inv);
    const active = now - lastMove < 2500, push = 1 - Math.exp(-dt * 8);

    for (const o of objs) {
      const kk = Math.min(1, Math.max(0, (now - born) / 1700 - o.delay)), ie = 1 - Math.pow(1 - kk, 4);
      o.pos.set(o.home.x, o.home.y + Math.sin(t * .7 + o.bob) * .3, o.home.z - (1 - ie) * 45);
      tmp.copy(o.pos).sub(ro); const along = tmp.dot(rd); tmp.addScaledVector(rd, -along);
      const d = tmp.length(), R = 4.2;
      if (active && along > 0 && d < R) { const f = 1 - d / R; tmp.normalize().multiplyScalar(f * f * 3.2); o.push.lerp(tmp, push); }
      else o.push.multiplyScalar(1 - push * .6);
      p3.copy(o.pos).add(o.push);
      const lean = o.push.length() * .35;
      e3.set(o.rot.x + Math.sin(t * .4 + o.bob) * .15 + lean, o.rot.y + t * o.spin + lean, o.rot.z + Math.cos(t * .3 + o.bob) * .08);
      q.setFromEuler(e3);
      m4.compose(p3, q, s3.setScalar((.15 + ie * .85) * o.size));
      for (const [im, i] of o.slots) im.setMatrixAt(i, m4);
    }
    for (const m of meshes) m.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
  host.classList.add("on");
}

/* ---------------- RAILS: stickers down the page margins ---------------- */
function rails(types) {
  const canvas = document.getElementById("rails3d");
  if (!canvas) return;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -2000, 2000);
  lights(scene);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const env = studioEnv(renderer);
  scene.environment = env;
  types = glassify(types, env, .34);

  const start = () => document.getElementById("proof").offsetTop;
  const end = () => document.querySelector(".site-footer").offsetTop;
  const KINDS = ["play", "camera", "heart", "clapper", "reel", "star", "phone", "play", "camera", "ring", "clapper", "reel"];
  const objs = [];
  const N = mobile ? 14 : 30;
  for (let i = 0; i < N; i++) {
    objs.push({
      type: KINDS[i % KINDS.length], color: PALETTE[i % PALETTE.length], tex: 0,
      side: i % 2 ? 1 : -1, f: (i + .5) / N, jitter: Math.random(),
      rot: new THREE.Euler(Math.random() * 1.2 - .6, Math.random() * 2, Math.random() * .8 - .4),
      spin: (Math.random() - .5) * .9, size: .8 + Math.random() * .5
    });
  }
  const meshes = instanceSet(scene, types, objs, () => types._frost);
  meshes.forEach(m => m.instanceColor && (m.instanceColor.needsUpdate = true));

  let W = 0, H = 0;
  function resize() {
    W = innerWidth; H = innerHeight;
    renderer.setSize(W, H, false);
    camera.left = -W / 2; camera.right = W / 2; camera.top = H / 2; camera.bottom = -H / 2; camera.updateProjectionMatrix();
  }
  resize(); addEventListener("resize", resize);

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e3 = new THREE.Euler(), p3 = new THREE.Vector3(), s3 = new THREE.Vector3();
  let last = performance.now(), t = 0, lastY = scrollY, vel = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const a = start(), b = end();
    const show = scrollY + H > a && scrollY < b;
    canvas.style.opacity = show ? 1 : 0;
    if (!show) return;
    if (!reduce) t += dt;
    vel += ((scrollY - lastY) / Math.max(dt, .001) - vel) * .1; lastY = scrollY;

    const unit = Math.min(W, 1400) / 26;            // world unit in px
    const margin = Math.max(60, (W - 1040) / 2);     // free space beside content
    const span = b - a;
    for (const o of objs) {
      const pageY = a + o.f * span + Math.sin(t * .6 + o.jitter * 6) * 18;
      const y = -(pageY - scrollY - H / 2);
      const edge = W / 2 - Math.min(margin * .55, 150) + (mobile ? 20 : 0);
      const x = o.side * (edge - o.jitter * 30);
      p3.set(x, y, 0);
      e3.set(o.rot.x + Math.sin(t * .5 + o.jitter * 5) * .2 + vel * .0004, o.rot.y + t * o.spin + scrollY * .002 * o.side, o.rot.z);
      q.setFromEuler(e3);
      const sc = unit * o.size * (mobile ? .55 : 1);
      m4.compose(p3, q, s3.set(sc, sc, sc));
      for (const [im, i] of o.slots) im.setMatrixAt(i, m4);
    }
    for (const m of meshes) m.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
}

if (supportsGL()) {
  const types = buildTypes();
  hero(types);
  rails(types);
}
export { buildTypes, lights, studioEnv, glassify };
