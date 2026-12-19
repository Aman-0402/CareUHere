// Dev only, not part of the build. Renders the clinic and each room: run `npm run dev`, then in the browser console
// `(await import("/src/stills.ts")).shoot()` returns [file name, webp data URL] pairs for public/photos/.
import { CanvasTexture, SRGBColorSpace } from "three";
import { buildClinic, ROOMS, type RoomId } from "./three/clinic";
import { makeStudio } from "./three/studio";
import { viewpoint } from "./three/tour";

export async function shoot() {
  await document.fonts.ready;
  const host = document.createElement("div");
  host.style.cssText = "position:fixed;left:0;top:0;width:1200px;height:800px;z-index:9999";
  document.body.append(host);
  const studio = makeStudio(host, { fov: 34, preserve: true });
  const { renderer, scene, camera, sun, ambient } = studio;
  renderer.setPixelRatio(1);
  renderer.toneMappingExposure = 0.82;
  ambient.intensity = 0.4;
  sun.position.set(8, 16, 10);
  const sky = document.createElement("canvas");
  sky.width = 8;
  sky.height = 256;
  const g = sky.getContext("2d")!;
  const fade = g.createLinearGradient(0, 0, 0, 256);
  fade.addColorStop(0, "#cfe3fb");
  fade.addColorStop(1, "#f9f8f5");
  g.fillStyle = fade;
  g.fillRect(0, 0, 8, 256);
  const background = new CanvasTexture(sky);
  background.colorSpace = SRGBColorSpace;
  scene.background = background;
  const clinic = buildClinic();
  scene.add(clinic.group);
  studio.fit(() => {});
  clinic.update(2.15);

  const shots: [string, string][] = [];
  for (const room of [null, ...ROOMS] as (RoomId | null)[]) {
    clinic.mark(room);
    const { eye, look } = viewpoint(room, 0, 1.5);
    camera.position.copy(eye);
    camera.lookAt(look);
    renderer.render(scene, camera);
    shots.push([`room-${room ?? "clinic"}`, renderer.domElement.toDataURL("image/webp", 0.84)]);
  }
  studio.dispose();
  host.remove();
  return shots;
}
