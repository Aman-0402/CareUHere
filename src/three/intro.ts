// The opening scene: blocks fly together into a medical cross, a heart starts to beat and a pulse line runs past.
import { CatmullRomCurve3, ExtrudeGeometry, Group, Shape, SphereGeometry, TubeGeometry, Vector3 } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { add, mat } from "./kit";
import { makeStudio } from "./studio";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const settle = (t: number, a: number, b: number) => {
  const v = clamp((t - a) / (b - a)) - 1;
  return 1 + v * v * (2.4 * v + 1.4);
};

export function startIntro(host: HTMLElement) {
  const studio = makeStudio(host, { fov: 30, shadows: false });
  const { renderer, scene, camera } = studio;
  const all = new Group();
  scene.add(all);

  const blue = mat(0x3b7bea, { roughness: 0.18, metalness: 0.25 });
  const white = mat(0xf4f7ff, { roughness: 0.25 });
  const cube = new RoundedBoxGeometry(0.98, 0.98, 0.98, 4, 0.16);
  const blocks = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, y], i) => {
    const block = add(all, cube, i ? blue : white, x, y, 0, false);
    const from = new Vector3((x || (i % 2 ? 0.7 : -0.7)) * 9, (y || 0.8) * 7, 6 - i * 2);
    return { block, home: new Vector3(x, y, 0), from, at: 0.1 + i * 0.12 };
  });

  const shape = new Shape();
  shape.moveTo(0, -0.42);
  shape.bezierCurveTo(-0.75, 0.05, -0.45, 0.62, 0, 0.26);
  shape.bezierCurveTo(0.45, 0.62, 0.75, 0.05, 0, -0.42);
  const heart = add(all, new ExtrudeGeometry(shape, { depth: 0.18, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.09, bevelSegments: 4, curveSegments: 32 }),
    mat(0xe8364f, { roughness: 0.2, metalness: 0.2, emissive: 0x6b0a18 }), 0, 0, 0.55, false);

  const pulse: [number, number][] = [[-9, 0], [-4.2, 0], [-3.6, 0.25], [-3.2, 0], [-2.7, -0.4], [-2.35, 1.5], [-1.95, -0.9], [-1.55, 0], [-0.8, 0], [0, 0], [1.5, 0], [2, 0.35], [2.4, 0], [2.75, -0.35], [3.1, 1.3], [3.45, -0.8], [3.8, 0], [9, 0]];
  const curve = new CatmullRomCurve3(pulse.map(([x, y]) => new Vector3(x, y - 0.15, -0.8)), false, "catmullrom", 0.05);
  const line = new TubeGeometry(curve, 500, 0.05, 8);
  const glow = mat(0x66f0b0, { emissive: 0x2ad98a, emissiveIntensity: 1.6 });
  add(all, line, glow, 0, 0, 0, false);
  const tip = add(all, new SphereGeometry(0.14, 20, 16), mat(0xffffff, { emissive: 0xaaffd8, emissiveIntensity: 2.5 }), 0, 0, 0, false);
  const total = line.index!.count;

  let distance = 15;
  studio.fit((aspect) => (distance = Math.max(14, 6.2 / (Math.tan((15 * Math.PI) / 180) * aspect))));

  let frame = 0;
  const t0 = performance.now();
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const t = (now - t0) / 1000;
    for (const b of blocks) {
      const k = settle(t, b.at, b.at + 0.8);
      b.block.visible = t >= b.at;
      b.block.position.lerpVectors(b.from, b.home, k);
      b.block.rotation.set((1 - k) * 3, (1 - k) * 2, 0);
    }
    const born = settle(t, 1.25, 1.75);
    const beat = Math.max(0, Math.sin(t * 7.5)) ** 8 * 0.16;
    heart.visible = t >= 1.25;
    heart.scale.setScalar(Math.max(0.001, born * (1 + beat)) * 1.15);
    for (const b of blocks) b.block.scale.setScalar(1 + beat * 0.25);
    const drawn = clamp((t - 1.3) / 1.6);
    line.setDrawRange(0, Math.floor((drawn * total) / 6) * 6);
    tip.visible = drawn > 0 && drawn < 1;
    if (tip.visible) curve.getPointAt(drawn, tip.position);
    all.rotation.y = Math.sin(t * 0.9) * 0.22;
    camera.position.set(0, 0.6, distance - clamp((t - 2.6) / 1.4) * 2);
    camera.lookAt(0, -0.55, 0);
    renderer.render(scene, camera);
  };
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    studio.dispose();
  };
}
