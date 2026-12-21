// What the page and the 3D scenes say to each other. Types only: the page must not pull in Three.js.
import type { RoomId } from "./clinic";

export type Size = { width: number; height: number; ratio: number };
/** `run` is false while the model is off screen or behind the intro. */
export type TourState = { room: RoomId | null; turn: number; run: boolean };
export type Start = Size & ({ kind: "intro" } | ({ kind: "tour" } & TourState));
export type ToScene =
  | ({ type: "size" } & Size)
  | ({ type: "state" } & TourState)
  | { type: "tap"; x: number; y: number }
  | { type: "stop" };
export type FromScene = { type: "ready" } | { type: "failed" } | { type: "pick"; room: RoomId };
export type Scene = (message: ToScene) => void;
