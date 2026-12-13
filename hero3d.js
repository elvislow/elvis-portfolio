// 3D hero: a dense field of phones and screens showing real work thumbnails.
// Instanced meshes keep 150+ objects cheap to draw.
import * as THREE from "./vendor/three.module.min.js";

const host = document.getElementById("hero3d");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function supportsGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); }
  catch (e) { return false; }
}
if (host && supportsGL()) init();

function init() {
  const mobile = innerWidth < 700;
  const renderer = new THREE.WebGLRenderer({ antialias: !mobile, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0000e8, 10, 42);
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 120);
  camera.position.set(0, 0, 16);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x1a1aff, 1.7));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(5, 8, 10); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fb4ff, 1.5); rim.position.set(-8, -4, -6); scene.add(rim);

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
    const g = new THREE.ShapeGeometry(rounded(w, h, r), 5);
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
      { depth: .14, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 2, curveSegments: 5 });
    body.translate(0, 0, -.14);
    return { ...s, body, screen: screenGeo(s.w - .14, s.h - .14, s.r * .7) };
  });

  const bodyMats = [
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .25, metalness: .05, clearcoat: 1, clearcoatRoughness: .2 }),
    new THREE.MeshPhysicalMaterial({ color: 0xccdbff, roughness: .3, metalness: .1, clearcoat: 1 }),
    new THREE.MeshPhysicalMaterial({ color: 0x15151c, roughness: .35, metalness: .4, clearcoat: 1 }),
    new THREE.MeshPhysicalMaterial({ color: 0x3a3aff, roughness: .3, metalness: .2, clearcoat: 1 })
  ];

  // one screen material per thumbnail per shape, cropped to fit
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

  // ---- build the field ----
  const COUNT = mobile ? 70 : 170;
  const objs = [];
  for (let i = 0; i < COUNT; i++) {
    let x, y, z;
    do {
      x = (Math.random() - .5) * 40;
      y = (Math.random() - .5) * 24;
      z = 8 - Math.random() * 46;
    } while (Math.abs(x) < 6.5 && Math.abs(y) < 3.2 && z > -6); // keep the headline readable
    objs.push({
      shape: i % 3, body: Math.floor(Math.random() * 4), tex: i % ids.length,
      home: new THREE.Vector3(x, y, z),
      rot: new THREE.Euler((Math.random() - .5) * 1.4, (Math.random() - .5) * 1.8, (Math.random() - .5) * .8),
      spin: (Math.random() - .5) * .35, bob: Math.random() * Math.PI * 2, delay: Math.random() * .6
    });
  }

  const bodyIM = {}, screenIM = {};
  const countBy = fn => objs.reduce((m, o) => (m[fn(o)] = (m[fn(o)] || 0) + 1, m), {});
  const bc = countBy(o => o.shape + "_" + o.body), sc = countBy(o => o.shape + "_" + o.tex);
  const make = (geo, mat, n, bag, k) => {
    const im = new THREE.InstancedMesh(geo, mat, n);
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.frustumCulled = false; im.userData.n = 0;
    scene.add(im); bag[k] = im;
  };
  for (const k in bc) { const [s, b] = k.split("_").map(Number); make(SHAPES[s].body, bodyMats[b], bc[k], bodyIM, k); }
  for (const k in sc) { const [s, t] = k.split("_").map(Number); make(SHAPES[s].screen, screenMats[s][t], sc[k], screenIM, k); }
  objs.forEach(o => {
    const b = bodyIM[o.shape + "_" + o.body], s = screenIM[o.shape + "_" + o.tex];
    o.bi = [b, b.userData.n++]; o.si = [s, s.userData.n++];
  });
  const all = [...Object.values(bodyIM), ...Object.values(screenIM)];

  // ---- interaction ----
  let mx = 0, my = 0, tx = 0, ty = 0;
  addEventListener("pointermove", e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < .8 ? 62 : 45;
    camera.updateProjectionMatrix();
  }
  resize(); addEventListener("resize", resize);

  const born = performance.now() + (document.getElementById("loader") ? 1900 : 0);
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e3 = new THREE.Euler(), p3 = new THREE.Vector3(), sc3 = new THREE.Vector3();
  const clock = new THREE.Clock();

  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const t = reduce ? 0 : clock.getElapsedTime();
    const now = performance.now();
    const sp = Math.min(1.4, scrollY / innerHeight);

    mx += (tx - mx) * .045; my += (ty - my) * .045;
    camera.position.set(mx * 3, -my * 2, 16 - sp * 22);   // scroll flies through the field
    camera.lookAt(mx * 1.2, -my * .8, camera.position.z - 16);

    for (const o of objs) {
      const k = Math.min(1, Math.max(0, (now - born) / 1700 - o.delay));
      const ie = 1 - Math.pow(1 - k, 4);
      p3.set(o.home.x, o.home.y + Math.sin(t * .7 + o.bob) * .25, o.home.z - (1 - ie) * 40);
      e3.set(o.rot.x + Math.sin(t * .4 + o.bob) * .12, o.rot.y + t * o.spin, o.rot.z + Math.cos(t * .3 + o.bob) * .06);
      q.setFromEuler(e3);
      m4.compose(p3, q, sc3.setScalar(.2 + ie * .8));
      o.bi[0].setMatrixAt(o.bi[1], m4); o.si[0].setMatrixAt(o.si[1], m4);
    }
    for (const im of all) im.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  }
  frame();
  host.classList.add("on");
}
