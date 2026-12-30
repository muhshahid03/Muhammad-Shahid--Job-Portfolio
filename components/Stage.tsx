"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * One fixed WebGL canvas behind the page. Each [data-scene] element on the page is a "stage": the canvas draws that
 * scene inside the stage's rectangle and drives it from the scroll position, so every cube sits exactly where the
 * layout says. Scenes: hero (loose cubes gather into a line of blocks), map (lines fan out to clusters), systems (one core cube
 * with satellites that fly in). Only scenes that are on screen are drawn.
 */

const RED = 0x1f4fd8;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BOX = new THREE.BoxGeometry(1, 1, 1);
const tint = (m: THREE.InstancedMesh, r: () => number) => {
  const c = new THREE.Color();
  for (let i = 0; i < m.count; i++) m.setColorAt(i, c.setRGB(0.8 + r() * 0.08, 0.87 + r() * 0.08, 0.96 + r() * 0.04));
  if (m.instanceColor) m.instanceColor.needsUpdate = true;
};
const mat = () => new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true });

/** A blocky shape: a random walk over a small grid, so every cluster looks different but stays "built from cubes". */
function shape(seed: number, n: number, span = 3): [number, number, number][] {
  const r = rng(seed);
  const set = new Map<string, [number, number, number]>();
  let p: [number, number, number] = [0, 0, 0];
  set.set("0,0,0", p);
  while (set.size < n) {
    const ax = Math.floor(r() * 3);
    const q = [...p] as [number, number, number];
    q[ax] += r() < 0.5 ? -1 : 1;
    if (Math.abs(q[0]) > span || Math.abs(q[1]) > span || Math.abs(q[2]) > Math.max(1, span - 1)) continue;
    p = q;
    set.set(q.join(","), q);
  }
  return [...set.values()];
}

interface Ctx {
  W: number;
  H: number;
  t: number;
  still: boolean;
}
interface Scene {
  el: HTMLElement;
  track: HTMLElement;
  group: THREE.Group;
  update(p: number, rect: DOMRect, c: Ctx, wx: (fx: number) => number, wy: (fy: number) => number): void;
}

const dummy = new THREE.Object3D();
const iso = { x: 0.62, y: -0.78 };

/* ---------- hero: loose cubes drift in from the left, gather into solid blocks and travel right in a steady line ---------- */
const BLOCKS = 4;
const SIDE = 4; // cubes along each edge of a block
const CYCLE = 14; // seconds for a block to cross the screen

function heroScene(el: HTMLElement): Scene {
  const r = rng(7);

  // ambient dust on the left that keeps flowing right
  const phone = matchMedia("(max-width: 700px)").matches;
  const N = phone ? 110 : 320; // fewer cubes on phones
  const side = phone ? 3 : SIDE;
  // a tap or swipe pushes the flow forward
  let kick = 0;
  let boost = 0;
  addEventListener("pointerdown", () => { if (el.getBoundingClientRect().bottom > 0) kick = 1; }, { passive: true });
  const cloud = new THREE.InstancedMesh(BOX, mat(), N);
  cloud.frustumCulled = false;
  tint(cloud, r);
  const dust = Array.from({ length: N }, () => ({
    x: r(),
    y: r(),
    z: (r() - 0.5) * 160,
    s: 4 + r() * 8,
    rx: r() * 6,
    ry: r() * 6,
    sp: 0.015 + r() * 0.035,
    ph: r() * 6.28,
  }));

  // the blocks: each cube has its own loose starting spot and arrival delay
  const cells: THREE.Vector3[] = [];
  const h = (side - 1) / 2;
  for (let x = 0; x < side; x++) for (let y = 0; y < side; y++) for (let z = 0; z < side; z++) cells.push(new THREE.Vector3(x - h, y - h, z - h));
  const col = new THREE.Color();
  const blocks = Array.from({ length: BLOCKS }, () => {
    const mesh = new THREE.InstancedMesh(BOX, mat(), cells.length);
    mesh.frustumCulled = false;
    cells.forEach((_, i) => mesh.setColorAt(i, r() < 0.34 ? col.setRGB(0.46, 0.6, 0.92) : col.setRGB(0.88, 0.93, 1)));
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    const loose = cells.map(() => ({ x: -0.04 + Math.pow(r(), 1.4) * 0.3, y: 0.04 + r() * 0.92, z: (r() - 0.5) * 200, rx: r() * 6, ry: r() * 6, delay: r() * 0.45 }));
    return { mesh, loose };
  });

  const group = new THREE.Group();
  group.add(cloud, ...blocks.map((b) => b.mesh));
  const tilt = new THREE.Euler();
  const tiltQ = new THREE.Quaternion();
  const looseQ = new THREE.Quaternion();
  const looseE = new THREE.Euler();
  const target = new THREE.Vector3();

  return {
    el,
    track: (el.closest(".track") as HTMLElement) ?? el,
    group,
    update(p, rect, c, wx, wy) {
      const sc = Math.min(1.25, Math.max(0.55, rect.width / 1000));
      const q = ease(clamp(p / 0.85)); // scrolling breaks everything apart again
      boost += kick * 0.08;
      kick *= 0.94;
      const t = c.still ? 0 : c.t + boost;

      dust.forEach((d, i) => {
        const u = (d.x + t * d.sp) % 1;
        const x = wx(u * 0.42 - 0.03) - q * 500 * sc;
        const y = wy(d.y) + Math.sin(t * 0.6 + d.ph) * 8 + q * (d.y - 0.5) * -600 * sc;
        dummy.position.set(x, y, d.z + q * 300);
        dummy.rotation.set(d.rx + t * 0.4, d.ry + t * 0.3, 0);
        dummy.scale.setScalar(d.s * sc * clamp(u / 0.1) * clamp((1 - u) / 0.35));
        dummy.updateMatrix();
        cloud.setMatrixAt(i, dummy.matrix);
      });
      cloud.instanceMatrix.needsUpdate = true;
      (cloud.material as THREE.Material).opacity = 1 - q;

      const size = (phone ? 28 : 23) * sc;
      blocks.forEach((b, n) => {
        const u = (n / BLOCKS + t / CYCLE + 0.1) % 1;
        const cx = wx(lerp(0.1, 1.14, u));
        const cy = wy(0.52);
        tilt.set(0.3, -0.42 + Math.sin(t * 0.5 + n) * 0.12, 0);
        tiltQ.setFromEuler(tilt);
        const gather = clamp(u / 0.34);
        b.loose.forEach((l, i) => {
          const a = ease(clamp((gather - l.delay) / 0.55));
          target.copy(cells[i]).multiplyScalar(size).applyQuaternion(tiltQ);
          dummy.position.set(
            lerp(wx(l.x), cx + target.x, a) + q * cells[i].x * 220 * sc,
            lerp(wy(l.y), cy + target.y, a) + q * cells[i].y * 220 * sc,
            lerp(l.z, target.z, a),
          );
          looseQ.setFromEuler(looseE.set(l.rx + t * 0.5, l.ry + t * 0.4, 0));
          dummy.quaternion.slerpQuaternions(looseQ, tiltQ, a);
          dummy.scale.setScalar(lerp(9 * sc, size * 0.9, a) * clamp(u / 0.05) * (1 - q * 0.5));
          dummy.updateMatrix();
          b.mesh.setMatrixAt(i, dummy.matrix);
        });
        b.mesh.instanceMatrix.needsUpdate = true;
        (b.mesh.material as THREE.Material).opacity = clamp(1 - q * 1.3);
      });
    },
  };
}

/* ---------- map: one dot, lines fan out to six clusters ---------- */
export const MAP_POINTS: { label: string; fx: number; fy: number }[] = [
  { label: "Amazon", fx: 0.1, fy: 0.5 },
  { label: "eBay", fx: 0.26, fy: 0.72 },
  { label: "Walmart", fx: 0.42, fy: 0.86 },
  { label: "Shopify", fx: 0.58, fy: 0.86 },
  { label: "B2B platforms", fx: 0.74, fy: 0.72 },
  { label: "Vendor files", fx: 0.9, fy: 0.5 },
];
function mapScene(el: HTMLElement): Scene {
  const r = rng(31);
  const group = new THREE.Group();
  const clusters = MAP_POINTS.map((pt, i) => {
    const cells = shape(60 + i * 7, 9 + (i % 3) * 3, 2);
    const m = new THREE.InstancedMesh(BOX, mat(), cells.length);
    m.frustumCulled = false;
    tint(m, r);
    const g = new THREE.Group();
    g.add(m);
    group.add(g);
    return { cells, m, g };
  });
  const lineGeo = new THREE.BufferGeometry();
  const lp = new Float32Array(MAP_POINTS.length * 6);
  lineGeo.setAttribute("position", new THREE.BufferAttribute(lp, 3));
  const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: RED }));
  lines.frustumCulled = false;
  const dotGeo = new THREE.SphereGeometry(1, 16, 12);
  const dotMat = new THREE.MeshBasicMaterial({ color: RED, transparent: true });
  const dot = new THREE.Mesh(dotGeo, dotMat);
  const beads = new THREE.InstancedMesh(dotGeo, new THREE.MeshBasicMaterial({ color: RED }), MAP_POINTS.length * 4);
  beads.frustumCulled = false;
  group.add(lines, dot, beads);

  return {
    el,
    track: (el.closest(".track") as HTMLElement) ?? el,
    group,
    update(p, rect, c, wx, wy) {
      const k = clamp(rect.width / 1000, 0.5, 1.3);
      const ox = wx(0.5);
      const oy = wy(0.15);
      dot.position.set(ox, oy, 0);
      dot.scale.setScalar(7 * k);
      let bi = 0;
      clusters.forEach((cl, i) => {
        const a = 0.08 + i * 0.1;
        const t = ease(clamp((p - a) / 0.22));
        const tx = wx(MAP_POINTS[i].fx);
        const ty = wy(MAP_POINTS[i].fy) + 14 * k;
        lp.set([ox, oy, 0, lerp(ox, tx, t), lerp(oy, ty, t), 0], i * 6);
        for (let b = 0; b < 4; b++) {
          const u = ((b + 1) / 5) * t;
          dummy.position.set(lerp(ox, tx, u), lerp(oy, ty, u), 1);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.setScalar(t > (b + 1) / 5 ? 2.6 * k : 0.001);
          dummy.updateMatrix();
          beads.setMatrixAt(bi++, dummy.matrix);
        }
        const u = 12 * k;
        const grow = ease(clamp((p - a - 0.12) / 0.2));
        cl.cells.forEach((v, j) => {
          dummy.position.set(v[0] * u, v[1] * u, v[2] * u);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.setScalar(u * 0.95 * grow + 0.001);
          dummy.updateMatrix();
          cl.m.setMatrixAt(j, dummy.matrix);
        });
        cl.m.instanceMatrix.needsUpdate = true;
        cl.g.position.set(tx, ty - 8 * k, 0);
        cl.g.rotation.set(iso.x, iso.y + (c.still ? 0 : Math.sin(c.t * 0.4 + i) * 0.15), 0);
        (cl.m.material as THREE.Material).opacity = 1;
      });
      beads.instanceMatrix.needsUpdate = true;
      lineGeo.attributes.position.needsUpdate = true;
      dotMat.opacity = 1;
    },
  };
}

/* ---------- systems: a core cube, satellites fly in and connect ---------- */
function systemsScene(el: HTMLElement): Scene {
  const r = rng(99);
  const group = new THREE.Group();
  const core: [number, number, number][] = [];
  for (let x = -2; x < 2; x++) for (let y = -2; y < 2; y++) for (let z = -2; z < 2; z++) core.push([x + 0.5, y + 0.5, z + 0.5]);
  const coreMesh = new THREE.InstancedMesh(BOX, mat(), core.length);
  coreMesh.frustumCulled = false;
  tint(coreMesh, r);
  const coreGrp = new THREE.Group();
  coreGrp.add(coreMesh);
  group.add(coreGrp);

  const SAT = 10;
  const sats = Array.from({ length: SAT }, (_, i) => {
    const cells = shape(200 + i * 3, 4 + (i % 4) * 2, 1);
    const m = new THREE.InstancedMesh(BOX, mat(), cells.length);
    m.frustumCulled = false;
    tint(m, r);
    const g = new THREE.Group();
    g.add(m);
    group.add(g);
    const ang = (i / SAT) * Math.PI * 2 + 0.3;
    const rad = 0.62 + (i % 3) * 0.13;
    return { cells, m, g, tx: Math.cos(ang) * rad, ty: Math.sin(ang) * rad * 0.82, sx: (r() - 0.5) * 3, sy: (r() - 0.5) * 3 };
  });
  const lineGeo = new THREE.BufferGeometry();
  const lp = new Float32Array(SAT * 6);
  lineGeo.setAttribute("position", new THREE.BufferAttribute(lp, 3));
  const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: RED, transparent: true, opacity: 0.9 }));
  lines.frustumCulled = false;
  group.add(lines);

  return {
    el,
    track: (el.closest(".track") as HTMLElement) ?? el,
    group,
    update(p, rect, c, wx, wy) {
      const k = clamp(Math.min(rect.width / 1000, rect.height / 560), 0.4, 1.3);
      const cx = wx(0.5);
      const cy = wy(0.5);
      const half = Math.min(rect.width * 0.46, rect.height * 0.62);
      const u = 19 * k;
      const built = ease(clamp(p / 0.2));
      core.forEach((v, j) => {
        dummy.position.set(v[0] * u, v[1] * u, v[2] * u);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(u * 0.96 * built + 0.001);
        dummy.updateMatrix();
        coreMesh.setMatrixAt(j, dummy.matrix);
      });
      coreMesh.instanceMatrix.needsUpdate = true;
      coreGrp.position.set(cx, cy, 0);
      coreGrp.rotation.set(iso.x, iso.y + (c.still ? 0 : c.t * 0.2), 0);
      const dir = new THREE.Vector3();
      sats.forEach((s, i) => {
        const a = 0.06 + i * 0.05;
        const t = ease(clamp((p - a) / 0.3));
        const x = lerp(cx + s.sx * rect.width, cx + s.tx * half * (rect.width / rect.height > 1.4 ? 1.25 : 1), t);
        const y = lerp(cy + s.sy * rect.height, cy + s.ty * half * 0.62, t);
        s.g.position.set(x, y, 0);
        s.g.rotation.set(iso.x + (1 - t) * 3, iso.y + (1 - t) * 4 + (c.still ? 0 : Math.sin(c.t * 0.5 + i) * 0.2), 0);
        const su = 10 * k;
        s.cells.forEach((v, j) => {
          dummy.position.set(v[0] * su, v[1] * su, v[2] * su);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.setScalar(su * 0.95);
          dummy.updateMatrix();
          s.m.setMatrixAt(j, dummy.matrix);
        });
        s.m.instanceMatrix.needsUpdate = true;
        (s.m.material as THREE.Material).opacity = clamp(t * 3);
        const lt = ease(clamp((p - a - 0.18) / 0.2));
        dir.set(x - cx, y - cy, 0);
        lp.set([cx, cy, 0, cx + dir.x * lt, cy + dir.y * lt, 0], i * 6);
      });
      lineGeo.attributes.position.needsUpdate = true;
    },
  };
}

export default function Stage() {
  const host = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = host.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: innerWidth > 700, powerPreference: "low-power" });
    } catch {
      return; // no WebGL: the page still works, only the cubes are missing
    }
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    scene.add(new THREE.AmbientLight(0xffffff, 1.55));
    const sun = new THREE.DirectionalLight(0xffffff, 1.6);
    sun.position.set(-300, 500, 700);
    scene.add(sun);
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -3000, 3000);

    const builders: Record<string, (el: HTMLElement) => Scene> = { hero: heroScene, map: mapScene, systems: systemsScene };
    const scenes: Scene[] = [];
    document.querySelectorAll<HTMLElement>("[data-scene]").forEach((el) => {
      const b = builders[el.dataset.scene ?? ""];
      if (b) {
        const s = b(el);
        s.group.visible = false;
        scene.add(s.group);
        scenes.push(s);
      }
    });

    let W = 0;
    let H = 0;
    const resize = () => {
      W = innerWidth;
      H = innerHeight;
      renderer.setPixelRatio(Math.min(devicePixelRatio, W < 700 ? 1.25 : 1.5));
      renderer.setSize(W, H, false);
      cam.left = -W / 2;
      cam.right = W / 2;
      cam.top = H / 2;
      cam.bottom = -H / 2;
      cam.updateProjectionMatrix();
    };
    resize();
    addEventListener("resize", resize);

    let raf = 0;
    let running = true;
    const t0 = performance.now();
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const c: Ctx = { W, H, t: (performance.now() - t0) / 1000, still };
      let any = false;
      for (const s of scenes) {
        const rect = s.el.getBoundingClientRect();
        const vis = rect.bottom > -100 && rect.top < H + 100;
        s.group.visible = vis;
        if (!vis) continue;
        any = true;
        const tr = s.track === s.el ? rect : s.track.getBoundingClientRect();
        const span = tr.height - H;
        const p = span > 1 ? clamp(-tr.top / span) : clamp((H - tr.top) / (H + tr.height));
        s.update(p, rect, c, (fx) => rect.left + fx * rect.width - W / 2, (fy) => -(rect.top + fy * rect.height - H / 2));
      }
      if (any) renderer.render(scene, cam);
      else renderer.clear();
    };
    raf = requestAnimationFrame(frame);
    const onVis = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      renderer.dispose();
    };
  }, []);

  return <canvas ref={host} className="stage-canvas" aria-hidden="true" />;
}
