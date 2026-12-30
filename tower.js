/* 3D-Turm: sechs Ebenen, anfliegende Viren, Schilde. Braucht vendor/three.min.js. */
window.createTower = function createTower(options) {
  "use strict";
  const { stage, canvas, tag, labels, attacks, onPick, onResult } = options;
  const T = THREE, N = attacks.length, GAP = 1.78, YAW = -0.62;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const damp = (a, b, k, dt) => (still ? b : a + (b - a) * (1 - Math.exp(-k * dt)));

  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(20, 1, 1, 200);
  const PITCH = 0.4;

  scene.add(new T.HemisphereLight(0xffffff, 0xffd873, 2.1));
  const sun = new T.DirectionalLight(0xffffff, 2.2);
  sun.position.set(-7, 20, 11);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 14, bottom: -14, near: 1, far: 60 });
  scene.add(sun);

  /* ---------- Bausteine ---------- */

  const mat = (color, extra) => new T.MeshStandardMaterial({ color, roughness: 0.55, ...extra });
  const BLACK = mat(0x17140c), SNOW = mat(0xffffff), ICE = mat(0x8fcdf5);
  let INK = BLACK, WHITE = SNOW; // je Ebene umgeschaltet, damit Modelle auf dunklen Platten sichtbar bleiben
  const YEL = mat(0xffc20e), GREY = mat(0xb9b4a6), RED = mat(0xe8102e, { emissive: 0x5a0010 });
  const mesh = (geo, m, x = 0, y = 0, z = 0, parent) => {
    const o = new T.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = true;
    if (parent) parent.add(o);
    return o;
  };
  const box = (p, m, w, h, d, x, y, z) => mesh(new T.BoxGeometry(w, h, d), m, x, y + h / 2, z, p);
  const cyl = (p, m, r, h, x, y, z, r2 = r) => mesh(new T.CylinderGeometry(r2, r, h, 28), m, x, y + h / 2, z, p);
  const ball = (p, m, r, x, y, z) => mesh(new T.SphereGeometry(r, 28, 20), m, x, y, z, p);
  const slab = (w, d, h, r) => {
    const s = new T.Shape(), x = w / 2, y = d / 2;
    s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r);
    s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y);
    s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
    const g = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 10 });
    g.rotateX(-Math.PI / 2);
    return g;
  };
  const gear = (R, teeth, h) => {
    const s = new T.Shape();
    for (let i = 0; i < teeth * 4; i++) {
      const a = ((i + 0.5) / (teeth * 4)) * Math.PI * 2, r = i % 4 < 2 ? R : R * 0.78;
      s[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r);
    }
    const g = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 });
    g.rotateX(-Math.PI / 2);
    return g;
  };
  const group = (p, x = 0, y = 0, z = 0, ry = 0) => {
    const g = new T.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    p.add(g);
    return g;
  };

  /* ---------- Modelle je Ebene; jede Funktion gibt optional eine Animation zurück ---------- */

  const MODELS = [
    function mensch(p) {
      const people = [[-1.45, 1.35, INK, 1], [-0.45, 1.5, YEL, 1.12], [0.65, 1.3, INK, 0.95], [1.5, 0.75, WHITE, 1.05], [1.45, -0.5, INK, 1], [-1.5, 0.1, WHITE, 0.92], [0.1, 0.2, INK, 1]].map(([x, z, m, s], i) => {
        const g = group(p, x, 0, z);
        g.scale.setScalar(s);
        cyl(g, m, 0.3, 0.1, 0, 0, 0);
        cyl(g, m, 0.27, 0.62, 0, 0.1, 0, 0.12);
        ball(g, m, 0.21, 0, 0.88, 0);
        g.userData.i = i;
        return g;
      });
      return (t) => people.forEach((g) => { g.position.y = Math.max(0, Math.sin(t * 2.2 + g.userData.i * 1.7)) * 0.07; });
    },
    function web(p) {
      const win = (x, z, w, h, bar) => {
        const g = group(p, x, 0, z, 0.55);
        box(g, WHITE, w, h, 0.1, 0, 0.04, 0);
        box(g, bar, w, 0.2, 0.13, 0, h - 0.16, 0);
        for (let i = 0; i < 3; i++) ball(g, WHITE, 0.035, -w / 2 + 0.12 + i * 0.12, h - 0.06, 0.07);
        box(g, INK, w * 0.42, h * 0.36, 0.13, -w * 0.21, 0.2, 0);
        for (let i = 0; i < 3; i++) box(g, i ? GREY : INK, w * (i === 2 ? 0.2 : 0.32), 0.06, 0.13, w * (i === 2 ? 0.2 : 0.26), 0.2 + (2 - i) * 0.15, 0);
        return g;
      };
      win(-1.05, 0.95, 1.7, 1.12, INK);
      win(0.95, 1.25, 1.35, 0.92, YEL);
      win(1.25, -0.6, 1.2, 1.05, INK);
      const g = group(p, 0.05, 0, 1.95, 0.55);
      const cursor = mesh(new T.ConeGeometry(0.13, 0.34, 3), YEL, 0, 0.24, 0, g);
      return (t) => { cursor.rotation.y = t * 1.6; cursor.position.y = 0.28 + Math.sin(t * 2.4) * 0.05; };
    },
    function konten(p) {
      const lock = group(p, -0.55, 0, 0.85, 0.55);
      mesh(slab(1.15, 0.5, 0.72, 0.12), YEL, 0, 0.03, 0, lock);
      const bow = mesh(new T.TorusGeometry(0.33, 0.09, 14, 32, Math.PI), INK, 0, 0.92, 0, lock);
      cyl(lock, INK, 0.09, 0.2, -0.33, 0.74, 0); cyl(lock, INK, 0.09, 0.2, 0.33, 0.74, 0);
      const hole = cyl(lock, INK, 0.1, 0.04, 0, 0, 0);
      hole.rotation.x = Math.PI / 2; hole.position.set(0, 0.46, 0.27);
      box(lock, INK, 0.07, 0.2, 0.04, 0, 0.22, 0.27);
      const key = group(p, 1.25, 0.12, 0.55, -0.5);
      const ring = mesh(new T.TorusGeometry(0.27, 0.08, 12, 28), INK, 0, 0, 0, key);
      ring.rotation.x = Math.PI / 2;
      box(key, INK, 0.12, 0.12, 1, 0, -0.06, 0.74);
      box(key, INK, 0.28, 0.12, 0.11, 0.14, -0.06, 1.18); box(key, INK, 0.22, 0.12, 0.11, 0.12, -0.06, 0.94);
      for (let i = 0; i < 4; i++) {
        const c = group(p, -1.55 + i * 0.52, 0, 1.78);
        mesh(slab(0.42, 0.42, 0.12, 0.08), INK, 0, 0.03, 0, c);
        ball(c, WHITE, 0.08, 0, 0.2, 0);
      }
      return (t) => { bow.position.y = 0.92; key.position.y = 0.14 + Math.max(0, Math.sin(t * 1.4)) * 0.12; };
    },
    function netzwerk(p) {
      const P = [[0, 0.35], [-1.55, 1.45], [0.1, 1.7], [1.6, 1.2], [1.6, -0.7], [-1.6, -0.3]].map(([x, z]) => new T.Vector3(x, 0.16, z));
      const links = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [2, 3]];
      links.forEach(([a, b]) => {
        const d = P[b].clone().sub(P[a]);
        const c = mesh(new T.CylinderGeometry(0.045, 0.045, d.length(), 10), INK, 0, 0, 0, p);
        c.position.copy(P[a]).addScaledVector(d, 0.5);
        c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
      });
      const hub = group(p, 0, 0, 0.35, 0.55);
      mesh(slab(1, 0.66, 0.26, 0.1), INK, 0, 0.03, 0, hub);
      [-0.36, 0.36].forEach((x) => { cyl(hub, INK, 0.04, 0.75, x, 0.28, -0.2); ball(hub, YEL, 0.08, x, 1.06, -0.2); });
      for (let i = 0; i < 4; i++) ball(hub, YEL, 0.04, -0.27 + i * 0.18, 0.17, 0.36);
      P.slice(1).forEach((v, i) => {
        const g = group(p, v.x, 0, v.z, 0.55);
        box(g, i % 2 ? WHITE : INK, 0.56, 0.4, 0.07, 0, 0.12, 0);
        box(g, i % 2 ? INK : YEL, 0.46, 0.3, 0.08, 0, 0.17, 0);
        cyl(g, INK, 0.16, 0.05, 0, 0, 0); cyl(g, INK, 0.04, 0.12, 0, 0, 0);
      });
      const packets = links.map(([a, b], i) => ({ a: P[a], b: P[b], o: i * 0.37, m: box(p, YEL, 0.17, 0.17, 0.17, 0, 0, 0) }));
      return (t) => packets.forEach((k) => {
        const u = (t * 0.45 + k.o) % 2, v = u > 1 ? 2 - u : u;
        k.m.position.lerpVectors(k.a, k.b, v);
        k.m.position.y = 0.26;
      });
    },
    function system(p) {
      const a = mesh(gear(0.92, 10, 0.26), INK, -0.85, 0.05, 0.85, p);
      const b = mesh(gear(0.62, 7, 0.26), YEL, 0.62, 0.05, 1.28, p);
      cyl(p, WHITE, 0.24, 0.42, -0.85, 0, 0.85); cyl(p, INK, 0.17, 0.42, 0.62, 0, 1.28);
      const bars = [0, 1, 2, 3].map((i) => box(p, i % 2 ? INK : WHITE, 0.26, 1, 0.26, 1.75, 0, 1.1 - i * 0.5));
      const f = group(p, -1.5, 0, -0.75, 0.55);
      box(f, YEL, 0.9, 0.6, 0.16, 0, 0, 0); box(f, YEL, 0.4, 0.12, 0.16, -0.25, 0.6, 0);
      return (t) => {
        a.rotation.y = t * 0.5; b.rotation.y = -t * 0.5 * (10 / 7) + 0.2;
        bars.forEach((m, i) => { const h = 0.55 + 0.4 * Math.sin(t * 1.9 + i * 1.3); m.scale.y = h; m.position.y = h / 2; });
      };
    },
    function hardware(p) {
      mesh(slab(1.15, 1.15, 0.14, 0.08), INK, -0.35, 0.03, 0.75, p);
      mesh(slab(0.72, 0.72, 0.1, 0.05), GREY, -0.35, 0.2, 0.75, p);
      for (let i = 0; i < 6; i++) {
        const o = -0.42 + i * 0.17;
        box(p, YEL, 0.06, 0.05, 0.42, -0.35 + o, 0, 1.52); box(p, YEL, 0.42, 0.05, 0.06, -1.12, 0, 0.75 + o);
      }
      for (let i = 0; i < 3; i++) {
        box(p, i % 2 ? YEL : INK, 0.09, 0.5, 1.5, 0.75 + i * 0.27, 0, 0.75);
        for (let k = 0; k < 4; k++) box(p, WHITE, 0.12, 0.2, 0.22, 0.75 + i * 0.27, 0.16, 0.2 + k * 0.36);
      }
      [[-1.75, 1.75], [-1.4, 1.85], [-1.8, 1.4], [1.75, 0.2], [1.75, -0.15]].forEach(([x, z], i) => { cyl(p, i % 2 ? YEL : INK, 0.13, 0.4, x, 0, z); cyl(p, WHITE, 0.1, 0.03, x, 0.4, z); });
      const fan = group(p, -1.5, 0.12, -0.75);
      const rim = mesh(new T.TorusGeometry(0.55, 0.07, 10, 36), INK, 0, 0, 0, fan);
      rim.rotation.x = Math.PI / 2;
      const rotor = group(fan);
      cyl(rotor, INK, 0.14, 0.16, 0, -0.06, 0);
      for (let i = 0; i < 5; i++) { const w = group(rotor, 0, 0, 0, (i / 5) * Math.PI * 2); const bl = box(w, WHITE, 0.17, 0.03, 0.36, 0, 0, 0.3); bl.rotation.z = 0.4; }
      return (t) => { rotor.rotation.y = t * 7; };
    },
  ];

  /* ---------- Turm ---------- */

  const tower = new T.Group();
  scene.add(tower);
  const plateGeo = slab(4.4, 4.4, 0.22, 0.45), shieldGeo = slab(4.75, 4.75, 1.45, 0.55);
  const rimGeo = slab(4.68, 4.68, 0.1, 0.5);
  const C_OPEN = new T.Color(0xffffff), C_SAFE = new T.Color(0x1238ff);
  // Blauverlauf von oben (hell) nach unten (dunkel)
  const SHADES = [0xbfe0f7, 0x7cc4f0, 0x2fa3e0, 0x1b6cd6, 0x1440ae, 0x0c2256];
  const layers = attacks.map((_, i) => {
    const g = new T.Group(), items = new T.Group();
    const dark = i >= 4;
    INK = dark ? SNOW : BLACK;
    WHITE = dark ? ICE : SNOW;
    const plateMat = mat(SHADES[i], { emissive: 0xe8102e, emissiveIntensity: 0 });
    mesh(plateGeo, plateMat, 0, -0.25, 0, g);
    const rim = mesh(rimGeo, SNOW, 0, -0.19, 0, g);
    const shieldMat = mat(0xffffff, { transparent: true, opacity: 0, depthWrite: false });
    const shield = mesh(shieldGeo, shieldMat, 0, -0.32, 0, g);
    shield.castShadow = shield.receiveShadow = false;
    shield.raycast = () => {};
    g.add(items);
    const animate = MODELS[i](items);
    tower.add(g);
    return { g, items, plateMat, rim, shield, shieldMat, animate, safe: false, edge: 0, y: (N - 1 - i) * GAP, flash: 0, glow: 0, shake: 0, hop: 0, hopV: 0 };
  });
  const floor = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ color: 0x7a4b00, opacity: 0.28 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  /* ---------- Virus und Splitter ---------- */

  const virus = new T.Group();
  mesh(new T.IcosahedronGeometry(0.3, 2), RED, 0, 0, 0, virus);
  {
    const pos = new T.IcosahedronGeometry(1, 0).attributes.position, up = new T.Vector3(0, 1, 0), seen = new Set();
    for (let i = 0; i < pos.count; i++) {
      const v = new T.Vector3().fromBufferAttribute(pos, i), k = v.toArray().map((n) => n.toFixed(2)).join();
      if (seen.has(k)) continue;
      seen.add(k);
      const s = mesh(new T.CylinderGeometry(0.035, 0.05, 0.22, 8), RED, 0, 0, 0, virus);
      s.position.copy(v).multiplyScalar(0.38);
      s.quaternion.setFromUnitVectors(up, v);
      ball(virus, RED, 0.075, v.x * 0.5, v.y * 0.5, v.z * 0.5);
    }
  }
  virus.visible = false;
  scene.add(virus);

  const MAX = 260, shards = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), mat(0xffffff), MAX), bits = [];
  shards.castShadow = true;
  shards.frustumCulled = false;
  const dummy = new T.Object3D(), tint = new T.Color();
  for (let i = 0; i < MAX; i++) { bits.push({ life: 0, p: new T.Vector3(), v: new T.Vector3(), r: rnd(0, 6), s: 0.1 }); shards.setColorAt(i, tint.set(0xffffff)); }
  scene.add(shards);
  let nextBit = 0;
  function burst(at, colors, n, speed) {
    if (still) return;
    for (let i = 0; i < n; i++) {
      const id = nextBit++ % MAX, b = bits[id];
      b.life = rnd(0.7, 1.5); b.s = rnd(0.06, 0.2); b.p.copy(at);
      b.v.set(rnd(-1, 1), rnd(-0.2, 1.3), rnd(-0.6, 1)).normalize().multiplyScalar(rnd(0.4, 1) * speed);
      shards.setColorAt(id, tint.set(colors[i % colors.length]));
    }
    shards.instanceColor.needsUpdate = true;
  }

  /* ---------- Angriffe ---------- */

  let attack = null, wait = 2.6, paused = still, last = -1, selected = -1;
  // Startpunkt knapp innerhalb des sichtbaren Bildes
  const edge = (side) => Math.max(2.6, ((side < 0 ? view.cx : 1 - view.cx) * W * view.units) / H - 0.5);
  function launch(i) {
    const side = (selected >= 0 && wide()) || Math.random() < 0.5 ? 1 : -1, a = attacks[i];
    attack = { i, u: 0, side, name: a[Math.floor(Math.random() * a.length)], from: new T.Vector3(side * Math.min(rnd(6, 7.5), edge(side)), rnd(1, 3), rnd(1, 3)) };
    last = i;
    tag.textContent = attack.name;
  }
  function endAttack(result) {
    const L = layers[attack.i];
    if (result === "hit") { L.flash = 1; L.shake = 1; L.hopV = 3.6; burst(virus.position, [0xe8102e, 0xe8102e, 0x17140c], 26, 5); }
    if (result === "blocked") { L.glow = 1; burst(virus.position, [0xe8102e, 0x1238ff, 0xffffff], 60, 8); }
    if (result === "clicked") burst(virus.position, [0xe8102e, 0xffffff, 0x17140c], 60, 7);
    onResult(result === "hit" ? "through" : "blocked", attack.name, attack.i);
    attack = null; virus.visible = false; tag.hidden = true;
    wait = rnd(1.4, 2.4);
  }

  /* ---------- Bild ---------- */

  const view = { units: 13, cx: 0.5, y: 4.6, yaw: YAW };
  let W = 1, H = 1, drag = 0, dragV = 0, spin = 0, time = 0, intro = still ? 9 : 0, snap = true;
  const wide = () => W > 900;
  function goal() {
    if (selected < 0) {
      const units = Math.max(12.4, (H * 6.3) / (W * 0.28));
      if (!wide()) return { units: 13.6, cx: Math.min(0.4, (3.2 * (H / 13.6)) / W + 0.02), y: (GAP * (N - 1)) / 2 - 0.35 };
      return { units, cx: 0.6, y: (GAP * (N - 1)) / 2 - 0.05 };
    }
    const px = wide() ? W * 0.5 : W * 0.94;
    return { units: Math.max(H / (px / 6.5), 4.6), cx: wide() ? 0.72 : 0.5, y: layers[selected].y + 0.2 };
  }
  const virusPx = () => (0.74 * H) / view.units;
  const v3 = new T.Vector3();
  const toScreen = (v) => { v3.copy(v).project(camera); return [((v3.x + 1) / 2) * W, ((1 - v3.y) / 2) * H]; };
  const bounce = (x) => { const n = 7.5625, d = 2.75; return x < 1 / d ? n * x * x : x < 2 / d ? n * (x -= 1.5 / d) * x + 0.75 : x < 2.5 / d ? n * (x -= 2.25 / d) * x + 0.9375 : n * (x -= 2.625 / d) * x + 0.984375; };

  function frame(dt) {
    time += still ? 0 : dt;
    intro += dt;
    const G = goal(), k = snap ? 1e6 : 4.5;
    view.units = damp(view.units, G.units, k, dt); view.cx = damp(view.cx, G.cx, k, dt); view.y = damp(view.y, G.y, k, dt);
    snap = false;
    dragV *= Math.exp(-3 * dt); drag += dragV * dt;
    if (selected >= 0 && !grabbing) drag = damp(drag, 0, 2, dt);
    spin = damp(spin, 0, 1.6, dt);
    tower.rotation.y = YAW + Math.sin(time * 0.35) * 0.14 + drag + spin;

    layers.forEach((L, i) => {
      const extra = selected < 0 || i === selected ? 0 : i < selected ? 3.2 : -2.2;
      L.off = damp(L.off || 0, extra, 5, dt);
      const p = Math.min(1, Math.max(0, (intro - (N - 1 - i) * 0.13) / 0.95));
      L.shake *= Math.exp(-5 * dt); L.flash *= Math.exp(-2.6 * dt); L.glow *= Math.exp(-1.7 * dt);
      L.hopV -= 14 * dt; L.hop = Math.max(0, L.hop + L.hopV * dt); if (L.hop === 0) L.hopV = 0;
      L.g.position.set(Math.sin(time * 55) * 0.13 * L.shake, L.y + L.off + (1 - bounce(p)) * 13, 0);
      L.items.position.y = L.hop;
      L.edge = damp(L.edge, L.safe ? 1 : 0, 6, dt); // weißer Rand = gesichert
      L.rim.visible = L.edge > 0.02;
      L.rim.scale.set(0.93 + 0.07 * L.edge, 1, 0.93 + 0.07 * L.edge);
      L.plateMat.emissiveIntensity = L.flash;
      L.shieldMat.opacity = (L.safe ? 0.05 : 0) + L.glow * 0.6;
      L.shieldMat.color.copy(C_OPEN).lerp(C_SAFE, Math.min(1, L.glow * 1.3));
      L.shield.visible = L.shieldMat.opacity > 0.005;
      L.shield.scale.setScalar(1 + L.glow * 0.05);
      L.animate(time);
    });
    floor.position.y = selected < 0 ? -0.55 : -2.75;

    // Kamera: schaut immer aus derselben Richtung, der Turm dreht sich.
    const dist = view.units / 2 / Math.tan((camera.fov * Math.PI) / 360);
    camera.position.set(0, view.y + Math.sin(PITCH) * dist, Math.cos(PITCH) * dist);
    camera.lookAt(0, view.y, 0);
    camera.aspect = W / H;
    camera.setViewOffset(W, H, (0.5 - view.cx) * W, 0, W, H);
    camera.updateMatrixWorld();

    if (!attack && !paused && selected < 0 && intro > 2) {
      wait -= dt;
      if (wait <= 0) { let i; do i = Math.floor(Math.random() * N); while (i === last); launch(i); }
    }
    if (attack) {
      const L = layers[attack.i];
      attack.u += dt / (selected < 0 ? 2.7 : 1.15);
      const u = Math.min(1, attack.u), to = v3.set(attack.side * (L.safe ? 2.75 : 1.9), L.g.position.y + 0.55, 1.5).clone();
      virus.position.lerpVectors(attack.from.clone().setY(to.y + attack.from.y), to, u * u * (1.6 - 0.6 * u));
      virus.position.y += Math.sin(u * Math.PI * 3) * 0.35 * (1 - u);
      virus.rotation.set(time * 2.4, time * 3.1, 0);
      virus.scale.setScalar(selected < 0 ? 1.25 : 0.9);
      virus.visible = true;
      const [x, y] = toScreen(virus.position);
      tag.hidden = false;
      const tw = tag.offsetWidth;
      tag.style.transform = `translate(${Math.max(8, Math.min(W - tw - 8, x - tw / 2))}px, ${y - 38 - virusPx()}px)`;
      attack.sx = x; attack.sy = y;
      if (u >= 1) endAttack(L.safe ? "blocked" : "hit");
    }

    bits.forEach((b, i) => {
      if (b.life > 0) {
        b.life -= dt; b.v.y -= 11 * dt; b.p.addScaledVector(b.v, dt); b.r += dt * 9;
        dummy.position.copy(b.p); dummy.rotation.set(b.r, b.r * 0.7, 0); dummy.scale.setScalar(b.s * Math.min(1, Math.max(0, b.life) * 3));
      } else dummy.scale.setScalar(0);
      dummy.updateMatrix();
      shards.setMatrixAt(i, dummy.matrix);
    });
    shards.instanceMatrix.needsUpdate = true;

    // Beschriftung rechts neben jeder Ebene
    const scale = H / view.units;
    labels.forEach((el, i) => {
      const [, y] = toScreen(v3.set(0, layers[i].g.position.y + 0.1, 0).clone());
      const x = view.cx * W + 3.25 * scale;
      el.style.transform = `translate(${x}px, ${y}px) translateY(-50%)`;
      el.style.maxWidth = `${Math.max(90, W - x - 6)}px`;
    });
    renderer.render(scene, camera);
  }

  /* ---------- Bedienung ---------- */

  let grabbing = false, px = 0, moved = 0, pt = 0;
  const ray = new T.Raycaster(), mouse = new T.Vector2();
  const local = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function plateAt(x, y) {
    mouse.set((x / W) * 2 - 1, 1 - (y / H) * 2);
    ray.setFromCamera(mouse, camera);
    const hit = ray.intersectObjects(layers.map((l) => l.g), true)[0];
    let o = hit && hit.object;
    while (o && !layers.some((l) => l.g === o)) o = o.parent;
    return o ? layers.findIndex((l) => l.g === o) : -1;
  }
  const nearVirus = (x, y) => attack && Math.hypot(attack.sx - x, attack.sy - y) < Math.max(44, virusPx() + 8);
  // Viren haben Vorrang, auch wenn sie gerade über Text oder Beschriftungen fliegen.
  let swallow = 0;
  stage.parentElement.addEventListener("pointerdown", (e) => {
    if (selected >= 0 || !nearVirus(...local(e))) return;
    e.stopPropagation();
    swallow = e.timeStamp;
    endAttack("clicked");
  }, true);
  stage.parentElement.addEventListener("click", (e) => {
    if (swallow && e.timeStamp - swallow < 700) { e.stopPropagation(); e.preventDefault(); }
    swallow = 0;
  }, true);
  canvas.addEventListener("pointerdown", (e) => {
    grabbing = true; px = e.clientX; moved = 0; dragV = 0; pt = e.timeStamp;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    const [x, y] = local(e);
    if (!grabbing) {
      const i = e.pointerType === "mouse" ? plateAt(x, y) : -1;
      labels.forEach((l, n) => l.classList.toggle("hover", n === i && selected < 0));
      canvas.style.cursor = nearVirus(x, y) ? "crosshair" : i >= 0 && selected < 0 ? "pointer" : "grab";
      return;
    }
    const d = (e.clientX - px) * 0.008, dt = Math.max(8, e.timeStamp - pt) / 1000;
    drag += d; dragV = Math.max(-6, Math.min(6, d / dt)); moved += Math.abs(e.clientX - px); px = e.clientX; pt = e.timeStamp;
  });
  canvas.addEventListener("pointerup", (e) => {
    if (!grabbing) return;
    grabbing = false;
    if (moved < 6) { dragV = 0; const i = plateAt(...local(e)); if (i >= 0 && i !== selected) onPick(i); }
  });
  canvas.addEventListener("pointercancel", () => { grabbing = false; });

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    W = w; H = h;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(W, H, false);
    snap = true;
    frame(0);
  }
  new ResizeObserver(resize).observe(stage);
  resize();

  let visible = true, prev = 0, raf = 0;
  const loop = (now) => { raf = 0; frame(Math.min(0.05, (now - prev) / 1000)); prev = now; run(); };
  const run = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; prev = performance.now(); run(); }).observe(stage);
  document.addEventListener("visibilitychange", () => { prev = performance.now(); run(); });
  run();

  return {
    select(i) {
      selected = i;
      if (attack) { attack = null; virus.visible = false; tag.hidden = true; }
      wait = 1.6;
    },
    setSafe(i, on) { layers[i].safe = on; if (on) layers[i].glow = 1; },
    strike(i) { if (!attack) launch(i); },
    pause(on) { paused = on; },
    celebrate() {
      if (still) return;
      spin = Math.PI * 4;
      layers.forEach((L) => { L.glow = 1; L.hopV = 4.5; burst(new T.Vector3(0, L.g.position.y + 0.8, 1.5), [0x1238ff, 0xffffff, 0x17140c], 40, 9); });
    },
    get paused() { return paused; },
  };
};
