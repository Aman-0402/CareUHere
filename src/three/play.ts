// Starts the clinic model on a canvas, in the worker or (older browsers) on the page.
import type { FromScene, Scene, Start } from "./messages";
import { playTour } from "./tour";

export const play = (canvas: HTMLCanvasElement | OffscreenCanvas, start: Start, reply: (message: FromScene) => void): Scene => playTour(canvas, start, reply);
