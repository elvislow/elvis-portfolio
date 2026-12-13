// 3D hero: floating phones and screens showing real work thumbnails.
import * as THREE from "./vendor/three.module.min.js";

const host = document.getElementById("hero3d");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function supportsGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); }
  catch (e) { return false; }
}

if (host && supportsGL()) init();

function init() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0000e6, 9, 26);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 14);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x2222ff, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 6, 8); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fb4ff, 1.4); rim.position.set(-6, -3, -4); scene.add(rim);

  // Thumbnails taken from the work list in app.js
  const ids = ["AXalds_rmyE", "h7-2eXjbsDc", "AzRiiFb6280", "RqKsiFO0WaE", "joESQvYVZ-k", "n8U7gz6RrcQ",
    "G0zFtEDwMEA", "rxSHWOfRCD8", "BuTPC0dPAds", "GttJwAdVTwM", "k_imUIoZ7P0", "zdxdfsjBAWM", "1lJpSJ4g43w", "SOdhQbEuByo"];
  const loader = new THREE.TextureLoader(); loader.setCrossOrigin("anonymous");

  function roundedShape(w, h, r) {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }
  function screenGeo(w, h, r) {
    const g = new THREE.ShapeGeometry(roundedShape(w, h, r), 8);
    const uv = g.attributes.uv, p = g.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
    return g;
  }

  const bodyMats = [
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .25, metalness: .05, clearcoat: 1, clearcoatRoughness: .2 }),
    new THREE.MeshPhysicalMaterial({ color: 0xccdbff, roughness: .3, metalness: .1, clearcoat: 1 }),
    new THREE.MeshPhysicalMaterial({ color: 0x111116, roughness: .35, metalness: .4, clearcoat: 1 })
  ];

  const objs = [];
  const count = innerWidth < 700 ? 9 : 14;
  for (let i = 0; i < count; i++) {
    const vertical = i % 3 !== 0;
    const w = vertical ? 1.5 : 2.6, h = vertical ? 2.75 : 1.55, d = .16, r = vertical ? .22 : .16;
    const g = new THREE.Group();

    const body = new THREE.Mesh(
      new THREE.ExtrudeGeometry(roundedShape(w, h, r), { depth: d, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 3, curveSegments: 8 }),
      bodyMats[i % 3]);
    body.position.z = -d;
    g.add(body);

    const scrMat = new THREE.MeshBasicMaterial({ color: 0x0b0b40 });
    const scr = new THREE.Mesh(screenGeo(w - .14, h - .14, r * .7), scrMat);
    scr.position.z = .045;
    g.add(scr);
    loader.load(`https://i.ytimg.com/vi/${ids[i % ids.length]}/hqdefault.jpg`, tex => {
      tex.colorSpace = THREE.SRGBColorSpace;
      // crop the 4:3 thumbnail to the screen's shape
      const ta = 4 / 3, sa = (w - .14) / (h - .14);
      if (sa < ta) { tex.repeat.set(sa / ta, 1); tex.offset.set((1 - sa / ta) / 2, 0); }
      else { tex.repeat.set(1, .75); tex.offset.set(0, .125); }
      scrMat.map = tex; scrMat.color.set(0xffffff); scrMat.needsUpdate = true;
    });

    // spread around the headline, leaving the centre clearer
    const ang = (i / count) * Math.PI * 2 + Math.random() * .4;
    const rad = 4.2 + Math.random() * 3.2;
    const home = new THREE.Vector3(Math.cos(ang) * rad * 1.35, Math.sin(ang) * rad * .75, -Math.random() * 7 + 1.5);
    g.position.copy(home);
    g.rotation.set((Math.random() - .5) * .9, (Math.random() - .5) * 1.2, (Math.random() - .5) * .5);
    g.userData = { home, rot: g.rotation.clone(), spin: (Math.random() - .5) * .25, bob: Math.random() * Math.PI * 2, out: home.clone().normalize() };
    scene.add(g); objs.push(g);
  }

  // pointer + scroll
  let mx = 0, my = 0, tx = 0, ty = 0;
  addEventListener("pointermove", e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w / h < .8 ? 19 : 14;
    camera.updateProjectionMatrix();
  }
  resize(); addEventListener("resize", resize);

  // intro: cards fly in from depth once the loader opens
  const born = performance.now() + (document.getElementById("loader") ? 2100 : 0);
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);

  const clock = new THREE.Clock();
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const t = clock.getElapsedTime();
    const intro = Math.min(1, Math.max(0, (performance.now() - born) / 1600));
    const ie = 1 - Math.pow(1 - intro, 4);
    const sp = Math.min(1.2, scrollY / innerHeight);

    mx += (tx - mx) * .05; my += (ty - my) * .05;
    camera.position.x = mx * 2.2; camera.position.y = -my * 1.4;
    camera.lookAt(0, 0, 0);

    objs.forEach(o => {
      const u = o.userData;
      const spread = 1 + sp * 1.6;
      o.position.set(
        u.home.x * spread,
        u.home.y * spread + Math.sin(t * .8 + u.bob) * .18 - sp * 2,
        u.home.z + (1 - ie) * -22 + sp * 6
      );
      o.rotation.x = u.rot.x + Math.sin(t * .5 + u.bob) * .08 + sp * .8;
      o.rotation.y = u.rot.y + t * u.spin * (reduce ? 0 : 1) + mx * .4;
      o.rotation.z = u.rot.z;
    });
    renderer.render(scene, camera);
  }
  frame();
  host.classList.add("on");
}
