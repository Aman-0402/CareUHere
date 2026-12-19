// The camera for the clinic model: the whole building, or flown in to one room. Drag to turn, tap a room to pick it.
import { Raycaster, Vector2, Vector3, Plane } from "three";
import { buildClinic, PLACES, ROOMS, type RoomId } from "./clinic";
import { makeStudio } from "./studio";

export type TourView = { focus: (room: RoomId | null) => void; dispose: () => void };

/** Where the camera sits and what it looks at, for a room or (null) the whole clinic. */
export function viewpoint(room: RoomId | null, turn: number, aspect: number) {
  const look = new Vector3();
  let distance: number;
  let height: number;
  let angle = turn;
  if (!room) {
    look.set(0, 0, 2.2);
    distance = Math.max(29, 41 / Math.max(aspect, 0.6));
    height = 0.72;
    angle += 0.3;
  } else {
    const [x, z] = PLACES[room];
    const van = room === "home-visit";
    look.set(van ? x - 0.6 : x, 0.7, van ? z : z - 0.3);
    distance = (van ? 9 : 9.4) * Math.max(1, 1.25 / aspect);
    height = van ? 0.45 : room === "reception" ? 1 : 0.8;
    angle += van ? 0.25 : room === "blood-tests" || room === "general-check-up" ? 0.3 : room === "reception" ? 0.1 : -0.2;
  }
  const eye = new Vector3(Math.sin(angle) * Math.cos(height) * distance, Math.sin(height) * distance, Math.cos(angle) * Math.cos(height) * distance).add(look);
  return { eye, look };
}

export function startTour(host: HTMLElement, onPick: (room: RoomId) => void): TourView {
  const studio = makeStudio(host, { fov: 34 });
  const { renderer, scene, camera, canvas, sun, ambient } = studio;
  renderer.toneMappingExposure = 0.82;
  ambient.intensity = 0.4;
  sun.position.set(8, 16, 10);
  const clinic = buildClinic();
  scene.add(clinic.group);

  let room: RoomId | null = null;
  let turn = 0;
  let aspect = 1.6;
  studio.fit((a) => (aspect = a));
  const eye = viewpoint(null, 0, aspect).eye.multiplyScalar(1.3);
  const look = new Vector3(0, 0, 2.2);

  let drag: { x: number; start: number } | null = null;
  const down = (e: PointerEvent) => (drag = { x: e.clientX, start: e.clientX });
  const move = (e: PointerEvent) => {
    if (!drag) return;
    turn = Math.max(-0.9, Math.min(0.9, turn - (e.clientX - drag.x) * 0.005));
    drag.x = e.clientX;
  };
  const ray = new Raycaster();
  const ground = new Plane(new Vector3(0, 1, 0), 0);
  const up = (e: PointerEvent) => {
    // A press that did not travel is a tap on a room.
    if (drag && Math.abs(e.clientX - drag.start) < 6) {
      const box = canvas.getBoundingClientRect();
      ray.setFromCamera(new Vector2(((e.clientX - box.left) / box.width) * 2 - 1, -((e.clientY - box.top) / box.height) * 2 + 1), camera);
      const at = ray.ray.intersectPlane(ground, new Vector3());
      const hit = at && ROOMS.find((id) => Math.abs(at.x - PLACES[id][0]) < 2.65 && Math.abs(at.z - PLACES[id][1]) < (id === "home-visit" ? 1.8 : 2.65));
      if (hit) onPick(hit);
    }
    drag = null;
  };
  const cancel = () => (drag = null);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", cancel);
  canvas.addEventListener("pointerleave", cancel);

  let visible = false;
  const seen = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { rootMargin: "100px" });
  seen.observe(host);

  let frame = 0;
  let last = performance.now();
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!visible || document.documentElement.classList.contains("intro")) return;
    const t = now / 1000;
    const goal = viewpoint(room, turn + (room ? Math.sin(t * 0.35) * 0.05 : Math.sin(t * 0.18) * 0.12), aspect);
    const ease = 1 - Math.exp(-dt * 3.2);
    eye.lerp(goal.eye, ease);
    look.lerp(goal.look, ease);
    camera.position.copy(eye);
    camera.lookAt(look);
    clinic.update(t);
    renderer.render(scene, camera);
  };
  frame = requestAnimationFrame(draw);

  return {
    focus(next) {
      room = next;
      turn = 0;
      clinic.mark(next);
    },
    dispose() {
      cancelAnimationFrame(frame);
      seen.disconnect();
      studio.dispose();
    },
  };
}
