// The page's side of the 3D views: owns the canvas, watches its size and the pointer, and leaves the
// drawing to a worker (scene.worker.ts). Browsers that cannot draw in a worker draw here instead.
import type { RoomId } from "./clinic";
import type { FromScene, Scene, Size, Start, ToScene, TourState } from "./messages";

export type TourView = { focus: (room: RoomId | null) => void; dispose: () => void };

type Kind = { kind: "intro" } | ({ kind: "tour" } & TourState);

function openScene(host: HTMLElement, what: () => Kind, heard: (message: FromScene) => void) {
  let canvas: HTMLCanvasElement | undefined;
  let send: (message: ToScene) => void = () => {};
  let stop = () => {};
  let gone = false;

  const size = (): Size => ({ width: host.clientWidth, height: host.clientHeight, ratio: Math.min(devicePixelRatio, 1.75) });
  const start = (): Start => ({ ...what(), ...size() });

  /** A fresh canvas: one handed to a worker cannot be taken back. */
  function newCanvas() {
    canvas?.remove();
    canvas = document.createElement("canvas");
    canvas.style.width = canvas.style.height = "100%";
    host.appendChild(canvas);
    return canvas;
  }

  function here() {
    stop();
    send = stop = () => {};
    const own = newCanvas();
    import("./play")
      .then(({ play }) => {
        if (gone) return;
        const scene: Scene = play(own, start(), (message) => !gone && heard(message));
        send = scene;
        stop = () => scene({ type: "stop" });
      })
      .catch(() => heard({ type: "failed" }));
  }

  function inWorker() {
    const screen = newCanvas().transferControlToOffscreen();
    const worker = new Worker(new URL("./scene.worker.ts", import.meta.url), { type: "module" });
    // A worker that cannot draw hands over to the page.
    const take = (message: FromScene) => !gone && (message.type === "failed" ? here() : heard(message));
    worker.onmessage = (e: MessageEvent<FromScene>) => take(e.data);
    worker.onerror = () => take({ type: "failed" });
    worker.postMessage({ type: "start", canvas: screen, start: start() }, [screen]);
    send = (message) => worker.postMessage(message);
    stop = () => worker.terminate();
  }

  if (typeof Worker !== "undefined" && "transferControlToOffscreen" in HTMLCanvasElement.prototype) inWorker();
  else here();

  const resize = new ResizeObserver(() => send({ type: "size", ...size() }));
  resize.observe(host);

  return {
    send: (message: ToScene) => send(message),
    dispose() {
      gone = true;
      resize.disconnect();
      stop();
      canvas?.remove();
    },
  };
}

/** The opening scene. `onReady` runs when its first picture is on screen. */
export function startIntro(host: HTMLElement, onReady: () => void, onFail: () => void) {
  const scene = openScene(host, () => ({ kind: "intro" }), (message) => (message.type === "ready" ? onReady() : onFail()));
  return scene.dispose;
}

/** The clinic model: drag to turn, tap a room to pick it. */
export function startTour(host: HTMLElement, onPick: (room: RoomId) => void, onFail: () => void): TourView {
  let room: RoomId | null = null;
  let turn = 0;
  let onScreen = false;
  const html = document.documentElement;
  const state = (): TourState => ({ room, turn, run: onScreen && !html.classList.contains("intro") });
  const scene = openScene(
    host,
    () => ({ kind: "tour", ...state() }),
    (message) => {
      if (message.type === "pick") onPick(message.room);
      else if (message.type === "failed") onFail();
    },
  );
  const tell = () => scene.send({ type: "state", ...state() });

  let drag: { x: number; start: number } | null = null;
  const down = (e: PointerEvent) => (drag = { x: e.clientX, start: e.clientX });
  const move = (e: PointerEvent) => {
    if (!drag) return;
    turn = Math.max(-0.9, Math.min(0.9, turn - (e.clientX - drag.x) * 0.005));
    drag.x = e.clientX;
    tell();
  };
  const up = (e: PointerEvent) => {
    // A press that did not travel is a tap on a room.
    if (drag && Math.abs(e.clientX - drag.start) < 6) {
      const box = host.getBoundingClientRect();
      scene.send({ type: "tap", x: ((e.clientX - box.left) / box.width) * 2 - 1, y: -((e.clientY - box.top) / box.height) * 2 + 1 });
    }
    drag = null;
  };
  const cancel = () => (drag = null);
  host.addEventListener("pointerdown", down);
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerup", up);
  host.addEventListener("pointercancel", cancel);
  host.addEventListener("pointerleave", cancel);

  const seen = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    tell();
  }, { rootMargin: "100px" });
  seen.observe(host);
  const intro = new MutationObserver(tell);
  intro.observe(html, { attributeFilter: ["class"] });

  return {
    focus(next) {
      room = next;
      turn = 0;
      tell();
    },
    dispose() {
      host.removeEventListener("pointerdown", down);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerup", up);
      host.removeEventListener("pointercancel", cancel);
      host.removeEventListener("pointerleave", cancel);
      seen.disconnect();
      intro.disconnect();
      scene.dispose();
    },
  };
}
