// Browser part of the water cooler videos: the app's own three robots (spark, Codex pet,
// OpenCode TARS), bundled by watercooler.mjs.
// Everything is driven by the time `t` (no clocks, no Math.random), so frames can be rendered one by one.
import { AmbientLight, BoxGeometry, CircleGeometry, CylinderGeometry, DirectionalLight, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, Plane, Raycaster, Scene, SphereGeometry, Vector2, Vector3, WebGLRenderer } from "three";
import { getAvatar } from "../../src/world/avatar";
import { tarsParts, TARS_HEIGHT } from "../../src/world/tars";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const W = 1080, H = 1920;
const avatar = getAvatar("spark");
const geo = avatar.build();

const box = (w, h, d, x = 0, y = 0, z = 0) => { const g = new BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
// Codex pet, same boxes as the office (src/world/World.tsx).
const codexHead = mergeGeometries([box(0.82, 0.52, 0.52), box(0.58, 0.12, 0.52, 0, 0.31), box(0.96, 0.3, 0.52), box(0.16, 0.14, 0.52, -0.48, -0.04), box(0.16, 0.14, 0.52, 0.48, -0.04)]);
const codexBody = box(0.48, 0.28, 0.38);
const codexVisor = box(0.66, 0.28, 0.04);
const chevron = (side) => mergeGeometries([box(0.055, 0.07, 0.025, side * 0.18, 0.07), box(0.055, 0.07, 0.025, side * 0.13, 0), box(0.055, 0.07, 0.025, side * 0.18, -0.07)]);
const codexEyes = mergeGeometries([chevron(-1), chevron(1)]);
const tars = tarsParts();
const antennaG = new CylinderGeometry(0.025, 0.025, 0.2, 8);
const beadG = new SphereGeometry(0.075, 16, 12);
const shadowG = new CircleGeometry(0.6, 32);
const wheelG = new CylinderGeometry(0.22, 0.22, 0.16, 20); wheelG.rotateZ(Math.PI / 2);
const HEAD = { spark: 1.2, codex: 1.15, tars: 1.25 };

/** One robot of the given type, feet at y = 0, facing -z. Returns the group and the parts that move. */
function makeBot(type, color, kart) {
  const body = new Group(), parts = {};
  const mat = new MeshStandardMaterial({ color, roughness: 0.55 });
  const dark = new MeshStandardMaterial({ color: "#39445a", roughness: 0.6 });
  const add = (name, g, m, x = 0, y = 0, z = 0) => { const mesh = new Mesh(g, m); mesh.position.set(x, y, z); body.add(mesh); if (name) parts[name] = mesh; return mesh; };
  const part = (name, m) => add(name, geo[name], m, ...avatar.layout[name]);
  if (type === "tars") { // OpenCode: frame and swinging side slabs around a dark window
    const y = TARS_HEIGHT / 2 + 0.09;
    add("frame", tars.frame, mat, 0, y);
    add("face", tars.face, new MeshBasicMaterial({ color: "#0b0f17" }), 0, y + 0.02);
    add("sides", tars.side, mat, 0, y);
  } else if (type === "codex") { // cloud helmet, terminal visor, cyan chevron eyes
    add("head", codexHead, mat, 0, 0.74);
    add("body", codexBody, mat, 0, 0.38);
    add("screen", codexVisor, new MeshStandardMaterial({ color: "#111a46", roughness: 0.3 }), 0, 0.74, -0.306);
    add("visor", codexEyes, new MeshBasicMaterial({ color: "#55f6f2" }), 0, 0.74, -0.332);
    part("legsA", dark); part("legsB", dark); part("arms", dark);
  } else { // spark bot
    for (const name of avatar.parts) part(name, name === "visor" ? new MeshBasicMaterial({ color: "#0b0e13" }) : name === "body" ? mat : dark);
    add(null, antennaG, dark, 0, 0.99);
    add(null, beadG, new MeshBasicMaterial({ color }), 0, 1.13);
  }
  body.position.y = -0.09; // the legs end a little above the avatar's origin
  const wrap = new Group(); wrap.add(body);
  if (kart) {
    body.position.y += 0.3;
    wrap.add(new Mesh(box(1.1, 0.16, 1.5, 0, 0.27), new MeshStandardMaterial({ color: "#c3cbdb", roughness: 0.4 })));
    const tyre = new MeshStandardMaterial({ color: "#1b2030", roughness: 0.8 });
    for (const x of [-0.62, 0.62]) for (const z of [-0.5, 0.5]) { const w = new Mesh(wheelG, tyre); w.position.set(x, 0.22, z); wrap.add(w); }
  }
  return { wrap, parts };
}

function lights(scene) {
  scene.add(new AmbientLight("#aab8d8", 1.5));
  const sun = new DirectionalLight("#ffffff", 2.4); sun.position.set(-4, 8, 7); scene.add(sun);
  const rim = new DirectionalLight("#4fd1c5", 1.6); rim.position.set(7, 3, -5); scene.add(rim);
}

/** A head-and-shoulders picture of one bot (data URL), for the chat header. */
function portrait(type, color) {
  const r = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setSize(240, 240, false);
  const scene = new Scene(); lights(scene);
  const bot = makeBot(type, color); bot.wrap.rotation.y = Math.PI + 0.45; scene.add(bot.wrap);
  const cam = new PerspectiveCamera(24, 1, 0.1, 50); cam.position.set(0, 1.4, 4.2); cam.lookAt(0, 0.6, 0);
  r.render(scene, cam);
  const url = r.domElement.toDataURL();
  r.dispose(); r.forceContextLoss();
  return url;
}

function init(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(W, H, false);
  const scene = new Scene(); lights(scene);
  const camera = new PerspectiveCamera(30, W / H, 0.1, 100);
  camera.position.set(0, 5, 19);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const ray = new Raycaster();

  /** World point that shows at screen pixel (sx, sy) on the plane z. */
  function worldAt(sx, sy, z) {
    ray.setFromCamera(new Vector2((sx / W) * 2 - 1, 1 - (sy / H) * 2), camera);
    return ray.ray.intersectPlane(new Plane(new Vector3(0, 0, 1), -z), new Vector3());
  }

  const bots = [];
  /** One bot with its feet at screen pixel (sx, sy); a spark bot is `px` pixels wide. `pose(t)` returns null to hide it. */
  function addBot({ type = "spark", color, sx = 540, sy = 1500, z = 0, px = 200, kart = false, pose }) {
    const { wrap, parts } = makeBot(type, color, kart);
    const root = new Group(), inner = new Group(); inner.add(wrap); root.add(inner);
    const shadow = new Mesh(shadowG, new MeshBasicMaterial({ color: "#000000", transparent: true, opacity: 0.4, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; root.add(shadow);
    const at = worldAt(sx, sy, z);
    const dist = camera.position.distanceTo(at);
    const ppu = H / 2 / (Math.tan((camera.fov * Math.PI) / 360) * dist);
    root.position.copy(at); root.scale.setScalar(px / (1.15 * ppu));
    scene.add(root);
    bots.push({ root, inner, parts, shadow, type, pose, sx, sy, z });
    return bots.length - 1;
  }

  /** Poses every bot for time t. A pose may give sx / sy to move it. Returns the screen position above each head. */
  function render(t) {
    const heads = bots.map((b) => {
      const p = b.pose(t);
      b.root.visible = !!p;
      if (!p) return null;
      b.root.position.copy(worldAt(p.sx ?? b.sx, p.sy ?? b.sy, b.z));
      b.inner.position.y = (p.hop || 0) + (p.dy || 0);
      const sq = p.squash || 0;
      b.inner.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5);
      b.inner.rotation.y = Math.PI + (p.turn || 0); // the avatars face away at rotation 0
      b.inner.rotation.z = p.tilt || 0;
      const q = b.parts;
      if (q.arms) { q.arms.rotation.z = p.arms || 0; q.arms.position.y = avatar.layout.arms[1] + (p.armsUp || 0); }
      if (q.legsA) { q.legsA.rotation.x = p.legs || 0; q.legsB.rotation.x = -(p.legs || 0); }
      if (q.sides) q.sides.rotation.x = (p.legs || 0) * 0.8 + (p.armsUp || 0);
      if (q.visor) q.visor.scale.y = p.blink ? 0.12 : 1;
      b.shadow.scale.setScalar(Math.max(0.35, 1 - (p.hop || 0) * 0.6));
      b.root.updateMatrixWorld(true);
      const v = new Vector3(0, HEAD[b.type] + b.inner.position.y, 0).applyMatrix4(b.root.matrixWorld).project(camera);
      return { x: ((v.x + 1) / 2) * W, y: ((1 - v.y) / 2) * H };
    });
    renderer.render(scene, camera);
    return heads;
  }
  return { addBot, render };
}

window.WC = { init, portrait };
