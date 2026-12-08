// Perender sampul Bacaan: adegan 3D prosedural (three.js) dengan pencahayaan fisik,
// bayangan, kabut, bloom, tilt-shift/bokeh, dan grading warna. Tanpa aset eksternal.
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { BokehPass } from "three/addons/postprocessing/BokehPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const W = 1200;
const H = 630;
const PR = 2;
const params = new URLSearchParams(location.search);
const sceneName = params.get("scene") || "uu-12-2010-gerakan-pramuka";
const doSave = params.get("save") === "1";

/* ---------- util ---------- */
function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash(ix, iz, seed) {
  let h = Math.imul(ix, 374761393) ^ Math.imul(iz, 668265263) ^ Math.imul(seed, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function vnoise(x, z, seed) {
  const ix = Math.floor(x), iz = Math.floor(z), fx = x - ix, fz = z - iz;
  const sx = fx * fx * (3 - 2 * fx), sz = fz * fz * (3 - 2 * fz);
  const a = hash(ix, iz, seed), b = hash(ix + 1, iz, seed), c = hash(ix, iz + 1, seed), d = hash(ix + 1, iz + 1, seed);
  return a + (b - a) * sx + (c - a) * sz + (a - b - c + d) * sx * sz;
}
function fbm(x, z, seed = 1, oct = 4) {
  let v = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { v += a * vnoise(x * f, z * f, seed + i * 17); f *= 2; a *= 0.5; }
  return v;
}
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const col = (hex) => new THREE.Color(hex);

function paint(geometry, hex) {
  const c = col(hex);
  const n = geometry.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  geometry.setAttribute("color", new THREE.BufferAttribute(arr, 3));
  return geometry;
}
function shadowAll(obj, cast = true, receive = true) {
  obj.traverse((o) => { if (o.isMesh) { o.castShadow = cast; o.receiveShadow = receive; } });
  return obj;
}

/* ---------- tekstur kanvas ---------- */
function canvasTexture(w, h, draw, repeat = false) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function woodTexture(base, dark, seed = 3, w = 512, h = 256) {
  const r = mulberry32(seed);
  return canvasTexture(w, h, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      const y = r() * h;
      g.strokeStyle = dark; g.globalAlpha = 0.05 + r() * 0.18; g.lineWidth = 0.6 + r() * 2.2;
      g.beginPath(); g.moveTo(0, y);
      for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * 0.02 + i) * 3 + (r() - 0.5) * 2);
      g.stroke();
    }
    g.globalAlpha = 0.25;
    for (let i = 0; i < 6; i++) { const x = r() * w, y = r() * h; g.fillStyle = dark; g.beginPath(); g.ellipse(x, y, 10 + r() * 10, 4 + r() * 4, 0, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  }, true);
}
function textBoard(title, sub, base = "#b98a55", ink = "#2a1a0d", w = 1024, h = 320, seed = 5) {
  const r = mulberry32(seed);
  return canvasTexture(w, h, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 110; i++) {
      const y = r() * h; g.strokeStyle = "#4a2f17"; g.globalAlpha = 0.06 + r() * 0.16; g.lineWidth = 0.6 + r() * 2.4;
      g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 40) g.lineTo(x, y + Math.sin(x * 0.015 + i) * 4 + (r() - 0.5) * 2); g.stroke();
    }
    g.globalAlpha = 1;
    g.fillStyle = ink; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `800 ${sub ? 128 : Math.round(h * 0.78)}px 'Trebuchet MS', 'Segoe UI', sans-serif`; g.fillText(title, w / 2, sub ? h * 0.4 : h / 2);
    if (sub) { g.font = "600 56px 'Trebuchet MS', 'Segoe UI', sans-serif"; g.globalAlpha = 0.82; g.fillText(sub, w / 2, h * 0.76); g.globalAlpha = 1; }
  });
}

/* ---------- konteks adegan ---------- */
function createCtx(seed) {
  const scene = new THREE.Scene();
  return { scene, rand: mulberry32(seed), seed, heightAt: () => 0 };
}

function makeSky(ctx, o) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      top: { value: col(o.top) }, mid: { value: col(o.mid) }, bot: { value: col(o.bot) },
      sunDir: { value: new THREE.Vector3(...o.sunDir).normalize() }, sunCol: { value: col(o.sunCol || "#ffffff") }, sunPow: { value: o.sunPow ?? 1 },
    },
    vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: `varying vec3 vP; uniform vec3 top, mid, bot, sunDir, sunCol; uniform float sunPow;
      void main(){ vec3 d = normalize(vP); float h = d.y;
        vec3 c = mix(bot, mid, smoothstep(-0.12, 0.06, h)); c = mix(c, top, smoothstep(0.04, 0.75, h));
        float s = max(dot(d, normalize(sunDir)), 0.);
        c += sunCol * (pow(s, 420.) * 6. + pow(s, 28.) * .55 + pow(s, 5.) * .22) * sunPow;
        gl_FragColor = vec4(c, 1.); }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 48, 24), mat);
  ctx.scene.add(sky);
  if (o.stars) {
    const r = mulberry32(99), n = 1600, pos = new Float32Array(n * 3), cols = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const u = r(), v = Math.pow(r(), 0.7) * 0.97 + 0.03, th = u * Math.PI * 2, y = v, rr = Math.sqrt(1 - y * y);
      pos.set([Math.cos(th) * rr * 400, y * 400, Math.sin(th) * rr * 400], i * 3);
      const b = 0.35 + Math.pow(r(), 3) * 0.65, warm = r();
      cols.set([b, b * (0.92 + warm * 0.08), b * (0.85 + (1 - warm) * 0.15)], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    ctx.scene.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 2.1, sizeAttenuation: false, vertexColors: true, fog: false, transparent: true, opacity: 0.95, depthWrite: false })));
  }
  if (o.moon) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(4.6, 32, 16), new THREE.MeshBasicMaterial({ color: "#aab4d6", fog: false }));
    m.position.set(...o.moon); ctx.scene.add(m);
    const halo = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.MeshBasicMaterial({ color: "#9fb6ff", fog: false, transparent: true, opacity: 0.03, depthWrite: false }));
    halo.position.copy(m.position); ctx.scene.add(halo);
  }
}

function setupLight(ctx, o) {
  const { scene } = ctx;
  scene.fog = new THREE.FogExp2(col(o.fog), o.fogDensity);
  scene.add(new THREE.HemisphereLight(col(o.hemi[0]), col(o.hemi[1]), o.hemi[2]));
  const sun = new THREE.DirectionalLight(col(o.sun[0]), o.sun[1]);
  sun.position.set(...o.sun[2]);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  const s = o.shadowSize || 38;
  Object.assign(sun.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 160 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.06; sun.shadow.radius = 3;
  scene.add(sun); scene.add(sun.target);
  return sun;
}

function makeTerrain(ctx, { size = 150, seg = 260, colorAt }) {
  const g = new THREE.PlaneGeometry(size, size, seg, seg);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position, colors = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), y = ctx.heightAt(x, z);
    p.setY(i, y); colorAt(c, x, y, z); colors.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 }));
  m.receiveShadow = true; ctx.scene.add(m);
  return m;
}

function terrainHeight(seed, flat, amp = 14, scale = 0.04) {
  return (x, z) => {
    const d = Math.hypot(x, z);
    const a = smooth(flat, flat + 34, d);
    return (fbm(x * scale + seed, z * scale, seed, 4) - 0.42) * amp * a + (fbm(x * 0.2, z * 0.2, seed + 7, 3) - 0.5) * 0.35 * (0.25 + a);
  };
}

function scatter(ctx, geometry, material, { count, area, exclude = () => false, scale = [1, 1], tint = [0.85, 1.15], yaw = true, sink = 0, castShadow = false }) {
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3(), c = new THREE.Color();
  let placed = 0, guard = 0;
  while (placed < count && guard++ < count * 40) {
    const x = (ctx.rand() - 0.5) * area[0] + (area[2] || 0), z = (ctx.rand() - 0.5) * area[1] + (area[3] || 0);
    if (exclude(x, z)) continue;
    const k = scale[0] + ctx.rand() * (scale[1] - scale[0]);
    e.set((ctx.rand() - 0.5) * 0.12, yaw ? ctx.rand() * 6.283 : 0, (ctx.rand() - 0.5) * 0.12);
    q.setFromEuler(e); s.set(k * (0.9 + ctx.rand() * 0.2), k, k * (0.9 + ctx.rand() * 0.2)); p.set(x, ctx.heightAt(x, z) - sink, z);
    m.compose(p, q, s); mesh.setMatrixAt(placed, m);
    const t = tint[0] + ctx.rand() * (tint[1] - tint[0]);
    c.setRGB(t, t * (0.96 + ctx.rand() * 0.08), t * (0.92 + ctx.rand() * 0.1)); mesh.setColorAt(placed, c);
    placed++;
  }
  mesh.count = placed; mesh.castShadow = castShadow; mesh.receiveShadow = true;
  ctx.scene.add(mesh);
  return mesh;
}

/* ---------- aset ---------- */
function pineGeometry(greens = ["#1d4634", "#235240", "#2a5f45", "#316c4b"]) {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.16, 0.26, 1.8, 7); trunk.translate(0, 0.9, 0); parts.push(paint(trunk, "#4b3626"));
  [[2.2, 3.1, 1.2], [1.8, 2.9, 2.5], [1.4, 2.6, 3.7], [0.95, 2.3, 4.8]].forEach(([r, h, y], i) => {
    const c = new THREE.ConeGeometry(r, h, 10, 1); c.translate(0, y + h / 2 - 0.3, 0); parts.push(paint(c, greens[i]));
  });
  return mergeGeometries(parts);
}
function broadleafGeometry(greens = ["#3f7a45", "#4c8a4a", "#5a9650"]) {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.2, 0.32, 2.4, 7); trunk.translate(0, 1.2, 0); parts.push(paint(trunk, "#55402c").toNonIndexed());
  [[0, 3.6, 0, 1.9], [0.9, 3.2, 0.4, 1.4], [-0.9, 3.4, -0.3, 1.5]].forEach(([x, y, z, r], i) => {
    const s = new THREE.IcosahedronGeometry(r, 1); s.scale(1, 0.85, 1); s.translate(x, y, z); parts.push(paint(s, greens[i % greens.length]));
  });
  return mergeGeometries(parts);
}
function rockGeometry() {
  const g = new THREE.IcosahedronGeometry(1, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = 0.75 + vnoise(p.getX(i) * 2.1, p.getZ(i) * 2.1 + p.getY(i), 4) * 0.5; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.7, p.getZ(i) * k); }
  g.computeVertexNormals();
  return g;
}

function scatterForest(ctx, { count, minR, maxR, exclude, pineShare = 0.75, greens }) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, flatShading: false });
  const area = maxR * 2, ex = (x, z) => { const d = Math.hypot(x, z); return d < minR || d > maxR || exclude?.(x, z); };
  scatter(ctx, pineGeometry(greens), mat, { count: Math.round(count * pineShare), area: [area, area], exclude: ex, scale: [0.9, 2.1], tint: [0.7, 1.15], castShadow: true, sink: 0.1 });
  scatter(ctx, broadleafGeometry(), mat, { count: Math.round(count * (1 - pineShare)), area: [area, area], exclude: ex, scale: [0.9, 1.7], tint: [0.7, 1.1], castShadow: true, sink: 0.1 });
}
function scatterGrass(ctx, { count, radius, exclude, colors }) {
  const geo = new THREE.ConeGeometry(0.07, 0.55, 4, 1); geo.translate(0, 0.27, 0);
  const mat = new THREE.MeshStandardMaterial({ roughness: 1, color: "#ffffff" });
  const mesh = scatter(ctx, geo, mat, { count, area: [radius * 2, radius * 2], exclude: (x, z) => Math.hypot(x, z) > radius || exclude?.(x, z), scale: [0.4, 1.0], tint: [1, 1] });
  const c = new THREE.Color();
  for (let i = 0; i < mesh.count; i++) { c.set(colors[Math.floor(ctx.rand() * colors.length)]); c.multiplyScalar(0.75 + ctx.rand() * 0.5); mesh.setColorAt(i, c); }
  return mesh;
}
function scatterFlowers(ctx, { count, radius, exclude, colors }) {
  const geo = new THREE.IcosahedronGeometry(0.07, 0); geo.translate(0, 0.5, 0);
  const mesh = scatter(ctx, geo, new THREE.MeshStandardMaterial({ roughness: 0.6, color: "#fff" }), { count, area: [radius * 2, radius * 2], exclude: (x, z) => Math.hypot(x, z) > radius || exclude?.(x, z), scale: [0.8, 1.6], tint: [1, 1] });
  const c = new THREE.Color();
  for (let i = 0; i < mesh.count; i++) { c.set(colors[Math.floor(ctx.rand() * colors.length)]); mesh.setColorAt(i, c); }
}
function scatterRocks(ctx, { count, radius, exclude }) {
  scatter(ctx, rockGeometry(), new THREE.MeshStandardMaterial({ color: "#5f5d57", roughness: 0.95 }), { count, area: [radius * 2, radius * 2], exclude: (x, z) => Math.hypot(x, z) > radius || exclude?.(x, z), scale: [0.25, 1.1], tint: [0.7, 1.1], castShadow: true, sink: 0.12 });
}

function makeTent(ctx, { x, z, rotY = 0, color = "#d9772a", w = 2.5, l = 2.9, h = 1.65, glow = false, doorColor, dome = false }) {
  const g = new THREE.Group();
  if (dome) {
    const body = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color, roughness: 0.82, side: THREE.DoubleSide }));
    body.scale.set(w * 0.62, h, l * 0.58); g.add(body);
    const door = new THREE.Mesh(new THREE.CircleGeometry(1, 20, 0, Math.PI), glow ? new THREE.MeshBasicMaterial({ color: doorColor || "#ffb15c", toneMapped: false }) : new THREE.MeshStandardMaterial({ color: "#1b1712", roughness: 1 }));
    door.scale.set(w * 0.2, h * 0.52, 1); door.position.set(0, 0, l * 0.58 * 0.82); g.add(door);
  } else {
    const shape = new THREE.Shape(); shape.moveTo(-w / 2, 0); shape.lineTo(w / 2, 0); shape.lineTo(0, h); shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: l, bevelEnabled: false }); geo.translate(0, 0, -l / 2);
    g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.85, side: THREE.DoubleSide, flatShading: true })));
    const door = new THREE.Shape(); door.moveTo(-w * 0.22, 0); door.lineTo(w * 0.22, 0); door.lineTo(0, h * 0.72); door.closePath();
    const dm = new THREE.Mesh(new THREE.ShapeGeometry(door), glow ? new THREE.MeshBasicMaterial({ color: doorColor || "#ffb15c", toneMapped: false }) : new THREE.MeshStandardMaterial({ color: doorColor || "#1b1712", roughness: 1 }));
    dm.position.z = l / 2 + 0.012; g.add(dm);
    const flap = new THREE.Mesh(new THREE.ShapeGeometry(door), new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.8), roughness: 0.9, side: THREE.DoubleSide }));
    flap.scale.set(0.34, 0.9, 1); flap.position.set(-w * 0.16, 0, l / 2 + 0.03); flap.rotation.y = 0.25; g.add(flap);
    const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, l + 0.5, 6), new THREE.MeshStandardMaterial({ color: "#3a3a3a", metalness: 0.5, roughness: 0.5 }));
    ridge.rotation.x = Math.PI / 2; ridge.position.y = h + 0.02; g.add(ridge);
    const pts = [];
    [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([sx, sz]) => { pts.push(new THREE.Vector3(0, h, sz * (l / 2 + 0.25)), new THREE.Vector3(sx * (w / 2 + 1.0), 0.02, sz * (l / 2 + 1.1))); });
    g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: "#efe7d0", transparent: true, opacity: 0.7 })));
  }
  g.position.set(x, ctx.heightAt(x, z), z); g.rotation.y = rotY;
  shadowAll(g); ctx.scene.add(g);
  return g;
}

function makeCampfire(ctx, { x, z, scale = 1, light = 90, flame = 1 }) {
  const g = new THREE.Group(), y = ctx.heightAt(x, z);
  const stone = new THREE.MeshStandardMaterial({ color: "#6f6c66", roughness: 0.95 });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, s = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2 + ctx.rand() * 0.08, 0), stone);
    s.position.set(Math.cos(a) * 0.95, 0.12, Math.sin(a) * 0.95); s.rotation.set(ctx.rand() * 3, ctx.rand() * 3, 0); s.scale.y = 0.75; g.add(s);
  }
  const wood = new THREE.MeshStandardMaterial({ color: "#4a2e1a", roughness: 0.95 });
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2, log = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.5, 8), wood);
    log.position.set(Math.cos(a) * 0.32, 0.55, Math.sin(a) * 0.32); log.rotation.set(Math.sin(a) * 0.62, 0, -Math.cos(a) * 0.62); g.add(log);
  }
  const coal = new THREE.Mesh(new THREE.CircleGeometry(0.55, 16), new THREE.MeshBasicMaterial({ color: "#ff5a14", toneMapped: false })); coal.rotation.x = -Math.PI / 2; coal.position.y = 0.08; g.add(coal);
  [["#ff6a1a", 0.5, 1.5, 0.55], ["#ffa22e", 0.36, 1.25, 0.7], ["#fff0a8", 0.2, 0.9, 0.9]].forEach(([c, r, hh, op]) => {
    for (let k = 0; k < 4; k++) {
      const f = new THREE.Mesh(new THREE.ConeGeometry(r * (0.7 + ctx.rand() * 0.5), hh * flame * (0.75 + ctx.rand() * 0.5), 14, 1, true),
        new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op * 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
      f.position.set((ctx.rand() - 0.5) * 0.3, 0.45 + hh * flame * 0.4, (ctx.rand() - 0.5) * 0.3); f.rotation.set((ctx.rand() - 0.5) * 0.25, ctx.rand() * 6, (ctx.rand() - 0.5) * 0.25); g.add(f);
    }
  });
  const sparks = new THREE.BufferGeometry(), n = 70, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const h = 1.2 + ctx.rand() * 4.2; pos.set([(ctx.rand() - 0.5) * (0.4 + h * 0.35), h, (ctx.rand() - 0.5) * (0.4 + h * 0.35)], i * 3); }
  sparks.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.add(new THREE.Points(sparks, new THREE.PointsMaterial({ color: "#ffb347", size: 0.07, toneMapped: false, transparent: true, opacity: 0.95 })));
  const pl = new THREE.PointLight(0xff8a3a, light, 26, 1.8); pl.position.set(0, 1.0, 0); g.add(pl);
  g.position.set(x, y, z); g.scale.setScalar(scale);
  shadowAll(g, true, true); g.traverse((o) => { if (o.material?.blending === THREE.AdditiveBlending || o.isPoints) o.castShadow = false; });
  ctx.scene.add(g);
  return g;
}

function makeLantern({ lit = true, power = 22, scale = 1 }) {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: "#2b2b2b", metalness: 0.7, roughness: 0.45 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.07, 14), metal); g.add(base);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.4, 16, 1, true),
    new THREE.MeshStandardMaterial({ color: "#ffd48a", emissive: lit ? "#ff9d3c" : "#000", emissiveIntensity: lit ? 5 : 0, transparent: true, opacity: lit ? 0.95 : 0.35, roughness: 0.2, side: THREE.DoubleSide }));
  glass.position.y = 0.23; g.add(glass);
  if (lit) { const flame = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), new THREE.MeshBasicMaterial({ color: "#fff3c0", toneMapped: false })); flame.position.y = 0.2; g.add(flame); }
  for (let i = 0; i < 4; i++) { const a = (i / 4) * 6.283; const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 5), metal); bar.position.set(Math.cos(a) * 0.18, 0.23, Math.sin(a) * 0.18); g.add(bar); }
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.16, 14), metal); cap.position.y = 0.5; g.add(cap);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.014, 6, 14, Math.PI), metal); ring.position.y = 0.58; g.add(ring);
  if (lit) { const pl = new THREE.PointLight(0xffb45a, power, 16, 1.8); pl.position.y = 0.25; g.add(pl); }
  g.scale.setScalar(scale);
  return shadowAll(g, false, false);
}
function makeLanternPost(ctx, { x, z, height = 3.4, lit = true, power = 26, scale = 1.2 }) {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#7b5535", "#2d1a0c", 7), roughness: 0.9 });
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, height, 0.16), wood); post.position.y = height / 2; g.add(post);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.1, 0.1), wood); arm.position.set(0.4, height - 0.2, 0); g.add(arm);
  const brace = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.07, 0.07), wood); brace.position.set(0.2, height - 0.5, 0); brace.rotation.z = Math.PI / 4; g.add(brace);
  const l = makeLantern({ lit, power, scale }); l.position.set(0.82, height - 0.75, 0); g.add(l);
  g.position.set(x, ctx.heightAt(x, z), z);
  shadowAll(g); ctx.scene.add(g);
  return g;
}

function makeSignBoard({ title, sub, dir = 1, w = 2.6, h = 0.62, base = "#b98a55", seed = 5 }) {
  const shape = new THREE.Shape(), tip = h * 0.42;
  if (dir > 0) { shape.moveTo(-w / 2, -h / 2); shape.lineTo(w / 2 - tip, -h / 2); shape.lineTo(w / 2, 0); shape.lineTo(w / 2 - tip, h / 2); shape.lineTo(-w / 2, h / 2); }
  else { shape.moveTo(w / 2, -h / 2); shape.lineTo(-w / 2 + tip, -h / 2); shape.lineTo(-w / 2, 0); shape.lineTo(-w / 2 + tip, h / 2); shape.lineTo(w / 2, h / 2); }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.1, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1 });
  geo.translate(0, 0, -0.05);
  const tex = textBoard(title, sub, base, "#2c1a0b", 1024, Math.round(1024 * h / w), seed);
  tex.repeat.set(1 / w, 1 / h); tex.offset.set(0.5, 0.5); tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  const mesh = new THREE.Mesh(geo, [new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), new THREE.MeshStandardMaterial({ color: new THREE.Color(base).multiplyScalar(0.62), roughness: 0.9 })]);
  return shadowAll(mesh);
}

function makeFlagCloth(w = 2.6, h = 1.7, wave = 0.14) {
  const tex = canvasTexture(256, 170, (g, tw, th) => { g.fillStyle = "#d6232c"; g.fillRect(0, 0, tw, th / 2); g.fillStyle = "#f7f4ee"; g.fillRect(0, th / 2, tw, th / 2); });
  const geo = new THREE.PlaneGeometry(w, h, 30, 18), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), k = (x + w / 2) / w; p.setZ(i, Math.sin(x * 2.4 + y * 0.9) * wave * k + Math.sin(x * 5.1) * wave * 0.25 * k); }
  geo.computeVertexNormals();
  return shadowAll(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, side: THREE.DoubleSide })));
}
function makeFlagPole(ctx, { x, z, height = 8, flag = true, flagW = 2.6 }) {
  const g = new THREE.Group(), metal = new THREE.MeshStandardMaterial({ color: "#d8d8d8", metalness: 0.85, roughness: 0.25 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.07, height, 12), metal); pole.position.y = height / 2; g.add(pole);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), new THREE.MeshStandardMaterial({ color: "#e3b341", metalness: 0.9, roughness: 0.25 })); ball.position.y = height + 0.06; g.add(ball);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.3, 14), new THREE.MeshStandardMaterial({ color: "#9a9588", roughness: 0.9 })); base.position.y = 0.15; g.add(base);
  if (flag) { const f = makeFlagCloth(flagW, flagW * 0.65); f.position.set(flagW / 2 + 0.07, height - flagW * 0.34, 0); g.add(f); }
  g.position.set(x, ctx.heightAt(x, z), z); shadowAll(g); ctx.scene.add(g);
  return g;
}

function makeTripodTower(ctx, { x, z, height = 6.4 }) {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#b99560", "#4d3418", 11, 256, 512), roughness: 0.9 });
  const rope = new THREE.MeshStandardMaterial({ color: "#d9c79a", roughness: 1 });
  const base = 1.9, apex = new THREE.Vector3(0, height, 0);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4, foot = new THREE.Vector3(Math.cos(a) * base, 0, Math.sin(a) * base);
    const dir = apex.clone().sub(foot), len = dir.length(), pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, len + 0.9, 8), wood);
    pole.position.copy(foot).addScaledVector(dir, 0.5).addScaledVector(dir.clone().normalize(), 0.12); pole.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()); g.add(pole);
  }
  const lash = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.04, 8, 18), rope); lash.rotation.x = Math.PI / 2; lash.position.y = height - 0.1; g.add(lash);
  [0.28, 0.5, 0.72].forEach((t) => {
    const yy = height * t, r = base * (1 - t) * 0.95;
    for (let i = 0; i < 3; i++) {
      const a1 = (i / 3) * Math.PI * 2 + 0.4, a2 = ((i + 1) / 3) * Math.PI * 2 + 0.4;
      const p1 = new THREE.Vector3(Math.cos(a1) * r, yy, Math.sin(a1) * r), p2 = new THREE.Vector3(Math.cos(a2) * r, yy, Math.sin(a2) * r), d = p2.clone().sub(p1);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, d.length() + 0.25, 6), wood); bar.position.copy(p1).addScaledVector(d, 0.5); bar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); g.add(bar);
      const tie = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.022, 6, 12), rope); tie.position.copy(p1); tie.rotation.set(Math.random() * 3, Math.random() * 3, 0); g.add(tie);
    }
  });
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.6, 6), new THREE.MeshStandardMaterial({ color: "#cfcfcf", metalness: 0.8, roughness: 0.3 })); top.position.y = height + 0.8; g.add(top);
  const f = makeFlagCloth(1.2, 0.8, 0.07); f.position.set(0.66, height + 1.25, 0); g.add(f);
  g.position.set(x, ctx.heightAt(x, z), z); shadowAll(g); ctx.scene.add(g);
  return g;
}

function makeTable(w = 15, d = 8, tone = ["#8a6240", "#2d1a0c"]) {
  const tex = woodTexture(tone[0], tone[1], 21, 1024, 512); tex.repeat.set(2, 1);
  const g = new THREE.Group();
  const top = new THREE.Mesh(new RoundedBoxGeometry(w, 0.5, d, 3, 0.04), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.78 }));
  g.add(top);
  for (let i = 1; i < 6; i++) { const seam = new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, 0.01, 0.025), new THREE.MeshBasicMaterial({ color: "#1c1008" })); seam.position.set(0, 0.255, -d / 2 + (d / 6) * i); g.add(seam); }
  return shadowAll(g);
}
function makeCamera() {
  const g = new THREE.Group();
  const body = new THREE.MeshStandardMaterial({ color: "#1b1d20", roughness: 0.42, metalness: 0.45 });
  const metal = new THREE.MeshStandardMaterial({ color: "#c9ccd1", roughness: 0.22, metalness: 1 });
  const b = new THREE.Mesh(new RoundedBoxGeometry(1.9, 1.2, 0.9, 4, 0.12), body); g.add(b);
  const hump = new THREE.Mesh(new RoundedBoxGeometry(0.8, 0.38, 0.62, 3, 0.1), body); hump.position.set(0, 0.76, 0); g.add(hump);
  const grip = new THREE.Mesh(new RoundedBoxGeometry(0.55, 1.2, 0.8, 4, 0.14), new THREE.MeshStandardMaterial({ color: "#2a2a2c", roughness: 0.9 })); grip.position.set(-0.85, 0, 0.05); g.add(grip);
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.1, 20), metal); dial.position.set(0.55, 0.74, 0); g.add(dial);
  const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.14, 32), metal); mount.rotation.x = Math.PI / 2; mount.position.set(0.1, 0, 0.5); g.add(mount);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.55, 0.9, 40), new THREE.MeshStandardMaterial({ color: "#17181a", roughness: 0.5, metalness: 0.5 })); barrel.rotation.x = Math.PI / 2; barrel.position.set(0.1, 0, 1.02); g.add(barrel);
  for (let i = 0; i < 6; i++) { const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.535, 0.535, 0.03, 40), metal); rib.rotation.x = Math.PI / 2; rib.position.set(0.1, 0, 0.7 + i * 0.09); g.add(rib); }
  const front = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.05, 16, 48), metal); front.position.set(0.1, 0, 1.49); g.add(front);
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.46, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: "#071722", roughness: 0.03, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.02, reflectivity: 1, envMapIntensity: 2.4 }));
  glass.rotation.x = Math.PI / 2; glass.position.set(0.1, 0, 1.43); glass.scale.z = 0.6; g.add(glass);
  const coat = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.012, 8, 40), new THREE.MeshBasicMaterial({ color: "#b04dff", toneMapped: false })); coat.position.set(0.1, 0, 1.5); g.add(coat);
  const flash = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.22, 0.3, 3, 0.05), body); flash.position.set(-0.45, 0.62, 0.15); g.add(flash);
  return shadowAll(g);
}
function makeNotebook() {
  const g = new THREE.Group();
  const cover = canvasTexture(512, 700, (c, w, h) => {
    c.fillStyle = "#a9794a"; c.fillRect(0, 0, w, h);
    const r = mulberry32(8); for (let i = 0; i < 1800; i++) { c.fillStyle = r() > 0.5 ? "rgba(70,40,18,.10)" : "rgba(255,230,190,.10)"; c.fillRect(r() * w, r() * h, 2 + r() * 3, 1 + r() * 2); }
    c.fillStyle = "#f3e5c6"; c.fillRect(60, 120, 392, 150); c.fillStyle = "#2a1a0d"; c.textAlign = "center"; c.font = "800 62px 'Trebuchet MS', sans-serif"; c.fillText("CATATAN", w / 2, 190); c.font = "600 40px 'Trebuchet MS', sans-serif"; c.fillText("KEGIATAN", w / 2, 242);
  });
  const mats = [0, 1, 2, 3].map(() => new THREE.MeshStandardMaterial({ color: "#efe4cc", roughness: 0.9 }));
  const top = new THREE.MeshStandardMaterial({ map: cover, roughness: 0.85 });
  const nb = new THREE.Mesh(new RoundedBoxGeometry(1.6, 0.16, 2.2, 3, 0.03), [mats[0], mats[1], top, mats[2], mats[3], mats[3]]);
  g.add(nb);
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 2.24), new THREE.MeshStandardMaterial({ color: "#7a1f1a", roughness: 0.8 })); band.position.x = 0.5; g.add(band);
  const pen = new THREE.Group();
  const bodyPen = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 14), new THREE.MeshStandardMaterial({ color: "#244a8f", roughness: 0.35, metalness: 0.3 })); pen.add(bodyPen);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.2, 14), new THREE.MeshStandardMaterial({ color: "#c9ccd1", metalness: 1, roughness: 0.25 })); tip.position.y = -0.85; tip.rotation.z = Math.PI; pen.add(tip);
  const clip = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.5, 0.03), new THREE.MeshStandardMaterial({ color: "#c9ccd1", metalness: 1, roughness: 0.25 })); clip.position.set(0.055, 0.45, 0); pen.add(clip);
  pen.rotation.set(Math.PI / 2, 0, 0.5); pen.position.set(-0.2, 0.15, 0.2); g.add(pen);
  return shadowAll(g);
}
function makeBook(w, d, h, color, trim = "#efe4cc") {
  const g = new THREE.Group();
  const page = new THREE.Mesh(new THREE.BoxGeometry(w * 0.96, h * 0.86, d * 0.96), new THREE.MeshStandardMaterial({ color: trim, roughness: 0.9 })); g.add(page);
  const cov = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, 0.015), new THREE.MeshStandardMaterial({ color, roughness: 0.65 })); cov.scale.set(1, 1, 1); cov.position.x = -w * 0.02; g.add(cov);
  page.position.x = w * 0.04;
  return shadowAll(g);
}
function makeOpenBook() {
  const g = new THREE.Group(), cover = new THREE.MeshStandardMaterial({ color: "#2f5d3f", roughness: 0.7 });
  const pageTex = canvasTexture(512, 700, (c, w, h) => { c.fillStyle = "#f6edd6"; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(60,40,20,.35)"; c.lineWidth = 3; for (let i = 0; i < 17; i++) { const y = 90 + i * 30, l = 60 + ((i * 53) % 90); c.beginPath(); c.moveTo(50, y); c.lineTo(w - 50 - (i % 4 === 3 ? l : 0), y); c.stroke(); } c.fillStyle = "rgba(40,25,10,.8)"; c.fillRect(50, 40, 200, 14); });
  const mk = (sx) => { const p = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.07, 1.6), [0, 1, 2, 3, 4, 5].map((i) => new THREE.MeshStandardMaterial({ color: "#f1e7cd", roughness: 0.9, map: i === 2 ? pageTex : null }))); p.position.set(sx * 0.58, 0.11, 0); p.rotation.z = -sx * 0.1; g.add(p); const c = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.05, 1.68), cover); c.position.set(sx * 0.6, 0.03, 0); c.rotation.z = -sx * 0.06; g.add(c); };
  mk(-1); mk(1);
  return shadowAll(g);
}
function makeChalkboard() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#8c6340", "#2d1a0c", 13), roughness: 0.85 });
  const tex = canvasTexture(1024, 700, (c, w, h) => {
    c.fillStyle = "#254233"; c.fillRect(0, 0, w, h);
    const r = mulberry32(6); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.04})`; c.beginPath(); c.ellipse(r() * w, r() * h, 80 + r() * 140, 30 + r() * 60, r() * 3, 0, 7); c.fill(); }
    c.fillStyle = "#f4efe0"; c.textAlign = "left"; c.font = "700 84px 'Segoe Print', 'Comic Sans MS', cursive"; c.fillText("Rencana Semester", 70, 120);
    c.font = "600 62px 'Segoe Print', 'Comic Sans MS', cursive";
    ["1. Nilai & Satya", "2. Kecakapan (SKU)", "3. Alam terbuka", "4. Evaluasi regu"].forEach((t, i) => c.fillText(t, 90, 245 + i * 100));
    c.strokeStyle = "rgba(244,239,224,.7)"; c.lineWidth = 5; c.beginPath(); c.moveTo(70, 150); c.lineTo(740, 156); c.stroke();
  });
  const board = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.9, 0.1), [wood, wood, wood, wood, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), wood]);
  board.position.y = 2.5; g.add(board);
  [[-1, 1], [1, 1], [0, -1]].forEach(([sx, s]) => { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 4.2, 0.1), wood); leg.position.set(sx * 1.6, 2.0, s > 0 ? 0.35 : -0.6); leg.rotation.x = s > 0 ? -0.16 : 0.2; g.add(leg); });
  const ledge = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.1, 0.35), wood); ledge.position.set(0, 1.0, 0.18); g.add(ledge);
  return shadowAll(g);
}
function makeDesk() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#9a6e46", "#33200f", 17), roughness: 0.8 });
  const top = new THREE.Mesh(new RoundedBoxGeometry(3.4, 0.14, 1.7, 2, 0.02), wood); top.position.y = 1.55; g.add(top);
  [[-1.55, -0.7], [1.55, -0.7], [-1.55, 0.7], [1.55, 0.7]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.5, 0.14), wood); l.position.set(x, 0.75, z); g.add(l); });
  const drawer = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.35, 1.5), wood); drawer.position.set(0.9, 1.3, 0); g.add(drawer);
  return shadowAll(g);
}

function makeCampTable(w = 4.6, d = 2.6, h = 1.15, tone = ["#8a6240", "#2d1a0c"]) {
  const g = new THREE.Group(), tex = woodTexture(tone[0], tone[1], 31, 1024, 512); tex.repeat.set(2, 1);
  const wood = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.78 });
  const top = new THREE.Mesh(new RoundedBoxGeometry(w, 0.12, d, 2, 0.02), wood); top.position.y = h - 0.06; g.add(top);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.12, h - 0.1, 0.12), wood); l.position.set(sx * (w / 2 - 0.2), (h - 0.1) / 2, sz * (d / 2 - 0.2)); g.add(l); });
  [[0, -1], [0, 1]].forEach(([, sz]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w - 0.4, 0.08, 0.08), wood); b.position.set(0, h * 0.35, sz * (d / 2 - 0.2)); g.add(b); });
  return shadowAll(g);
}
function makeMapTexture() {
  return canvasTexture(1024, 720, (g, w, h) => {
    g.fillStyle = "#efe2c2"; g.fillRect(0, 0, w, h);
    const r = mulberry32(12);
    for (let i = 0; i < 2600; i++) { g.fillStyle = r() > 0.5 ? "rgba(120,90,50,.06)" : "rgba(255,245,215,.10)"; g.fillRect(r() * w, r() * h, 2 + r() * 4, 1 + r() * 3); }
    g.strokeStyle = "rgba(90,120,150,.28)"; g.lineWidth = 1.5;
    for (let x = 0; x <= w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let y = 0; y <= h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    [[330, 300, 210], [700, 430, 150]].forEach(([cx, cy, R]) => { for (let k = 0; k < 7; k++) { g.strokeStyle = `rgba(150,95,45,${0.7 - k * 0.07})`; g.lineWidth = k % 3 === 0 ? 3 : 1.6; g.beginPath(); for (let a = 0; a <= 6.30; a += 0.1) { const rr = (R - k * 26) * (0.86 + 0.18 * Math.sin(a * 3 + k) + 0.06 * Math.sin(a * 7)); const x = cx + Math.cos(a) * rr * 1.2, y = cy + Math.sin(a) * rr * 0.85; if (a === 0) g.moveTo(x, y); else g.lineTo(x, y); } g.closePath(); g.stroke(); } });
    g.fillStyle = "rgba(120,170,215,.85)"; g.beginPath(); g.moveTo(640, 0); g.bezierCurveTo(600, 140, 780, 220, 720, 330); g.bezierCurveTo(690, 420, 860, 480, 830, h); g.lineTo(880, h); g.bezierCurveTo(910, 480, 740, 420, 770, 330); g.bezierCurveTo(830, 210, 650, 140, 690, 0); g.fill();
    g.setLineDash([16, 12]); g.strokeStyle = "#c2271d"; g.lineWidth = 6; g.beginPath(); g.moveTo(130, 590); g.bezierCurveTo(260, 470, 380, 560, 470, 420); g.bezierCurveTo(540, 320, 600, 300, 700, 210); g.stroke(); g.setLineDash([]);
    [[130, 590], [470, 420], [700, 210]].forEach(([x, y]) => { g.fillStyle = "#c2271d"; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); g.fillStyle = "#efe2c2"; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); });
    g.strokeStyle = "#1f1f1f"; g.lineWidth = 7; g.beginPath(); g.moveTo(920, 80); g.lineTo(960, 120); g.moveTo(960, 80); g.lineTo(920, 120); g.stroke();
    g.fillStyle = "#2a2a2a"; g.font = "700 34px 'Trebuchet MS', sans-serif"; g.fillText("U", 90, 70); g.beginPath(); g.moveTo(100, 82); g.lineTo(88, 118); g.lineTo(112, 118); g.closePath(); g.fill();
  });
}
function makeCompass() {
  const g = new THREE.Group(), brass = new THREE.MeshStandardMaterial({ color: "#c9973c", metalness: 1, roughness: 0.3 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.64, 0.14, 40), brass); g.add(base);
  const face = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.02, 40), new THREE.MeshStandardMaterial({ map: canvasTexture(256, 256, (c, w, h) => { c.fillStyle = "#f3ecd8"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2a2a2a"; c.translate(w / 2, h / 2); for (let i = 0; i < 72; i++) { c.rotate((Math.PI * 2) / 72); c.lineWidth = i % 9 === 0 ? 4 : 1.5; c.beginPath(); c.moveTo(0, -112); c.lineTo(0, i % 9 === 0 ? -88 : -100); c.stroke(); } c.fillStyle = "#b22318"; c.font = "800 34px sans-serif"; c.textAlign = "center"; c.fillText("U", 0, -60); }), roughness: 0.6 }));
  face.position.y = 0.08; g.add(face);
  const needleN = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.42, 4), new THREE.MeshStandardMaterial({ color: "#c2271d", roughness: 0.4 })); needleN.rotation.x = -Math.PI / 2; needleN.position.set(0, 0.12, -0.21); g.add(needleN);
  const needleS = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.42, 4), new THREE.MeshStandardMaterial({ color: "#f1f1f1", roughness: 0.4 })); needleS.rotation.x = Math.PI / 2; needleS.position.set(0, 0.12, 0.21); g.add(needleS);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.53, 0.03, 40), new THREE.MeshPhysicalMaterial({ color: "#cfe7ff", transparent: true, opacity: 0.18, roughness: 0.03, clearcoat: 1 })); glass.position.y = 0.17; g.add(glass);
  const lid = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.035, 10, 40), brass); lid.rotation.x = Math.PI / 2; lid.position.y = 0.13; g.add(lid);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.02, 8, 18), brass); ring.position.set(0, 0.08, -0.7); g.add(ring);
  return shadowAll(g);
}
function makeWhistle() {
  const g = new THREE.Group(), chrome = new THREE.MeshStandardMaterial({ color: "#d7d9de", metalness: 1, roughness: 0.2 });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.34, 20), chrome); b.rotation.z = Math.PI / 2; g.add(b);
  const m = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.1, 0.16, 2, 0.03), chrome); m.position.set(0.28, 0.0, 0); g.add(m);
  const lace = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.014, 6, 30), new THREE.MeshStandardMaterial({ color: "#b62b22", roughness: 0.8 })); lace.position.set(-0.3, 0, 0); lace.rotation.y = 1.3; g.add(lace);
  return shadowAll(g);
}
function makeBackpack(color = "#3b6d8f") {
  const g = new THREE.Group(), fab = new THREE.MeshStandardMaterial({ color, roughness: 0.85 });
  const body = new THREE.Mesh(new RoundedBoxGeometry(0.85, 1.1, 0.5, 4, 0.14), fab); body.position.y = 0.58; g.add(body);
  const pocket = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.45, 0.22, 3, 0.08), new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.8), roughness: 0.9 })); pocket.position.set(0, 0.38, 0.3); g.add(pocket);
  const lid = new THREE.Mesh(new RoundedBoxGeometry(0.88, 0.3, 0.56, 3, 0.1), new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.9), roughness: 0.9 })); lid.position.y = 1.1; g.add(lid);
  const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.9, 14), new THREE.MeshStandardMaterial({ color: "#d9a13b", roughness: 0.9 })); roll.rotation.z = Math.PI / 2; roll.position.set(0, 1.38, 0); g.add(roll);
  return shadowAll(g);
}
function makeLaptop() {
  const g = new THREE.Group(), alu = new THREE.MeshStandardMaterial({ color: "#b9bcc2", metalness: 0.9, roughness: 0.32 });
  const baseMesh = new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.08, 1.6, 3, 0.03), alu); baseMesh.position.set(0, 0.04, 0); g.add(baseMesh);
  const kb = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.01, 0.8), new THREE.MeshStandardMaterial({ color: "#222427", roughness: 0.6 })); kb.position.set(0, 0.085, -0.12); g.add(kb);
  const lid = new THREE.Group(); lid.position.set(0, 0.08, -0.8); lid.rotation.x = -0.28;
  const shell = new THREE.Mesh(new RoundedBoxGeometry(2.4, 1.5, 0.06, 3, 0.03), alu); shell.position.set(0, 0.75, 0); lid.add(shell);
  const ui = canvasTexture(1024, 640, (c, w, h) => {
    c.fillStyle = "#14202e"; c.fillRect(0, 0, w, h); c.fillStyle = "#1d2e44"; c.fillRect(0, 0, w, 58);
    ["#ff6b5e", "#ffc24a", "#4fd36a"].forEach((cc, i) => { c.fillStyle = cc; c.beginPath(); c.arc(34 + i * 34, 29, 10, 0, 7); c.fill(); });
    const bubble = (x, y, bw, bh, fill, lines) => { c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, bw, bh, 22); c.fill(); c.fillStyle = "rgba(255,255,255,.55)"; for (let i = 0; i < lines; i++) c.fillRect(x + 28, y + 30 + i * 30, bw - 56 - (i === lines - 1 ? 150 : 0), 12); };
    bubble(70, 100, 520, 130, "#2d4a6e", 3); bubble(430, 260, 520, 170, "#3d8a62", 4); bubble(70, 460, 440, 100, "#2d4a6e", 2);
    c.fillStyle = "#223650"; c.beginPath(); c.roundRect(60, 580, 880, 46, 23); c.fill();
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.24, 1.34), new THREE.MeshBasicMaterial({ map: ui, toneMapped: false })); screen.position.set(0, 0.75, 0.034); lid.add(screen);
  g.add(lid);
  const gl = new THREE.PointLight(0x7fb4ff, 5, 6, 2); gl.position.set(0, 0.9, 0.9); g.add(gl);
  return shadowAll(g);
}
function makeKnotBoard() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#a47a4c", "#35200f", 41), roughness: 0.85 });
  const board = new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.1, 1.6, 2, 0.02), wood); board.position.y = 0.05; g.add(board);
  const rope = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 });
  [[-0.7, -0.28, 2, 3, "#d9c08a"], [0.2, 0.28, 3, 2, "#c9a86a"], [0.85, -0.3, 3, 4, "#d8b25e"]].forEach(([x, z, p, q, c]) => {
    const k = new THREE.Mesh(new THREE.TorusKnotGeometry(0.26, 0.055, 160, 12, p, q), rope(c)); k.position.set(x, 0.32, z); k.rotation.x = Math.PI / 2.3; g.add(k);
  });
  const coil = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.06, 10, 36), rope("#9a6f3a")); coil.rotation.x = Math.PI / 2; coil.position.set(-0.05, 0.12, 0.5); g.add(coil);
  return shadowAll(g);
}


function segDist(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(px - (ax + dx * t), pz - (az + dz * t));
}
function makeCabin(ctx, { x, z, rotY = 0 }) {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#9b6f45", "#33200f", 61, 512, 256), roughness: 0.85 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.7, 3.8), wood); body.position.y = 1.35; g.add(body);
  const roofShape = new THREE.Shape(); roofShape.moveTo(-3.1, 0); roofShape.lineTo(3.1, 0); roofShape.lineTo(0, 1.8); roofShape.closePath();
  const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 4.5, bevelEnabled: false }); roofGeo.rotateY(Math.PI / 2); roofGeo.translate(0, 2.7, 0);
  const roof = new THREE.Mesh(roofGeo, new THREE.MeshStandardMaterial({ color: "#7c3b2c", roughness: 0.85, side: THREE.DoubleSide })); roof.rotation.y = Math.PI / 2; roof.position.set(0, 0, 2.25); roof.scale.set(1, 1, 1); g.add(roof);
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.7, 0.08), new THREE.MeshStandardMaterial({ color: "#4a2d18", roughness: 0.9 })); door.position.set(0, 0.85, 1.93); g.add(door);
  [-1.6, 1.6].forEach((wx) => { const w = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.8, 0.06), new THREE.MeshBasicMaterial({ color: "#ffc66e", toneMapped: false })); w.position.set(wx, 1.5, 1.93); g.add(w); const fr = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.95, 0.04), new THREE.MeshStandardMaterial({ color: "#3a2412" })); fr.position.set(wx, 1.5, 1.91); g.add(fr); });
  const chim = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.4, 0.5), new THREE.MeshStandardMaterial({ color: "#8a8478", roughness: 0.95 })); chim.position.set(1.6, 3.3, -0.6); g.add(chim);
  g.position.set(x, ctx.heightAt(x, z), z); g.rotation.y = rotY; shadowAll(g); ctx.scene.add(g);
  return g;
}
function makeBench() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#8a6240", "#2d1a0c", 71), roughness: 0.85 });
  const seat = new THREE.Mesh(new RoundedBoxGeometry(2.2, 0.1, 0.6, 2, 0.02), wood); seat.position.y = 0.55; g.add(seat);
  const back = new THREE.Mesh(new RoundedBoxGeometry(2.2, 0.5, 0.08, 2, 0.02), wood); back.position.set(0, 0.95, -0.28); g.add(back);
  [-0.95, 0.95].forEach((x) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.55, 0.5), wood); l.position.set(x, 0.27, 0); g.add(l); const r = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 0.08), wood); r.position.set(x, 0.8, -0.28); g.add(r); });
  return shadowAll(g);
}
function makeNeckerchief() {
  const tex = canvasTexture(256, 256, (g, w, h) => { g.fillStyle = "#d6232c"; g.fillRect(0, 0, w, h / 2); g.fillStyle = "#f7f4ee"; g.fillRect(0, h / 2, w, h / 2); });
  const shape = new THREE.Shape(); shape.moveTo(-0.45, 0); shape.lineTo(0.45, 0); shape.lineTo(0, -0.7); shape.closePath();
  const geo = new THREE.ShapeGeometry(shape); const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) { uv.setXY(i, (p.getX(i) + 0.45) / 0.9, (p.getY(i) + 0.7) / 0.7); p.setZ(i, Math.sin(p.getX(i) * 6) * 0.04); }
  geo.computeVertexNormals();
  return shadowAll(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, side: THREE.DoubleSide })));
}
function makeNoticeBoard(labels = ["BERITA", "AGENDA", "PENGUMUMAN", "FOTO", "LAPORAN", "KONTAK"]) {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#7b5535", "#2a190b", 81), roughness: 0.9 });
  const tex = canvasTexture(1024, 640, (c, w, h) => {
    c.fillStyle = "#b8895a"; c.fillRect(0, 0, w, h);
    const r = mulberry32(14); for (let i = 0; i < 2500; i++) { c.fillStyle = r() > 0.5 ? "rgba(90,55,25,.18)" : "rgba(235,200,150,.18)"; c.fillRect(r() * w, r() * h, 2 + r() * 4, 2 + r() * 3); }
    [[labels[0], 40, 50, 300, 230, -0.04, "#f6efdc"], [labels[1], 380, 40, 270, 260, 0.03, "#e9f0e0"], [labels[2], 690, 60, 290, 200, -0.02, "#f7e8d0"], [labels[3], 70, 340, 240, 230, 0.05, "#e6ecf3"], [labels[4], 350, 350, 320, 240, -0.03, "#f6efdc"], [labels[5], 730, 330, 250, 240, 0.04, "#f1e6dd"]].forEach(([t, x, y, pw, ph, rot, fill]) => {
      c.save(); c.translate(x + pw / 2, y + ph / 2); c.rotate(rot); c.fillStyle = "rgba(0,0,0,.25)"; c.fillRect(-pw / 2 + 6, -ph / 2 + 8, pw, ph); c.fillStyle = fill; c.fillRect(-pw / 2, -ph / 2, pw, ph);
      c.fillStyle = "#2a2a2a"; c.textAlign = "center"; c.font = "800 38px 'Trebuchet MS', sans-serif"; c.fillText(t, 0, -ph / 2 + 52);
      c.fillStyle = "rgba(40,40,40,.45)"; for (let i = 0; i < 5; i++) c.fillRect(-pw / 2 + 24, -ph / 2 + 86 + i * 26, pw - 48 - (i % 3) * 36, 8);
      c.fillStyle = "#c2271d"; c.beginPath(); c.arc(0, -ph / 2 + 10, 9, 0, 7); c.fill(); c.restore(); });
  });
  const board = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.9, 0.12), [wood, wood, wood, wood, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), wood]); board.position.y = 2.6; g.add(board);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(4.8, 3.1, 0.1), wood); frame.position.set(0, 2.6, -0.06); g.add(frame);
  [-2.1, 2.1].forEach((x) => { const post = new THREE.Mesh(new THREE.BoxGeometry(0.2, 4.4, 0.2), wood); post.position.set(x, 2.2, -0.1); g.add(post); });
  const roof = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.12, 0.9), wood); roof.position.set(0, 4.28, 0.15); roof.rotation.x = 0.18; g.add(roof);
  return shadowAll(g);
}
function makeMegaphone() {
  const g = new THREE.Group(), red = new THREE.MeshStandardMaterial({ color: "#c93a2c", roughness: 0.45, metalness: 0.1 }), white = new THREE.MeshStandardMaterial({ color: "#f1eee6", roughness: 0.4 });
  const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.22, 1.5, 36, 1, true), new THREE.MeshStandardMaterial({ color: "#c93a2c", roughness: 0.45, side: THREE.DoubleSide })); horn.rotation.z = -Math.PI / 2; g.add(horn);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.4, 0.28, 36, 1, true), new THREE.MeshStandardMaterial({ color: "#f1eee6", roughness: 0.4, side: THREE.DoubleSide })); band.rotation.z = -Math.PI / 2; band.position.x = 0.1; g.add(band);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.04, 12, 40), white); rim.rotation.y = Math.PI / 2; rim.position.x = 0.75; g.add(rim);
  const body = new THREE.Mesh(new RoundedBoxGeometry(0.6, 0.5, 0.45, 3, 0.1), red); body.position.set(-0.95, 0, 0); g.add(body);
  const grip = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.6, 0.26, 3, 0.06), new THREE.MeshStandardMaterial({ color: "#222", roughness: 0.7 })); grip.position.set(-0.95, -0.5, 0); g.add(grip);
  const mic = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.25, 14), new THREE.MeshStandardMaterial({ color: "#222", roughness: 0.6 })); mic.rotation.z = Math.PI / 2; mic.position.set(-1.35, 0.05, 0); g.add(mic);
  return shadowAll(g);
}
function makeRaisedBed(w = 3.0, d = 1.3, plants = "#4f9a3c", fruit) {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#9a6e46", "#33200f", 91), roughness: 0.9 });
  [[0, d / 2], [0, -d / 2]].forEach(([, z]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(w, 0.5, 0.08), wood); s.position.set(0, 0.25, z); g.add(s); });
  [[w / 2], [-w / 2]].forEach(([x]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, d), wood); s.position.set(x, 0.25, 0); g.add(s); });
  const soil = new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, 0.42, d - 0.1), new THREE.MeshStandardMaterial({ color: "#4a3022", roughness: 1 })); soil.position.y = 0.2; g.add(soil);
  const leaf = new THREE.MeshStandardMaterial({ color: plants, roughness: 0.8 });
  for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) {
    const px = -w / 2 + 0.3 + i * ((w - 0.6) / 5), pz = (k - 0.5) * 0.5, s = 0.6 + ((i * 7 + k * 3) % 5) * 0.08;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.5 * s, 6), new THREE.MeshStandardMaterial({ color: "#3f7a2c" })); stem.position.set(px, 0.62, pz); g.add(stem);
    for (let j = 0; j < 4; j++) { const l = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17 * s, 0), leaf); l.scale.set(1.2, 0.7, 1); l.position.set(px + Math.cos(j * 1.57) * 0.14, 0.7 + (j % 2) * 0.14 * s, pz + Math.sin(j * 1.57) * 0.14); g.add(l); }
    if (fruit) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.07 * s, 10, 8), new THREE.MeshStandardMaterial({ color: fruit, roughness: 0.4 })); f.position.set(px + 0.08, 0.62, pz + 0.12); g.add(f); }
  }
  return shadowAll(g);
}
function makeRainBarrel() {
  const g = new THREE.Group(), blue = new THREE.MeshStandardMaterial({ color: "#2f6fa8", roughness: 0.45 });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.5, 1.2, 28), blue); b.position.y = 0.6; g.add(b);
  [0.2, 1.0].forEach((y) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.03, 8, 30), new THREE.MeshStandardMaterial({ color: "#1d4d78", roughness: 0.5 })); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); });
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.55, 0.06, 28), new THREE.MeshStandardMaterial({ color: "#244f7a", roughness: 0.5 })); lid.position.y = 1.23; g.add(lid);
  const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.22, 8), new THREE.MeshStandardMaterial({ color: "#c9973c", metalness: 1, roughness: 0.3 })); tap.rotation.z = Math.PI / 2; tap.position.set(0.58, 0.28, 0); g.add(tap);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.5, 10), new THREE.MeshStandardMaterial({ color: "#8f9399", roughness: 0.6 })); pipe.position.set(-0.45, 1.9, -0.1); g.add(pipe);
  return shadowAll(g);
}
function makeCompostBin() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#8d6a44", "#2d1a0c", 95), roughness: 0.9 });
  for (let i = 0; i < 5; i++) { [[0.9, 0, 0.1, 1.6], [-0.9, 0, 0.1, 1.6]].forEach(([x]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 1.8), wood); s.position.set(x, 0.12 + i * 0.22, 0); g.add(s); }); const b = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.18, 0.1), wood); b.position.set(0, 0.12 + i * 0.22, -0.85); g.add(b); }
  const heap = new THREE.Mesh(new THREE.DodecahedronGeometry(0.8, 1), new THREE.MeshStandardMaterial({ color: "#4a3a22", roughness: 1 })); heap.scale.set(1.2, 0.6, 1); heap.position.y = 0.65; g.add(heap);
  return shadowAll(g);
}
function makeWateringCan() {
  const g = new THREE.Group(), zinc = new THREE.MeshStandardMaterial({ color: "#9fb0b0", metalness: 0.8, roughness: 0.35 });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.5, 20), zinc); b.position.y = 0.25; g.add(b);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.7, 10), zinc); spout.position.set(0.5, 0.45, 0); spout.rotation.z = -0.9; g.add(spout);
  const rose = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.1, 14), zinc); rose.position.set(0.8, 0.78, 0); rose.rotation.z = -0.9 - Math.PI / 2 + 0.2; g.add(rose);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 8, 20, Math.PI), zinc); handle.position.set(-0.28, 0.4, 0); handle.rotation.z = -Math.PI / 2; g.add(handle);
  return shadowAll(g);
}
function makeDomeHall(ctx, { x, z }) {
  const g = new THREE.Group(), wall = new THREE.MeshStandardMaterial({ color: "#efe6d2", roughness: 0.9 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(9, 4, 5.5), wall); base.position.y = 2; g.add(base);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 0.8, 32), wall); drum.position.y = 4.4; g.add(drum);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#2f8f86", roughness: 0.45, metalness: 0.2 })); dome.position.y = 4.8; g.add(dome);
  const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.9, 8), new THREE.MeshStandardMaterial({ color: "#d3a335", metalness: 1, roughness: 0.3 })); finial.position.y = 7.2; g.add(finial);
  const mn = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 8, 16), wall); mn.position.set(5.2, 4, 0); g.add(mn);
  const mnTop = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.4, 16), new THREE.MeshStandardMaterial({ color: "#2f8f86", roughness: 0.45 })); mnTop.position.set(5.2, 8.7, 0); g.add(mnTop);
  for (let i = 0; i < 4; i++) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.5, 0.06), new THREE.MeshBasicMaterial({ color: "#3a4a52" })); w.position.set(-3.2 + i * 2.1, 2, 2.78); g.add(w); }
  g.position.set(x, ctx.heightAt(x, z), z); shadowAll(g); ctx.scene.add(g);
  return g;
}


/* ---------- pasca-proses ---------- */
const TiltShift = {
  uniforms: { tDiffuse: { value: null }, texel: { value: new THREE.Vector2(1 / (W * PR), 1 / (H * PR)) }, focus: { value: 0.55 }, width: { value: 0.08 }, amount: { value: 14 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 texel; uniform float focus, width, amount; varying vec2 vUv;
    void main(){ float d = abs(vUv.y - focus); float b = smoothstep(width, width + 0.38, d) * amount; vec4 c = vec4(0.); float tot = 0.;
      for (int i = 0; i < 28; i++) { float a = float(i) * 2.39996323; float r = sqrt((float(i) + .5) / 28.) * b; c += texture2D(tDiffuse, vUv + vec2(cos(a), sin(a)) * r * texel); tot += 1.; }
      gl_FragColor = c / tot; }`,
};
const Grade = {
  uniforms: { tDiffuse: { value: null }, vignette: { value: 0.5 }, grain: { value: 0.03 }, shadowTint: { value: new THREE.Color("#1d3a52") }, highTint: { value: new THREE.Color("#ffd9a8") }, sat: { value: 1.08 }, contrast: { value: 1.06 }, seed: { value: 1 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float vignette, grain, sat, contrast, seed; uniform vec3 shadowTint, highTint; varying vec2 vUv;
    float rnd(vec2 p){ return fract(sin(dot(p + seed, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){ vec4 t = texture2D(tDiffuse, vUv); vec3 c = t.rgb; float l = dot(c, vec3(.2126, .7152, .0722));
      c = mix(c, vec3(l), 1. - sat); c = mix(c, c * (1. + (shadowTint - .5) * .35), 1. - smoothstep(0., .5, l)); c = mix(c, c * (1. + (highTint - .5) * .28), smoothstep(.35, 1.2, l));
      c = (c - .18) * contrast + .18;
      vec2 q = vUv - .5; c *= 1. - vignette * dot(q, q) * 1.7;
      c += (rnd(vUv * 1000.) - .5) * grain * (1. - l * .6);
      gl_FragColor = vec4(max(c, 0.), t.a); }`,
};

function makeExtinguisher() {
  const g = new THREE.Group(), red = new THREE.MeshStandardMaterial({ color: "#c8281f", roughness: 0.35, metalness: 0.25 }), black = new THREE.MeshStandardMaterial({ color: "#1d1d1d", roughness: 0.5, metalness: 0.5 }), steel = new THREE.MeshStandardMaterial({ color: "#c9ccd0", roughness: 0.25, metalness: 0.9 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.15, 32), red); body.position.y = 0.58; g.add(body);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.3, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), red); dome.position.y = 1.15; g.add(dome);
  const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.06, 32), black); bot.position.y = 0.03; g.add(bot);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.16, 16), steel); neck.position.y = 1.5; g.add(neck);
  const handle = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.07, 0.1, 2, 0.02), black); handle.position.set(0.1, 1.64, 0); g.add(handle);
  const lever = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.06, 0.1, 2, 0.02), black); lever.position.set(0.12, 1.55, 0); lever.rotation.z = -0.18; g.add(lever);
  const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 20), steel); gauge.rotation.x = Math.PI / 2; gauge.position.set(-0.09, 1.52, 0.1); g.add(gauge);
  const pin = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.014, 8, 16), new THREE.MeshStandardMaterial({ color: "#e0b020", metalness: 0.8, roughness: 0.3 })); pin.position.set(0, 1.5, 0.13); g.add(pin);
  const hose = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.14, 1.48, -0.02), new THREE.Vector3(0.42, 1.3, 0.04), new THREE.Vector3(0.45, 0.9, 0.12), new THREE.Vector3(0.38, 0.66, 0.16)]), 32, 0.03, 8), black); g.add(hose);
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.025, 0.18, 10), black); nozzle.position.set(0.36, 0.58, 0.17); nozzle.rotation.z = 0.35; g.add(nozzle);
  const tex = canvasTexture(256, 256, (c, w, h) => { c.fillStyle = "#f4f1ea"; c.fillRect(0, 0, w, h); c.fillStyle = "#c8281f"; c.fillRect(0, 0, w, 64); c.fillStyle = "#fff"; c.textAlign = "center"; c.font = "900 46px 'Trebuchet MS', sans-serif"; c.fillText("APAR", w / 2, 50); c.fillStyle = "#222"; c.font = "700 30px 'Trebuchet MS', sans-serif"; ["TARIK PIN", "ARAHKAN", "TEKAN", "SAPU"].forEach((t, i) => c.fillText(t, w / 2, 112 + i * 42)); });
  const label = new THREE.Mesh(new THREE.CylinderGeometry(0.304, 0.304, 0.55, 24, 1, true, -0.62, 1.24), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 })); label.position.y = 0.6; g.add(label);
  return shadowAll(g);
}
function makeBucket(color = "#c8281f", fill = "#d9c08a") {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.2, side: THREE.DoubleSide });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.26, 0.55, 28, 1, true), m); b.position.y = 0.28; g.add(b);
  const bot = new THREE.Mesh(new THREE.CircleGeometry(0.26, 28), m); bot.rotation.x = -Math.PI / 2; bot.position.y = 0.01; g.add(bot);
  const fl = new THREE.Mesh(new THREE.CircleGeometry(0.325, 28), new THREE.MeshStandardMaterial({ color: fill, roughness: 0.95 })); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.46; g.add(fl);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.02, 8, 28), m); rim.rotation.x = Math.PI / 2; rim.position.y = 0.55; g.add(rim);
  return shadowAll(g);
}
function makeGarudaBadge() {
  const g = new THREE.Group(), gold = new THREE.MeshStandardMaterial({ color: "#e3b341", metalness: 0.85, roughness: 0.3 });
  const pent = (r) => { const s = new THREE.Shape(); for (let i = 0; i < 5; i++) { const a = Math.PI / 2 + (i * Math.PI * 2) / 5, px = Math.cos(a) * r, py = Math.sin(a) * r; if (i) s.lineTo(px, py); else s.moveTo(px, py); } s.closePath(); return s; };
  const frame = new THREE.Mesh(new THREE.ExtrudeGeometry(pent(1), { depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }), gold); g.add(frame);
  const face = new THREE.Mesh(new THREE.ExtrudeGeometry(pent(0.84), { depth: 0.04, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: "#b3202a", roughness: 0.55 })); face.position.z = 0.1; g.add(face);
  const wing = new THREE.Shape(); [[0.08, 0.14], [0.3, 0.34], [0.58, 0.42], [0.52, 0.28], [0.6, 0.18], [0.48, 0.1], [0.5, -0.02], [0.34, -0.04], [0.2, -0.16], [0.08, -0.08]].forEach(([x, y], i) => (i ? wing.lineTo(x, y) : wing.moveTo(x, y))); wing.closePath();
  const wg = new THREE.ExtrudeGeometry(wing, { depth: 0.05, bevelEnabled: false });
  const wR = new THREE.Mesh(wg, gold); wR.position.set(0, -0.04, 0.14); g.add(wR);
  const wL = new THREE.Mesh(wg, gold); wL.scale.x = -1; wL.position.set(0, -0.04, 0.14); g.add(wL);
  const bd = new THREE.Mesh(new THREE.SphereGeometry(0.15, 18, 14), gold); bd.scale.set(0.8, 1.7, 0.5); bd.position.set(0, -0.06, 0.18); g.add(bd);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.08, 14, 12), gold); hd.position.set(0.03, 0.26, 0.19); g.add(hd);
  const bk = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.1, 8), gold); bk.rotation.z = -Math.PI / 2; bk.position.set(0.12, 0.25, 0.19); g.add(bk);
  const tail = new THREE.Shape(); tail.moveTo(-0.1, -0.2); tail.lineTo(0.1, -0.2); tail.lineTo(0.18, -0.5); tail.lineTo(0, -0.44); tail.lineTo(-0.18, -0.5); tail.closePath();
  const tl = new THREE.Mesh(new THREE.ExtrudeGeometry(tail, { depth: 0.04, bevelEnabled: false }), gold); tl.position.z = 0.15; g.add(tl);
  const ban = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.09, 0.04), new THREE.MeshStandardMaterial({ color: "#f4efe2", roughness: 0.6 })); ban.position.set(0, -0.62, 0.16); g.add(ban);
  return shadowAll(g);
}
function makeSnake() {
  const pts = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40, a = t * Math.PI * 5.2, r = 0.42 * (1 - 0.55 * t); pts.push(new THREE.Vector3(Math.cos(a) * r, 0.07 + t * 0.13, Math.sin(a) * r)); }
  const e = pts[pts.length - 1];
  [[0.18, 0.24, 0.05], [0.26, 0.4, 0.0], [0.24, 0.55, -0.04], [0.28, 0.62, -0.08]].forEach(([dx, dy, dz]) => pts.push(new THREE.Vector3(e.x + dx, dy, e.z + dz)));
  const tex = canvasTexture(512, 64, (c, w, h) => { c.fillStyle = "#6b6a2e"; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { c.fillStyle = "#3b3a18"; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 16, 0); c.lineTo(x + 24, h * 0.5); c.lineTo(x + 16, h); c.lineTo(x, h); c.closePath(); c.fill(); } c.fillStyle = "rgba(226,214,150,.5)"; c.fillRect(0, h * 0.78, w, h * 0.22); });
  tex.wrapS = THREE.RepeatWrapping; tex.repeat.set(5, 1);
  const g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 });
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 220, 0.065, 12), mat));
  const last = pts[pts.length - 1], head = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), mat); head.scale.set(1.5, 0.8, 1); head.position.copy(last); head.position.x += 0.06; g.add(head);
  [-1, 1].forEach((s) => { const eye = new THREE.Mesh(new THREE.SphereGeometry(0.017, 8, 6), new THREE.MeshBasicMaterial({ color: "#111" })); eye.position.set(last.x + 0.14, last.y + 0.03, last.z + s * 0.055); g.add(eye); });
  return shadowAll(g);
}
function makeBoots() {
  const g = new THREE.Group(), leather = new THREE.MeshStandardMaterial({ color: "#6b4426", roughness: 0.55 }), sole = new THREE.MeshStandardMaterial({ color: "#1f1f1f", roughness: 0.9 });
  [-0.3, 0.3].forEach((x, i) => {
    const b = new THREE.Group();
    const so = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.09, 1.0, 2, 0.03), sole); so.position.y = 0.045; b.add(so);
    const ft = new THREE.Mesh(new RoundedBoxGeometry(0.38, 0.3, 0.82, 3, 0.1), leather); ft.position.set(0, 0.24, 0.08); b.add(ft);
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.72, 18), leather); sh.position.set(0, 0.52, -0.22); b.add(sh);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 8, 18), new THREE.MeshStandardMaterial({ color: "#3b2514", roughness: 0.7 })); cuff.rotation.x = Math.PI / 2; cuff.position.set(0, 0.88, -0.22); b.add(cuff);
    for (let k = 0; k < 4; k++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 0.02), new THREE.MeshStandardMaterial({ color: "#e8dcc0" })); l.position.set(0, 0.42 + k * 0.09, 0.2 - k * 0.14); l.rotation.x = -0.4; b.add(l); }
    b.position.x = x; b.rotation.y = i ? -0.08 : 0.1; g.add(b);
  });
  return shadowAll(g);
}
function makeFirstAidBox() {
  const g = new THREE.Group(), box = new THREE.Mesh(new RoundedBoxGeometry(0.7, 0.45, 0.4, 3, 0.04), new THREE.MeshStandardMaterial({ color: "#f3f1ea", roughness: 0.5 })); box.position.y = 0.23; g.add(box);
  const red = new THREE.MeshStandardMaterial({ color: "#c8281f", roughness: 0.5 });
  const h = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.02), red), v = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, 0.02), red); h.position.set(0, 0.25, 0.205); v.position.copy(h.position); g.add(h, v);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.018, 8, 16, Math.PI), new THREE.MeshStandardMaterial({ color: "#555", metalness: 0.6, roughness: 0.4 })); handle.position.y = 0.46; g.add(handle);
  return shadowAll(g);
}

function stoneTexture(seed = 3) {
  return canvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = "#8c8678"; c.fillRect(0, 0, w, h); const r = mulberry32(seed), rows = 8;
    for (let y = 0; y < rows; y++) { const bh = h / rows; let x = (y % 2) * 30 - 30; while (x < w) { const bw = 70 + r() * 60; c.fillStyle = `hsl(${35 + r() * 15}, ${6 + r() * 8}%, ${40 + r() * 18}%)`; c.fillRect(x + 2, y * bh + 2, bw - 4, bh - 4); x += bw; } }
    for (let i = 0; i < 2500; i++) { c.fillStyle = r() > 0.5 ? "rgba(0,0,0,.08)" : "rgba(255,255,255,.07)"; c.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3); }
  }, true);
}
function makeStonePyramid() {
  const g = new THREE.Group(), tex = stoneTexture(7); tex.repeat.set(2, 1);
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 });
  [7.2, 6.2, 5.2, 4.2].forEach((s, i) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(s, 0.9, s * 0.85), mat); b.position.y = i * 0.9 + 0.45; g.add(b);
    const st = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.45, 0.5), mat); st.position.set(0, i * 0.9 + 0.23, (s * 0.85) / 2 + 0.25); g.add(st);
  });
  const shrine = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.2, 2.4), mat); shrine.position.y = 3.6 + 1.1; g.add(shrine);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.1, 2.2, 4), mat); roof.rotation.y = Math.PI / 4; roof.position.y = 3.6 + 2.2 + 1.1; g.add(roof);
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.4, 0.1), new THREE.MeshStandardMaterial({ color: "#14110d", roughness: 1 })); door.position.set(0, 3.6 + 0.7, 1.22); g.add(door);
  return shadowAll(g);
}
function makeRopeBarrier(ctx, { x0, x1, z, n = 5 }) {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 }), rope = new THREE.MeshStandardMaterial({ color: "#d1a84c", roughness: 0.9 }), pts = [];
  for (let i = 0; i < n; i++) {
    const x = x0 + ((x1 - x0) * i) / (n - 1), y = ctx.heightAt(x, z);
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.0, 8), wood); p.position.set(x, y + 0.5, z); g.add(p);
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), new THREE.MeshStandardMaterial({ color: "#e3b341", metalness: 0.8, roughness: 0.3 })); k.position.set(x, y + 1.03, z); g.add(k);
    pts.push(new THREE.Vector3(x, y + 0.9, z));
    if (i < n - 1) pts.push(new THREE.Vector3(x + (x1 - x0) / (n - 1) / 2, y + 0.72, z));
  }
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.035, 8), rope));
  shadowAll(g); ctx.scene.add(g); return g;
}
function makeBunting(ctx, { a, b, n = 12, colors = ["#e84a3a", "#f2b632", "#3a8fd4", "#4aa34a", "#ffffff"], sag = 0.9 }) {
  const p0 = new THREE.Vector3(...a), p1 = new THREE.Vector3(...b), ctrl = p0.clone().add(p1).multiplyScalar(0.5); ctrl.y -= sag * 2;
  const curve = new THREE.QuadraticBezierCurve3(p0, ctrl, p1), g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.015, 6), new THREE.MeshStandardMaterial({ color: "#2b2b2b", roughness: 0.8 })));
  const tri = new THREE.Shape(); tri.moveTo(-0.28, 0); tri.lineTo(0.28, 0); tri.lineTo(0, -0.58); tri.closePath(); const geo = new THREE.ShapeGeometry(tri);
  for (let i = 1; i <= n; i++) { const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: colors[i % colors.length], roughness: 0.7, side: THREE.DoubleSide })); m.position.copy(curve.getPoint(i / (n + 1))); m.castShadow = true; g.add(m); }
  ctx.scene.add(g); return g;
}
function makeHoop(color) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.04, 8, 36), new THREE.MeshStandardMaterial({ color, roughness: 0.5 })); m.rotation.x = Math.PI / 2; m.position.y = 0.05; return shadowAll(m);
}
function makeCone() {
  const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.55, 20), new THREE.MeshStandardMaterial({ color: "#f07a1f", roughness: 0.6 })); c.position.y = 0.28; g.add(c);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.09, 20), new THREE.MeshStandardMaterial({ color: "#f5f2ea", roughness: 0.6 })); band.position.y = 0.3; g.add(band);
  return shadowAll(g);
}
function makeStall(color, title, seed = 160) {
  const g = new THREE.Group(), w = 3.4, d = 1.7, tbl = makeCampTable(w, d, 1.1); g.add(tbl);
  const post = new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 });
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.7, 8), post); p.position.set(sx * (w / 2 + 0.05), 1.35, sz * (d / 2 + 0.1)); g.add(p); });
  const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.08, d + 0.6), new THREE.MeshStandardMaterial({ color, roughness: 0.7 })); roof.position.y = 2.72; roof.rotation.x = 0.07; g.add(roof);
  const sb = makeSignBoard({ title, dir: 1, w: 2.4, h: 0.7, base: "#c79a62", seed }); sb.position.set(0, 2.3, d / 2 + 0.2); g.add(sb);
  [["#c8453b", 0], ["#2f7fb5", 1], ["#4aa34a", 2]].forEach(([c, i]) => { const b = makeBook(0.55, 0.75, 0.1 + i * 0.03, c); b.position.set(-1.0 + i * 0.7, 1.1, 0.1); b.rotation.y = 0.2 * i; g.add(b); });
  return shadowAll(g);
}
function makeSnackPack(label, color) {
  const tex = canvasTexture(256, 360, (c, w, h) => { c.fillStyle = color; c.fillRect(0, 0, w, h); c.fillStyle = "#fff8e6"; c.beginPath(); c.arc(w / 2, 150, 90, 0, 7); c.fill(); c.fillStyle = "#2a1a0d"; c.textAlign = "center"; c.font = "900 34px 'Trebuchet MS', sans-serif"; c.fillText(label, w / 2, 160); c.fillStyle = "rgba(255,255,255,.55)"; c.fillRect(20, 290, w - 40, 14); c.fillRect(20, 315, w - 90, 10); });
  const side = new THREE.MeshStandardMaterial({ color, roughness: 0.6 }), front = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 });
  return shadowAll(new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.72, 0.1, 2, 0.03), [side, side, side, side, front, side]));
}
function makeMagnifier() {
  const g = new THREE.Group(), gold = new THREE.MeshStandardMaterial({ color: "#e3b341", metalness: 0.85, roughness: 0.3 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.05, 12, 40), gold); g.add(ring);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.44, 36), new THREE.MeshStandardMaterial({ color: "#bfe3ff", transparent: true, opacity: 0.28, roughness: 0.1, metalness: 0.1 })); g.add(glass);
  const h = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.9, 10), new THREE.MeshStandardMaterial({ color: "#5a3a22", roughness: 0.7 })); h.position.set(0.58, -0.58, 0); h.rotation.z = Math.PI / 4; g.add(h);
  return shadowAll(g);
}
function makeHopscotch(ctx, { x, z, rotY = 0 }) {
  const tex = canvasTexture(256, 700, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.strokeStyle = "#f4f0e6"; c.lineWidth = 7; c.fillStyle = "#f4f0e6"; c.textAlign = "center"; c.font = "800 52px 'Trebuchet MS', sans-serif";
    const ch = 90, rows = [[1], [2], [3, 4], [5], [6, 7], [8]];
    rows.forEach((row, i) => { const y = h - (i + 1) * ch; row.forEach((n, k) => { const cw = 100, cx = row.length === 1 ? (w - cw) / 2 : (w - cw * 2) / 2 + k * cw; c.strokeRect(cx, y, cw, ch); c.fillText(String(n), cx + cw / 2, y + ch / 2 + 18); }); });
    c.beginPath(); c.arc(w / 2, h - 6 * ch, 62, Math.PI, 0); c.closePath(); c.stroke(); c.fillText("9", w / 2, h - 6 * ch - 22);
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 5.2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.rotation.set(-Math.PI / 2, 0, rotY); m.position.set(x, ctx.heightAt(x, z) + 0.04, z); ctx.scene.add(m); return m;
}

function makeComplaintBox() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#7b5535", "#2a190b", 201), roughness: 0.9 });
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.5, 0.2), wood); post.position.y = 0.75; g.add(post);
  const tex = canvasTexture(512, 320, (c, w, h) => { c.fillStyle = "#2f7fb5"; c.fillRect(0, 0, w, h); c.fillStyle = "#fff"; c.textAlign = "center"; c.font = "900 130px 'Trebuchet MS', sans-serif"; c.fillText("LAPOR", w / 2, 175); c.font = "600 44px 'Trebuchet MS', sans-serif"; c.fillText("aman dan rahasia", w / 2, 255); });
  const side = new THREE.MeshStandardMaterial({ color: "#2f7fb5", roughness: 0.55 }), front = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 });
  const box = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.95, 0.7, 3, 0.06), [side, side, side, side, front, side]); box.position.y = 1.95; g.add(box);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.03, 0.08), new THREE.MeshStandardMaterial({ color: "#10161c", roughness: 1 })); slot.position.set(0, 2.43, 0.05); g.add(slot);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.08, 0.95), wood); roof.position.y = 2.52; roof.rotation.x = 0.06; g.add(roof);
  return shadowAll(g);
}
function makePot() {
  const g = new THREE.Group(), steel = new THREE.MeshStandardMaterial({ color: "#b8bcc2", metalness: 0.85, roughness: 0.35 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.56, 0.85, 32), steel); body.position.y = 0.43; g.add(body);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.64, 0.1, 32), steel); lid.position.y = 0.9; g.add(lid);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), new THREE.MeshStandardMaterial({ color: "#2b2b2b", roughness: 0.6 })); knob.position.y = 0.98; g.add(knob);
  [-1, 1].forEach((s) => { const h = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.03, 8, 16), new THREE.MeshStandardMaterial({ color: "#2b2b2b", roughness: 0.6 })); h.position.set(s * 0.66, 0.6, 0); h.rotation.y = Math.PI / 2; g.add(h); });
  const steam = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.22, depthWrite: false });
  for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.16 + i * 0.05, 12, 10), steam); s.position.set(Math.sin(i * 1.7) * 0.12, 1.15 + i * 0.28, Math.cos(i * 1.3) * 0.1); g.add(s); }
  return shadowAll(g);
}
function makeStove() {
  const g = new THREE.Group(), iron = new THREE.MeshStandardMaterial({ color: "#2b2b2f", metalness: 0.6, roughness: 0.5 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.58, 0.3, 24), iron); base.position.y = 0.15; g.add(base);
  const flame = new THREE.MeshBasicMaterial({ color: "#6fb7ff", toneMapped: false });
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2, f = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 6), flame); f.position.set(Math.cos(a) * 0.32, 0.38, Math.sin(a) * 0.32); g.add(f); }
  [0, 1, 2].forEach((i) => { const a = (i / 3) * Math.PI * 2 + 0.5, leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.3, 0.12), iron); leg.position.set(Math.cos(a) * 0.5, 0.45, Math.sin(a) * 0.5); g.add(leg); });
  return shadowAll(g);
}
function makeSupplyBox(label, color = "#c9a36a") {
  const tex = canvasTexture(256, 200, (c, w, h) => { c.fillStyle = color; c.fillRect(0, 0, w, h); c.fillStyle = "rgba(0,0,0,.15)"; c.fillRect(0, h * 0.45, w, 8); c.fillStyle = "#fff8e6"; c.fillRect(30, 40, w - 60, 90); c.fillStyle = "#2a1a0d"; c.textAlign = "center"; c.font = "900 44px 'Trebuchet MS', sans-serif"; c.fillText(label, w / 2, 100); });
  const side = new THREE.MeshStandardMaterial({ color, roughness: 0.85 }), front = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 });
  return shadowAll(new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.75, 0.75, 2, 0.03), [side, side, side, side, front, side]));
}
function makeTarp(ctx, { x, z, w = 6, d = 4, h = 2.8, color = "#2f6fa8" }) {
  const g = new THREE.Group(), post = new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 });
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, h, 8), post); p.position.set(sx * w / 2, h / 2, sz * d / 2); g.add(p); });
  const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.05, d + 0.6), new THREE.MeshStandardMaterial({ color, roughness: 0.6, side: THREE.DoubleSide })); roof.position.y = h + 0.02; roof.rotation.x = 0.1; g.add(roof);
  g.position.set(x, ctx.heightAt(x, z), z); shadowAll(g); ctx.scene.add(g); return g;
}
function makeBin(color, label, h = 1.1) {
  const g = new THREE.Group(), body = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, h, 24), new THREE.MeshStandardMaterial({ color, roughness: 0.55 })); body.position.y = h / 2; g.add(body);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.08, 24), new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.7), roughness: 0.55 })); lid.position.y = h + 0.04; g.add(lid);
  const tex = canvasTexture(256, 128, (c, w, hh) => { c.fillStyle = "#f6f2e6"; c.fillRect(0, 0, w, hh); c.fillStyle = "#2a2a2a"; c.textAlign = "center"; c.font = "900 38px 'Trebuchet MS', sans-serif"; c.fillText(label, w / 2, hh / 2 + 14); });
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.31), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); lab.position.set(0, h * 0.55, 0.41); g.add(lab);
  return shadowAll(g);
}
function makeSolarPanel() {
  const g = new THREE.Group(), pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.4, 10), new THREE.MeshStandardMaterial({ color: "#8f9399", metalness: 0.6, roughness: 0.4 })); pole.position.y = 1.2; g.add(pole);
  const tex = canvasTexture(256, 256, (c, w, h) => { c.fillStyle = "#143a63"; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(190,215,240,.55)"; c.lineWidth = 3; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * w / 4, 0); c.lineTo(i * w / 4, h); c.stroke(); c.beginPath(); c.moveTo(0, i * h / 4); c.lineTo(w, i * h / 4); c.stroke(); } });
  const panel = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 1.0), [new THREE.MeshStandardMaterial({ color: "#aab" }), new THREE.MeshStandardMaterial({ color: "#aab" }), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.25, metalness: 0.4 }), new THREE.MeshStandardMaterial({ color: "#aab" }), new THREE.MeshStandardMaterial({ color: "#aab" }), new THREE.MeshStandardMaterial({ color: "#aab" })]);
  panel.position.y = 2.5; panel.rotation.x = -0.7; g.add(panel);
  return shadowAll(g);
}
function makeNoSmokingSign() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#7b5535", "#2a190b", 211), roughness: 0.9 });
  [-1.3, 1.3].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.6, 0.2), wood); p.position.set(x, 1.8, 0); g.add(p); });
  const beam = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.2, 0.24), wood); beam.position.y = 3.6; g.add(beam);
  const tex = canvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = "#fbfaf5"; c.beginPath(); c.arc(w / 2, h / 2, 250, 0, 7); c.fill();
    c.save(); c.translate(w / 2, h / 2); c.rotate(-0.3);
    c.fillStyle = "#3a3a3a"; c.fillRect(-150, 25, 220, 34); c.fillStyle = "#e8a23a"; c.fillRect(70, 25, 70, 34); c.fillStyle = "#c8c8c8"; c.fillRect(150 - 12, 25, 12, 34);
    c.strokeStyle = "#8a8a8a"; c.lineWidth = 12; c.beginPath(); c.moveTo(150, 10); c.bezierCurveTo(180, -30, 120, -60, 160, -100); c.stroke(); c.restore();
    c.strokeStyle = "#d3202a"; c.lineWidth = 44; c.beginPath(); c.arc(w / 2, h / 2, 228, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(w / 2 - 160, h / 2 - 160); c.lineTo(w / 2 + 160, h / 2 + 160); c.stroke();
  });
  const sign = new THREE.Mesh(new THREE.CircleGeometry(1.15, 48), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 })); sign.position.set(0, 2.2, 0.14); g.add(sign);
  const back = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.1, 48), wood); back.rotation.x = Math.PI / 2; back.position.set(0, 2.2, 0.06); g.add(back);
  return shadowAll(g);
}
function makePennantStaff(color) {
  const g = new THREE.Group(), mast = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 3.6, 10), new THREE.MeshStandardMaterial({ color: "#8a6a45", roughness: 0.8 })); mast.position.y = 1.8; g.add(mast);
  const pg = new THREE.Shape(); pg.moveTo(0, -0.4); pg.lineTo(1.5, 0); pg.lineTo(0, 0.4); pg.closePath();
  const p = new THREE.Mesh(new THREE.ExtrudeGeometry(pg, { depth: 0.02, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color, roughness: 0.7, side: THREE.DoubleSide })); p.position.set(0.05, 3.2, 0); g.add(p);
  return shadowAll(g);
}

function makeRiskBoard() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#7b5535", "#2a190b", 251), roughness: 0.9 });
  const rating = [["S", "S", "T", "T", "T"], ["M", "S", "S", "T", "T"], ["R", "M", "S", "T", "T"], ["R", "R", "M", "S", "T"], ["R", "R", "M", "S", "S"]];
  const colors = { R: "#58a650", M: "#e6c93a", S: "#ee8a2b", T: "#d6332c" }, names = { R: "RENDAH", M: "MODERAT", S: "SIGNIFIKAN", T: "TINGGI" };
  const tex = canvasTexture(1024, 700, (c, w, h) => {
    c.fillStyle = "#f4f0e4"; c.fillRect(0, 0, w, h); c.fillStyle = "#2a2a2a"; c.textAlign = "center"; c.font = "900 52px 'Trebuchet MS', sans-serif"; c.fillText("DAFTAR RISIKO", w / 2, 62);
    const x0 = 250, y0 = 110, cw = 150, ch = 100;
    rating.forEach((row, i) => row.forEach((k, j) => { c.fillStyle = colors[k]; c.fillRect(x0 + j * cw + 3, y0 + i * ch + 3, cw - 6, ch - 6); c.fillStyle = "rgba(0,0,0,.62)"; c.font = "800 22px 'Trebuchet MS', sans-serif"; c.fillText(names[k], x0 + j * cw + cw / 2, y0 + i * ch + ch / 2 + 8); }));
    c.fillStyle = "#2a2a2a"; c.font = "700 26px 'Trebuchet MS', sans-serif"; c.textAlign = "right";
    ["Hampir pasti", "Cenderung", "Mungkin", "Tidak cenderung", "Jarang"].forEach((t, i) => c.fillText(t, x0 - 14, y0 + i * ch + ch / 2 + 9));
    c.textAlign = "center"; c.font = "700 21px 'Trebuchet MS', sans-serif";
    ["Tdk signifikan", "Minor", "Moderat", "Mayor", "Katastropik"].forEach((t, j) => c.fillText(t, x0 + j * cw + cw / 2, y0 + 5 * ch + 36));
    c.font = "800 26px 'Trebuchet MS', sans-serif"; c.fillText("KONSEKUENSI", x0 + 2.5 * cw, y0 + 5 * ch + 78);
  });
  const board = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.15, 0.12), [wood, wood, wood, wood, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }), wood]); board.position.y = 2.4; g.add(board);
  [-2.1, 2.1].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.9, 0.18), wood); p.position.set(x, 1.95, -0.12); g.add(p); });
  return shadowAll(g);
}
function makeHardHat() {
  const g = new THREE.Group(), yel = new THREE.MeshStandardMaterial({ color: "#f2c230", roughness: 0.4 });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.5, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), yel); dome.position.y = 0.1; g.add(dome);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 28), yel); brim.position.y = 0.1; g.add(brim);
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.95), yel); ridge.position.y = 0.58; g.add(ridge);
  return shadowAll(g);
}
function makeMicStand() {
  const g = new THREE.Group(), metal = new THREE.MeshStandardMaterial({ color: "#2a2a2e", metalness: 0.7, roughness: 0.4 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.06, 24), metal); base.position.y = 0.03; g.add(base);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 10), metal); pole.position.y = 0.85; g.add(pole);
  const mic = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), new THREE.MeshStandardMaterial({ color: "#8a8d93", metalness: 0.8, roughness: 0.3 })); mic.position.set(0, 1.72, 0.1); g.add(mic);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.3, 14), metal); body.rotation.x = Math.PI / 2 - 0.4; body.position.set(0, 1.62, -0.02); g.add(body);
  return shadowAll(g);
}
function makeNewspaper() {
  const tex = canvasTexture(256, 360, (c, w, h) => { c.fillStyle = "#f2eee2"; c.fillRect(0, 0, w, h); c.fillStyle = "#222"; c.textAlign = "center"; c.font = "900 36px 'Georgia', serif"; c.fillText("WARTA", w / 2, 52); c.fillRect(20, 66, w - 40, 3); c.fillStyle = "#777"; c.fillRect(20, 84, 110, 80); for (let i = 0; i < 9; i++) c.fillRect(140, 84 + i * 10, 96, 5); for (let i = 0; i < 14; i++) c.fillRect(20, 180 + i * 12, w - 40 - (i % 3) * 30, 5); });
  const g = new THREE.Group();
  for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.025, 1.25), [new THREE.MeshStandardMaterial({ color: "#e8e4d8" }), new THREE.MeshStandardMaterial({ color: "#e8e4d8" }), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), new THREE.MeshStandardMaterial({ color: "#e8e4d8" }), new THREE.MeshStandardMaterial({ color: "#e8e4d8" }), new THREE.MeshStandardMaterial({ color: "#e8e4d8" })]); p.position.y = 0.0125 + i * 0.026; p.rotation.y = (i - 1) * 0.12; g.add(p); }
  return shadowAll(g);
}
function makePotPlant() {
  const g = new THREE.Group(), pot = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.26, 18), new THREE.MeshStandardMaterial({ color: "#b4562f", roughness: 0.85 })); pot.position.y = 0.13; g.add(pot);
  const soil = new THREE.Mesh(new THREE.CircleGeometry(0.19, 18), new THREE.MeshStandardMaterial({ color: "#3a2a1a", roughness: 1 })); soil.rotation.x = -Math.PI / 2; soil.position.y = 0.255; g.add(soil);
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2, l = new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 1), new THREE.MeshStandardMaterial({ color: "#3f9a3c", roughness: 0.8 })); l.scale.set(1, 1.5, 1); l.position.set(Math.cos(a) * 0.1, 0.42 + (i % 2) * 0.08, Math.sin(a) * 0.1); g.add(l); }
  return shadowAll(g);
}
function makeCoinStack(n = 5) {
  const g = new THREE.Group(), gold = new THREE.MeshStandardMaterial({ color: "#f1c443", metalness: 0.25, roughness: 0.4, emissive: "#6a4a08", emissiveIntensity: 0.5 });
  for (let i = 0; i < n; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.04, 20), gold); c.position.set((i % 2) * 0.01, 0.02 + i * 0.042, 0); g.add(c); }
  return shadowAll(g);
}
function makeJar(color) {
  const g = new THREE.Group(), body = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.38, 18), new THREE.MeshStandardMaterial({ color, roughness: 0.25, transparent: true, opacity: 0.85 })); body.position.y = 0.19; g.add(body);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 18), new THREE.MeshStandardMaterial({ color: "#c9973c", metalness: 0.7, roughness: 0.4 })); lid.position.y = 0.41; g.add(lid);
  return shadowAll(g);
}
function makeShovel() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ color: "#a47a48", roughness: 0.85 }), steel = new THREE.MeshStandardMaterial({ color: "#8c9299", metalness: 0.7, roughness: 0.4 });
  const h = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 8), wood); h.position.y = 0.95; g.add(h);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.05), wood); grip.position.y = 1.7; g.add(grip);
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.42, 0.025), steel); blade.position.y = 0.0 + 0.21; blade.rotation.x = 0.1; g.add(blade);
  const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.22, 8), steel); sock.position.y = 0.5; g.add(sock);
  return shadowAll(g);
}
function makeWheelbarrow() {
  const g = new THREE.Group(), blue = new THREE.MeshStandardMaterial({ color: "#2f6fa8", roughness: 0.5, metalness: 0.2 }), dark = new THREE.MeshStandardMaterial({ color: "#222", roughness: 0.8 }), wood = new THREE.MeshStandardMaterial({ color: "#a47a48", roughness: 0.85 });
  const tray = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.38, 0.8), blue); tray.position.set(0.1, 0.62, 0); g.add(tray);
  const soil = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.1, 0.68), new THREE.MeshStandardMaterial({ color: "#4a3022", roughness: 1 })); soil.position.set(0.1, 0.84, 0); g.add(soil);
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.1, 18), dark); wheel.rotation.x = Math.PI / 2; wheel.position.set(0.78, 0.28, 0); g.add(wheel);
  [-0.3, 0.3].forEach((z) => {
    const hd = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 0.06), wood); hd.position.set(-0.7, 0.66, z); hd.rotation.z = 0.12; g.add(hd);
    const lg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, 0.06), wood); lg.position.set(-0.35, 0.28, z); g.add(lg);
  });
  return shadowAll(g);
}
function makeBrickStack() {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: "#b4503a", roughness: 0.95 });
  for (let r = 0; r < 5; r++) for (let i = 0; i < 4 - (r > 2 ? 1 : 0); i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.2), m); b.position.set(-0.6 + i * 0.44 + (r % 2) * 0.12, 0.07 + r * 0.145, (r % 2) * 0.02); g.add(b); }
  return shadowAll(g);
}
function makeMedalBoard() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#7b5535", "#2a190b", 261), roughness: 0.9 }), gold = new THREE.MeshStandardMaterial({ color: "#f0c850", metalness: 0.6, roughness: 0.35, emissive: "#7a5410", emissiveIntensity: 0.55 });
  const velvet = new THREE.MeshStandardMaterial({ color: "#1f3b2b", roughness: 1 });
  const board = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.9, 0.12), wood); board.position.y = 2.4; g.add(board);
  const face = new THREE.Mesh(new THREE.BoxGeometry(4.3, 2.6, 0.04), velvet); face.position.set(0, 2.4, 0.07); g.add(face);
  [-2.1, 2.1].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.9, 0.18), wood); p.position.set(x, 1.95, -0.12); g.add(p); });
  const ribbons = [["#2f58a8", "#ffffff"], ["#6b3a8a", "#2f58a8"], ["#c8281f", "#ffffff"], ["#f2c230", "#2f8a3c"], ["#6a3f1e", "#f2c230"], ["#c8281f", "#ffffff"]];
  const pent = (r) => { const s = new THREE.Shape(); for (let i = 0; i < 5; i++) { const a = Math.PI / 2 + (i * Math.PI * 2) / 5, px = Math.cos(a) * r, py = Math.sin(a) * r; if (i) s.lineTo(px, py); else s.moveTo(px, py); } s.closePath(); return s; };
  ribbons.forEach(([main, edge], i) => {
    const x = -1.75 + i * 0.7, tex = canvasTexture(64, 128, (c, w, h) => { c.fillStyle = main; c.fillRect(0, 0, w, h); c.fillStyle = edge; c.fillRect(0, 0, 8, h); c.fillRect(w - 8, 0, 8, h); });
    const rb = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.95), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); rb.position.set(x, 2.95, 0.1); g.add(rb);
    const medal = new THREE.Mesh(new THREE.ExtrudeGeometry(pent(0.25), { depth: 0.04, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 1 }), gold); medal.position.set(x, 2.28, 0.1); g.add(medal);
    const core = new THREE.Mesh(new THREE.CircleGeometry(0.12, 18), new THREE.MeshStandardMaterial({ color: "#b3202a", roughness: 0.5 })); core.position.set(x, 2.28, 0.16); g.add(core);
  });
  const tex2 = canvasTexture(1024, 200, (c, w, h) => { c.fillStyle = "#e9d9b0"; c.fillRect(0, 0, w, h); c.fillStyle = "#3a2a14"; c.textAlign = "center"; c.font = "900 84px 'Trebuchet MS', sans-serif"; c.fillText("TANDA PENGHARGAAN", w / 2, 120); });
  const plate = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.5, 0.05), [wood, wood, wood, wood, new THREE.MeshStandardMaterial({ map: tex2, roughness: 0.8 }), wood]); plate.position.set(0, 1.55, 0.09); g.add(plate);
  return shadowAll(g);
}


function makeSortBin(color, label) {
  const g = new THREE.Group(), body = new THREE.MeshStandardMaterial({ color, roughness: 0.5 }), dark = new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.6), roughness: 0.55 });
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.2, 0.75), body); b.position.y = 0.65; g.add(b);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.12, 0.82), dark); lid.position.y = 1.31; g.add(lid);
  [-0.35, 0.35].forEach((x) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 14), new THREE.MeshStandardMaterial({ color: "#222", roughness: 0.8 })); w.rotation.x = Math.PI / 2; w.position.set(x, 0.09, 0.2); g.add(w); });
  const tex = canvasTexture(256, 160, (c, w, h) => { c.fillStyle = "#f6f2e6"; c.fillRect(0, 0, w, h); c.fillStyle = "#2a2a2a"; c.textAlign = "center"; c.font = "900 38px 'Trebuchet MS', sans-serif"; c.fillText(label, w / 2, 98); });
  const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.48), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); lb.position.set(0, 0.78, 0.38); g.add(lb);
  return shadowAll(g);
}
function makePodium() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#9a6e46", "#33200f", 271), roughness: 0.9 });
  [["2", -1.7, 1.1], ["1", 0, 1.7], ["3", 1.7, 0.8]].forEach(([n, x, h]) => {
    const tex = canvasTexture(256, 256, (c, w, hh) => { c.fillStyle = "#c79a62"; c.fillRect(0, 0, w, hh); c.fillStyle = "#3a2410"; c.textAlign = "center"; c.font = "900 150px 'Trebuchet MS', sans-serif"; c.fillText(n, w / 2, 180); });
    const b = new THREE.Mesh(new THREE.BoxGeometry(1.6, h, 1.3), [wood, wood, wood, wood, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), wood]); b.position.set(x, h / 2, 0); g.add(b);
  });
  return shadowAll(g);
}

function makeOrgBoard() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#7b5535", "#2a190b", 281), roughness: 0.9 });
  const rows = [["KWARNAS", "MUNAS 5 th"], ["KWARDA", "MUSDA 5 th"], ["KWARCAB", "MUCAB 5 th"], ["KWARRAN", "MUSRAN 3 th"], ["GUGUS DEPAN", "MUGUS 3 th"]], cols = ["#d6332c", "#ee8a2b", "#e6c93a", "#58a650", "#2f7fb5"];
  const tex = canvasTexture(1024, 700, (c, w, h) => {
    c.fillStyle = "#f4f0e4"; c.fillRect(0, 0, w, h); c.textAlign = "center";
    rows.forEach(([a, b], i) => {
      const y = 36 + i * 128, bw = 420, x = 150;
      c.fillStyle = cols[i]; c.beginPath(); c.roundRect(x, y, bw, 82, 16); c.fill();
      c.fillStyle = "#fff"; c.font = "900 40px 'Trebuchet MS', sans-serif"; c.fillText(a, x + bw / 2, y + 54);
      c.fillStyle = "#2a2a2a"; c.font = "700 30px 'Trebuchet MS', sans-serif"; c.textAlign = "left"; c.fillText(b, x + bw + 40, y + 52); c.textAlign = "center";
      if (i < rows.length - 1) { c.fillStyle = "#555"; c.fillRect(x + bw / 2 - 4, y + 82, 8, 46); c.beginPath(); c.moveTo(x + bw / 2 - 16, y + 114); c.lineTo(x + bw / 2 + 16, y + 114); c.lineTo(x + bw / 2, y + 130); c.closePath(); c.fill(); }
    });
  });
  const board = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.15, 0.12), [wood, wood, wood, wood, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }), wood]); board.position.y = 2.4; g.add(board);
  [-2.1, 2.1].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.9, 0.18), wood); p.position.set(x, 1.95, -0.12); g.add(p); });
  return shadowAll(g);
}
function makeChecklistBoard() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#7b5535", "#2a190b", 291), roughness: 0.9 });
  const items = ["Sasaran dan lokasi", "Tim pemeriksa", "Program kerja (PKP)", "Data dan aturan", "Temu awal", "Kertas kerja dan temuan", "Temu akhir", "Laporan 7 hari"];
  const tex = canvasTexture(1024, 700, (c, w, h) => {
    c.fillStyle = "#f4f0e4"; c.fillRect(0, 0, w, h); c.fillStyle = "#2a2a2a"; c.textAlign = "center"; c.font = "900 52px 'Trebuchet MS', sans-serif"; c.fillText("DAFTAR PERIKSA", w / 2, 66);
    items.forEach((t, i) => {
      const y = 108 + i * 72; c.strokeStyle = "#2a2a2a"; c.lineWidth = 5; c.strokeRect(90, y, 46, 46);
      if (i < 6) { c.strokeStyle = "#2f8a3c"; c.lineWidth = 9; c.beginPath(); c.moveTo(98, y + 24); c.lineTo(112, y + 40); c.lineTo(142, y + 4); c.stroke(); }
      c.fillStyle = "#2a2a2a"; c.textAlign = "left"; c.font = "700 38px 'Trebuchet MS', sans-serif"; c.fillText(t, 170, y + 38);
    });
  });
  const board = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.15, 0.12), [wood, wood, wood, wood, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }), wood]); board.position.y = 2.4; g.add(board);
  [-2.1, 2.1].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.9, 0.18), wood); p.position.set(x, 1.95, -0.12); g.add(p); });
  return shadowAll(g);
}

function makeNamePlate() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#7b5535", "#2a190b", 301), roughness: 0.9 });
  const tex = canvasTexture(1024, 410, (c, w, h) => {
    c.fillStyle = "#b9d99a"; c.fillRect(0, 0, w, h * 0.46); c.fillStyle = "#d8b98a"; c.fillRect(0, h * 0.46, w, h * 0.54);
    c.fillStyle = "#111"; c.textAlign = "center"; c.font = "900 56px 'Trebuchet MS', sans-serif"; c.fillText("GERAKAN PRAMUKA", w / 2, 82);
    c.beginPath(); c.moveTo(w / 2, 100); c.bezierCurveTo(w / 2 + 40, 120, w / 2 + 34, 160, w / 2, 180); c.bezierCurveTo(w / 2 - 34, 160, w / 2 - 40, 120, w / 2, 100); c.fill();
    c.font = "900 62px 'Trebuchet MS', sans-serif"; c.fillText("GUGUS DEPAN", w / 2, 250); c.font = "800 50px 'Trebuchet MS', sans-serif"; c.fillText("04-017", w / 2, 330);
  });
  const board = new THREE.Mesh(new THREE.BoxGeometry(3.75, 1.5, 0.1), [wood, wood, wood, wood, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), wood]); board.position.y = 2.0; g.add(board);
  [-1.7, 1.7].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.8, 0.16), wood); p.position.set(x, 1.4, -0.1); g.add(p); });
  return shadowAll(g);
}
function makeWheelchair() {
  const g = new THREE.Group(), steel = new THREE.MeshStandardMaterial({ color: "#6c7078", metalness: 0.7, roughness: 0.4 }), seat = new THREE.MeshStandardMaterial({ color: "#2f5d8f", roughness: 0.7 }), rubber = new THREE.MeshStandardMaterial({ color: "#222", roughness: 0.9 });
  [-0.32, 0.32].forEach((z) => {
    const w = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.03, 8, 28), steel); w.position.set(-0.1, 0.38, z); g.add(w);
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.035, 8, 28), rubber); t.position.set(-0.1, 0.38, z); g.add(t);
    const sw = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 8, 16), rubber); sw.position.set(0.5, 0.1, z * 0.8); g.add(sw);
    const fr = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.04), steel); fr.position.set(0.15, 0.55, z); g.add(fr);
    const bk = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.6, 0.04), steel); bk.position.set(-0.28, 0.85, z); g.add(bk);
  });
  const s = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.06, 0.7), seat); s.position.set(0.0, 0.55, 0); g.add(s);
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, 0.7), seat); b.position.set(-0.28, 0.82, 0); g.add(b);
  return shadowAll(g);
}
function makeRamp(len = 3.2, rise = 0.5, wid = 1.3) {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#a47a48", "#3a2410", 311), roughness: 0.85 });
  const ang = Math.atan2(rise, len), run = Math.hypot(len, rise);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(run, 0.08, wid), wood); slab.position.set(len / 2, rise / 2, 0); slab.rotation.z = ang; g.add(slab);
  [-1, 1].forEach((s) => { const r = new THREE.Mesh(new THREE.BoxGeometry(run, 0.06, 0.06), wood); r.position.set(len / 2, rise / 2 + 0.85, s * (wid / 2)); r.rotation.z = ang; g.add(r); [0, 1].forEach((k) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.85, 0.06), wood); p.position.set(k * len, k * rise + 0.42, s * (wid / 2)); g.add(p); }); });
  return shadowAll(g);
}
function makeStool(color = "#8a6240") {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color, roughness: 0.85 });
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.06, 18), m); top.position.y = 0.5; g.add(top);
  [0, 1, 2].forEach((i) => { const a = (i / 3) * Math.PI * 2, l = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 8), m); l.position.set(Math.cos(a) * 0.17, 0.25, Math.sin(a) * 0.17); g.add(l); });
  return shadowAll(g);
}
function makeStrongBox() {
  const g = new THREE.Group(), body = new THREE.MeshStandardMaterial({ color: "#3f4a56", metalness: 0.6, roughness: 0.45 }), gold = new THREE.MeshStandardMaterial({ color: "#e3b341", metalness: 0.85, roughness: 0.3 });
  const b = new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.7, 0.7, 3, 0.04), body); b.position.y = 0.35; g.add(b);
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 20), gold); dial.rotation.x = Math.PI / 2; dial.position.set(0.15, 0.4, 0.36); g.add(dial);
  const hd = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 0.04), gold); hd.position.set(-0.25, 0.4, 0.37); g.add(hd);
  return shadowAll(g);
}
function makePatchBoard() {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: woodTexture("#7b5535", "#2a190b", 321), roughness: 0.9 });
  const tex = canvasTexture(1024, 700, (c, w, h) => {
    c.fillStyle = "#a89a6a"; c.fillRect(0, 0, w, h); const r = mulberry32(21); for (let i = 0; i < 5000; i++) { c.fillStyle = r() > 0.5 ? "rgba(70,60,30,.08)" : "rgba(255,245,200,.08)"; c.fillRect(r() * w, r() * h, 2 + r() * 3, 1 + r() * 2); }
    c.fillStyle = "#2a2a2a"; c.textAlign = "center"; c.font = "800 34px 'Trebuchet MS', sans-serif"; c.fillText("LENGAN KANAN", 270, 50); c.fillText("LENGAN KIRI", 760, 50);
    c.fillStyle = "#fff"; c.strokeStyle = "#222"; c.lineWidth = 4;
    c.beginPath(); c.roundRect(130, 90, 280, 70, 12); c.fill(); c.stroke(); c.fillStyle = "#c8281f"; c.font = "900 36px 'Trebuchet MS', sans-serif"; c.fillText("KOTA BOGOR", 270, 138);
    c.fillStyle = "#fff"; c.beginPath(); c.roundRect(170, 190, 200, 60, 10); c.fill(); c.stroke(); c.fillStyle = "#c8281f"; c.font = "900 38px 'Trebuchet MS', sans-serif"; c.fillText("04-017", 270, 232);
    c.fillStyle = "#111"; c.beginPath(); c.moveTo(190, 290); c.lineTo(350, 290); c.lineTo(350, 400); c.quadraticCurveTo(270, 480, 190, 400); c.closePath(); c.fill(); c.fillStyle = "#e3b341"; c.beginPath(); c.arc(270, 365, 38, 0, 7); c.fill();
    c.fillStyle = "#d6332c"; c.beginPath(); c.moveTo(740, 90); c.lineTo(840, 90); c.lineTo(790, 176); c.closePath(); c.fill();
    c.fillStyle = "#2f7fb5"; c.fillRect(680, 220, 90, 90); c.fillStyle = "#fff"; c.font = "800 26px 'Trebuchet MS', sans-serif"; c.fillText("REGU", 725, 272);
    c.fillStyle = "#f2c230"; c.fillRect(800, 220, 90, 90); c.fillStyle = "#222"; c.fillText("SANGGA", 845, 272);
    c.fillStyle = "#2f8a3c"; c.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; c.lineTo(760 + Math.cos(a) * 70, 420 + Math.sin(a) * 70); } c.closePath(); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 5; c.stroke();
  });
  const board = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.15, 0.12), [wood, wood, wood, wood, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), wood]); board.position.y = 2.4; g.add(board);
  [-2.1, 2.1].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.9, 0.18), wood); p.position.set(x, 1.95, -0.12); g.add(p); });
  return shadowAll(g);
}

function render(ctx, cam, o) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(PR); renderer.setSize(W, H);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = o.exposure ?? 1;
  document.body.appendChild(renderer.domElement);
  const pmrem = new THREE.PMREMGenerator(renderer);
  ctx.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  ctx.scene.environmentIntensity = o.env ?? 0.22;
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(PR); composer.setSize(W, H);
  composer.addPass(new RenderPass(ctx.scene, cam));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), o.bloom?.[0] ?? 0.6, o.bloom?.[1] ?? 0.7, o.bloom?.[2] ?? 0.85));
  if (o.bokeh) {
    composer.addPass(new BokehPass(ctx.scene, cam, { focus: o.bokeh.focus, aperture: o.bokeh.aperture, maxblur: o.bokeh.maxblur }));
  } else {
    const ts = new ShaderPass(TiltShift); ts.uniforms.focus.value = o.tilt?.[0] ?? 0.55; ts.uniforms.width.value = o.tilt?.[1] ?? 0.1; ts.uniforms.amount.value = o.tilt?.[2] ?? 14; composer.addPass(ts);
  }
  const gr = new ShaderPass(Grade); gr.uniforms.vignette.value = o.vignette ?? 0.55; gr.uniforms.shadowTint.value.set(o.shadowTint || "#1d3a52"); gr.uniforms.highTint.value.set(o.highTint || "#ffd9a8"); gr.uniforms.sat.value = o.sat ?? 1.08; gr.uniforms.grain.value = o.grain ?? 0.028; composer.addPass(gr);
  composer.addPass(new OutputPass());
  composer.render();
  return renderer;
}

/* padang rumput standar untuk adegan papan/tenda; palet: "senja" atau "pagi" */
function meadow(seed, palette = "senja") {
  const ctx = createCtx(seed);
  ctx.heightAt = terrainHeight(seed * 0.23, 28, 3);
  if (palette === "pagi") {
    makeSky(ctx, { top: "#3f78b8", mid: "#a9cfe8", bot: "#f6e8c6", sunDir: [0.5, 0.22, -0.8], sunCol: "#ffd9a0", sunPow: 1.0 });
    setupLight(ctx, { fog: "#d9e6e6", fogDensity: 0.014, hemi: ["#a8c4e6", "#6d8a46", 0.7], sun: ["#ffe2b0", 3.0, [18, 14, -14]], shadowSize: 28 });
  } else {
    makeSky(ctx, { top: "#35568f", mid: "#f1a46a", bot: "#fcd9a2", sunDir: [-0.5, 0.12, -0.8], sunCol: "#ffb36b", sunPow: 1.1 });
    setupLight(ctx, { fog: "#efba8a", fogDensity: 0.015, hemi: ["#8fa8d6", "#6d7e44", 0.6], sun: ["#ffb674", 3.0, [-20, 11, -14]], shadowSize: 28 });
  }
  makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#587f3e").lerp(col("#7c9a47"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
  scatterGrass(ctx, { count: 9000, radius: 26, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
  scatterFlowers(ctx, { count: 260, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
  scatterForest(ctx, { count: 400, minR: 22, maxR: 76, exclude: (x, z) => z > 8 });
  return ctx;
}
function placeSign(ctx, { x, z, rotY = 0, ...o }) {
  const sb = makeSignBoard(o), hold = new THREE.Group(), w = o.w || 2.6;
  [-1, 1].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.9, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s * (w / 2 - 0.3), 0.95, 0); hold.add(p); });
  sb.position.set(0, 1.9, 0.1); hold.add(sb); hold.position.set(x, ctx.heightAt(x, z), z); hold.rotation.y = rotY; shadowAll(hold); ctx.scene.add(hold);
  return hold;
}

/* ---------- adegan ---------- */
const scenes = {
  /* Lomba Tingkat regu: perkemahan pagi dengan menara dan tenda regu */
  "lomba-tingkat-regu-penggalang"() {
    const ctx = createCtx(37);
    ctx.heightAt = terrainHeight(2.1, 34, 11);
    const trail = (x, z) => { const cz = 7 + Math.sin(x * 0.15) * 1.4; return Math.abs(z - cz) < 1.1 && Math.abs(x) < 30; };
    makeSky(ctx, { top: "#5d9ae0", mid: "#ffe5bb", bot: "#fff1d4", sunDir: [-0.5, 0.5, -0.4], sunCol: "#fff0cc", sunPow: 0.8 });
    setupLight(ctx, { fog: "#f6e3c0", fogDensity: 0.011, hemi: ["#c4dcf5", "#7d9347", 0.85], sun: ["#fff0d2", 3.6, [-25, 30, 16]], shadowSize: 34 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4), t = trail(x, z), stripe = Math.sin((x + z) * 1.6) * 0.04; c.set(t ? "#a68861" : "#69974a").lerp(col(t ? "#c0a077" : "#8bb251"), n).multiplyScalar(0.9 + stripe + fbm(x * 0.8, z * 0.8, 2) * 0.22); } });
    scatterGrass(ctx, { count: 9500, radius: 30, exclude: (x, z) => trail(x, z), colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 420, radius: 28, exclude: (x, z) => trail(x, z), colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterRocks(ctx, { count: 24, radius: 32, exclude: (x, z) => trail(x, z) });
    scatterForest(ctx, { count: 460, minR: 21, maxR: 82 });
    const colors = ["#d9462f", "#2f7fb5", "#e3a928", "#3f9a58", "#8e57b8", "#e07b3a"];
    colors.forEach((c, i) => {
      const row = i < 3 ? -3 : -9, x = -10 + (i % 3) * 9.2 + (row === -9 ? 2.2 : 0), z = row;
      makeTent(ctx, { x, z, rotY: 0.08 * (i % 2 ? 1 : -1), color: "#ece4cf", doorColor: "#1c1710", w: 2.7, l: 3.1, h: 1.8 });
      const g = new THREE.Group(), mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.6, 6), new THREE.MeshStandardMaterial({ color: "#d9d9d9", metalness: 0.8, roughness: 0.3 })); mast.position.y = 1.3; g.add(mast);
      const pen = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.0, 3), new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, side: THREE.DoubleSide })); pen.rotation.z = -Math.PI / 2; pen.position.set(0.52, 2.2, 0); g.add(pen);
      g.position.set(x + 2.0, ctx.heightAt(x + 2.0, z + 2.6), z + 2.6); shadowAll(g); ctx.scene.add(g);
    });
    makeTripodTower(ctx, { x: 0.5, z: -17, height: 7.4 });
    for (let i = 0; i < 6; i++) { const x = -13 + i * 5.2, z = 7 + Math.sin(x * 0.15) * 1.4 - 1.9; const sb = makeSignBoard({ title: String(i + 1), dir: 1, w: 1.0, h: 0.62, base: ["#c79a62", "#b58650"][i % 2], seed: 50 + i }); const holder = new THREE.Group(); const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.5, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); stake.position.y = 0.75; holder.add(stake); sb.position.y = 1.5; holder.add(sb); holder.position.set(x, ctx.heightAt(x, z), z); shadowAll(holder); ctx.scene.add(holder); }
    const cam = new THREE.PerspectiveCamera(30, W / H, 0.1, 600);
    cam.position.set(15.5, 11.5, 22); cam.lookAt(0.5, 1.6, -5.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.22, 0.6, 0.95], tilt: [0.5, 0.1, 17], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.12 } };
  },

  /* Guru-pembina: meja belajar dan tenda bersebelahan, senja keemasan */
  "guru-pembina-pramuka-dua-ruang"() {
    const ctx = createCtx(41);
    ctx.heightAt = terrainHeight(5.5, 20, 12);
    const trail = (x, z) => Math.abs(x - Math.sin(z * 0.2) * 1.2) < 1.6 && z < -2 && z > -50;
    makeSky(ctx, { top: "#35568f", mid: "#f1a46a", bot: "#fcd9a2", sunDir: [0.55, 0.12, -0.8], sunCol: "#ffb36b", sunPow: 1.1 });
    setupLight(ctx, { fog: "#efba8a", fogDensity: 0.017, hemi: ["#8fa8d6", "#6d7e44", 0.55], sun: ["#ffb674", 3.0, [24, 10, -18]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5), t = trail(x, z); c.set(t ? "#8f7554" : "#587f3e").lerp(col(t ? "#a98d68" : "#7c9a47"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9000, radius: 26, exclude: (x, z) => trail(x, z), colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 350, radius: 20, exclude: (x, z) => trail(x, z), colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterRocks(ctx, { count: 26, radius: 26, exclude: (x, z) => trail(x, z) });
    scatterForest(ctx, { count: 420, minR: 16, maxR: 76 });
    const desk = makeDesk(); desk.position.set(-4.2, ctx.heightAt(-4.2, 0), 0); desk.rotation.y = 0.35; ctx.scene.add(desk);
    const dp = (x, y, z) => { const v = new THREE.Vector3(x, y, z).applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.35); return [desk.position.x + v.x, desk.position.y + v.y, desk.position.z + v.z]; };
    const b1 = makeBook(1.25, 0.9, 0.22, "#b13a2c"), b2 = makeBook(1.15, 0.85, 0.2, "#2d5d8f"), b3 = makeBook(1.0, 0.8, 0.18, "#d9a22b");
    b1.position.set(...dp(-1.0, 1.73, 0.05)); b1.rotation.y = 0.35 + 0.05; b2.position.set(...dp(-1.0, 1.95, 0.05)); b2.rotation.y = 0.35 - 0.08; b3.position.set(...dp(-1.0, 2.15, 0.05)); b3.rotation.y = 0.35 + 0.12;
    ctx.scene.add(b1, b2, b3);
    const ob = makeOpenBook(); ob.position.set(...dp(0.5, 1.62, 0.1)); ob.rotation.y = 0.35 - 0.2; ob.scale.setScalar(0.85); ctx.scene.add(ob);
    const apple = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14), new THREE.MeshStandardMaterial({ color: "#c4281f", roughness: 0.4 })); apple.scale.y = 0.9; apple.position.set(...dp(1.3, 1.78, 0.35)); shadowAll(apple); ctx.scene.add(apple);
    const cb = makeChalkboard(); cb.position.set(-8.2, ctx.heightAt(-8.2, -1.5), -1.8); cb.rotation.y = 0.55; ctx.scene.add(cb);
    makeTent(ctx, { x: 6.4, z: -4.6, rotY: -0.5, color: "#d9772a", glow: true, doorColor: "#ffbf6a", w: 2.9, l: 3.3, h: 1.9 });
    makeCampfire(ctx, { x: 3.2, z: -1.4, light: 55, scale: 0.85, flame: 0.9 });
    makeLanternPost(ctx, { x: 7.2, z: 2.6, height: 3.2, power: 22, scale: 1.2 });
    const bell = new THREE.Group(), bm = new THREE.MeshStandardMaterial({ color: "#d3a335", metalness: 1, roughness: 0.3 });
    const bb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 12, 0, 6.283, 0, 1.9), bm); bb.rotation.x = Math.PI; bell.add(bb); bell.position.set(...dp(1.5, 1.84, -0.35)); ctx.scene.add(shadowAll(bell));
    const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 600);
    cam.position.set(2.2, 3.6, 15.5); cam.lookAt(-0.4, 1.9, 0);
    return { ctx, cam, o: { exposure: 1.0, bloom: [0.5, 0.8, 0.8], tilt: [0.5, 0.16, 9], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.58 } };
  },

  /* Dokumentasi: kamera dan catatan di meja, api unggun berbokeh di belakang */
  "dokumentasi-berita-kegiatan-pramuka"() {
    const ctx = createCtx(53);
    ctx.heightAt = terrainHeight(1.3, 26, 8);
    makeSky(ctx, { top: "#0c1a3b", mid: "#2f4373", bot: "#d98657", sunDir: [-0.3, 0.02, -1], sunCol: "#ff9c5a", stars: true, moon: [60, 55, -150], sunPow: 0.6 });
    setupLight(ctx, { fog: "#2a3a66", fogDensity: 0.013, hemi: ["#4c6aa8", "#1b2a22", 0.55], sun: ["#9db8ff", 0.75, [30, 40, 10]], shadowSize: 36 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.14, z * 0.14, 6); c.set("#2f5a3f").lerp(col("#3b6a45"), n).multiplyScalar(0.85 + fbm(x * 0.6, z * 0.6, 3) * 0.3); } });
    scatterGrass(ctx, { count: 8000, radius: 40, colors: ["#3f7040", "#4b8247", "#35603a"] });
    scatterForest(ctx, { count: 460, minR: 24, maxR: 90, greens: ["#16352b", "#1b4033", "#204a3a", "#255440"] });
    makeCampfire(ctx, { x: -2, z: -24, light: 400, scale: 2.2 });
    [[-12, -30, "#e08a3a", 0.5], [10, -27, "#4a86c5", -0.4], [-24, -36, "#c9402f", 0.2], [20, -34, "#3f9a58", 0.1]].forEach(([x, z, c, r]) => makeTent(ctx, { x, z, rotY: r, color: c, glow: true, doorColor: "#ffb15c", w: 3.2, l: 3.6, h: 2.1 }));
    [[-8, -18], [6, -20], [-16, -22], [14, -24]].forEach(([x, z]) => { const l = makeLantern({ lit: true, power: 40, scale: 1.6 }); l.position.set(x, ctx.heightAt(x, z) + 0.3, z); ctx.scene.add(l); });
    const table = makeTable(); table.position.set(0.4, 0.55, 2.3); ctx.scene.add(table);
    const cm = makeCamera(); cm.scale.setScalar(1.0); cm.position.set(-0.5, 1.28, 3.2); cm.rotation.set(0, 0.42, 0); ctx.scene.add(cm);
    const nb = makeNotebook(); nb.position.set(2.9, 0.9, 2.1); nb.rotation.y = 0.5; ctx.scene.add(nb);
    const strap = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-2.6, 0.86, 3.2), new THREE.Vector3(-3.6, 0.82, 3.8), new THREE.Vector3(-4.6, 0.82, 3.0), new THREE.Vector3(-4.2, 0.82, 2.0)]), 40, 0.06, 8), new THREE.MeshStandardMaterial({ color: "#a52a22", roughness: 0.7 })); shadowAll(strap); ctx.scene.add(strap);
    const cam = new THREE.PerspectiveCamera(32, W / H, 0.1, 600);
    cam.position.set(2.6, 2.6, 8.6); cam.lookAt(-0.2, 1.4, -8);
    return { ctx, cam, o: { exposure: 1.0, bloom: [0.9, 0.8, 0.8], bokeh: { focus: 6.3, aperture: 0.0009, maxblur: 0.014 }, shadowTint: "#17315a", highTint: "#ffbb80", vignette: 0.62, env: 0.4 } };
  },
  /* Melatih pemimpin regu: meja peta, kompas, dan bendera regu di pagi hari */
  "melatih-pemimpin-regu-penggalang"() {
    const ctx = createCtx(71);
    ctx.heightAt = terrainHeight(4.4, 24, 10);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [-0.6, 0.35, -0.4], sunCol: "#ffe0b0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4dfb8", fogDensity: 0.012, hemi: ["#bcd6f2", "#78914a", 0.85], sun: ["#ffe0b4", 3.4, [-24, 22, 16]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 10000, radius: 26, exclude: (x, z) => Math.hypot(x, z) < 3.4, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 380, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterRocks(ctx, { count: 22, radius: 26, exclude: (x, z) => Math.hypot(x, z) < 6 });
    scatterForest(ctx, { count: 440, minR: 22, maxR: 78, exclude: (x, z) => z > 8 });
    const table = makeCampTable(4.8, 2.7, 1.15); table.position.set(0, ctx.heightAt(0, 0), 0); table.rotation.y = 0.12; ctx.scene.add(table);
    const top = table.position.y + 1.15;
    const map = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.3), new THREE.MeshStandardMaterial({ map: makeMapTexture(), roughness: 0.9 })); map.rotation.set(-Math.PI / 2, 0, 0.12); map.position.set(-0.2, top + 0.004, 0); map.receiveShadow = true; ctx.scene.add(map);
    const cp = makeCompass(); cp.scale.setScalar(0.62); cp.position.set(0.6, top + 0.07, 0.35); cp.rotation.y = 0.5; ctx.scene.add(cp);
    const wh = makeWhistle(); wh.position.set(1.55, top + 0.13, -0.5); wh.rotation.y = 0.7; ctx.scene.add(wh);
    const nb = makeNotebook(); nb.scale.setScalar(0.55); nb.position.set(-1.7, top + 0.09, -0.6); nb.rotation.y = -0.4; ctx.scene.add(nb);
    const lan = makeLantern({ lit: false, scale: 0.8 }); lan.position.set(1.75, top + 0.04, 0.7); ctx.scene.add(lan);
    const wood = new THREE.MeshStandardMaterial({ map: woodTexture("#7b5535", "#2d1a0c", 52), roughness: 0.9 });
    for (let i = 0; i < 5; i++) { const a = 0.35 + i * 0.52 + 3.3, sx = Math.cos(a) * 3.7, sz = Math.sin(a) * 3.2 + 0.2; const st = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.55, 14), wood); st.position.set(sx, ctx.heightAt(sx, sz) + 0.26, sz); shadowAll(st); ctx.scene.add(st); }
    const pole = new THREE.Group(), mast = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 3.4, 10), new THREE.MeshStandardMaterial({ color: "#8a6a45", roughness: 0.8 })); mast.position.y = 1.7; pole.add(mast);
    const pg = new THREE.Shape(); pg.moveTo(0, -0.38); pg.lineTo(1.7, 0); pg.lineTo(0, 0.38); pg.closePath();
    const pennant = new THREE.Mesh(new THREE.ExtrudeGeometry(pg, { depth: 0.02, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: "#1f9a8a", roughness: 0.7, side: THREE.DoubleSide })); pennant.position.set(0.05, 3.05, 0); pennant.rotation.z = -0.1; pole.add(pennant);
    pole.position.set(4.3, ctx.heightAt(4.3, -1.0), -1.0); shadowAll(pole); ctx.scene.add(pole);
    [["#3b6d8f", -3.4, 1.9, 0.5], ["#b9483a", -4.4, 0.8, -0.3]].forEach(([c, x, z, r]) => { const b = makeBackpack(c); b.position.set(x, ctx.heightAt(x, z), z); b.rotation.y = r; ctx.scene.add(b); });
    makeTent(ctx, { x: -8, z: -9, rotY: 0.35, color: "#d9772a" }); makeTent(ctx, { x: 7.5, z: -10, rotY: -0.3, color: "#2f7fb5" });
    const cam = new THREE.PerspectiveCamera(32, W / H, 0.1, 600);
    cam.position.set(4.4, 3.5, 7.6); cam.lookAt(0.3, 1.25, -0.2);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.3, 0.7, 0.92], tilt: [0.52, 0.14, 12], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.5, sat: 1.1 } };
  },

  /* Belajar sambil melakukan di era AI: laptop di samping tali simpul dan kompas, senja keemasan */
  "belajar-sambil-melakukan-di-era-ai-pramuka"() {
    const ctx = createCtx(83);
    ctx.heightAt = terrainHeight(6.6, 24, 11);
    makeSky(ctx, { top: "#3c5f9a", mid: "#f2a76c", bot: "#fcd9a2", sunDir: [0.5, 0.1, -0.8], sunCol: "#ffb36b", sunPow: 1.0 });
    setupLight(ctx, { fog: "#eebb8c", fogDensity: 0.015, hemi: ["#8fa8d6", "#6d7e44", 0.55], sun: ["#ffb674", 2.9, [22, 9, -18]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#587f3e").lerp(col("#7c9a47"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 10000, radius: 26, exclude: (x, z) => Math.hypot(x, z) < 3.8, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 300, radius: 20, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 420, minR: 20, maxR: 76, exclude: (x, z) => z > 8 });
    const table = makeCampTable(6.6, 3.0, 1.15); table.position.set(0, ctx.heightAt(0, 0), 0); table.rotation.y = -0.08; ctx.scene.add(table);
    const top = table.position.y + 1.15;
    const lp = makeLaptop(); lp.position.set(-1.9, top + 0.0, 0.25); lp.rotation.y = 0.42; ctx.scene.add(lp);
    const kb = makeKnotBoard(); kb.position.set(1.5, top + 0.0, 0.1); kb.rotation.y = -0.18; ctx.scene.add(kb);
    const cp = makeCompass(); cp.scale.setScalar(0.5); cp.position.set(-0.1, top + 0.06, 0.95); cp.rotation.y = 0.9; ctx.scene.add(cp);
    const nb = makeNotebook(); nb.scale.setScalar(0.6); nb.position.set(-0.3, top + 0.08, -0.7); nb.rotation.y = 0.25; ctx.scene.add(nb);
    const lan = makeLantern({ lit: true, power: 18, scale: 1.0 }); lan.position.set(2.9, top + 0.04, -0.7); ctx.scene.add(lan);
    makeCampfire(ctx, { x: 5.5, z: -5, light: 60, scale: 0.9 });
    makeTent(ctx, { x: -6.5, z: -8, rotY: 0.4, color: "#d9772a", glow: true, doorColor: "#ffbf6a", w: 2.9, l: 3.3, h: 1.9 });
    makeFlagPole(ctx, { x: 10, z: -9, height: 8 });
    const cam = new THREE.PerspectiveCamera(32, W / H, 0.1, 600);
    cam.position.set(3.2, 3.3, 8.6); cam.lookAt(0, 1.45, 0);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.55, 0.8, 0.82], tilt: [0.54, 0.15, 11], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.55 } };
  },

  /* Kwartir melayani gugus depan: pondok pusat dengan jalur ke enam tenda gugus depan */
  "kwartir-melayani-gugus-depan"() {
    const ctx = createCtx(97);
    ctx.heightAt = terrainHeight(7.7, 40, 6);
    const spokes = Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + 0.3; return [Math.cos(a) * 15, Math.sin(a) * 15, a]; });
    const onPath = (x, z) => spokes.some(([sx, sz]) => segDist(x, z, 0, 0, sx, sz) < 0.95);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [-0.5, 0.3, -0.5], sunCol: "#ffe0b0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4dfb8", fogDensity: 0.01, hemi: ["#bcd6f2", "#78914a", 0.85], sun: ["#ffe0b4", 3.5, [-24, 20, 18]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const p = onPath(x, z), n = fbm(x * 0.1, z * 0.1, 4); c.set(p ? "#a68861" : "#68964a").lerp(col(p ? "#c0a077" : "#8bb251"), n).multiplyScalar(0.9 + fbm(x * 0.8, z * 0.8, 2) * 0.22); } });
    scatterGrass(ctx, { count: 9500, radius: 28, exclude: (x, z) => onPath(x, z) || Math.hypot(x, z) < 3.8, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 360, radius: 26, exclude: (x, z) => onPath(x, z), colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterRocks(ctx, { count: 20, radius: 30, exclude: (x, z) => onPath(x, z) });
    scatterForest(ctx, { count: 440, minR: 31, maxR: 84 });
    makeCabin(ctx, { x: 0, z: -0.5, rotY: 0.2 });
    makeFlagPole(ctx, { x: 4.2, z: 2.6, height: 7 });
    const palette = ["#d9772a", "#2f7fb5", "#c9402f", "#3f9a58", "#8e57b8", "#e3b02e"];
    spokes.forEach(([sx, sz, a], i) => {
      makeTent(ctx, { x: sx, z: sz, rotY: -a + Math.PI / 2 + Math.PI, color: palette[i], w: 2.8, l: 3.2, h: 1.8 });
      const lx = sx - Math.cos(a) * 3, lz = sz - Math.sin(a) * 3; const l = makeLantern({ lit: false, scale: 1.0 }); l.position.set(lx, ctx.heightAt(lx, lz) + 0.1, lz); ctx.scene.add(l);
    });
    const cam = new THREE.PerspectiveCamera(30, W / H, 0.1, 600);
    cam.position.set(0, 36, 34); cam.lookAt(0, 0, -0.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.25, 0.7, 0.92], tilt: [0.5, 0.12, 15], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.12 } };
  },

  /* Pramuka seumur hidup: jalur berliku menuju bangku di bawah pohon, senja keemasan */
  "pramuka-seumur-hidup-peta-peran"() {
    const ctx = createCtx(101);
    const base = terrainHeight(3.9, 14, 8);
    ctx.heightAt = (x, z) => base(x, z) + 5.5 * Math.exp(-((x + 5) ** 2 + (z + 16) ** 2) / (2 * 8 * 8));
    const pathPts = Array.from({ length: 24 }, (_, i) => { const t = i / 23; const z = 12 - t * 28; return [Math.sin(t * 6.2) * 4.5 + 5 - t * 10, z]; });
    const pathD = (x, z) => { let d = 99; for (let i = 0; i < pathPts.length - 1; i++) d = Math.min(d, segDist(x, z, ...pathPts[i], ...pathPts[i + 1])); return d; };
    makeSky(ctx, { top: "#35568f", mid: "#f1a46a", bot: "#fcd9a2", sunDir: [0.4, 0.1, -0.9], sunCol: "#ffb36b", sunPow: 1.2 });
    setupLight(ctx, { fog: "#efba8a", fogDensity: 0.014, hemi: ["#8fa8d6", "#6d7e44", 0.55], sun: ["#ffb674", 3.0, [22, 9, -16]], shadowSize: 34 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const p = pathD(x, z) < 0.95, n = fbm(x * 0.12, z * 0.12, 5); c.set(p ? "#8f7554" : "#587f3e").lerp(col(p ? "#a98d68" : "#7c9a47"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9500, radius: 28, exclude: (x, z) => pathD(x, z) < 1.0, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 360, radius: 24, exclude: (x, z) => pathD(x, z) < 1.0, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 400, minR: 24, maxR: 78, exclude: (x, z) => z > 12 || Math.hypot(x + 5, z + 16) < 9 });
    const tx = -5, tz = -16.5, tree = new THREE.Mesh(broadleafGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })); tree.scale.setScalar(2.4); tree.position.set(tx, ctx.heightAt(tx, tz) - 0.1, tz); shadowAll(tree); ctx.scene.add(tree);
    const bench = makeBench(); const bx = -3.1, bz = -13.8; bench.position.set(bx, ctx.heightAt(bx, bz), bz); bench.rotation.y = 0.55; ctx.scene.add(bench);
    const nk = makeNeckerchief(); nk.scale.setScalar(1.7); nk.position.set(bx - 0.1, ctx.heightAt(bx, bz) + 0.62, bz + 0.12); nk.rotation.set(-1.25, 0.55, 0.1); ctx.scene.add(nk);
    makeLanternPost(ctx, { x: 0.4, z: -12.4, height: 3.0, power: 18, scale: 1.1 });
    [0.16, 0.36, 0.56, 0.76].forEach((t, i) => { const idx = Math.round(t * 23), [px, pz] = pathPts[idx]; const off = 1.5 * (i % 2 ? 1 : -1); const sb = makeSignBoard({ title: String(i + 1), dir: 1, w: 0.9, h: 0.7, base: "#c79a62", seed: 120 + i }); const holder = new THREE.Group(); const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.1, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); stake.position.y = 0.55; holder.add(stake); sb.position.y = 1.15; holder.add(sb); holder.position.set(px + off, ctx.heightAt(px + off, pz), pz); holder.rotation.y = 0.5; shadowAll(holder); ctx.scene.add(holder); });
    makeTent(ctx, { x: 12, z: -2, rotY: -0.5, color: "#d9772a", w: 2.4, l: 2.7, h: 1.5 });
    const cam = new THREE.PerspectiveCamera(32, W / H, 0.1, 600);
    cam.position.set(9, 4.4, 16); cam.lookAt(-2, 3.3, -9);
    return { ctx, cam, o: { exposure: 1.05, bloom: [0.55, 0.8, 0.82], tilt: [0.52, 0.16, 11], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.55 } };
  },

  /* Kwartir dan media lokal: papan pengumuman dan megafon, senja keemasan */
  "kwartir-dan-media-lokal"() {
    const ctx = createCtx(103);
    ctx.heightAt = terrainHeight(2.4, 24, 9);
    makeSky(ctx, { top: "#35568f", mid: "#f1a46a", bot: "#fcd9a2", sunDir: [0.5, 0.12, -0.8], sunCol: "#ffb36b", sunPow: 1.1 });
    setupLight(ctx, { fog: "#efba8a", fogDensity: 0.015, hemi: ["#8fa8d6", "#6d7e44", 0.55], sun: ["#ffb674", 3.0, [-20, 12, 18]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#587f3e").lerp(col("#7c9a47"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9500, radius: 26, exclude: (x, z) => Math.hypot(x, z) < 2.5, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 320, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 420, minR: 20, maxR: 76, exclude: (x, z) => z > 8 });
    const nb = makeNoticeBoard(); nb.position.set(-0.6, ctx.heightAt(-0.6, -1.5), -1.5); nb.rotation.y = 0.2; ctx.scene.add(nb);
    const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.8, 0.9, 16), new THREE.MeshStandardMaterial({ map: woodTexture("#7b5535", "#2d1a0c", 52), roughness: 0.9 })); stump.position.set(2.2, ctx.heightAt(2.2, 1.4) + 0.4, 1.4); shadowAll(stump); ctx.scene.add(stump);
    const mg = makeMegaphone(); mg.position.set(2.2, ctx.heightAt(2.2, 1.4) + 1.3, 1.4); mg.rotation.y = -0.7; mg.rotation.z = 0.05; ctx.scene.add(mg);
    const pg = new THREE.Shape(); pg.moveTo(0, -0.38); pg.lineTo(1.7, 0); pg.lineTo(0, 0.38); pg.closePath();
    const pole = new THREE.Group(), mast = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 3.6, 10), new THREE.MeshStandardMaterial({ color: "#8a6a45", roughness: 0.8 })); mast.position.y = 1.8; pole.add(mast);
    const pennant = new THREE.Mesh(new THREE.ExtrudeGeometry(pg, { depth: 0.02, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: "#d6232c", roughness: 0.7, side: THREE.DoubleSide })); pennant.position.set(0.05, 3.2, 0); pole.add(pennant);
    pole.position.set(-4.4, ctx.heightAt(-4.4, 0.5), 0.5); shadowAll(pole); ctx.scene.add(pole);
    makeTent(ctx, { x: 7.5, z: -7, rotY: -0.5, color: "#d9772a", glow: true, doorColor: "#ffbf6a", w: 2.9, l: 3.3, h: 1.9 });
    makeTent(ctx, { x: -9, z: -9, rotY: 0.4, color: "#2f7fb5", w: 2.9, l: 3.3, h: 1.9 });
    makeLanternPost(ctx, { x: 4.4, z: -2.4, height: 3.2, power: 22, scale: 1.2 });
    const cam = new THREE.PerspectiveCamera(32, W / H, 0.1, 600);
    cam.position.set(3.4, 2.9, 9.2); cam.lookAt(0.3, 1.9, -0.6);
    return { ctx, cam, o: { exposure: 1.0, bloom: [0.5, 0.8, 0.8], tilt: [0.5, 0.17, 9], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.58 } };
  },

  /* Pramuka santri aksi hijau: kebun bedengan, tong air hujan, dan kompos di depan aula berkubah */
  "pramuka-santri-aksi-hijau-pesantren"() {
    const ctx = createCtx(107);
    ctx.heightAt = terrainHeight(5.3, 26, 8);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [-0.6, 0.4, -0.4], sunCol: "#ffe0b0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4dfb8", fogDensity: 0.011, hemi: ["#bcd6f2", "#78914a", 0.85], sun: ["#ffe0b4", 3.5, [-22, 22, 16]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 9500, radius: 26, exclude: (x, z) => Math.abs(x) < 6.6 && z > -4 && z < 4.5, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 320, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 400, minR: 26, maxR: 80, exclude: (x, z) => z > 6 });
    makeDomeHall(ctx, { x: 1, z: -21 });
    [[-3.4, -0.2, "#4f9a3c", "#d9402f"], [0, -0.2, "#5aa043", "#e3b02e"], [3.4, -0.2, "#4a9238", null], [-1.7, 2.1, "#56a040", "#d9402f"], [1.7, 2.1, "#4f9a3c", null]].forEach(([x, z, c, f]) => { const b = makeRaisedBed(2.9, 1.3, c, f); b.position.set(x, ctx.heightAt(x, z), z); ctx.scene.add(b); });
    const rb = makeRainBarrel(); rb.position.set(6.8, ctx.heightAt(6.8, 0.6), 0.6); ctx.scene.add(rb);
    const cb = makeCompostBin(); cb.position.set(-6.9, ctx.heightAt(-6.9, 0.8), 0.8); cb.rotation.y = 0.4; ctx.scene.add(cb);
    const wc = makeWateringCan(); wc.position.set(1.5, ctx.heightAt(1.5, 3.9), 3.9); wc.rotation.y = 0.8; ctx.scene.add(wc);
    [[-5.2, 4.4], [-3.4, 5.1], [5.0, 4.6]].forEach(([x, z]) => { const y = ctx.heightAt(x, z); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 1.0, 6), new THREE.MeshStandardMaterial({ color: "#6b4a2c" })); st.position.set(x, y + 0.5, z); const lf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 1), new THREE.MeshStandardMaterial({ color: "#3f8a3a", roughness: 0.8 })); lf.scale.set(1, 1.3, 1); lf.position.set(x, y + 1.05, z); shadowAll(st); shadowAll(lf); ctx.scene.add(st, lf); });
    const sb = makeSignBoard({ title: "KEBUN", dir: 1, w: 1.8, h: 0.6, base: "#c79a62", seed: 140 }); const hold = new THREE.Group(); const stk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.5, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); stk.position.y = 0.75; hold.add(stk); sb.position.set(0, 1.5, 0); hold.add(sb); hold.position.set(-7.9, ctx.heightAt(-7.9, 3.4), 3.4); hold.rotation.y = 0.5; shadowAll(hold); ctx.scene.add(hold);
    const cam = new THREE.PerspectiveCamera(38, W / H, 0.1, 600);
    cam.position.set(3.6, 4.6, 11.6); cam.lookAt(0.2, 1.4, -3);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.52, 0.14, 11], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.48, sat: 1.12 } };
  },
  /* Pramuka Penggalang Garuda: jalur persiapan menuju lencana, pagi hari */
  "penggalang-garuda-jalur-persiapan"() {
    const ctx = createCtx(111);
    ctx.heightAt = terrainHeight(6.1, 22, 7);
    const pathPts = Array.from({ length: 20 }, (_, i) => { const t = i / 19; return [Math.sin(t * 3.4) * 1.6 + 0.3, 12 - t * 20]; });
    const pathD = (x, z) => { let d = 99; for (let i = 0; i < pathPts.length - 1; i++) d = Math.min(d, segDist(x, z, ...pathPts[i], ...pathPts[i + 1])); return d; };
    makeSky(ctx, { top: "#4b7cc4", mid: "#ffd199", bot: "#ffe9c4", sunDir: [-0.5, 0.2, -0.85], sunCol: "#ffd9a0", sunPow: 1.0 });
    setupLight(ctx, { fog: "#f6dcb4", fogDensity: 0.012, hemi: ["#a8c4ec", "#7a9446", 0.8], sun: ["#ffd9a4", 3.4, [-18, 14, -10]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const p = pathD(x, z) < 0.95, n = fbm(x * 0.12, z * 0.12, 5); c.set(p ? "#93795a" : "#64924a").lerp(col(p ? "#ae926d" : "#86ad50"), n).multiplyScalar(0.86 + fbm(x * 0.7, z * 0.7, 9) * 0.26); } });
    scatterGrass(ctx, { count: 9000, radius: 26, exclude: (x, z) => pathD(x, z) < 1.0, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 320, radius: 22, exclude: (x, z) => pathD(x, z) < 1.0, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 380, minR: 24, maxR: 78, exclude: (x, z) => z > 10 });
    const wood = new THREE.MeshStandardMaterial({ map: woodTexture("#7b5535", "#2d1a0c", 91), roughness: 0.9 });
    const fz = -6.2, fy = ctx.heightAt(0.3, fz), frame = new THREE.Group();
    [-1.7, 1.7].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.2, 0.22), wood); p.position.set(x, 2.1, 0); frame.add(p); });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.22, 0.26), wood); beam.position.y = 4.2; frame.add(beam);
    const badge = makeGarudaBadge(); badge.scale.setScalar(1.15); badge.position.set(0, 1.95, 0.05); frame.add(badge);
    const rib = canvasTexture(64, 256, (c, w, h) => { c.fillStyle = "#f4efe2"; c.fillRect(0, 0, w, h); c.fillStyle = "#c8281f"; c.fillRect(w * 0.3, 0, w * 0.4, h); });
    [-1, 1].forEach((s) => { const r = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 2.2), new THREE.MeshStandardMaterial({ map: rib, side: THREE.DoubleSide, roughness: 0.7 })); r.position.set(s * 0.42, 3.15, 0.1); r.rotation.z = -s * 0.2; frame.add(r); });
    frame.position.set(0.3, fy, fz); shadowAll(frame); ctx.scene.add(frame);
    [[0.2, 2.6, "SKU", -2.6], [0.45, -0.2, "TKK", 2.7], [0.7, -3.2, "UJI", -2.6]].forEach(([t, z, label, off], i) => {
      const idx = Math.round(t * 19), [px] = pathPts[idx]; const sb = makeSignBoard({ title: label, dir: off < 0 ? 1 : -1, w: 1.5, h: 0.75, base: "#c79a62", seed: 150 + i });
      const holder = new THREE.Group(), stake = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.2, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); stake.position.y = 0.6; holder.add(stake); sb.position.y = 1.3; holder.add(sb);
      holder.position.set(px + off, ctx.heightAt(px + off, z), z); holder.rotation.y = off < 0 ? 0.35 : -0.35; shadowAll(holder); ctx.scene.add(holder);
    });
    const cam = new THREE.PerspectiveCamera(32, W / H, 0.1, 600);
    cam.position.set(0, 2.5, 9); cam.lookAt(0.3, 2.1, -6);
    return { ctx, cam, o: { exposure: 1.04, bloom: [0.4, 0.8, 0.88], tilt: [0.5, 0.16, 10], highTint: "#ffe3b0", shadowTint: "#2c4a78", vignette: 0.5, sat: 1.1 } };
  },

  /* Perjusa: perkemahan Jumat-Sabtu di halaman sekolah, senja dengan api unggun */
  "perjusa-perkemahan-jumat-sabtu-sekolah"() {
    const ctx = createCtx(113);
    ctx.heightAt = terrainHeight(7.7, 30, 5);
    makeSky(ctx, { top: "#2f4e86", mid: "#f09a66", bot: "#fcd29c", sunDir: [-0.6, 0.08, -0.8], sunCol: "#ffa45e", sunPow: 1.2 });
    setupLight(ctx, { fog: "#e8aa7e", fogDensity: 0.015, hemi: ["#7f98cc", "#5f7a3e", 0.5], sun: ["#ffaa66", 2.6, [-22, 8, -14]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#5b8340").lerp(col("#7a9a48"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9000, radius: 26, exclude: (x, z) => Math.hypot(x - 0.5, z - 1) < 1.8, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 280, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 380, minR: 26, maxR: 78, exclude: (x, z) => z > 8 });
    makeTripodTower(ctx, { x: 5.6, z: -4.5, height: 5.4 });
    [[-9, -7, "#2f7fb5", 0.3], [-4.2, -9, "#d9772a", -0.15], [1.2, -10, "#3f9a5e", 0.1], [-6.8, -3.2, "#c8453b", 0.45]].forEach(([x, z, c, r], i) => makeTent(ctx, { x, z, rotY: r, color: c, glow: i % 2 === 0, doorColor: "#ffbf6a", w: 2.7, l: 3.1, h: 1.8 }));
    makeCampfire(ctx, { x: 0.5, z: 1, scale: 1.15, light: 110 });
    makeLanternPost(ctx, { x: -2.8, z: 2.6, height: 3.0, power: 18, scale: 1.1 });
    const sb = makeSignBoard({ title: "PERJUSA", sub: "Jumat - Sabtu", dir: 1, w: 2.6, h: 0.9, base: "#c79a62", seed: 170 }); const hold = new THREE.Group();
    [-1, 1].forEach((s) => { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.8, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); st.position.set(s * 1.0, 0.9, 0); hold.add(st); });
    sb.position.set(0, 1.7, 0.1); hold.add(sb); hold.position.set(3.4, ctx.heightAt(3.4, 3.2), 3.2); hold.rotation.y = -0.35; shadowAll(hold); ctx.scene.add(hold);
    const cam = new THREE.PerspectiveCamera(37, W / H, 0.1, 600);
    cam.position.set(-1.5, 3.6, 14); cam.lookAt(0.5, 1.9, -2);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.6, 0.85, 0.8], tilt: [0.52, 0.15, 11], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.55 } };
  },

  /* Tanggap kebakaran: APAR, ember pasir, dan api unggun yang dijaga di sore hari */
  "tanggap-kebakaran-pramuka-apar"() {
    const ctx = createCtx(117);
    ctx.heightAt = terrainHeight(8.8, 26, 6);
    makeSky(ctx, { top: "#3a5c96", mid: "#f4ac74", bot: "#fcdaa6", sunDir: [0.5, 0.14, -0.8], sunCol: "#ffb36b", sunPow: 1.0 });
    setupLight(ctx, { fog: "#eebc90", fogDensity: 0.014, hemi: ["#8fa8d6", "#6d7e44", 0.55], sun: ["#ffb878", 3.0, [20, 11, -14]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#587f3e").lerp(col("#7c9a47"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9000, radius: 26, exclude: (x, z) => Math.hypot(x - 2.2, z + 1.6) < 1.8, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 260, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 400, minR: 22, maxR: 76, exclude: (x, z) => z > 8 });
    makeCampfire(ctx, { x: 2.2, z: -1.6, scale: 0.95, light: 90, flame: 0.8 });
    const ex = makeExtinguisher(); ex.scale.setScalar(1.35); ex.position.set(-1.4, ctx.heightAt(-1.4, 1.6), 1.6); ex.rotation.y = 0.35; ctx.scene.add(ex);
    const b1 = makeBucket("#c8281f", "#d9c08a"); b1.position.set(0.1, ctx.heightAt(0.1, 2.1), 2.1); b1.scale.setScalar(1.3); ctx.scene.add(b1);
    const b2 = makeBucket("#2f7fb5", "#6fb6e0"); b2.position.set(1.3, ctx.heightAt(1.3, 1.5), 1.5); b2.scale.setScalar(1.3); ctx.scene.add(b2);
    const sb = makeSignBoard({ title: "TITIK KUMPUL", sub: "saat keadaan darurat", dir: 1, w: 3.4, h: 1.0, base: "#6fae62", seed: 180 }); const hold = new THREE.Group();
    [-1, 1].forEach((s) => { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.7, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); st.position.set(s * 1.1, 0.85, 0); hold.add(st); });
    sb.position.set(0, 1.55, 0.1); hold.add(sb); hold.position.set(3.0, ctx.heightAt(3.0, -5.4), -5.4); hold.rotation.y = -0.15; shadowAll(hold); ctx.scene.add(hold);
    makeTent(ctx, { x: 7.4, z: -7.5, rotY: -0.4, color: "#2f7fb5", w: 2.9, l: 3.3, h: 1.9 });
    makeTent(ctx, { x: -3.5, z: -9, rotY: 0.3, color: "#d9772a", glow: true, doorColor: "#ffbf6a", w: 2.9, l: 3.3, h: 1.9 });
    const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 600);
    cam.position.set(1.0, 2.3, 8.0); cam.lookAt(0.4, 1.1, -0.5);
    return { ctx, cam, o: { exposure: 1.0, bloom: [0.55, 0.8, 0.8], tilt: [0.52, 0.16, 10], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.55 } };
  },

  /* Bertemu ular: sepatu bot dan kotak P3K di tepi jalur, ular melingkar di kejauhan */
  "bertemu-ular-jaga-jarak-pramuka"() {
    const ctx = createCtx(119);
    ctx.heightAt = terrainHeight(9.9, 30, 5);
    const pathPts = Array.from({ length: 20 }, (_, i) => { const t = i / 19; return [Math.sin(t * 3.0) * 1.5 - 1.2, 12 - t * 24]; });
    const pathD = (x, z) => { let d = 99; for (let i = 0; i < pathPts.length - 1; i++) d = Math.min(d, segDist(x, z, ...pathPts[i], ...pathPts[i + 1])); return d; };
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [-0.5, 0.35, -0.6], sunCol: "#ffe0b0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f0e0c0", fogDensity: 0.013, hemi: ["#bcd6f2", "#78914a", 0.8], sun: ["#ffe0b4", 3.4, [-18, 20, 8]], shadowSize: 26 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const p = pathD(x, z) < 1.0, n = fbm(x * 0.1, z * 0.1, 4); c.set(p ? "#94795a" : "#6a944a").lerp(col(p ? "#b09470" : "#8bb251"), n).multiplyScalar(0.87 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 12000, radius: 24, exclude: (x, z) => pathD(x, z) < 1.1, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 260, radius: 20, exclude: (x, z) => pathD(x, z) < 1.1, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 420, minR: 18, maxR: 70, exclude: (x, z) => pathD(x, z) < 3.5 || z > 10 });
    const boots = makeBoots(); boots.position.set(-3.3, ctx.heightAt(-3.3, 4.2), 4.2); boots.rotation.y = 0.5; ctx.scene.add(boots);
    const kit = makeFirstAidBox(); kit.position.set(-1.9, ctx.heightAt(-1.9, 4.6), 4.6); kit.rotation.y = 0.35; ctx.scene.add(kit);
    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 2.2, 8), new THREE.MeshStandardMaterial({ color: "#7b5535", roughness: 0.85 })); staff.position.set(-4.4, ctx.heightAt(-4.4, 3.6) + 1.0, 3.6); staff.rotation.set(0.1, 0, -0.18); shadowAll(staff); ctx.scene.add(staff);
    const sn = makeSnake(); sn.position.set(2.6, ctx.heightAt(2.6, 0.2), 0.2); sn.rotation.y = 2.4; sn.scale.setScalar(1.15); ctx.scene.add(sn);
    const sb = makeSignBoard({ title: "JAGA JARAK", sub: "jangan didekati, jangan disentuh", dir: -1, w: 3.6, h: 1.0, base: "#e0b04a", seed: 190 }); const hold = new THREE.Group(), st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.5, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); st.position.y = 0.75; hold.add(st); sb.position.y = 1.55; hold.add(sb);
    hold.position.set(0.2, ctx.heightAt(0.2, 1.2), 1.2); hold.rotation.y = -0.2; shadowAll(hold); ctx.scene.add(hold);
    const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 600);
    cam.position.set(-0.4, 1.35, 8.6); cam.lookAt(0.3, 0.55, 0);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.3, 0.7, 0.92], tilt: [0.55, 0.2, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.5, sat: 1.1 } };
  },

  /* Merawat relawan pembina: lingkar bangku di sekitar api unggun, ucapan terima kasih */
  "merawat-relawan-pembina-pramuka"() {
    const ctx = createCtx(121);
    ctx.heightAt = terrainHeight(10.7, 26, 5);
    makeSky(ctx, { top: "#2b4680", mid: "#e98f66", bot: "#f9c796", sunDir: [0.55, 0.06, -0.8], sunCol: "#ff9e5e", sunPow: 1.2 });
    setupLight(ctx, { fog: "#df9c78", fogDensity: 0.016, hemi: ["#7f93c6", "#5f7a3e", 0.5], sun: ["#ff9f64", 2.4, [20, 7, -14]], shadowSize: 26 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#557b3c").lerp(col("#789645"), n).multiplyScalar(0.84 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9000, radius: 24, exclude: (x, z) => Math.hypot(x, z) < 1.9, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 240, radius: 20, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 420, minR: 18, maxR: 76, exclude: (x, z) => z > 8 });
    makeCampfire(ctx, { x: 0, z: 0, scale: 1.2, light: 120 });
    [-82, -52, 52, 82].forEach((deg, i) => {
      const a = (deg * Math.PI) / 180, x = Math.sin(a) * 4.3, z = Math.cos(a) * 4.3 - 0.2, b = makeBench(); b.position.set(x, ctx.heightAt(x, z), z); b.rotation.y = Math.atan2(-x, -z + 0.2) + Math.PI; ctx.scene.add(b);
      if (i % 2 === 0) { const nk = makeNeckerchief(); nk.scale.setScalar(1.5); nk.position.set(x, ctx.heightAt(x, z) + 0.62, z); nk.rotation.set(-Math.PI / 2, 0, b.rotation.y); ctx.scene.add(nk); }
    });
    makeLanternPost(ctx, { x: -5.6, z: -1.5, height: 3.0, power: 18, scale: 1.1 });
    makeLanternPost(ctx, { x: 6.0, z: -2.5, height: 3.0, power: 16, scale: 1.1 });
    const sb = makeSignBoard({ title: "TERIMA KASIH", sub: "Pembina dan Pelatih", dir: 1, w: 3.2, h: 1.0, base: "#c79a62", seed: 200 }); const hold = new THREE.Group();
    [-1, 1].forEach((s) => { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.0, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); st.position.set(s * 1.3, 1.0, 0); hold.add(st); });
    sb.position.set(0, 1.9, 0.1); hold.add(sb); hold.position.set(-3.6, ctx.heightAt(-3.6, -4.8), -4.8); hold.rotation.y = 0.25; shadowAll(hold); ctx.scene.add(hold);
    const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 600);
    cam.position.set(-0.6, 2.9, 11.0); cam.lookAt(0.3, 1.2, -1.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.65, 0.85, 0.8], tilt: [0.52, 0.15, 11], highTint: "#ffb878", shadowTint: "#26386a", vignette: 0.58 } };
  },
  /* Pesta Siaga: umbul-umbul dan pos permainan di lapangan, pagi cerah */
  "pesta-siaga-sehari-pramuka-siaga"() {
    const ctx = createCtx(131);
    ctx.heightAt = terrainHeight(11.3, 34, 4);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [-0.4, 0.5, -0.5], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.01, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.6, [-20, 24, 14]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 9500, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 360, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 28, maxR: 80, exclude: (x, z) => z > 6 });
    [[-8, -3], [8, -3], [-6.5, -9], [6.5, -9]].forEach(([x, z]) => makeFlagPole(ctx, { x, z, height: 4.6, flag: false }));
    makeBunting(ctx, { a: [-8, 4.5, -3], b: [8, 4.5, -3], n: 15, sag: 0.9 });
    makeBunting(ctx, { a: [-6.5, 4.5, -9], b: [6.5, 4.5, -9], n: 13, sag: 0.8 });
    [-5, -1.7, 1.7, 5].forEach((x, i) => {
      const sb = makeSignBoard({ title: String(i + 1), dir: 1, w: 1.0, h: 0.8, base: ["#f2b632", "#7fc4e8", "#f08a8a", "#9ad07a"][i], seed: 170 + i }), hold = new THREE.Group(), st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.4, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 }));
      st.position.y = 0.7; hold.add(st); sb.position.y = 1.5; hold.add(sb); hold.position.set(x, ctx.heightAt(x, 0.5), 0.5); hold.rotation.y = 0.15 * (i - 1.5); shadowAll(hold); ctx.scene.add(hold);
    });
    [[-3.4, 2.2, "#e84a3a"], [-1.2, 2.9, "#f2b632"], [1.3, 2.2, "#3a8fd4"], [3.4, 2.9, "#4aa34a"], [0.1, 1.6, "#a05ad0"]].forEach(([x, z, c]) => { const h = makeHoop(c); h.position.x = x; h.position.z = z; h.position.y = ctx.heightAt(x, z) + 0.05; ctx.scene.add(h); });
    for (let i = 0; i < 7; i++) { const cn = makeCone(), x = -6 + i * 2, z = 7.2; cn.position.set(x, ctx.heightAt(x, z), z); ctx.scene.add(cn); }
    const cam = new THREE.PerspectiveCamera(36, W / H, 0.1, 600);
    cam.position.set(0, 2.6, 11.5); cam.lookAt(0, 1.9, -3);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.55, 0.16, 10], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.15 } };
  },

  /* Orientasi anggota baru Racana: papan aturan dan kontak aman di depan tenda, fajar */
  "orientasi-racana-aman-tanpa-perpeloncoan"() {
    const ctx = createCtx(133);
    ctx.heightAt = terrainHeight(12.1, 26, 6);
    makeSky(ctx, { top: "#4a6fae", mid: "#f7c28f", bot: "#ffe3b8", sunDir: [-0.5, 0.12, -0.8], sunCol: "#ffc27a", sunPow: 1.0 });
    setupLight(ctx, { fog: "#efc9a0", fogDensity: 0.014, hemi: ["#9db6e0", "#6d7e44", 0.65], sun: ["#ffc88a", 3.0, [-20, 10, -14]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#5b8340").lerp(col("#7a9a48"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9000, radius: 26, exclude: (x, z) => Math.abs(x) < 2.8 && z > -3 && z < -0.5, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 280, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 400, minR: 24, maxR: 78, exclude: (x, z) => z > 8 });
    const nb = makeNoticeBoard(["ATURAN", "JADWAL", "KONTAK", "LAPOR", "ETIKA", "P3K"]); nb.position.set(0, ctx.heightAt(0, -2), -2); nb.scale.setScalar(1.1); ctx.scene.add(nb);
    makeTent(ctx, { x: -8, z: -7, rotY: 0.3, color: "#2f7fb5", dome: true, w: 3.4, l: 3.6, h: 2.0 });
    makeTent(ctx, { x: 8.5, z: -8, rotY: -0.4, color: "#d9772a", dome: true, glow: true, doorColor: "#ffbf6a", w: 3.4, l: 3.6, h: 2.0 });
    [["#3b6d8f", 4.4, 1.0, -0.4], ["#8f3b4a", -4.4, 1.2, 0.5]].forEach(([c, x, z, r]) => { const b = makeBackpack(c); b.position.set(x, ctx.heightAt(x, z), z); b.rotation.y = r; ctx.scene.add(b); });
    makeLanternPost(ctx, { x: -5.4, z: -1.2, height: 3.1, power: 18, scale: 1.1 });
    makeFlagPole(ctx, { x: 5.8, z: -3.2, height: 6, flagW: 1.8 });
    const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 600);
    cam.position.set(0, 2.9, 10); cam.lookAt(0, 2.4, -2);
    return { ctx, cam, o: { exposure: 1.03, bloom: [0.45, 0.8, 0.85], tilt: [0.5, 0.17, 10], highTint: "#ffd09a", shadowTint: "#2c4a78", vignette: 0.52 } };
  },

  /* Temu pembina: tiga lapak pasar belajar di bawah umbul-umbul */
  "temu-pembina-pasar-belajar"() {
    const ctx = createCtx(135);
    ctx.heightAt = terrainHeight(13.3, 34, 3);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [0.4, 0.45, -0.5], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.011, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.5, [20, 24, 14]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 9000, radius: 26, exclude: (x, z) => Math.abs(z + 1) < 2.4 && Math.abs(x) < 9, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 300, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 26, maxR: 80, exclude: (x, z) => z > 6 });
    [["#d9772a", "PRAKTIK", -5.2], ["#2f7fb5", "DISKUSI", 0], ["#3f9a5e", "JEJARING", 5.2]].forEach(([c, t, x], i) => { const s = makeStall(c, t, 180 + i); s.position.set(x, ctx.heightAt(x, -1), -1); ctx.scene.add(s); });
    [[-8, -3.2], [8, -3.2]].forEach(([x, z]) => makeFlagPole(ctx, { x, z, height: 4.8, flag: false }));
    makeBunting(ctx, { a: [-8, 4.7, -3.2], b: [8, 4.7, -3.2], n: 16, sag: 0.8 });
    const cam = new THREE.PerspectiveCamera(41, W / H, 0.1, 600);
    cam.position.set(0, 2.5, 11.5); cam.lookAt(0, 1.9, -1);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.52, 0.16, 10], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.12 } };
  },

  /* Saka POM: meja kemasan jajanan, kaca pembesar, papan Cek KLIK, dan engklek */
  "saka-pom-cek-klik-jajanan"() {
    const ctx = createCtx(137);
    ctx.heightAt = terrainHeight(14.4, 30, 3);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [-0.5, 0.45, -0.5], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.011, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.6, [-18, 22, 12]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const dirt = Math.abs(x + 5.2) < 1.6 && z > -2 && z < 4.4, n = fbm(x * 0.1, z * 0.1, 4); c.set(dirt ? "#b39772" : "#68964a").lerp(col(dirt ? "#c8ad86" : "#8bb251"), n).multiplyScalar(0.9 + fbm(x * 0.8, z * 0.8, 2) * 0.2); } });
    scatterGrass(ctx, { count: 9000, radius: 24, exclude: (x, z) => Math.abs(x + 5.2) < 1.8 && z > -2.4 && z < 4.8, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 260, radius: 20, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 24, maxR: 78, exclude: (x, z) => z > 6 });
    const tbl = makeCampTable(5.0, 2.4, 1.15); tbl.position.set(0.4, ctx.heightAt(0.4, -0.5), -0.5); ctx.scene.add(tbl);
    [["KERIPIK", "#e8a23a"], ["WAFER", "#d9402f"], ["MINUM", "#3a8fd4"], ["COKELAT", "#7a4a2a"], ["PERMEN", "#9a5ad0"]].forEach(([t, c], i) => { const p = makeSnackPack(t, c), x = -1.7 + i * 0.85; p.position.set(x + 0.4, ctx.heightAt(0.4, -0.5) + 1.15 + 0.36, -0.7 + (i % 2) * 0.3); p.rotation.y = 0.12 * (i - 2); ctx.scene.add(p); });
    const mg = makeMagnifier(); mg.scale.setScalar(1.3); mg.position.set(2.2, ctx.heightAt(2.2, 0.1) + 1.15 + 0.62, 0.1); mg.rotation.set(-0.35, -0.3, 0); ctx.scene.add(mg);
    [[-3.8, "K", "Kemasan"], [-1.3, "L", "Label"], [1.3, "I", "Izin edar"], [3.8, "K", "Kedaluwarsa"]].forEach(([x, t, s], i) => {
      const sb = makeSignBoard({ title: t, sub: s, dir: 1, w: 2.1, h: 1.1, base: ["#f2b632", "#7fc4e8", "#f08a8a", "#9ad07a"][i], seed: 190 + i }), hold = new THREE.Group();
      [-0.8, 0.8].forEach((s2) => { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.0, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); st.position.set(s2, 1.0, 0); hold.add(st); });
      sb.position.set(0, 2.1, 0.08); hold.add(sb); hold.position.set(x + 0.4, ctx.heightAt(x, -4.2), -4.2); shadowAll(hold); ctx.scene.add(hold);
    });
    makeHopscotch(ctx, { x: -5.2, z: 1.0 });
    const cam = new THREE.PerspectiveCamera(36, W / H, 0.1, 600);
    cam.position.set(0.6, 2.8, 9.4); cam.lookAt(0.2, 1.4, -1.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.55, 0.18, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.12 } };
  },

  /* Jelajah sejarah: candi batu berpagar tali dan papan cagar budaya, pagi berkabut */
  "jelajah-sejarah-cagar-budaya-pramuka"() {
    const ctx = createCtx(139);
    ctx.heightAt = terrainHeight(15.5, 30, 3);
    makeSky(ctx, { top: "#6a9bd4", mid: "#f6e7c8", bot: "#fff4de", sunDir: [-0.4, 0.3, -0.7], sunCol: "#ffe8c0", sunPow: 0.8 });
    setupLight(ctx, { fog: "#e8e4d2", fogDensity: 0.016, hemi: ["#b0c8e8", "#6d8044", 0.8], sun: ["#ffe6bc", 3.2, [-18, 16, 10]], shadowSize: 34 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5), near = Math.hypot(x, z + 8) < 6.5; c.set(near ? "#8a8470" : "#5b8340").lerp(col(near ? "#a39c86" : "#7a9a48"), n).multiplyScalar(0.86 + fbm(x * 0.7, z * 0.7, 9) * 0.28); } });
    scatterGrass(ctx, { count: 9000, radius: 26, exclude: (x, z) => Math.hypot(x, z + 8) < 6.8, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 200, radius: 22, exclude: (x, z) => Math.hypot(x, z + 8) < 6.8, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 440, minR: 12, maxR: 76, exclude: (x, z) => Math.hypot(x, z + 8) < 11 || z > 6 });
    const py = makeStonePyramid(); py.position.set(0, ctx.heightAt(0, -8) - 0.05, -8); ctx.scene.add(py);
    makeRopeBarrier(ctx, { x0: -5.5, x1: 5.5, z: -2.6, n: 6 });
    const sb = makeSignBoard({ title: "CAGAR BUDAYA", sub: "dilindungi undang-undang", dir: 1, w: 3.6, h: 1.05, base: "#c79a62", seed: 200 }), hold = new THREE.Group();
    [-1.4, 1.4].forEach((s) => { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.8, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); st.position.set(s, 0.9, 0); hold.add(st); });
    sb.position.set(0, 1.75, 0.1); hold.add(sb); hold.position.set(3.4, ctx.heightAt(3.4, -1.0), -1.0); hold.rotation.y = -0.25; shadowAll(hold); ctx.scene.add(hold);
    [["#3b6d8f", -6.0, -0.8, 0.4]].forEach(([c, x, z, r]) => { const b = makeBackpack(c); b.position.set(x, ctx.heightAt(x, z), z); b.rotation.y = r; ctx.scene.add(b); });
    const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 600);
    cam.position.set(0, 2.6, 10); cam.lookAt(0, 3.0, -8);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.35, 0.75, 0.9], tilt: [0.52, 0.17, 10], highTint: "#ffe6bc", shadowTint: "#2c4a78", vignette: 0.5 } };
  },

  /* Safe From Harm: kotak lapor, papan aman, dan lingkar lentera di perkemahan */
  "safe-from-harm-lingkungan-aman"() {
    const ctx = createCtx(141);
    ctx.heightAt = terrainHeight(16.6, 28, 4);
    makeSky(ctx, { top: "#35568f", mid: "#f1a46a", bot: "#fcd9a2", sunDir: [0.5, 0.12, -0.8], sunCol: "#ffb36b", sunPow: 1.1 });
    setupLight(ctx, { fog: "#efba8a", fogDensity: 0.015, hemi: ["#8fa8d6", "#6d7e44", 0.55], sun: ["#ffb674", 3.0, [20, 11, -14]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#587f3e").lerp(col("#7c9a47"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9000, radius: 26, exclude: (x, z) => Math.hypot(x - 2.4, z - 1.5) < 1.3, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 260, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 400, minR: 22, maxR: 76, exclude: (x, z) => z > 8 });
    const cb = makeComplaintBox(); cb.position.set(2.4, ctx.heightAt(2.4, 1.5), 1.5); cb.rotation.y = -0.25; cb.scale.setScalar(1.25); ctx.scene.add(cb);
    const sb = makeSignBoard({ title: "AMAN", sub: "untuk semua anggota", dir: 1, w: 3.2, h: 1.0, base: "#6fae62", seed: 220 }), hold = new THREE.Group();
    [-1.2, 1.2].forEach((s) => { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.9, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); st.position.set(s, 0.95, 0); hold.add(st); });
    sb.position.set(0, 1.85, 0.1); hold.add(sb); hold.position.set(-2.6, ctx.heightAt(-2.6, 0.5), 0.5); hold.rotation.y = 0.25; shadowAll(hold); ctx.scene.add(hold);
    [[-8, -6, "#2f7fb5", 0.3], [-3.6, -9, "#d9772a", -0.15], [3.8, -9, "#3f9a5e", 0.2], [8.6, -6, "#c8453b", -0.4]].forEach(([x, z, c, r], i) => makeTent(ctx, { x, z, rotY: r, color: c, dome: true, glow: i % 2 === 0, doorColor: "#ffbf6a", w: 3.2, l: 3.4, h: 1.9 }));
    [[-6.5, -3], [-3, -4.5], [3.2, -4.5], [6.5, -3]].forEach(([x, z]) => makeLanternPost(ctx, { x, z, height: 2.6, power: 14, scale: 1.0 }));
    const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 600);
    cam.position.set(0.4, 2.8, 9.5); cam.lookAt(0.2, 2.0, -1.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.6, 0.85, 0.82], tilt: [0.52, 0.16, 10], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.55 } };
  },

  /* Pramuka Peduli: dapur umum di bawah terpal dengan kotak bantuan */
  "pramuka-peduli-dapur-umum-bantuan"() {
    const ctx = createCtx(143);
    ctx.heightAt = terrainHeight(17.7, 28, 3);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [-0.4, 0.45, -0.5], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.011, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.4, [-18, 22, 12]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const dirt = Math.abs(x) < 6 && z > -5 && z < 3, n = fbm(x * 0.1, z * 0.1, 4); c.set(dirt ? "#a58e6b" : "#68964a").lerp(col(dirt ? "#bda383" : "#8bb251"), n).multiplyScalar(0.9 + fbm(x * 0.8, z * 0.8, 2) * 0.2); } });
    scatterGrass(ctx, { count: 9000, radius: 26, exclude: (x, z) => Math.abs(x) < 6.2 && z > -5.2 && z < 3.2, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 200, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 24, maxR: 80, exclude: (x, z) => z > 8 });
    makeTarp(ctx, { x: 0, z: -2, w: 7.5, d: 4.4, h: 2.9, color: "#2f6fa8" });
    const st = makeStove(); st.position.set(-1.2, ctx.heightAt(-1.2, -1.6), -1.6); ctx.scene.add(st);
    const pot = makePot(); pot.position.set(-1.2, ctx.heightAt(-1.2, -1.6) + 0.6, -1.6); ctx.scene.add(pot);
    [["BERAS", "#c9a36a", 1.4, -2.2, 0, 0], ["AIR", "#6aa6c9", 2.6, -2.0, 0.1, 0], ["P3K", "#e0e0d8", 2.0, -2.0, 0.78, 0.2], ["SELIMUT", "#c98f6a", 3.2, -1.2, 0, -0.2], ["BERAS", "#c9a36a", 1.4, -2.2, 0.76, 0.1]].forEach(([l, c, x, z, y, r]) => { const b = makeSupplyBox(l, c); b.position.set(x, ctx.heightAt(x, z) + 0.38 + y, z); b.rotation.y = r; ctx.scene.add(b); });
    makeFlagPole(ctx, { x: 6.2, z: -1.5, height: 6.2, flagW: 2.0 });
    const sb = makeSignBoard({ title: "PEDULI", sub: "dapur umum bantuan", dir: 1, w: 3.2, h: 1.0, base: "#e0b04a", seed: 230 }), hold = new THREE.Group();
    [-1.5, 1.5].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.8, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 0.9, 0); hold.add(p); });
    sb.position.set(0, 1.75, 0.1); hold.add(sb); hold.position.set(-3.8, ctx.heightAt(-3.8, -5.6), -5.6); hold.rotation.y = 0.15; shadowAll(hold); ctx.scene.add(hold);
    const cam = new THREE.PerspectiveCamera(36, W / H, 0.1, 600);
    cam.position.set(0.6, 2.7, 9.8); cam.lookAt(0.2, 1.5, -1.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.3, 0.7, 0.92], tilt: [0.55, 0.17, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.1 } };
  },

  /* Gugus depan ramah lingkungan: tiga tong pilah, penampung air hujan, panel surya, dan kebun bibit */
  "gudep-ramah-lingkungan-enam-perilaku"() {
    const ctx = createCtx(145);
    ctx.heightAt = terrainHeight(18.8, 28, 3);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [0.4, 0.5, -0.5], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.01, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.6, [18, 24, 12]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 9500, radius: 26, exclude: (x, z) => Math.abs(x) < 7 && z > -2 && z < 4, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 300, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 26, maxR: 80, exclude: (x, z) => z > 6 });
    [["#4f9a3c", "ORGANIK", -2.4], ["#e3b02e", "ANORGANIK", -0.9], ["#d9402f", "B3", 0.6]].forEach(([c, l, x]) => { const b = makeBin(c, l); b.position.set(x, ctx.heightAt(x, 1.2), 1.2); b.scale.setScalar(1.3); ctx.scene.add(b); });
    const rb = makeRainBarrel(); rb.position.set(3.2, ctx.heightAt(3.2, 0.6), 0.6); rb.scale.setScalar(1.2); ctx.scene.add(rb);
    const sp = makeSolarPanel(); sp.position.set(5.0, ctx.heightAt(5.0, -1.4), -1.4); ctx.scene.add(sp);
    const cb = makeCompostBin(); cb.position.set(-5.4, ctx.heightAt(-5.4, 0.4), 0.4); cb.rotation.y = 0.4; ctx.scene.add(cb);
    const bd = makeRaisedBed(2.9, 1.3, "#4f9a3c", "#d9402f"); bd.position.set(-1.6, ctx.heightAt(-1.6, -2.6), -2.6); ctx.scene.add(bd);
    const bd2 = makeRaisedBed(2.9, 1.3, "#5aa043", null); bd2.position.set(1.6, ctx.heightAt(1.6, -2.6), -2.6); ctx.scene.add(bd2);
    const sb = makeSignBoard({ title: "GUDEP HIJAU", sub: "6 perilaku peduli lingkungan", dir: 1, w: 4.0, h: 1.0, base: "#6fae62", seed: 240 }), hold = new THREE.Group();
    [-1.6, 1.6].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.0, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 1.0, 0); hold.add(p); });
    sb.position.set(0, 2.0, 0.1); hold.add(sb); hold.position.set(0.2, ctx.heightAt(0.2, -5.4), -5.4); shadowAll(hold); ctx.scene.add(hold);
    const cam = new THREE.PerspectiveCamera(36, W / H, 0.1, 600);
    cam.position.set(0.4, 3.2, 10.4); cam.lookAt(0.2, 1.6, -1.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.55, 0.16, 10], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.12 } };
  },

  /* Gerakan Pramuka anti tembakau: gerbang bertanda dilarang merokok di pintu perkemahan */
  "pramuka-bebas-asap-rokok"() {
    const ctx = createCtx(147);
    ctx.heightAt = terrainHeight(19.9, 28, 3);
    makeSky(ctx, { top: "#4b7cc4", mid: "#ffd199", bot: "#ffe9c4", sunDir: [-0.5, 0.25, -0.85], sunCol: "#ffd9a0", sunPow: 1.0 });
    setupLight(ctx, { fog: "#f6dcb4", fogDensity: 0.012, hemi: ["#a8c4ec", "#7a9446", 0.8], sun: ["#ffd9a4", 3.4, [-18, 14, -10]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#64924a").lerp(col("#86ad50"), n).multiplyScalar(0.86 + fbm(x * 0.7, z * 0.7, 9) * 0.26); } });
    scatterGrass(ctx, { count: 9000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 320, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 380, minR: 24, maxR: 78, exclude: (x, z) => z > 8 });
    const ns = makeNoSmokingSign(); ns.position.set(0, ctx.heightAt(0, 0), 0); ctx.scene.add(ns);
    [[-8, -7, "#2f7fb5", 0.3], [-3.4, -10, "#d9772a", -0.1], [3.8, -10, "#3f9a5e", 0.15], [8.4, -7, "#c8453b", -0.35]].forEach(([x, z, c, r]) => makeTent(ctx, { x, z, rotY: r, color: c, w: 2.9, l: 3.3, h: 1.9 }));
    makeFlagPole(ctx, { x: 6.2, z: -3.5, height: 6.5, flagW: 2.0 });
    const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 600);
    cam.position.set(0, 2.5, 9.5); cam.lookAt(0, 2.3, -3);
    return { ctx, cam, o: { exposure: 1.04, bloom: [0.4, 0.8, 0.88], tilt: [0.5, 0.16, 10], highTint: "#ffe3b0", shadowTint: "#2c4a78", vignette: 0.5, sat: 1.1 } };
  },

  /* Geladian pimpinan satuan Penegak: papan rencana dan empat panji sangga */
  "dianpinsat-geladian-pimpinan-satuan-penegak"() {
    const ctx = createCtx(149);
    ctx.heightAt = terrainHeight(21.1, 28, 4);
    makeSky(ctx, { top: "#4a6fae", mid: "#f7c28f", bot: "#ffe3b8", sunDir: [-0.5, 0.15, -0.8], sunCol: "#ffc27a", sunPow: 1.0 });
    setupLight(ctx, { fog: "#efc9a0", fogDensity: 0.014, hemi: ["#9db6e0", "#6d7e44", 0.65], sun: ["#ffc88a", 3.0, [-20, 10, -14]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#5b8340").lerp(col("#7a9a48"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9000, radius: 26, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 280, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 400, minR: 24, maxR: 78, exclude: (x, z) => z > 8 });
    const cbd = makeChalkboard(); cbd.position.set(0, ctx.heightAt(0, -3), -3); ctx.scene.add(cbd);
    [["#e84a3a", -6.2, -1.5], ["#f2b632", -4.4, 0.5], ["#3a8fd4", 4.4, 0.5], ["#4aa34a", 6.2, -1.5]].forEach(([c, x, z]) => { const p = makePennantStaff(c); p.position.set(x, ctx.heightAt(x, z), z); ctx.scene.add(p); });
    [["#3b6d8f", -2.8, 2.2, 0.4], ["#8f3b4a", 3.0, 2.4, -0.3]].forEach(([c, x, z, r]) => { const b = makeBackpack(c); b.position.set(x, ctx.heightAt(x, z), z); b.rotation.y = r; b.scale.setScalar(0.9); ctx.scene.add(b); });
    makeTent(ctx, { x: -9, z: -8, rotY: 0.3, color: "#2f7fb5", w: 2.9, l: 3.3, h: 1.9 });
    makeTent(ctx, { x: 9, z: -8, rotY: -0.4, color: "#d9772a", glow: true, doorColor: "#ffbf6a", w: 2.9, l: 3.3, h: 1.9 });
    makeLanternPost(ctx, { x: -3.8, z: -1.2, height: 3.1, power: 16, scale: 1.1 });
    const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 600);
    cam.position.set(0, 2.9, 11); cam.lookAt(0, 2.3, -2);
    return { ctx, cam, o: { exposure: 1.03, bloom: [0.45, 0.8, 0.85], tilt: [0.5, 0.17, 10], highTint: "#ffd09a", shadowTint: "#2c4a78", vignette: 0.52 } };
  },

  /* Manajemen risiko: papan daftar risiko dengan matriks kecenderungan dan konsekuensi */
  "manajemen-risiko-daftar-risiko-kwartir"() {
    const ctx = createCtx(151);
    ctx.heightAt = terrainHeight(22.2, 28, 3);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [-0.4, 0.45, -0.5], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.011, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.5, [-18, 22, 12]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 9000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 260, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 26, maxR: 80, exclude: (x, z) => z > 6 });
    const rb = makeRiskBoard(); rb.position.set(0, ctx.heightAt(0, -2), -2); ctx.scene.add(rb);
    [[-3.8, 2.0], [3.8, 2.4]].forEach(([x, z], i) => { const h = makeHardHat(); h.position.set(x, ctx.heightAt(x, z), z); h.scale.setScalar(1.3); h.rotation.y = i; ctx.scene.add(h); });
    const kit = makeFirstAidBox(); kit.position.set(-5.4, ctx.heightAt(-5.4, 0.6), 0.6); kit.scale.setScalar(1.3); kit.rotation.y = 0.4; ctx.scene.add(kit);
    makeTent(ctx, { x: -9, z: -7, rotY: 0.3, color: "#2f7fb5", w: 2.9, l: 3.3, h: 1.9 });
    makeTent(ctx, { x: 9, z: -7, rotY: -0.4, color: "#d9772a", w: 2.9, l: 3.3, h: 1.9 });
    const cam = new THREE.PerspectiveCamera(36, W / H, 0.1, 600);
    cam.position.set(0, 2.9, 9.4); cam.lookAt(0, 2.3, -2);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.55, 0.17, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.1 } };
  },

  /* Humas: meja siaran dengan kamera, mikrofon, dan koran di depan umbul-umbul */
  "humas-kehumasan-gerakan-pramuka"() {
    const ctx = createCtx(153);
    ctx.heightAt = terrainHeight(23.3, 30, 3);
    makeSky(ctx, { top: "#35568f", mid: "#f1a46a", bot: "#fcd9a2", sunDir: [0.5, 0.12, -0.8], sunCol: "#ffb36b", sunPow: 1.1 });
    setupLight(ctx, { fog: "#efba8a", fogDensity: 0.015, hemi: ["#8fa8d6", "#6d7e44", 0.55], sun: ["#ffb674", 3.0, [20, 11, -14]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#587f3e").lerp(col("#7c9a47"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9000, radius: 26, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 260, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 400, minR: 22, maxR: 76, exclude: (x, z) => z > 8 });
    const tb = makeCampTable(5.0, 2.2, 1.15); tb.position.set(0, ctx.heightAt(0, -1), -1); ctx.scene.add(tb);
    const cm = makeCamera(); cm.scale.setScalar(0.42); cm.position.set(-1.4, ctx.heightAt(0, -1) + 1.15 + 0.5, -1); cm.rotation.y = 0.5; ctx.scene.add(cm);
    const mk = makeMicStand(); mk.position.set(0.3, ctx.heightAt(0, -1) + 1.15, -0.9); ctx.scene.add(mk);
    const np = makeNewspaper(); np.position.set(1.6, ctx.heightAt(0, -1) + 1.15, -0.7); np.rotation.y = -0.3; ctx.scene.add(np);
    const nb = makeNotebook(); nb.scale.setScalar(0.5); nb.position.set(2.2, ctx.heightAt(0, -1) + 1.15, -1.2); ctx.scene.add(nb);
    [[-6.5, -2], [6.5, -2]].forEach(([x, z]) => makeFlagPole(ctx, { x, z, height: 4.8, flag: false }));
    makeBunting(ctx, { a: [-6.5, 4.7, -2], b: [6.5, 4.7, -2], n: 14, sag: 0.8 });
    const sb = makeSignBoard({ title: "HUMAS", sub: "komunikasi dua arah", dir: 1, w: 3.4, h: 1.0, base: "#e0b04a", seed: 260 }), hold = new THREE.Group();
    [-1.3, 1.3].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.0, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 1.0, 0); hold.add(p); });
    sb.position.set(0, 2.0, 0.1); hold.add(sb); hold.position.set(0, ctx.heightAt(0, -4.2), -4.2); shadowAll(hold); ctx.scene.add(hold);
    makeLanternPost(ctx, { x: 4.6, z: 1.2, height: 3.0, power: 16, scale: 1.1 });
    const cam = new THREE.PerspectiveCamera(36, W / H, 0.1, 600);
    cam.position.set(0.2, 2.5, 9.0); cam.lookAt(0.2, 1.7, -1.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.55, 0.8, 0.82], tilt: [0.52, 0.16, 10], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.55 } };
  },

  /* Gugus depan di kampus: aula berkubah, bangku, tenda Racana, dan papan gudep */
  "gudep-kampus-perguruan-tinggi"() {
    const ctx = createCtx(155);
    ctx.heightAt = terrainHeight(24.4, 28, 3);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [0.5, 0.45, -0.4], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.01, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.6, [20, 24, 12]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 7000, radius: 24, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 240, radius: 20, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 30, maxR: 84, exclude: (x, z) => z > 6 });
    makeDomeHall(ctx, { x: 0, z: -15 });
    [[-4.2, -1.5, 0.15], [-1.4, -1.0, 0.05], [1.4, -1.0, -0.05], [4.2, -1.5, -0.15]].forEach(([x, z, r]) => { const b = makeBench(); b.position.set(x, ctx.heightAt(x, z), z); b.rotation.y = r + Math.PI; ctx.scene.add(b); });
    makeTent(ctx, { x: -8.5, z: -5.5, rotY: 0.3, color: "#2f7fb5", dome: true, w: 3.4, l: 3.6, h: 2.0 });
    makeTent(ctx, { x: 8.5, z: -5.5, rotY: -0.4, color: "#d9772a", dome: true, w: 3.4, l: 3.6, h: 2.0 });
    makeFlagPole(ctx, { x: 6.0, z: -3.0, height: 6.5, flagW: 2.0 });
    const sb = makeSignBoard({ title: "GUDEP KAMPUS", sub: "Racana dan Mabigus", dir: 1, w: 3.8, h: 1.0, base: "#c79a62", seed: 270 }), hold = new THREE.Group();
    [-1.4, 1.4].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.9, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 0.95, 0); hold.add(p); });
    sb.position.set(0, 1.9, 0.1); hold.add(sb); hold.position.set(3.2, ctx.heightAt(3.2, -3.6), -3.6); hold.rotation.y = -0.1; shadowAll(hold); ctx.scene.add(hold);
    const cam = new THREE.PerspectiveCamera(36, W / H, 0.1, 600);
    cam.position.set(0.4, 3.0, 11.0); cam.lookAt(0.2, 2.2, -4);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.52, 0.15, 10], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.12 } };
  },

  /* Peta perjalanan Penegak dan Pandega: tangga lima tingkat menuju lencana Garuda */
  "peta-perjalanan-penegak-pandega"() {
    const ctx = createCtx(157);
    ctx.heightAt = terrainHeight(25.5, 22, 7);
    makeSky(ctx, { top: "#4b7cc4", mid: "#ffd199", bot: "#ffe9c4", sunDir: [-0.5, 0.2, -0.85], sunCol: "#ffd9a0", sunPow: 1.0 });
    setupLight(ctx, { fog: "#f6dcb4", fogDensity: 0.012, hemi: ["#a8c4ec", "#7a9446", 0.8], sun: ["#ffd9a4", 3.4, [-18, 14, -10]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#64924a").lerp(col("#86ad50"), n).multiplyScalar(0.86 + fbm(x * 0.7, z * 0.7, 9) * 0.26); } });
    scatterGrass(ctx, { count: 9000, radius: 26, exclude: (x, z) => Math.abs(x) < 2.2 && z > -9 && z < 6, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 300, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 380, minR: 24, maxR: 78, exclude: (x, z) => z > 10 });
    const stone = new THREE.MeshStandardMaterial({ map: stoneTexture(11), roughness: 0.95 });
    const labels = ["TAMU", "CALON", "BANTARA", "LAKSANA", "GARUDA"], base0 = ctx.heightAt(0, 4), dz = 2.8;
    labels.forEach((t, i) => {
      const hh = 0.45 * (i + 1) + 0.1, z = 4 - i * dz, step = new THREE.Mesh(new THREE.BoxGeometry(4.2, hh, dz), stone); step.position.set(0, base0 + hh / 2 - 0.05, z); shadowAll(step); ctx.scene.add(step);
      const side = i % 2 ? 1 : -1, sx = side * 3.1, holder = new THREE.Group(), stake = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.0 + hh, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); stake.position.y = (1.0 + hh) / 2; holder.add(stake);
      const sb = makeSignBoard({ title: t, dir: side > 0 ? -1 : 1, w: 1.8, h: 0.62, base: i === 4 ? "#e3b341" : "#c79a62", seed: 280 + i }); sb.position.y = 1.1 + hh; holder.add(sb);
      holder.position.set(sx, base0 - 0.05, z); shadowAll(holder); ctx.scene.add(holder);
    });
    const gz = 4 - 4 * dz - 0.4, top = base0 + 0.45 * 5 + 0.1;
    const gb = makeGarudaBadge(); gb.scale.setScalar(1.3); gb.position.set(0, top + 2.5, gz); ctx.scene.add(gb);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 2.2, 10), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); pole.position.set(0, top + 1.1, gz - 0.15); shadowAll(pole); ctx.scene.add(pole);
    const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 600);
    cam.position.set(0, 3.8, 12.5); cam.lookAt(0, 3.4, -6);
    return { ctx, cam, o: { exposure: 1.04, bloom: [0.4, 0.8, 0.88], tilt: [0.5, 0.16, 10], highTint: "#ffe3b0", shadowTint: "#2c4a78", vignette: 0.5, sat: 1.1 } };
  },

  /* Pelatihan dasar kewirausahaan: lapak hasta karya, tanaman pot, toples, dan tumpukan koin */
  "pelatihan-dasar-kewirausahaan-pramuka"() {
    const ctx = createCtx(159);
    ctx.heightAt = terrainHeight(26.6, 30, 3);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [0.4, 0.45, -0.5], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.011, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.5, [20, 24, 14]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 9000, radius: 26, exclude: (x, z) => Math.abs(z + 1) < 2.2 && Math.abs(x) < 7, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 300, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 26, maxR: 80, exclude: (x, z) => z > 6 });
    [["#d9772a", "KARYA", -3.6], ["#3f9a5e", "KEBUN", 3.6]].forEach(([c, t, x], i) => {
      const s = makeStall(c, t, 290 + i); s.position.set(x, ctx.heightAt(x, -1), -1); ctx.scene.add(s);
      for (let k = 0; k < 4; k++) { const it = i === 0 ? makeJar(["#e8a23a", "#d9402f", "#7fc4e8", "#9ad07a"][k]) : makePotPlant(); const px = x - 1.2 + k * 0.8, y = ctx.heightAt(x, -1) + 1.1 + 0.07; it.position.set(px, y, -1.1 + (k % 2) * 0.3); ctx.scene.add(it); }
    });
    [[-0.4, 0], [0.0, 0.2], [0.35, 0]].forEach(([x, z], i) => { const c = makeCoinStack(3 + i * 2); c.scale.setScalar(1.8); c.position.set(x, ctx.heightAt(x, 2.2), 2.2 + z); ctx.scene.add(c); });
    [[-6.5, -3.2], [6.5, -3.2]].forEach(([x, z]) => makeFlagPole(ctx, { x, z, height: 4.8, flag: false }));
    makeBunting(ctx, { a: [-6.5, 4.7, -3.2], b: [6.5, 4.7, -3.2], n: 14, sag: 0.8 });
    const cam = new THREE.PerspectiveCamera(38, W / H, 0.1, 600);
    cam.position.set(0, 2.4, 9.6); cam.lookAt(0, 1.7, -1);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.52, 0.16, 10], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.12 } };
  },
  /* Raimuna: perkemahan besar Penegak dan Pandega dengan api unggun dan papan Raimuna */
  "raimuna-pertemuan-penegak-pandega"() {
    const ctx = createCtx(161);
    ctx.heightAt = terrainHeight(27.7, 30, 4);
    makeSky(ctx, { top: "#2a3f7a", mid: "#f08a55", bot: "#fcc88a", sunDir: [-0.55, 0.06, -0.8], sunCol: "#ff9d5a", sunPow: 1.3 });
    setupLight(ctx, { fog: "#e8a577", fogDensity: 0.016, hemi: ["#7e93c8", "#5f7440", 0.5], sun: ["#ff9f5e", 2.8, [-22, 8, -14]], shadowSize: 34 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#556f38").lerp(col("#76944a"), n).multiplyScalar(0.8 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 8000, radius: 26, colors: ["#5e8636", "#78a043", "#4f7a30", "#96ad4e"] });
    scatterForest(ctx, { count: 420, minR: 28, maxR: 82, exclude: (x, z) => z > 8 });
    const cols = ["#2f7fb5", "#d9772a", "#3f9a5e", "#c8423a", "#e0b04a", "#7a5aa8"];
    [[-8.5, -4.5], [-4.6, -6.2], [0, -7.2], [4.6, -6.2], [8.5, -4.5], [-6.5, -10], [-2.2, -11.5], [2.6, -11.5], [6.8, -10]].forEach(([x, z], i) => makeTent(ctx, { x, z, rotY: (i % 3 - 1) * 0.3, color: cols[i % 6], w: 2.9, l: 3.3, h: 1.9, dome: i % 2 === 0, glow: i % 3 === 0, doorColor: "#ffbf6a" }));
    makeCampfire(ctx, { x: 0, z: 0, scale: 1.3, light: 110 });
    [[-3.4, 0.4, 1.35], [3.4, 0.4, -1.35]].forEach(([x, z, r]) => { const b = makeBench(); b.position.set(x, ctx.heightAt(x, z), z); b.rotation.y = r; ctx.scene.add(b); });
    [[-6.2, -3.0], [6.2, -3.0]].forEach(([x, z]) => makeFlagPole(ctx, { x, z, height: 5.4, flagW: 1.9 }));
    makeBunting(ctx, { a: [-6.2, 5.2, -3.0], b: [6.2, 5.2, -3.0], n: 16, sag: 1.0 });
    const sb = makeSignBoard({ title: "RAIMUNA", sub: "Penegak dan Pandega", dir: 1, w: 3.6, h: 1.0, base: "#c79a62", seed: 300 }), hold = new THREE.Group();
    [-1.3, 1.3].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.9, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 0.95, 0); hold.add(p); });
    sb.position.set(0, 1.9, 0.1); hold.add(sb); hold.position.set(-3.9, ctx.heightAt(-3.9, 3), 3); hold.rotation.y = 0.25; shadowAll(hold); ctx.scene.add(hold);
    makeLanternPost(ctx, { x: 4.8, z: 2.2, height: 3.1, power: 18, scale: 1.1 });
    const cam = new THREE.PerspectiveCamera(42, W / H, 0.1, 600);
    cam.position.set(0, 2.6, 11.5); cam.lookAt(0, 1.7, -3);
    return { ctx, cam, o: { exposure: 1.05, bloom: [0.6, 0.85, 0.8], tilt: [0.52, 0.16, 11], highTint: "#ffb878", shadowTint: "#26386a", vignette: 0.58 } };
  },

  /* Perkemahan Wirakarya: kerja bakti dengan gerobak, sekop, tumpukan batu bata, dan bedeng sayur */
  "perkemahan-wirakarya-karya-bakti"() {
    const ctx = createCtx(163);
    ctx.heightAt = terrainHeight(28.8, 28, 3);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [0.45, 0.4, -0.5], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.011, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.5, [18, 22, 12]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 8000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 240, radius: 20, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 26, maxR: 80, exclude: (x, z) => z > 6 });
    [[-3.8, -2.2, "#4f9a3c", "#d6332c"], [0, -3.2, "#5aa63e", "#e6c93a"], [3.8, -2.2, "#4f9a3c", "#d6332c"]].forEach(([x, z, p, f]) => { const b = makeRaisedBed(3.0, 1.3, p, f); b.position.set(x, ctx.heightAt(x, z), z); ctx.scene.add(b); });
    const w1 = makeWheelbarrow(); w1.position.set(-1.8, ctx.heightAt(-1.8, 2.4), 2.4); w1.rotation.y = -0.5; ctx.scene.add(w1);
    [[-0.4, 3.0, 0.3], [0.2, 3.2, -0.2]].forEach(([x, z, r]) => { const s = makeShovel(); s.position.set(x, ctx.heightAt(x, z), z); s.rotation.z = 1.2; s.rotation.y = r; s.position.y += 0.1; ctx.scene.add(s); });
    const br = makeBrickStack(); br.position.set(2.6, ctx.heightAt(2.6, 2.4), 2.4); br.rotation.y = 0.3; ctx.scene.add(br);
    const bk = makeBucket("#c8281f", "#c9b27a"); bk.position.set(1.0, ctx.heightAt(1.0, 3.6), 3.6); ctx.scene.add(bk);
    makeTent(ctx, { x: -9.5, z: -7, rotY: 0.3, color: "#2f7fb5", w: 2.9, l: 3.3, h: 1.9 });
    makeTent(ctx, { x: 9.5, z: -7, rotY: -0.4, color: "#d9772a", w: 2.9, l: 3.3, h: 1.9 });
    const sb = makeSignBoard({ title: "WIRAKARYA", sub: "75% karya bakti", dir: 1, w: 3.2, h: 0.95, base: "#c79a62", seed: 310 }), hold = new THREE.Group();
    [-1.3, 1.3].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.9, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 0.95, 0); hold.add(p); });
    sb.position.set(0, 1.9, 0.1); hold.add(sb); hold.position.set(4.3, ctx.heightAt(4.3, 0.2), 0.2); hold.rotation.y = -0.3; shadowAll(hold); ctx.scene.add(hold);
    const cam = new THREE.PerspectiveCamera(38, W / H, 0.1, 600);
    cam.position.set(0, 2.9, 9.8); cam.lookAt(0, 1.0, -0.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.55, 0.16, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.12 } };
  },

  /* Pertemuan Pramuka: empat panji golongan (hijau, merah, kuning, coklat) dan papan pertemuan */
  "pertemuan-pramuka-empat-golongan"() {
    const ctx = createCtx(165);
    ctx.heightAt = terrainHeight(29.9, 28, 3);
    makeSky(ctx, { top: "#4a7fc8", mid: "#ffd8a0", bot: "#ffeccb", sunDir: [-0.45, 0.3, -0.7], sunCol: "#ffdfa8", sunPow: 0.9 });
    setupLight(ctx, { fog: "#f4dcb0", fogDensity: 0.012, hemi: ["#b0cbee", "#78914a", 0.85], sun: ["#ffe3b0", 3.3, [-18, 16, -12]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#64924a").lerp(col("#86ad50"), n).multiplyScalar(0.86 + fbm(x * 0.7, z * 0.7, 9) * 0.26); } });
    scatterGrass(ctx, { count: 9000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 280, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 380, minR: 24, maxR: 78, exclude: (x, z) => z > 8 });
    [["#3f9a3c", -7.2, -1.2], ["#d6332c", -4.0, 0.2], ["#f2c230", 4.0, 0.2], ["#6a3f1e", 7.2, -1.2]].forEach(([c, x, z]) => { const p = makePennantStaff(c); p.position.set(x, ctx.heightAt(x, z), z); ctx.scene.add(p); });
    const sb = makeSignBoard({ title: "PERTEMUAN", sub: "empat golongan Pramuka", dir: 1, w: 3.8, h: 1.0, base: "#e0b04a", seed: 320 }), hold = new THREE.Group();
    [-1.8, 1.8].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.8, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 0.9, 0); hold.add(p); });
    sb.position.set(0, 1.8, 0.1); hold.add(sb); hold.position.set(0, ctx.heightAt(0, -4.4), -4.4); shadowAll(hold); ctx.scene.add(hold);
    [[-9.6, -3], [9.6, -3]].forEach(([x, z]) => makeFlagPole(ctx, { x, z, height: 5.2, flag: false }));
    makeBunting(ctx, { a: [-9.6, 5.0, -3], b: [9.6, 5.0, -3], n: 18, sag: 0.9 });
    makeTent(ctx, { x: -12, z: -9, rotY: 0.3, color: "#2f7fb5", w: 2.9, l: 3.3, h: 1.9 });
    makeTent(ctx, { x: 12, z: -9, rotY: -0.4, color: "#d9772a", w: 2.9, l: 3.3, h: 1.9 });
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0, 2.9, 11.5); cam.lookAt(0, 2.0, -2);
    return { ctx, cam, o: { exposure: 1.03, bloom: [0.4, 0.8, 0.88], tilt: [0.5, 0.16, 10], highTint: "#ffe3b0", shadowTint: "#2c4a78", vignette: 0.5, sat: 1.1 } };
  },

  /* Perkemahan Besar Penggalang (Jambore): tenda berderet, tiga tiang bendera, bendera Merah Putih paling tinggi */
  "perkemahan-besar-penggalang-jambore"() {
    const ctx = createCtx(167);
    ctx.heightAt = terrainHeight(30.1, 28, 3);
    makeSky(ctx, { top: "#4b86d0", mid: "#ffdcae", bot: "#fff0d2", sunDir: [0.5, 0.3, -0.6], sunCol: "#ffe0b0", sunPow: 0.8 });
    setupLight(ctx, { fog: "#f4e0b8", fogDensity: 0.011, hemi: ["#b4cff0", "#7a9446", 0.9], sun: ["#ffe6b8", 3.4, [20, 18, -12]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#66944a").lerp(col("#88b052"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 8000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 260, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 380, minR: 28, maxR: 82, exclude: (x, z) => z > 8 });
    makeFlagPole(ctx, { x: 0, z: -4, height: 6.2, flagW: 2.2 });
    makeFlagPole(ctx, { x: -2.2, z: -4, height: 5.0, flag: false });
    makeFlagPole(ctx, { x: 2.2, z: -4, height: 5.0, flag: false });
    [[-7, -7], [-3.6, -8.5], [3.6, -8.5], [7, -7], [-10, -4.5], [10, -4.5]].forEach(([x, z], i) => makeTent(ctx, { x, z, rotY: (i % 3 - 1) * 0.25, color: i % 2 ? "#c8423a" : "#d9772a", w: 2.9, l: 3.3, h: 1.9 }));
    makeBunting(ctx, { a: [-9.5, 4.6, -1], b: [9.5, 4.6, -1], n: 18, sag: 1.0 });
    [[-9.5, -1], [9.5, -1]].forEach(([x, z]) => makeFlagPole(ctx, { x, z, height: 4.8, flag: false }));
    makeHopscotch(ctx, { x: -3.2, z: 2.6, rotY: 0.2 });
    const sb = makeSignBoard({ title: "JAMBORE", sub: "Perkemahan Besar Penggalang", dir: 1, w: 3.8, h: 1.0, base: "#c79a62", seed: 330 }), hold = new THREE.Group();
    [-1.4, 1.4].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.9, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 0.95, 0); hold.add(p); });
    sb.position.set(0, 1.9, 0.1); hold.add(sb); hold.position.set(3.6, ctx.heightAt(3.6, 2.6), 2.6); hold.rotation.y = -0.2; shadowAll(hold); ctx.scene.add(hold);
    const cam = new THREE.PerspectiveCamera(42, W / H, 0.1, 600);
    cam.position.set(0, 2.8, 11.5); cam.lookAt(0, 2.6, -4);
    return { ctx, cam, o: { exposure: 1.03, bloom: [0.4, 0.8, 0.88], tilt: [0.5, 0.16, 10], highTint: "#ffe6b8", shadowTint: "#2c4a78", vignette: 0.48, sat: 1.12 } };
  },

  /* Tanda penghargaan Gerakan Pramuka: papan lencana dengan pita warna-warni */
  "tanda-penghargaan-lencana-gerakan-pramuka"() {
    const ctx = createCtx(169);
    ctx.heightAt = terrainHeight(31.2, 28, 3);
    makeSky(ctx, { top: "#35568f", mid: "#f1a46a", bot: "#fcd9a2", sunDir: [-0.5, 0.12, -0.8], sunCol: "#ffb36b", sunPow: 1.1 });
    setupLight(ctx, { fog: "#efba8a", fogDensity: 0.015, hemi: ["#8fa8d6", "#6d7e44", 0.6], sun: ["#ffb674", 3.0, [-20, 11, -14]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#587f3e").lerp(col("#7c9a47"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9000, radius: 26, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 260, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 400, minR: 22, maxR: 76, exclude: (x, z) => z > 8 });
    const mb = makeMedalBoard(); mb.position.set(0, ctx.heightAt(0, -2), -2); ctx.scene.add(mb);
    [-6.5, 6.5].forEach((x) => makeFlagPole(ctx, { x, z: -3, height: 4.8, flag: false }));
    makeBunting(ctx, { a: [-6.5, 4.7, -3], b: [6.5, 4.7, -3], n: 14, sag: 0.8 });
    const tb = makeCampTable(3.2, 1.6, 1.0); tb.position.set(0, ctx.heightAt(0, 2.6), 2.6); ctx.scene.add(tb);
    const nb = makeNotebook(); nb.scale.setScalar(0.5); nb.position.set(-0.6, ctx.heightAt(0, 2.6) + 1.0, 2.6); ctx.scene.add(nb);
    makeLanternPost(ctx, { x: 5.0, z: 1.0, height: 3.0, power: 16, scale: 1.1 });
    makeLanternPost(ctx, { x: -5.0, z: 1.0, height: 3.0, power: 16, scale: 1.1 });
    const cam = new THREE.PerspectiveCamera(36, W / H, 0.1, 600);
    cam.position.set(0, 2.9, 9.4); cam.lookAt(0, 2.2, -2);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.55, 0.8, 0.82], tilt: [0.52, 0.16, 10], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.55 } };
  },


  /* Upacara: tiga bentuk barisan (lingkaran Siaga, angkare Penggalang, bersaf Penegak dan Pandega) di depan tiang bendera */
  "upacara-tiga-bentuk-barisan"() {
    const ctx = createCtx(171);
    ctx.heightAt = terrainHeight(32.3, 26, 2);
    makeSky(ctx, { top: "#4a86d2", mid: "#ffe2b4", bot: "#fff1d6", sunDir: [-0.4, 0.45, -0.6], sunCol: "#ffe8c0", sunPow: 0.7 });
    setupLight(ctx, { fog: "#f6e8c8", fogDensity: 0.01, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.4, [-16, 20, 10]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#6a9a4c").lerp(col("#8bb251"), n).multiplyScalar(0.9 + fbm(x * 0.8, z * 0.8, 2) * 0.22); } });
    scatterGrass(ctx, { count: 5000, radius: 26, exclude: (x, z) => z > -4 && z < 7 && Math.abs(x) < 9.5, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterForest(ctx, { count: 360, minR: 28, maxR: 82, exclude: (x, z) => z > 6 });
    makeFlagPole(ctx, { x: 0, z: -9, height: 7.2, flagW: 2.6 });
    const cone = (x, z) => { const c = makeCone(); c.scale.setScalar(1.15); c.position.set(x, ctx.heightAt(x, z), z); ctx.scene.add(c); };
    const stake = (col2, x, z) => { const p = makePennantStaff(col2); p.scale.setScalar(0.5); p.position.set(x, ctx.heightAt(x, z), z); ctx.scene.add(p); };
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; cone(-5.4 + Math.cos(a) * 2.0, 2.2 + Math.sin(a) * 2.0); }
    stake("#3f9a3c", -5.4, 2.2);
    for (let i = 0; i <= 8; i++) { const a = Math.PI * (i / 8); cone(0 + Math.cos(a) * 2.2, 3.6 - Math.sin(a) * 2.2); }
    stake("#d6332c", 0, 2.6);
    for (let i = 0; i < 9; i++) cone(3.6 + i * 0.55, 2.8);
    stake("#f2c230", 8.0, 2.8);
    const sb = makeSignBoard({ title: "UPACARA", sub: "lingkaran, angkare, bersaf", dir: 1, w: 3.8, h: 1.0, base: "#c79a62", seed: 340 }), hold = new THREE.Group();
    [-1.4, 1.4].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.8, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 0.9, 0); hold.add(p); });
    sb.position.set(0, 1.8, 0.1); hold.add(sb); hold.position.set(0, ctx.heightAt(0, -5), -5); shadowAll(hold); ctx.scene.add(hold);
    const cam = new THREE.PerspectiveCamera(52, W / H, 0.1, 600);
    cam.position.set(0, 5.0, 12.5); cam.lookAt(0, 2.2, -2);
    return { ctx, cam, o: { exposure: 1.03, bloom: [0.3, 0.7, 0.92], tilt: [0.62, 0.2, 8], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.1 } };
  },

  /* Penomoran kwartir dan gugus depan: empat papan petunjuk dengan nomor yang makin panjang */
  "penomoran-kwartir-gudep-rantai-nomor"() {
    const ctx = createCtx(173);
    ctx.heightAt = terrainHeight(33.4, 28, 3);
    makeSky(ctx, { top: "#4b7cc4", mid: "#ffd199", bot: "#ffe9c4", sunDir: [-0.5, 0.2, -0.85], sunCol: "#ffd9a0", sunPow: 1.0 });
    setupLight(ctx, { fog: "#f6dcb4", fogDensity: 0.012, hemi: ["#a8c4ec", "#7a9446", 0.8], sun: ["#ffd9a4", 3.4, [-18, 14, -10]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#64924a").lerp(col("#86ad50"), n).multiplyScalar(0.86 + fbm(x * 0.7, z * 0.7, 9) * 0.26); } });
    scatterGrass(ctx, { count: 9000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 280, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 380, minR: 26, maxR: 80, exclude: (x, z) => z > 8 });
    [["09", "Kwarda", -5.6, "#e0b04a"], ["0912", "Kwarcab", -1.9, "#d9a050"], ["091204", "Kwarran", 1.9, "#cf9458"], ["04-017", "Gugus depan", 5.6, "#c58a5e"]].forEach(([t, s, x, base], i) => {
      const sb = makeSignBoard({ title: t, sub: s, dir: 1, w: 3.2, h: 1.0, base, seed: 350 + i }), hold = new THREE.Group(), hh = 1.6 + i * 0.4;
      [-1.2, 1.2].forEach((dx) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, hh, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(dx, hh / 2, 0); hold.add(p); });
      sb.position.set(0, hh, 0.1); hold.add(sb); hold.position.set(x, ctx.heightAt(x, -2), -2); hold.rotation.y = (i - 1.5) * -0.08; shadowAll(hold); ctx.scene.add(hold);
    });
    makeTent(ctx, { x: -9.5, z: -8, rotY: 0.3, color: "#2f7fb5", w: 2.9, l: 3.3, h: 1.9 });
    makeTent(ctx, { x: 9.5, z: -8, rotY: -0.4, color: "#d9772a", w: 2.9, l: 3.3, h: 1.9 });
    makeFlagPole(ctx, { x: 0, z: -9, height: 6.0, flagW: 2.2 });
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0, 2.8, 11.2); cam.lookAt(0, 2.3, -2);
    return { ctx, cam, o: { exposure: 1.04, bloom: [0.4, 0.8, 0.88], tilt: [0.5, 0.16, 10], highTint: "#ffe3b0", shadowTint: "#2c4a78", vignette: 0.5, sat: 1.1 } };
  },

  /* PPBN: lintasan halang rintang dengan simpai, kerucut slalom, tali, dan Merah Putih */
  "ppbn-halang-rintang-bela-negara"() {
    const ctx = createCtx(175);
    ctx.heightAt = terrainHeight(34.5, 28, 2);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [0.45, 0.4, -0.5], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.011, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.5, [18, 22, 12]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 7000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 220, radius: 20, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 28, maxR: 82, exclude: (x, z) => z > 6 });
    makeFlagPole(ctx, { x: 6.8, z: -6, height: 6.4, flagW: 2.4 });
    ["#d6332c", "#f2c230", "#3a8fd4", "#4aa34a", "#d6332c", "#f2c230"].forEach((c, i) => { const h = makeHoop(c); const x = -5 + i * 1.5, z = 3.2 - (i % 2) * 0.9; h.position.set(x, ctx.heightAt(x, z) + 0.05, z); ctx.scene.add(h); });
    for (let i = 0; i < 6; i++) { const c = makeCone(); const x = -5.5 + i * 2.2, z = 0 + (i % 2 ? 0.8 : -0.8); c.position.set(x, ctx.heightAt(x, z), z); ctx.scene.add(c); }
    makeRopeBarrier(ctx, { x0: -6, x1: 5, z: -2.6, n: 7 });
    
    makeTent(ctx, { x: -9.5, z: -8, rotY: 0.3, color: "#2f7fb5", w: 2.9, l: 3.3, h: 1.9 });
    const sb = makeSignBoard({ title: "BELA NEGARA", sub: "halang rintang dan gladi tangguh", dir: 1, w: 3.6, h: 0.95, base: "#c79a62", seed: 360 }), hold = new THREE.Group();
    [-1.5, 1.5].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.9, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 0.95, 0); hold.add(p); });
    sb.position.set(0, 1.9, 0.1); hold.add(sb); hold.position.set(-5.4, ctx.heightAt(-5.4, -4.2), -4.2); shadowAll(hold); ctx.scene.add(hold);
    const cam = new THREE.PerspectiveCamera(42, W / H, 0.1, 600);
    cam.position.set(0, 3.4, 12.0); cam.lookAt(0.5, 1.8, -1);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.55, 0.16, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.12 } };
  },

  /* Pelestarian lingkungan: tiga tempat sampah terpilah, komposter, tong air hujan, bibit, dan penyiram */
  "pelestarian-lingkungan-pilah-sampah-bibit"() {
    const ctx = createCtx(177);
    ctx.heightAt = terrainHeight(35.6, 28, 3);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [-0.4, 0.45, -0.5], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.011, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.5, [-18, 22, 12]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 8000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 240, radius: 20, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 26, maxR: 80, exclude: (x, z) => z > 6 });
    [["#3f9a3c", "ORGANIK", -2.6], ["#e0b132", "KERTAS", -1.3], ["#2f7fb5", "PLASTIK", 0.0]].forEach(([c, t, x]) => { const b = makeSortBin(c, t); b.position.set(x, ctx.heightAt(x, -1), -1); ctx.scene.add(b); });
    const cp = makeCompostBin(); cp.position.set(2.6, ctx.heightAt(2.6, -1.4), -1.4); ctx.scene.add(cp);
    const rb = makeRainBarrel(); rb.position.set(5.0, ctx.heightAt(5.0, -1.2), -1.2); ctx.scene.add(rb);
    for (let i = 0; i < 5; i++) { const p = makePotPlant(); const x = -3.6 + i * 0.75, z = 2.6; p.position.set(x, ctx.heightAt(x, z), z); p.scale.setScalar(1.3); ctx.scene.add(p); }
    const wc = makeWateringCan(); wc.position.set(1.2, ctx.heightAt(1.2, 2.6), 2.6); ctx.scene.add(wc);
    const bd = makeRaisedBed(3.0, 1.3, "#4f9a3c", "#d6332c"); bd.position.set(-6.2, ctx.heightAt(-6.2, -1.6), -1.6); ctx.scene.add(bd);
    makeTent(ctx, { x: -9.5, z: -8, rotY: 0.3, color: "#3f9a5e", w: 2.9, l: 3.3, h: 1.9 });
    makeTent(ctx, { x: 9.5, z: -8, rotY: -0.4, color: "#d9772a", w: 2.9, l: 3.3, h: 1.9 });
    const sb = makeSignBoard({ title: "LINGKUNGAN", sub: "pilah, kompos, tanam", dir: -1, w: 3.6, h: 1.0, base: "#c79a62", seed: 370 }), hold = new THREE.Group();
    [-1.5, 1.5].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.9, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 0.95, 0); hold.add(p); });
    sb.position.set(0, 1.9, 0.1); hold.add(sb); hold.position.set(-2.6, ctx.heightAt(-2.6, -4.6), -4.6); shadowAll(hold); ctx.scene.add(hold);
    const cam = new THREE.PerspectiveCamera(42, W / H, 0.1, 600);
    cam.position.set(0, 2.9, 10.5); cam.lookAt(0.2, 1.3, -1);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.55, 0.16, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.12 } };
  },

  /* Gugus depan tergiat: podium juara I, II, III dengan tiga umbul-umbul emas, perak, perunggu */
  "gudep-tergiat-podium-umbul-umbul"() {
    const ctx = createCtx(179);
    ctx.heightAt = terrainHeight(36.7, 26, 2);
    makeSky(ctx, { top: "#35568f", mid: "#f1a46a", bot: "#fcd9a2", sunDir: [0.5, 0.12, -0.8], sunCol: "#ffb36b", sunPow: 1.1 });
    setupLight(ctx, { fog: "#efba8a", fogDensity: 0.015, hemi: ["#8fa8d6", "#6d7e44", 0.6], sun: ["#ffb674", 3.0, [20, 11, -14]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#587f3e").lerp(col("#7c9a47"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9000, radius: 26, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 260, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 400, minR: 22, maxR: 76, exclude: (x, z) => z > 8 });
    const pd = makePodium(); pd.position.set(0, ctx.heightAt(0, -1), -1); ctx.scene.add(pd);
    [["#c0c4cc", -1.7, 1.1], ["#e3b341", 0, 1.7], ["#b9763a", 1.7, 0.8]].forEach(([c, x, h]) => { const p = makePennantStaff(c); p.scale.setScalar(0.5); p.position.set(x, ctx.heightAt(0, -1) + h, -1.1); ctx.scene.add(p); });
    [-7.5, 7.5].forEach((x) => makeFlagPole(ctx, { x, z: -3, height: 5.2, flag: false }));
    makeBunting(ctx, { a: [-7.5, 5.0, -3], b: [7.5, 5.0, -3], n: 16, sag: 0.9 });
    makeLanternPost(ctx, { x: 4.8, z: 1.6, height: 3.0, power: 16, scale: 1.1 });
    makeLanternPost(ctx, { x: -4.8, z: 1.6, height: 3.0, power: 16, scale: 1.1 });
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0, 2.6, 9.4); cam.lookAt(0, 2.0, -1.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.55, 0.8, 0.82], tilt: [0.52, 0.16, 10], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.55 } };
  },

  /* Pengawasan: papan daftar periksa, kaca pembesar, dan buku catatan */
  "pengawasan-daftar-periksa-kwartir"() {
    const ctx = createCtx(181);
    ctx.heightAt = terrainHeight(37.8, 28, 3);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [-0.4, 0.45, -0.5], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.011, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.5, [-18, 22, 12]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 8000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 240, radius: 20, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 26, maxR: 80, exclude: (x, z) => z > 6 });
    const cb = makeChecklistBoard(); cb.position.set(0, ctx.heightAt(0, -2), -2); ctx.scene.add(cb);
    const tb = makeCampTable(3.4, 1.7, 1.05); tb.position.set(0, ctx.heightAt(0, 2.8), 2.8); ctx.scene.add(tb);
    const nb = makeNotebook(); nb.scale.setScalar(0.55); nb.position.set(-0.7, ctx.heightAt(0, 2.8) + 1.05, 2.8); ctx.scene.add(nb);
    const mg = makeMagnifier(); mg.scale.setScalar(0.8); mg.rotation.x = -Math.PI / 2 + 0.3; mg.position.set(0.8, ctx.heightAt(0, 2.8) + 1.15, 2.8); ctx.scene.add(mg);
    makeTent(ctx, { x: -9.5, z: -7, rotY: 0.3, color: "#2f7fb5", w: 2.9, l: 3.3, h: 1.9 });
    makeTent(ctx, { x: 9.5, z: -7, rotY: -0.4, color: "#d9772a", w: 2.9, l: 3.3, h: 1.9 });
    makeFlagPole(ctx, { x: 6.5, z: -3, height: 5.0, flagW: 2.0 });
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0, 2.9, 10.4); cam.lookAt(0, 2.0, -1.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.52, 0.16, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.1 } };
  },

  /* Pokok-pokok organisasi: papan struktur lima tingkat dengan masa musyawarah */
  "pokok-organisasi-struktur-berjenjang"() {
    const ctx = createCtx(183);
    ctx.heightAt = terrainHeight(38.9, 28, 3);
    makeSky(ctx, { top: "#4b7cc4", mid: "#ffd199", bot: "#ffe9c4", sunDir: [-0.5, 0.2, -0.85], sunCol: "#ffd9a0", sunPow: 1.0 });
    setupLight(ctx, { fog: "#f6dcb4", fogDensity: 0.012, hemi: ["#a8c4ec", "#7a9446", 0.8], sun: ["#ffd9a4", 3.4, [-18, 14, -10]], shadowSize: 30 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#64924a").lerp(col("#86ad50"), n).multiplyScalar(0.86 + fbm(x * 0.7, z * 0.7, 9) * 0.26); } });
    scatterGrass(ctx, { count: 9000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 280, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 380, minR: 26, maxR: 80, exclude: (x, z) => z > 8 });
    const ob = makeOrgBoard(); ob.position.set(0, ctx.heightAt(0, -2), -2); ctx.scene.add(ob);
    [-6.5, 6.5].forEach((x) => makeFlagPole(ctx, { x, z: -3, height: 5.0, flag: false }));
    makeBunting(ctx, { a: [-6.5, 4.8, -3], b: [6.5, 4.8, -3], n: 14, sag: 0.8 });
    makeLanternPost(ctx, { x: 5.0, z: 1.4, height: 3.0, power: 16, scale: 1.1 });
    makeLanternPost(ctx, { x: -5.0, z: 1.4, height: 3.0, power: 16, scale: 1.1 });
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0, 2.8, 9.8); cam.lookAt(0, 2.2, -1.5);
    return { ctx, cam, o: { exposure: 1.04, bloom: [0.4, 0.8, 0.88], tilt: [0.5, 0.16, 10], highTint: "#ffe3b0", shadowTint: "#2c4a78", vignette: 0.5, sat: 1.1 } };
  },

  /* Pembina Pramuka Adi: meja tulis dengan tumpukan buku, buku terbuka, buku catatan, dan lentera */
  "pembina-adi-menulis-buku"() {
    const ctx = createCtx(185);
    ctx.heightAt = terrainHeight(39.1, 26, 2);
    makeSky(ctx, { top: "#35568f", mid: "#f1a46a", bot: "#fcd9a2", sunDir: [0.5, 0.12, -0.8], sunCol: "#ffb36b", sunPow: 1.1 });
    setupLight(ctx, { fog: "#efba8a", fogDensity: 0.015, hemi: ["#8fa8d6", "#6d7e44", 0.6], sun: ["#ffb674", 3.0, [20, 11, -14]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#587f3e").lerp(col("#7c9a47"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9000, radius: 26, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 260, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 400, minR: 22, maxR: 76, exclude: (x, z) => z > 8 });
    const dk = makeDesk(); dk.position.set(0, ctx.heightAt(0, -1), -1); ctx.scene.add(dk);
    const y0 = ctx.heightAt(0, -1) + 1.62;
    [["#2f5d3f", 1.1, 0.3], ["#a63a2e", 1.0, 0.24], ["#2f6fa8", 0.95, 0.22], ["#d6a23a", 0.9, 0.2], ["#6a3f8a", 0.85, 0.18]].forEach(([c, w, h], i) => { const b = makeBook(w, 0.7, h, c); b.position.set(-1.1 + (i % 2) * 0.05, y0 + 0.09 + i * 0.22, -1.0); b.rotation.y = (i - 2) * 0.12; ctx.scene.add(b); });
    const ob = makeOpenBook(); ob.scale.setScalar(0.8); ob.position.set(0.2, y0, -0.9); ctx.scene.add(ob);
    const nb = makeNotebook(); nb.scale.setScalar(0.5); nb.position.set(1.3, y0 + 0.08, -0.8); nb.rotation.y = -0.4; ctx.scene.add(nb);
    const sb = makeSignBoard({ title: "PEMBINA ADI", sub: "menulis buku untuk Gerakan", dir: 1, w: 3.8, h: 1.0, base: "#e0b04a", seed: 380 }), hold = new THREE.Group();
    [-1.4, 1.4].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.9, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 0.95, 0); hold.add(p); });
    sb.position.set(0, 1.9, 0.1); hold.add(sb); hold.position.set(4.6, ctx.heightAt(4.6, -2.4), -2.4); hold.rotation.y = -0.3; shadowAll(hold); ctx.scene.add(hold);
    makeLanternPost(ctx, { x: -3.8, z: 0.4, height: 3.0, power: 16, scale: 1.1 });
    makeLanternPost(ctx, { x: 7.2, z: 0.0, height: 3.0, power: 14, scale: 1.1 });
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0.8, 3.0, 8.2); cam.lookAt(1.0, 1.9, -1.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.55, 0.8, 0.82], tilt: [0.52, 0.16, 10], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.55 } };
  },

  /* Korps Pelatih: papan tulis, bangku peserta pelatihan, dan tiga panji Lemdika */
  "korps-pelatih-kelas-lemdika"() {
    const ctx = createCtx(187);
    ctx.heightAt = terrainHeight(40.2, 26, 2);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [0.4, 0.45, -0.5], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.011, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.5, [18, 22, 12]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 8000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 240, radius: 20, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 26, maxR: 80, exclude: (x, z) => z > 6 });
    const cbd = makeChalkboard(); cbd.position.set(0, ctx.heightAt(0, -3), -3); ctx.scene.add(cbd);
    [[-3.0, 2.2], [0.2, 2.2], [3.4, 2.2], [-1.4, 4.4], [1.8, 4.4]].forEach(([x, z]) => { const b = makeBench(); b.position.set(x, ctx.heightAt(x, z), z); b.rotation.y = Math.PI; ctx.scene.add(b); });
    [["#e84a3a", -6.4, -1.2], ["#f2b632", -5.0, 0.0], ["#3a8fd4", 5.0, 0.0]].forEach(([c, x, z]) => { const p = makePennantStaff(c); p.scale.setScalar(0.75); p.position.set(x, ctx.heightAt(x, z), z); ctx.scene.add(p); });
    makeTent(ctx, { x: -9.5, z: -7, rotY: 0.3, color: "#2f7fb5", w: 2.9, l: 3.3, h: 1.9 });
    makeTent(ctx, { x: 9.5, z: -7, rotY: -0.4, color: "#d9772a", w: 2.9, l: 3.3, h: 1.9 });
    const cam = new THREE.PerspectiveCamera(42, W / H, 0.1, 600);
    cam.position.set(0, 3.3, 10.6); cam.lookAt(0, 1.9, -1);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.55, 0.16, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.12 } };
  },

  /* Kwartir Cabang: kantor kayu, papan Kwarcab, dan lima panji bidang */
  "kwarcab-kantor-lima-bidang"() {
    const ctx = createCtx(189);
    ctx.heightAt = terrainHeight(41.3, 28, 3);
    makeSky(ctx, { top: "#4a86d2", mid: "#ffe2b4", bot: "#fff1d6", sunDir: [-0.4, 0.45, -0.6], sunCol: "#ffe8c0", sunPow: 0.7 });
    setupLight(ctx, { fog: "#f6e8c8", fogDensity: 0.01, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.4, [-16, 20, 10]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#6a9a4c").lerp(col("#8bb251"), n).multiplyScalar(0.9 + fbm(x * 0.8, z * 0.8, 2) * 0.22); } });
    scatterGrass(ctx, { count: 8000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 240, radius: 20, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 30, maxR: 84, exclude: (x, z) => z > 6 });
    makeCabin(ctx, { x: 0, z: -9, rotY: 0 });
    ["#d6332c", "#ee8a2b", "#e6c93a", "#58a650", "#2f7fb5"].forEach((c, i) => { const x = -3.8 + i * 2.1, z = -3.2; const p = makePennantStaff(c); p.scale.setScalar(0.62); p.position.set(x, ctx.heightAt(x, z), z); ctx.scene.add(p); });
    makeFlagPole(ctx, { x: 6.2, z: -6, height: 6.0, flagW: 2.2 });
    const sb = makeSignBoard({ title: "KWARCAB", sub: "lima bidang", dir: 1, w: 3.2, h: 0.95, base: "#c79a62", seed: 390 }), hold = new THREE.Group();
    [-1.2, 1.2].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.8, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 0.9, 0); hold.add(p); });
    sb.position.set(0, 1.8, 0.1); hold.add(sb); hold.position.set(-8.6, ctx.heightAt(-8.6, -5.2), -5.2); hold.rotation.y = 0.3; shadowAll(hold); ctx.scene.add(hold);
    const cam = new THREE.PerspectiveCamera(42, W / H, 0.1, 600);
    cam.position.set(0, 3.0, 9.8); cam.lookAt(0, 1.8, -5);
    return { ctx, cam, o: { exposure: 1.03, bloom: [0.3, 0.7, 0.92], tilt: [0.55, 0.17, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.1 } };
  },

  /* Gugus depan: papan nama gugus depan, nomor, tenda satuan, dan tiang bendera */
  "gudep-papan-nama-satuan"() {
    const ctx = createCtx(191);
    ctx.heightAt = terrainHeight(42.4, 28, 3);
    makeSky(ctx, { top: "#4a86d2", mid: "#ffe2b4", bot: "#fff1d6", sunDir: [-0.4, 0.45, -0.6], sunCol: "#ffe8c0", sunPow: 0.7 });
    setupLight(ctx, { fog: "#f6e8c8", fogDensity: 0.01, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.4, [-16, 20, 10]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#6a9a4c").lerp(col("#8bb251"), n).multiplyScalar(0.9 + fbm(x * 0.8, z * 0.8, 2) * 0.22); } });
    scatterGrass(ctx, { count: 8000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 240, radius: 20, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 28, maxR: 82, exclude: (x, z) => z > 6 });
    const np = makeNamePlate(); np.position.set(0, ctx.heightAt(0, -2), -2); ctx.scene.add(np);
    [[-8.5, -5.5, "#3f9a5e"], [-4.6, -7.5, "#d6332c"], [4.6, -7.5, "#e0b04a"], [8.5, -5.5, "#7a5a3a"]].forEach(([x, z, c]) => makeTent(ctx, { x, z, rotY: x < 0 ? 0.3 : -0.3, color: c, w: 2.9, l: 3.3, h: 1.9 }));
    makeFlagPole(ctx, { x: 5.4, z: -1.6, height: 5.4, flagW: 2.0 });
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0, 2.8, 9.8); cam.lookAt(0, 2.0, -2);
    return { ctx, cam, o: { exposure: 1.03, bloom: [0.3, 0.7, 0.92], tilt: [0.55, 0.17, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.1 } };
  },

  /* Gudep inklusif: jalur miring kayu, kursi roda, tenda, dan papan inklusif */
  "gudep-inklusif-pramuka-luar-biasa"() {
    const ctx = createCtx(193);
    ctx.heightAt = terrainHeight(43.5, 26, 2);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [0.4, 0.45, -0.5], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.011, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.5, [18, 22, 12]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 8000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 240, radius: 20, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 26, maxR: 80, exclude: (x, z) => z > 6 });
    const y0 = ctx.heightAt(-1.2, -1);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.5, 3.0), new THREE.MeshStandardMaterial({ map: woodTexture("#a47a48", "#3a2410", 331), roughness: 0.85 })); deck.position.set(3.0, y0 + 0.25, -1.5); shadowAll(deck); ctx.scene.add(deck);
    const rp = makeRamp(3.2, 0.5, 1.4); rp.position.set(-2.2, y0, -1.0); ctx.scene.add(rp);
    const wc = makeWheelchair(); wc.scale.setScalar(1.3); wc.position.set(-3.4, y0, -1.0); ctx.scene.add(wc);
    makeTent(ctx, { x: 5.0, z: -6, rotY: -0.2, color: "#2f7fb5", dome: true, w: 3.4, l: 3.6, h: 2.0 });
    makeTent(ctx, { x: -7.5, z: -6.5, rotY: 0.3, color: "#d9772a", w: 2.9, l: 3.3, h: 1.9 });
    const sb = makeSignBoard({ title: "INKLUSIF", sub: "semua anak boleh bergabung", dir: 1, w: 3.2, h: 0.9, base: "#c79a62", seed: 400 }), hold = new THREE.Group();
    [-1.4, 1.4].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.9, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 0.95, 0); hold.add(p); });
    sb.position.set(0, 1.5, 0.1); hold.add(sb); hold.scale.setScalar(0.9); hold.position.set(3.0, y0 + 0.5, -1.0); shadowAll(hold); ctx.scene.add(hold);
    makeBunting(ctx, { a: [-7.5, 4.4, -2], b: [7.5, 4.4, -2], n: 14, sag: 0.8 });
    [-7.5, 7.5].forEach((x) => makeFlagPole(ctx, { x, z: -2, height: 4.6, flag: false }));
    const cam = new THREE.PerspectiveCamera(42, W / H, 0.1, 600);
    cam.position.set(0, 3.0, 10.5); cam.lookAt(0, 1.2, -1.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.55, 0.16, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.12 } };
  },

  /* Dewan satuan: meja musyawarah dengan enam bangku, buku catatan, dan papan Dewan */
  "dewan-satuan-musyawarah-pramuka"() {
    const ctx = createCtx(195);
    ctx.heightAt = terrainHeight(44.6, 26, 2);
    makeSky(ctx, { top: "#35568f", mid: "#f1a46a", bot: "#fcd9a2", sunDir: [0.5, 0.12, -0.8], sunCol: "#ffb36b", sunPow: 1.1 });
    setupLight(ctx, { fog: "#efba8a", fogDensity: 0.015, hemi: ["#8fa8d6", "#6d7e44", 0.6], sun: ["#ffb674", 3.0, [20, 11, -14]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#587f3e").lerp(col("#7c9a47"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9000, radius: 26, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 260, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 400, minR: 22, maxR: 76, exclude: (x, z) => z > 8 });
    const tb = makeCampTable(3.6, 1.8, 1.1); tb.position.set(0, ctx.heightAt(0, -0.5), -0.5); ctx.scene.add(tb);
    const th = ctx.heightAt(0, -0.5) + 1.1;
    const nb = makeNotebook(); nb.scale.setScalar(0.5); nb.position.set(-0.8, th, -0.5); ctx.scene.add(nb);
    const ob = makeOpenBook(); ob.scale.setScalar(0.6); ob.position.set(0.6, th, -0.4); ctx.scene.add(ob);
    [[-1.4, 0.9], [0, 1.0], [1.4, 0.9], [-1.4, -1.9], [0, -2.0], [1.4, -1.9]].forEach(([x, z], i) => { const s = makeStool(i % 2 ? "#a47a48" : "#8a6240"); s.position.set(x, ctx.heightAt(x, z), z); ctx.scene.add(s); });
    makeFlagPole(ctx, { x: 5.0, z: -3.0, height: 4.8, flagW: 1.9 });
    const sb = makeSignBoard({ title: "DEWAN", sub: "keputusan bersama", dir: 1, w: 3.4, h: 1.0, base: "#e0b04a", seed: 410 }), hold = new THREE.Group();
    [-1.4, 1.4].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.9, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 0.95, 0); hold.add(p); });
    sb.position.set(0, 1.9, 0.1); hold.add(sb); hold.position.set(-3.8, ctx.heightAt(-3.8, -4.4), -4.4); hold.rotation.y = 0.2; shadowAll(hold); ctx.scene.add(hold);
    makeLanternPost(ctx, { x: 4.0, z: 1.2, height: 3.0, power: 16, scale: 1.1 });
    makeLanternPost(ctx, { x: -4.6, z: 0.8, height: 3.0, power: 16, scale: 1.1 });
    const cam = new THREE.PerspectiveCamera(42, W / H, 0.1, 600);
    cam.position.set(0, 3.6, 8.8); cam.lookAt(0, 1.2, -1.0);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.55, 0.8, 0.82], tilt: [0.52, 0.16, 10], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.55 } };
  },

  /* Keuangan gudep: brankas kas, tumpukan koin, toples, buku catatan, dan papan Keuangan */
  "keuangan-gudep-kas-iuran"() {
    const ctx = createCtx(197);
    ctx.heightAt = terrainHeight(45.7, 28, 3);
    makeSky(ctx, { top: "#5d97dc", mid: "#ffe0b0", bot: "#fff0d0", sunDir: [-0.4, 0.45, -0.5], sunCol: "#ffe8c0", sunPow: 0.6 });
    setupLight(ctx, { fog: "#f4e6c4", fogDensity: 0.011, hemi: ["#bcd6f2", "#78914a", 0.9], sun: ["#fff0cc", 3.5, [-18, 22, 12]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.1, z * 0.1, 4); c.set("#68964a").lerp(col("#8bb251"), n).multiplyScalar(0.88 + fbm(x * 0.8, z * 0.8, 2) * 0.24); } });
    scatterGrass(ctx, { count: 8000, radius: 26, colors: ["#6fa03e", "#8bb54c", "#5f9138", "#a6c05c"] });
    scatterFlowers(ctx, { count: 240, radius: 20, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 360, minR: 26, maxR: 80, exclude: (x, z) => z > 6 });
    const tb = makeCampTable(4.0, 1.9, 1.1); tb.position.set(0, ctx.heightAt(0, -0.8), -0.8); ctx.scene.add(tb);
    const th = ctx.heightAt(0, -0.8) + 1.1;
    const sbx = makeStrongBox(); sbx.position.set(-1.2, th, -0.8); ctx.scene.add(sbx);
    [[0.3, 0.2, 3], [0.7, -0.1, 5], [1.1, 0.25, 4]].forEach(([x, z, n]) => { const c = makeCoinStack(n); c.scale.setScalar(1.6); c.position.set(x, th, -0.8 + z); ctx.scene.add(c); });
    const jr = makeJar("#7fc4e8"); jr.scale.setScalar(1.3); jr.position.set(1.6, th, -0.9); ctx.scene.add(jr);
    const nb = makeNotebook(); nb.scale.setScalar(0.45); nb.position.set(-0.1, th, 0.35); nb.rotation.y = 0.2; ctx.scene.add(nb);
    makeTent(ctx, { x: -9.5, z: -7, rotY: 0.3, color: "#2f7fb5", w: 2.9, l: 3.3, h: 1.9 });
    makeTent(ctx, { x: 9.5, z: -7, rotY: -0.4, color: "#d9772a", w: 2.9, l: 3.3, h: 1.9 });
    const sb = makeSignBoard({ title: "KEUANGAN", sub: "catat, simpan di bank, laporkan", dir: 1, w: 3.8, h: 1.0, base: "#e0b04a", seed: 420 }), hold = new THREE.Group();
    [-1.4, 1.4].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.9, 7), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.9 })); p.position.set(s, 0.95, 0); hold.add(p); });
    sb.position.set(0, 1.9, 0.1); hold.add(sb); hold.position.set(4.6, ctx.heightAt(4.6, -3.6), -3.6); hold.rotation.y = -0.25; shadowAll(hold); ctx.scene.add(hold);
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0, 3.0, 8.6); cam.lookAt(0, 1.2, -1.0);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.28, 0.7, 0.92], tilt: [0.52, 0.16, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.1 } };
  },

  /* Tanda satuan: papan lengan seragam dengan lencana wilayah, pita wilayah, pita nomor, dan tanda satuan terkecil */
  "tanda-satuan-lengan-seragam"() {
    const ctx = createCtx(199);
    ctx.heightAt = terrainHeight(46.8, 28, 3);
    makeSky(ctx, { top: "#35568f", mid: "#f1a46a", bot: "#fcd9a2", sunDir: [-0.5, 0.12, -0.8], sunCol: "#ffb36b", sunPow: 1.1 });
    setupLight(ctx, { fog: "#efba8a", fogDensity: 0.015, hemi: ["#8fa8d6", "#6d7e44", 0.6], sun: ["#ffb674", 3.0, [-20, 11, -14]], shadowSize: 28 });
    makeTerrain(ctx, { colorAt: (c, x, y, z) => { const n = fbm(x * 0.12, z * 0.12, 5); c.set("#587f3e").lerp(col("#7c9a47"), n).multiplyScalar(0.85 + fbm(x * 0.7, z * 0.7, 9) * 0.3); } });
    scatterGrass(ctx, { count: 9000, radius: 26, colors: ["#67943a", "#7fa545", "#557f33", "#9fb552"] });
    scatterFlowers(ctx, { count: 260, radius: 22, colors: ["#ffe27a", "#ffffff", "#ff9bb0"] });
    scatterForest(ctx, { count: 400, minR: 22, maxR: 76, exclude: (x, z) => z > 8 });
    const pb = makePatchBoard(); pb.position.set(0, ctx.heightAt(0, -2), -2); ctx.scene.add(pb);
    [-6.5, 6.5].forEach((x) => makeFlagPole(ctx, { x, z: -3, height: 4.8, flag: false }));
    makeBunting(ctx, { a: [-6.5, 4.7, -3], b: [6.5, 4.7, -3], n: 14, sag: 0.8 });
    makeLanternPost(ctx, { x: 5.0, z: 1.2, height: 3.0, power: 16, scale: 1.1 });
    makeLanternPost(ctx, { x: -5.0, z: 1.2, height: 3.0, power: 16, scale: 1.1 });
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0, 2.8, 9.4); cam.lookAt(0, 2.2, -1.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.55, 0.8, 0.82], tilt: [0.52, 0.16, 10], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.55 } };
  },

  /* Kwarran: papan pengumuman ranting dengan tenda gugus depan kecamatan */
  "kwarran-papan-ranting"() {
    const ctx = meadow(201, "senja");
    const nb = makeNoticeBoard(["KWARRAN", "KORGUDEP", "DKR", "SAKA", "MUSRAN", "LAPORAN"]); nb.position.set(0, ctx.heightAt(0, -2), -2); ctx.scene.add(nb);
    makeTent(ctx, { x: -8.5, z: -5, rotY: 0.35, color: "#2f7fb5", w: 2.8, l: 3.2, h: 1.9 });
    makeTent(ctx, { x: 8.5, z: -5, rotY: -0.35, color: "#d9772a", w: 2.8, l: 3.2, h: 1.9 });
    makeTent(ctx, { x: 12.5, z: -9, rotY: -0.6, color: "#4b8a45", w: 2.8, l: 3.2, h: 1.9 });
    placeSign(ctx, { x: 4.6, z: -0.6, rotY: -0.2, title: "KWARRAN", sub: "satu kecamatan, banyak gudep", dir: 1, w: 3.8, h: 1.0, base: "#e0b04a", seed: 430 });
    makeLanternPost(ctx, { x: -5.0, z: 1.2, height: 3.0, power: 16, scale: 1.1 });
    makeFlagPole(ctx, { x: -6.5, z: -3, height: 5.2, flag: true, flagW: 1.8 });
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0, 2.8, 9.4); cam.lookAt(0, 2.2, -1.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.55, 0.8, 0.82], tilt: [0.52, 0.16, 10], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.55 } };
  },

  /* SPPP: tiga papan petunjuk (Renstra, Renja, Progja) dan meja peta dengan kompas */
  "sppp-tiga-tahap-perencanaan"() {
    const ctx = meadow(203, "pagi");
    placeSign(ctx, { x: -5.2, z: -6.5, rotY: 0.3, title: "RENSTRA", sub: "arah lima tahun, disahkan Munas", dir: 1, w: 3.8, h: 1.0, base: "#e0b04a", seed: 440 });
    placeSign(ctx, { x: 0.2, z: -3.8, rotY: 0.05, title: "RENJA", sub: "rencana kerja, disahkan Rakernas", dir: 1, w: 3.8, h: 1.0, base: "#7fb4d6", seed: 441 });
    placeSign(ctx, { x: 5.4, z: -1.0, rotY: -0.3, title: "PROGJA", sub: "satu tahun anggaran", dir: 1, w: 3.8, h: 1.0, base: "#9bc57a", seed: 442 });
    const tb = makeCampTable(3.6, 2.2, 1.1); tb.position.set(-3.6, ctx.heightAt(-3.6, 2.4), 2.4); tb.rotation.y = 0.25; ctx.scene.add(tb);
    const top = ctx.heightAt(-3.6, 2.4) + 1.12;
    const map = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.7), new THREE.MeshStandardMaterial({ map: makeMapTexture(), roughness: 0.9 })); map.rotation.x = -Math.PI / 2; map.rotation.z = 0.25; map.position.set(-3.6, top + 0.01, 2.4); map.receiveShadow = true; ctx.scene.add(map);
    const cp = makeCompass(); cp.scale.setScalar(0.8); cp.position.set(-2.9, top + 0.07, 2.7); ctx.scene.add(cp);
    const nbk = makeNotebook(); nbk.scale.setScalar(0.4); nbk.position.set(-4.5, top, 2.2); nbk.rotation.y = 0.5; ctx.scene.add(nbk);
    makeFlagPole(ctx, { x: 9.5, z: -7, height: 6.4, flag: true, flagW: 2.0 });
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0.5, 3.2, 10.2); cam.lookAt(0.2, 1.7, -2.0);
    return { ctx, cam, o: { exposure: 1.05, bloom: [0.3, 0.7, 0.9], tilt: [0.55, 0.16, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.1 } };
  },

  /* KPPD: empat hari kelas dan tiga hari kemah: papan tulis, meja laptop, tenda, ransel */
  "kppd-kelas-dan-kemah"() {
    const ctx = meadow(205, "pagi");
    const cb = makeChalkboard(); cb.position.set(-3.6, ctx.heightAt(-3.6, -3.2), -3.2); cb.rotation.y = 0.2; ctx.scene.add(cb);
    const tb = makeCampTable(3.6, 2.0, 1.1); tb.position.set(3.4, ctx.heightAt(3.4, 0.2), 0.2); tb.rotation.y = -0.15; ctx.scene.add(tb);
    const top = ctx.heightAt(3.4, 0.2) + 1.12;
    const lp = makeLaptop(); lp.scale.setScalar(0.9); lp.position.set(3.0, top, 0.2); lp.rotation.y = -0.35; ctx.scene.add(lp);
    const nbk = makeNotebook(); nbk.scale.setScalar(0.4); nbk.position.set(4.3, top, 0.4); nbk.rotation.y = 0.3; ctx.scene.add(nbk);
    makeTent(ctx, { x: 8.8, z: -6.5, rotY: -0.45, color: "#d9772a", w: 2.8, l: 3.2, h: 1.9 });
    makeTent(ctx, { x: 12.2, z: -3.5, rotY: -0.7, color: "#2f7fb5", w: 2.8, l: 3.2, h: 1.9 });
    [["#3b6d8f", -0.6, 3.2], ["#b2452b", 0.4, 3.6], ["#4a7d3b", 1.3, 3.3]].forEach(([c, x, z], i) => { const b = makeBackpack(c); b.scale.setScalar(0.7); b.position.set(x - 2.4, ctx.heightAt(x - 2.4, z), z); b.rotation.y = 0.5 - i * 0.6; ctx.scene.add(b); });
    placeSign(ctx, { x: -0.2, z: -7.2, rotY: 0.05, title: "KPPD", sub: "4 hari kelas, 3 hari kemah", dir: 1, w: 3.8, h: 1.0, base: "#e0b04a", seed: 450 });
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0.5, 3.0, 10.0); cam.lookAt(1.5, 1.7, -1.5);
    return { ctx, cam, o: { exposure: 1.05, bloom: [0.3, 0.7, 0.9], tilt: [0.55, 0.16, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.1 } };
  },

  /* Kursus pembina: latihan dan buku pegangan di alam terbuka. */
  "kmd-pembina-pramuka"() {
    const ctx = meadow(211, "pagi");
    const board = makeNoticeBoard(["KMD", "AMONG", "SKU", "LATIHAN", "PRAKTIK", "RENCANA"]);
    board.position.set(0, ctx.heightAt(0, -2), -2); ctx.scene.add(board);
    makeTent(ctx, { x: -7, z: -5, color: "#2f7fb5", w: 2.8, l: 3.2, h: 1.9 });
    makeTent(ctx, { x: 7, z: -5, color: "#d9772a", w: 2.8, l: 3.2, h: 1.9 });
    makeFlagPole(ctx, { x: -6, z: -3, height: 5.2, flagW: 1.8 });
    const book = makeOpenBook(); book.scale.setScalar(0.8); book.position.set(3.4, ctx.heightAt(3.4, 2), 2); ctx.scene.add(book);
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0, 2.8, 9.4); cam.lookAt(0, 2.2, -1.5);
    return { ctx, cam, o: { exposure: 1.05, bloom: [0.3, 0.7, 0.9], tilt: [0.55, 0.16, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45 } };
  },
  "kml-pembina-pramuka"() {
    const ctx = meadow(213, "senja");
    const board = makeNoticeBoard(["KML", "SIAGA", "PENGGALANG", "PENEGAK", "PANDEGA", "PRAKTIK"]);
    board.position.set(0, ctx.heightAt(0, -2), -2); ctx.scene.add(board);
    makeTent(ctx, { x: -7, z: -5, color: "#b84733", w: 2.8, l: 3.2, h: 1.9 });
    makeTent(ctx, { x: 7, z: -5, color: "#4b8a45", w: 2.8, l: 3.2, h: 1.9 });
    makeLanternPost(ctx, { x: -5, z: 1.2, height: 3, power: 16, scale: 1.1 });
    const compass = makeCompass(); compass.position.set(3.2, ctx.heightAt(3.2, 2) + 0.2, 2); ctx.scene.add(compass);
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0, 2.8, 9.4); cam.lookAt(0, 2.2, -1.5);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.55, 0.8, 0.82], tilt: [0.52, 0.16, 10], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.55 } };
  },

  "sku-penggalang-juknis"() {
    const ctx = meadow(215, "pagi");
    const board = makeNoticeBoard(["SKU", "RAMU", "RAKIT", "TERAP", "LATIHAN", "UJIAN"]);
    board.position.set(0, ctx.heightAt(0, -2), -2); ctx.scene.add(board);
    makeTent(ctx, { x: -7, z: -5, color: "#2f7fb5", w: 2.8, l: 3.2, h: 1.9 });
    makeTent(ctx, { x: 7, z: -5, color: "#4b8a45", w: 2.8, l: 3.2, h: 1.9 });
    makeFlagPole(ctx, { x: -6, z: -3, height: 5.2, flagW: 1.8 });
    const book = makeNotebook(); book.scale.setScalar(0.6); book.position.set(3.2, ctx.heightAt(3.2, 2), 2); ctx.scene.add(book);
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0, 2.8, 9.4); cam.lookAt(0, 2.2, -1.5);
    return { ctx, cam, o: { exposure: 1.05, bloom: [0.3, 0.7, 0.9], tilt: [0.55, 0.16, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45 } };
  },

  /* Pusdiklatnas: gedung pusat pendidikan, tumpukan buku kurikulum, papan nama */
  "pusdiklatnas-gedung-kurikulum"() {
    const ctx = meadow(207, "senja");
    { const hall = new THREE.Group(), wallM = new THREE.MeshStandardMaterial({ color: "#efe6d2", roughness: 0.9 }), roofM = new THREE.MeshStandardMaterial({ color: "#a8412f", roughness: 0.7 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(13, 3.8, 5.5), wallM); body.position.y = 1.9; hall.add(body);
      const rs = new THREE.Shape(); rs.moveTo(-3.2, 0); rs.lineTo(3.2, 0); rs.lineTo(0, 2.2); rs.closePath();
      const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(rs, { depth: 14, bevelEnabled: false }), roofM); roof.rotation.y = Math.PI / 2; roof.position.set(-7, 3.8, 0); hall.add(roof);
      for (let i = 0; i < 5; i++) { const w = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.5, 0.06), new THREE.MeshBasicMaterial({ color: "#3a4a52" })); w.position.set(-5 + i * 2.5, 2.2, 2.78); hall.add(w); }
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.2, 0.08), new THREE.MeshStandardMaterial({ color: "#6b4a2c", roughness: 0.8 })); door.position.set(0, 1.1, 2.78); hall.add(door);
      hall.position.set(0, ctx.heightAt(0, -11), -11); shadowAll(hall); ctx.scene.add(hall); }
    [-7.5, 7.5].forEach((x) => makeFlagPole(ctx, { x, z: -5, height: 6.4, flag: true, flagW: 2.0 }));
    placeSign(ctx, { x: 0, z: -3.4, rotY: 0, title: "PUSDIKLATNAS", sub: "kurikulum, standar, diklat", dir: 1, w: 4.2, h: 1.0, base: "#e0b04a", seed: 460 });
    const tb = makeCampTable(3.4, 2.0, 1.1); tb.position.set(-3.6, ctx.heightAt(-3.6, 2.4), 2.4); tb.rotation.y = 0.2; ctx.scene.add(tb);
    const top = ctx.heightAt(-3.6, 2.4) + 1.12;
    [["#8a2d2d", 0], ["#2d5b8a", 1], ["#3b7a45", 2], ["#c9973c", 3]].forEach(([c, i]) => { const bk = makeBook(1.1, 0.8, 0.16, c); bk.position.set(-4.2 + (i % 2) * 0.1, top + 0.08 + i * 0.17, 2.3); bk.rotation.y = 0.15 * (i - 1.5); ctx.scene.add(bk); });
    const ob = makeOpenBook(); ob.scale.setScalar(0.5); ob.position.set(-2.8, top, 2.6); ob.rotation.y = 0.3; ctx.scene.add(ob);
    const cb = makeChalkboard(); cb.scale.setScalar(0.85); cb.position.set(4.8, ctx.heightAt(4.8, 1.2), 1.2); cb.rotation.y = -0.35; ctx.scene.add(cb);
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0, 3.2, 11.0); cam.lookAt(0, 2.3, -3.0);
    return { ctx, cam, o: { exposure: 1.02, bloom: [0.55, 0.8, 0.82], tilt: [0.52, 0.16, 10], highTint: "#ffbf80", shadowTint: "#2a3f6e", vignette: 0.55 } };
  },

  /* Mabi: lima panji bertingkat (Mabinas sampai Mabigus) dan meja musyawarah */
  "mabi-panji-bertingkat"() {
    const ctx = meadow(209, "pagi");
    [["#c2271d", 1.25], ["#2f7fb5", 1.1], ["#e0b04a", 0.95], ["#4b8a45", 0.8], ["#8a5ab5", 0.65]].forEach(([c, s], i) => { const x = -7.2 + i * 3.6, ps = makePennantStaff(c); ps.scale.setScalar(s); ps.position.set(x, ctx.heightAt(x, -5.5), -5.5); ps.rotation.y = -0.2; ctx.scene.add(ps); });
    placeSign(ctx, { x: 0, z: -2.2, rotY: 0, title: "MABI", sub: "bimbing, bantu, konsultasi", dir: 1, w: 4.0, h: 1.0, base: "#e0b04a", seed: 470 });
    const tb = makeCampTable(4.4, 2.2, 1.1); tb.position.set(0, ctx.heightAt(0, 3.2), 3.2); ctx.scene.add(tb);
    const top = ctx.heightAt(0, 3.2) + 1.12;
    const nbk = makeNotebook(); nbk.scale.setScalar(0.4); nbk.position.set(-1.0, top, 3.2); nbk.rotation.y = 0.2; ctx.scene.add(nbk);
    const jr = makeJar("#7fc4e8"); jr.scale.setScalar(1.1); jr.position.set(1.2, top, 3.3); ctx.scene.add(jr);
    [-1.5, 0, 1.5].forEach((x) => { const st = makeStool(); st.position.set(x, ctx.heightAt(x, 5.0), 5.0); ctx.scene.add(st); });
    const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 600);
    cam.position.set(0, 3.2, 11.0); cam.lookAt(0, 1.9, -1.5);
    return { ctx, cam, o: { exposure: 1.05, bloom: [0.3, 0.7, 0.9], tilt: [0.55, 0.16, 9], highTint: "#fff0cc", shadowTint: "#2b5686", vignette: 0.45, sat: 1.1 } };
  },

};

/* ---------- jalankan ---------- */
const build = scenes[sceneName];
if (!build) { document.title = `error: adegan ${sceneName} tidak ada`; throw new Error(`adegan ${sceneName} tidak ada`); }
const { ctx, cam, o } = build();
await new Promise((r) => requestAnimationFrame(r));
const renderer = render(ctx, cam, o);
window.__ready = true;

if (doSave) {
  const out = document.createElement("canvas"); out.width = W; out.height = H;
  const g = out.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(renderer.domElement, 0, 0, W, H);
  const blob = await new Promise((res) => out.toBlob(res, "image/png"));
  const r = await fetch(`/save?name=${encodeURIComponent(sceneName)}`, { method: "POST", body: blob });
  document.title = r.ok ? `saved ${sceneName}` : `save gagal ${r.status}`;
} else {
  document.title = `preview ${sceneName}`;
}
