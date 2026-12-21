// Runs the 3D scenes off the main thread: starting the graphics card, building the lighting and
// compiling shaders stalls for up to half a second, and the page must keep answering meanwhile.
import heading from "@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2?url";
import type { FromScene, Scene, Start, ToScene } from "./messages";
import { play } from "./play";

let scene: Scene | undefined;
const early: ToScene[] = [];
const reply = (message: FromScene) => postMessage(message);

async function begin(canvas: OffscreenCanvas, start: Start) {
  // The clinic's sign is painted in the heading font, which a worker has to load for itself.
  if (start.kind === "tour") {
    const face = new FontFace("Bricolage Grotesque Variable", `url(${heading})`, { weight: "200 800" });
    await face.load().then(() => (self as unknown as { fonts: { add(f: FontFace): void } }).fonts.add(face)).catch(() => {});
  }
  try {
    scene = play(canvas, start, reply);
    early.splice(0).forEach(scene);
  } catch {
    reply({ type: "failed" });
  }
}

onmessage = ({ data }: MessageEvent<{ type: "start"; canvas: OffscreenCanvas; start: Start } | ToScene>) => {
  if (data.type === "start") void begin(data.canvas, data.start);
  else if (scene) scene(data);
  else early.push(data);
};
