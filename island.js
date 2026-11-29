// Low-poly floating island (three.js). One tree per system; a tree grows with your sure-and-right rate.
// Falls back silently (returns null) when WebGL isn't available, leaving the SVG island in place.

const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; };
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const SLOTS = [[-3.5, -1.0], [-2.1, -2.6], [-0.5, -1.5], [1.0, -2.9], [2.4, -1.5], [3.7, -0.5], [2.9, 1.6], [1.2, 2.9], [-0.6, 1.5], [-2.2, 2.8], [-3.6, 1.3], [0.9, 0.3]];

export async function mountIsland(host, items, opts = {}) {
  const THREE = await import("./vendor/three.module.min.js");
  if (!host.isConnected) return null;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" }); }
  catch (e) { return null; }
  const canvas = renderer.domElement;
  canvas.className = "island3d";
  canvas.setAttribute("aria-hidden", "true");
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(34, 1.6, 0.1, 100);
  scene.add(new THREE.HemisphereLight(0xd8dcff, 0x40304a, 1.25));
  const sun = new THREE.DirectionalLight(0xfff1dc, 1.9); sun.position.set(6, 10, 7); scene.add(sun);
  const rim = new THREE.DirectionalLight(0x9aa4ff, 0.5); rim.position.set(-6, 3, -6); scene.add(rim);

  const world = new THREE.Group(); scene.add(world);
  const rand = rng(11);
  const flat = (color, extra) => new THREE.MeshStandardMaterial(Object.assign({ color, flatShading: true, roughness: 0.95, metalness: 0 }, extra || {}));

  // --- island cap (sand) ---
  const capGeo = new THREE.CylinderGeometry(5, 4.8, 0.62, 18, 1);
  {
    const p = capGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z);
      if (r < 0.01) continue;
      const k = 1 + 0.055 * hash(Math.round(Math.atan2(z, x) * 1000));
      p.setX(i, x * k); p.setZ(i, z * k);
    }
    capGeo.computeVertexNormals();
  }
  const cap = new THREE.Mesh(capGeo, [flat(0xdcb98f), flat(0xf0d8b2), flat(0xdcb98f)]);
  world.add(cap);
  const TOP = 0.31;

  // darker sand patches
  [[-1.6, 0.4, 1.0], [1.9, -0.6, 0.8], [0.3, 2.0, 0.6]].forEach(([x, z, r]) => {
    const m = new THREE.Mesh(new THREE.CircleGeometry(r, 7), flat(0xe4c79d));
    m.rotation.x = -Math.PI / 2; m.position.set(x, TOP + 0.004, z); world.add(m);
  });

  // --- rocky underside ---
  const H = 5.2;
  const underGeo = new THREE.ConeGeometry(4.6, H, 11, 4, true);
  underGeo.rotateX(Math.PI);
  {
    const p = underGeo.attributes.position, col = [];
    const cTop = new THREE.Color(0xb9825f), cBot = new THREE.Color(0x70433a), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const t = (H / 2 - y) / H;                       // 0 at the rim, 1 at the tip
      if (t > 0.02) {
        const key = Math.round(x * 37) * 7919 + Math.round(y * 37) * 104729 + Math.round(z * 37) * 1299709;
        const k = 1 + 0.2 * hash(key) * (1 - t * 0.4);
        x *= k; z *= k; y += 0.28 * hash(key + 5);
        p.setXYZ(i, x, y, z);
      }
      c.copy(cTop).lerp(cBot, Math.min(1, t * 1.15)); col.push(c.r, c.g, c.b);
    }
    underGeo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    underGeo.computeVertexNormals();
  }
  const under = new THREE.Mesh(underGeo, flat(0xffffff, { vertexColors: true, side: THREE.DoubleSide }));
  under.position.y = -0.3 - H / 2;
  world.add(under);

  // loose rocks on top and drifting chunks below
  const rockMat = flat(0x9a8ea8), chunkMat = flat(0x8a5a47);
  [[-0.9, -3.4, 0.28], [3.2, 2.9, 0.22], [-3.9, 0.1, 0.2], [2.0, 0.5, 0.17]].forEach(([x, z, s]) => {
    const m = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), rockMat);
    m.position.set(x, TOP + s * 0.5, z); m.rotation.set(rand() * 3, rand() * 3, rand() * 3); m.scale.y = 0.7; world.add(m);
  });
  const chunks = [[5.6, -1.6, 1.2, 0.5], [-5.4, -2.6, -1.0, 0.38], [4.3, -3.4, -2.4, 0.28]].map(([x, y, z, s]) => {
    const m = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), chunkMat);
    m.position.set(x, y, z); m.rotation.set(rand() * 3, rand() * 3, rand() * 3); m.userData.y = y; m.userData.ph = rand() * 6; world.add(m); return m;
  });

  // --- trees ---
  const trunkMat = flat(0x6f4b3c);
  const trees = [];
  items.forEach((it, i) => {
    const slot = SLOTS[i % SLOTS.length];
    const g = new THREE.Group();
    const trunkH = 0.95;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.1, trunkH, 5), trunkMat);
    trunk.position.y = trunkH / 2; g.add(trunk);
    const leaf = flat(new THREE.Color(it.color || "#9cc283"));
    const blobs = it.seen ? [[0, 1.05, 0, 0.62], [0.4, 0.9, 0.12, 0.42], [-0.36, 0.94, -0.14, 0.46]] : [[0, 1.0, 0, 0.42]];
    blobs.forEach(([x, y, z, r]) => {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), leaf);
      m.position.set(x, y, z); m.scale.y = 0.55; m.rotation.y = rand() * 6; g.add(m);
    });
    const s = it.seen ? 0.95 + 1.2 * Math.max(0, Math.min(1, it.k)) : 0.8;
    g.scale.setScalar(s); g.userData = { id: it.id, s };
    g.position.set(slot[0], TOP, slot[1]); g.rotation.y = rand() * 6;
    world.add(g); trees.push(g);
  });

  // --- stars (don't rotate with the island) ---
  {
    const n = 110, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pos[i * 3] = (rand() - 0.5) * 60; pos[i * 3 + 1] = rand() * 22 - 6; pos[i * 3 + 2] = -18 - rand() * 14; }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.11, transparent: true, opacity: 0.75 })));
  }

  // --- sizing ---
  function fit() {
    const w = host.clientWidth || 300, h = host.clientHeight || 200;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    const d = cam.aspect < 1.35 ? 17.5 : cam.aspect < 1.9 ? 15.2 : 13.6;   // pull back on narrow screens
    cam.position.set(0, d * 0.42, d); cam.lookAt(0, 0.1, 0);
    cam.updateProjectionMatrix();
    dirty = true;
  }

  // --- interaction: drag sideways to turn, tap a tree to pick it ---
  let dirty = true, drag = null, spin = 0, pulse = null, visible = true, running = false, dead = false;
  canvas.style.touchAction = "pan-y";
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function pick(ev) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, cam);
    const hit = ray.intersectObjects(trees, true)[0];
    if (!hit) return;
    let o = hit.object; while (o && !(o.userData && o.userData.id)) o = o.parent;
    if (!o) return;
    pulse = { g: o, t: performance.now() };
    if (opts.onPick) opts.onPick(o.userData.id);
  }
  canvas.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, x0: e.clientX, y0: e.clientY, moved: false }; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} });
  canvas.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x; drag.x = e.clientX;
    if (Math.abs(e.clientX - drag.x0) + Math.abs(e.clientY - drag.y0) > 6) drag.moved = true;
    world.rotation.y += dx * 0.008; spin = dx * 0.008; dirty = true; start();
  });
  const up = (e) => { if (drag && !drag.moved && e.type === "pointerup") pick(e); drag = null; };
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);

  // --- loop ---
  const t0 = performance.now();
  function frame(now) {
    if (dead) return;
    if (!canvas.isConnected) { dispose(); return; }
    if (!visible) { running = false; return; }
    const t = (now - t0) / 1000;
    if (!opts.still) {
      if (!drag) { world.rotation.y += 0.0011 + spin; spin *= 0.92; }
      world.position.y = Math.sin(t * 0.7) * 0.14;
      chunks.forEach((c) => { c.position.y = c.userData.y + Math.sin(t * 0.9 + c.userData.ph) * 0.18; c.rotation.y += 0.004; });
      dirty = true;
    }
    if (pulse) {
      const k = (now - pulse.t) / 420;
      if (k >= 1) { pulse.g.scale.setScalar(pulse.g.userData.s); pulse = null; }
      else pulse.g.scale.setScalar(pulse.g.userData.s * (1 + 0.22 * Math.sin(k * Math.PI)));
      dirty = true;
    }
    if (dirty) { renderer.render(scene, cam); dirty = false; }
    if (opts.still && !pulse && !drag) { running = false; return; }
    requestAnimationFrame(frame);
  }
  function start() { if (!running && !dead) { running = true; requestAnimationFrame(frame); } }

  const ro = new ResizeObserver(() => { fit(); start(); });
  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) { dirty = true; start(); } });
  function dispose() {
    if (dead) return; dead = true;
    ro.disconnect(); io.disconnect();
    scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach((m) => m.dispose()); });
    renderer.dispose(); try { renderer.forceContextLoss(); } catch (_) {}
    canvas.remove(); host.classList.remove("has3d");
  }

  host.appendChild(canvas);
  fit();
  renderer.render(scene, cam);
  host.classList.add("has3d");
  ro.observe(host); io.observe(host);
  start();
  return { dispose };
}
