// Starts the asked-for scene on a canvas, in the worker or (older browsers) on the page.
import { playIntro } from "./intro";
import type { FromScene, Scene, Start } from "./messages";
import { playTour } from "./tour";

export const play = (canvas: HTMLCanvasElement | OffscreenCanvas, start: Start, reply: (message: FromScene) => void): Scene =>
  start.kind === "intro" ? playIntro(canvas, start, reply) : playTour(canvas, start, reply);
