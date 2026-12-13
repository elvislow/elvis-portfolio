// 3D hero: a dense field of phones, screens and posts showing real work thumbnails.
// Instanced meshes keep hundreds of objects cheap to draw.
import * as THREE from "./vendor/three.module.min.js";

const host = document.getElementById("hero3d");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function supportsGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); }
  catch (e) { return false; }
}
if (host && supportsGL()) init();

function init() {
  const mobile = innerWidth < 700 || matchMedia("(pointer: coarse)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0000e8, 12, 58);
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 140);
  const world = new THREE.Group(); scene.add(world);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x1a1aff, 2.0));
  const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(5, 8, 10); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fb4ff, 1.6); rim.position.set(-8, -4, -6); scene.add(rim);

  const ids = ["AXalds_rmyE", "h7-2eXjbsDc", "AzRiiFb6280", "RqKsiFO0WaE", "joESQvYVZ-k", "n8U7gz6RrcQ",
    "G0zFtEDwMEA", "rxSHWOfRCD8", "BuTPC0dPAds", "GttJwAdVTwM", "k_imUIoZ7P0", "zdxdfsjBAWM",
    "1lJpSJ4g43w", "SOdhQbEuByo", "gd556LJOj8M", "MSj6Ix7vKjE"];
  const loader = new THREE.TextureLoader(); loader.setCrossOrigin("anonymous");

  function rounded(w, h, r) {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }
  function screenGeo(w, h, r) {
    const g = new THREE.ShapeGeometry(rounded(w, h, r), 4);
    const uv = g.attributes.uv, p = g.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
    g.translate(0, 0, .05);
    return g;
  }
  const SHAPES = [
    { w: 1.5, h: 2.75, r: .22 },  // phone
    { w: 2.6, h: 1.55, r: .16 },  // screen
    { w: 1.9, h: 1.9, r: .2 }     // square post
  ].map(s => {
    const body = new THREE.ExtrudeGeometry(rounded(s.w, s.h, s.r),
      { depth: .14, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 1, curveSegments: 4 });
    body.translate(0, 0, -.14);
    return { ...s, body, screen: screenGeo(s.w - .14, s.h - .14, s.r * .7) };
  });

  const std = (color, rough, metal) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
  const bodyMats = [std(0xffffff, .3, .05), std(0xccdbff, .32, .1), std(0x15151c, .4, .5), std(0x3a3aff, .35, .2)];

  const screenMats = SHAPES.map(s => ids.map(id => {
    const m = new THREE.MeshBasicMaterial({ color: 0x0c0c55 });
    loader.load(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`, tex => {
      tex.colorSpace = THREE.SRGBColorSpace;
      const sa = (s.w - .14) / (s.h - .14);
      if (sa < 4 / 3) { const rx = sa / (4 / 3); tex.repeat.set(rx, 1); tex.offset.set((1 - rx) / 2, 0); }
      else { const ry = Math.min(.75, (4 / 3) / sa); tex.repeat.set(1, ry); tex.offset.set(0, (1 - ry) / 2); }
      m.map = tex; m.color.set(0xffffff); m.needsUpdate = true;
    });
    return m;
  }));

  // ---- the field ----
  const COUNT = mobile ? 240 : 600;
  const aspect = innerWidth / innerHeight;
  const sx = aspect < .8 ? .42 : 1, sy = aspect < .8 ? 1.35 : 1;   // portrait screens: narrower, taller field
  const objs = [];
  for (let i = 0; i < COUNT; i++) {
    let x, y, z;
    do {
      z = 9 - Math.pow(Math.random(), .8) * 62;
      const spread = 1 + (9 - z) / 30;           // wider further back so the edges stay full
      x = (Math.random() - .5) * 34 * spread * sx;
      y = (Math.random() - .5) * 20 * spread * sy;
    } while (Math.abs(x) < 6.8 * sx && Math.abs(y) < 2.8 && z > -8); // clear lane for the headline
    objs.push({
      shape: i % 3, body: Math.floor(Math.random() * 4), tex: i % ids.length,
      home: new THREE.Vector3(x, y, z),
      size: .7 + Math.random() * .5,
      rot: new THREE.Euler((Math.random() - .5) * 1.5, (Math.random() - .5) * 2, (Math.random() - .5) * .9),
      spin: (Math.random() - .5) * .4, bob: Math.random() * Math.PI * 2, delay: Math.random() * .7,
      push: new THREE.Vector3(), pos: new THREE.Vector3()
    });
  }

  const bodyIM = {}, screenIM = {};
  const countBy = fn => objs.reduce((m, o) => (m[fn(o)] = (m[fn(o)] || 0) + 1, m), {});
  const bc = countBy(o => o.shape + "_" + o.body), sc = countBy(o => o.shape + "_" + o.tex);
  const make = (geo, mat, n, bag, k) => {
    const im = new THREE.InstancedMesh(geo, mat, n);
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.frustumCulled = false; im.userData.n = 0;
    world.add(im); bag[k] = im;
  };
  for (const k in bc) { const [s, b] = k.split("_").map(Number); make(SHAPES[s].body, bodyMats[b], bc[k], bodyIM, k); }
  for (const k in sc) { const [s, t] = k.split("_").map(Number); make(SHAPES[s].screen, screenMats[s][t], sc[k], screenIM, k); }
  objs.forEach(o => {
    const b = bodyIM[o.shape + "_" + o.body], s = screenIM[o.shape + "_" + o.tex];
    o.bi = [b, b.userData.n++]; o.si = [s, s.userData.n++];
  });
  const all = [...Object.values(bodyIM), ...Object.values(screenIM)];

  // ---- pointer ----
  // target = where the pointer is; cur = smoothed value (time-based, so it feels the same at 60 or 120 fps)
  const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  let pointerActive = false, lastMove = -1e9;
  addEventListener("pointermove", e => {
    lastMove = performance.now();
    target.x = (e.clientX / innerWidth) * 2 - 1;
    target.y = (e.clientY / innerHeight) * 2 - 1;
    pointerActive = true;
  }, { passive: true });
  document.addEventListener("pointerleave", () => { pointerActive = false; });

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < .8 ? 64 : 45;
    camera.updateProjectionMatrix();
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

    // no pointer for a while (phones, idle mouse): drift gently on its own
    if (now - lastMove > 2500) {
      target.x = Math.sin(t * .35) * .55;
      target.y = Math.sin(t * .27 + 1) * .35;
    }
    // smooth follow: ~90% of the way in 0.35s
    const k = 1 - Math.exp(-dt * 6.5);
    cur.x += (target.x - cur.x) * k;
    cur.y += (target.y - cur.y) * k;

    const sp = Math.min(1.4, scrollY / innerHeight);
    // big, obvious parallax: camera swings and the whole field turns with the pointer
    camera.position.set(cur.x * 6, -cur.y * 3.6, 17 - sp * 26);
    camera.lookAt(cur.x * 1.5, -cur.y * 1, camera.position.z - 18);
    world.rotation.y = cur.x * .32;
    world.rotation.x = cur.y * .18;
    world.updateMatrixWorld();

    // pointer ray in world-local space, used to push nearby objects aside
    ndc.set(cur.x, -cur.y);
    ray.setFromCamera(ndc, camera);
    inv.copy(world.matrixWorld).invert();
    const ro = ray.ray.origin.clone().applyMatrix4(inv);
    const rd = ray.ray.direction.clone().transformDirection(inv);

    const push = 1 - Math.exp(-dt * 8);
    for (const o of objs) {
      const kk = Math.min(1, Math.max(0, (now - born) / 1700 - o.delay));
      const ie = 1 - Math.pow(1 - kk, 4);
      o.pos.set(o.home.x, o.home.y + Math.sin(t * .7 + o.bob) * .3, o.home.z - (1 - ie) * 45);

      // distance from the pointer ray
      tmp.copy(o.pos).sub(ro);
      const along = tmp.dot(rd);
      tmp.addScaledVector(rd, -along);
      const d = tmp.length();
      const R = 4.2;
      if (pointerActive && now - lastMove < 2500 && along > 0 && d < R) {
        const f = (1 - d / R); tmp.normalize().multiplyScalar(f * f * 3.2);
        o.push.lerp(tmp, push);
      } else {
        o.push.multiplyScalar(1 - push * .6);
      }
      p3.copy(o.pos).add(o.push);

      const lean = o.push.length() * .35;
      e3.set(o.rot.x + Math.sin(t * .4 + o.bob) * .15 + lean, o.rot.y + t * o.spin + lean, o.rot.z + Math.cos(t * .3 + o.bob) * .08);
      q.setFromEuler(e3);
      m4.compose(p3, q, s3.setScalar((.15 + ie * .85) * o.size));
      o.bi[0].setMatrixAt(o.bi[1], m4); o.si[0].setMatrixAt(o.si[1], m4);
    }
    for (const im of all) im.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
  host.classList.add("on");
}
