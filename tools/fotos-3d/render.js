import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const params = new URLSearchParams(location.search);
const sceneName = params.get("scene") ?? "bits";
const SIZE = Number(params.get("size") ?? 1200);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(SIZE, SIZE);
renderer.setPixelRatio(1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;

const key = new THREE.DirectionalLight(0xffffff, 1.6);
key.position.set(-40, 120, 60);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.radius = 6;
key.shadow.bias = -0.0004;
Object.assign(key.shadow.camera, { left: -120, right: 120, top: 120, bottom: -120, near: 1, far: 400 });
scene.add(key);
const fill = new THREE.DirectionalLight(0xffffff, 0.5);
fill.position.set(80, 40, -40);
scene.add(fill);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), new THREE.ShadowMaterial({ opacity: 0.2 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Materiales
const steel = new THREE.MeshPhysicalMaterial({ color: 0xdfe3e8, metalness: 1, roughness: 0.22, clearcoat: 0.3 });
const steelDark = new THREE.MeshPhysicalMaterial({ color: 0xb9bec6, metalness: 1, roughness: 0.3 });
const black = new THREE.MeshPhysicalMaterial({ color: 0x1b1d21, metalness: 0.7, roughness: 0.38, clearcoat: 0.4 });
const gold = new THREE.MeshPhysicalMaterial({ color: 0xd8ab35, metalness: 1, roughness: 0.3, clearcoat: 0.2, side: THREE.DoubleSide });
const goldDark = new THREE.MeshPhysicalMaterial({ color: 0x9c7414, metalness: 1, roughness: 0.4, side: THREE.DoubleSide });

const mesh = (geo, mat) => {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
};

let seed = 7;
const rnd = () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Punta PH2 a lo largo de +Y, con la base en y=0. */
function makeBit(len) {
  const g = new THREE.Group();
  const R_HEX = 3.67;
  const tipLen = 5.6;
  const hexLen = len <= 25 ? len - tipLen - 2 : 20;
  // vástago hexagonal con ranura de sujeción
  const hexA = mesh(new THREE.CylinderGeometry(R_HEX, R_HEX, 7, 6), steel);
  hexA.position.y = 3.5;
  const groove = mesh(new THREE.CylinderGeometry(2.9, 2.9, 1.8, 24), steelDark);
  groove.position.y = 7.9;
  const hexB = mesh(new THREE.CylinderGeometry(R_HEX, R_HEX, hexLen - 8.8, 6), steel);
  hexB.position.y = 8.8 + (hexLen - 8.8) / 2;
  g.add(hexA, groove, hexB);
  // chaflán del hexágono
  const cham = mesh(new THREE.CylinderGeometry(R_HEX * 0.75, R_HEX, 1.2, 6), steel);
  cham.position.y = hexLen + 0.6;
  g.add(cham);
  let y = hexLen + 1.2;
  const shaftLen = len - y - tipLen - 3;
  if (shaftLen > 0.5) {
    const shaft = mesh(new THREE.CylinderGeometry(2.1, 2.1, shaftLen, 32), black);
    shaft.position.y = y + shaftLen / 2;
    g.add(shaft);
    // anillos de la zona de torsión
    for (let i = 0; i < Math.min(6, Math.floor(shaftLen / 6)); i++) {
      const ring = mesh(new THREE.TorusGeometry(2.12, 0.25, 8, 32), black);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = y + 3 + i * 5;
      g.add(ring);
    }
    y += shaftLen;
  }
  // collar plateado antes de la punta
  const collar = mesh(new THREE.CylinderGeometry(2.8, shaftLen > 0.5 ? 2.1 : 3.0, 3, 32), steel);
  collar.position.y = y + 1.5;
  g.add(collar);
  y += 3;
  // núcleo cónico de la punta
  const core = mesh(new THREE.CylinderGeometry(0.3, 1.9, tipLen, 32), steel);
  core.position.y = y + tipLen / 2;
  g.add(core);
  // 4 aletas de la cruz PH2 con dientes antideslizantes
  const fin = new THREE.Shape();
  fin.moveTo(0, 0);
  fin.lineTo(2.75, 0);
  fin.lineTo(2.55, 0.8);
  fin.lineTo(0.35, tipLen);
  fin.lineTo(0, tipLen);
  fin.closePath();
  const finGeo = new THREE.ExtrudeGeometry(fin, { depth: 0.7, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 2 });
  finGeo.translate(0, 0, -0.35);
  for (let k = 0; k < 4; k++) {
    const f = mesh(finGeo, steel);
    f.position.y = y;
    f.rotation.y = (k * Math.PI) / 2;
    g.add(f);
    for (let t = 0; t < 3; t++) {
      const tooth = mesh(new THREE.BoxGeometry(0.35, 0.14, 0.95), black);
      const h = 1.2 + t * 1.2;
      const r = 2.65 - (2.3 * h) / tipLen - 0.1;
      tooth.position.set(Math.cos((k * Math.PI) / 2) * r, y + h, -Math.sin((k * Math.PI) / 2) * r);
      tooth.rotation.y = (k * Math.PI) / 2;
      tooth.rotation.z = 0.35;
      g.add(tooth);
    }
  }
  return g;
}

/** Taco metálico de expansión 6×14 mm. Collarín en y=0 y cuerpo hacia -Y. */
function makeAnchor(spread = 0) {
  const g = new THREE.Group();
  const flange = mesh(new THREE.CylinderGeometry(4.6, 4.2, 0.9, 40), gold);
  flange.position.y = 0.45;
  g.add(flange);
  const len = 13;
  const gap = 0.32;
  for (let k = 0; k < 4; k++) {
    const petal = new THREE.Group();
    const th0 = (k * Math.PI) / 2 + gap / 2;
    const thL = Math.PI / 2 - gap;
    const outer = mesh(new THREE.CylinderGeometry(3, 3, len, 12, 1, true, th0, thL), gold);
    const inner = mesh(new THREE.CylinderGeometry(2.4, 2.4, len, 12, 1, true, th0, thL), goldDark);
    outer.position.y = inner.position.y = -len / 2;
    petal.add(outer, inner);
    // dientes en anillo
    for (let i = 0; i < 4; i++) {
      const ring = mesh(new THREE.TorusGeometry(3.05, 0.32, 6, 12, thL), gold);
      ring.rotation.x = Math.PI / 2;
      ring.rotation.z = -th0 - Math.PI / 2;
      ring.position.y = -3.2 - i * 2.6;
      petal.add(ring);
    }
    // bisagra en la parte superior, abre hacia fuera
    const mid = th0 + thL / 2;
    petal.rotation.set(0, 0, 0);
    const axis = new THREE.Vector3(Math.cos(mid), 0, -Math.sin(mid)).cross(new THREE.Vector3(0, 1, 0)).normalize();
    petal.rotateOnAxis(axis, -spread);
    g.add(petal);
  }
  return g;
}

/** Tornillo de cabeza avellanada 4×16 mm. Cabeza en y=0 y rosca hacia -Y. */
function makeScrew() {
  const g = new THREE.Group();
  const head = mesh(new THREE.CylinderGeometry(3.9, 2, 2.2, 40), gold);
  head.position.y = -1.1;
  g.add(head);
  for (const rot of [0, Math.PI / 2]) {
    const slot = mesh(new THREE.BoxGeometry(4.4, 0.8, 0.9), goldDark);
    slot.position.y = -0.25;
    slot.rotation.y = rot;
    g.add(slot);
  }
  const shank = mesh(new THREE.CylinderGeometry(1.5, 1.5, 15, 24), gold);
  shank.position.y = -2.2 - 7.5;
  g.add(shank);
  const tip = mesh(new THREE.ConeGeometry(1.5, 2.5, 24), gold);
  tip.rotation.x = Math.PI;
  tip.position.y = -2.2 - 15 - 1.2;
  g.add(tip);
  const pts = [];
  const turns = 11;
  for (let i = 0; i <= turns * 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * 1.75, -3 - (i / 24) * 1.35, Math.sin(a) * 1.75));
  }
  const thread = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 24, 0.38, 6), gold);
  g.add(thread);
  return g;
}

const LENGTHS = [25, 50, 65, 70, 75, 90, 100, 120, 150];
const camera = new THREE.PerspectiveCamera(28, 1, 1, 2000);

function lieDown(obj, yRot, height) {
  const holder = new THREE.Group();
  obj.rotation.z = Math.PI / 2;
  holder.add(obj);
  holder.rotation.y = yRot;
  holder.position.y = height;
  return holder;
}

function bitRow(x0, zFrom, zStep, yRot = 0) {
  LENGTHS.slice().reverse().forEach((len, i) => {
    const h = lieDown(makeBit(len), yRot, 3.67);
    h.position.set(x0, 0, zFrom + i * zStep);
    h.position.y = 3.67;
    scene.add(h);
  });
}
function anchorPile(cx, cz, r, n) {
  for (let i = 0; i < n; i++) {
    const isScrew = i % 3 === 2;
    const o = isScrew ? makeScrew() : makeAnchor(0.04);
    const holder = lieDown(o, rnd() * Math.PI * 2, isScrew ? 3.9 : 4.6);
    const a = rnd() * Math.PI * 2;
    const rr = 4 + rnd() * r;
    holder.position.x = cx + Math.cos(a) * rr;
    holder.position.z = cz + Math.sin(a) * rr * 0.85;
    holder.position.y += i > n * 0.62 ? 7 : 0;
    holder.rotation.x = (rnd() - 0.5) * 0.25;
    scene.add(holder);
  }
}

const scenes = {
  bits() {
    bitRow(78, -44, 11, 0.0);
    camera.fov = 22;
    camera.position.set(-20, 210, 250);
    camera.lookAt(2, 0, 0);
  },
  tip() {
    const h = lieDown(makeBit(50), 0, 3.67);
    h.position.set(10, 3.67, 0);
    scene.add(h);
    const s = makeScrew();
    s.rotation.z = -Math.PI / 2;
    s.position.set(-44.5, 3.9, 0);
    scene.add(s);
    camera.fov = 22;
    camera.position.set(-10, 30, 78);
    camera.lookAt(-36, 3, 0);
  },
  anchors() {
    anchorPile(0, 0, 34, 16);
    camera.position.set(0, 125, 100);
    camera.lookAt(0, 0, 0);
  },
  expand() {
    const a = makeAnchor(0);
    a.position.set(-17, 13.5, 0);
    const s2 = makeScrew();
    s2.position.set(-17, 40, 0);
    const b = makeAnchor(0.17);
    b.position.set(17, 13.5, 0);
    const s = makeScrew();
    s.position.set(17, 14.6, 0);
    scene.add(a, b, s, s2);
    camera.fov = 30;
    camera.position.set(0, 38, 105);
    camera.lookAt(0, 18, 0);
  },
  kit() {
    bitRow(15, -52, 10.5);
    anchorPile(62, 8, 26, 12);
    camera.position.set(0, 360, 230);
    camera.lookAt(-5, 0, 0);
  },
};

function fit(dir, margin = 1.12) {
  scene.updateMatrixWorld(true);
  const box = new THREE.Box3();
  scene.traverse((o) => { if (o.isMesh && o !== ground) box.expandByObject(o); });
  const sphere = box.getBoundingSphere(new THREE.Sphere());
  const dist = (sphere.radius * margin) / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2));
  camera.position.copy(sphere.center).add(dir.clone().normalize().multiplyScalar(dist));
  camera.lookAt(sphere.center);
}
const views = { bits: [0, 1.2, 1], tip: [0.35, 0.5, 1], anchors: [0, 1.25, 1], expand: [0, 0.35, 1], kit: [0, 1.6, 1] };
scenes[sceneName]();
fit(new THREE.Vector3(...views[sceneName]), sceneName === "tip" ? 0.9 : 1.05);
camera.updateProjectionMatrix();
renderer.render(scene, camera);
window.done = true;
