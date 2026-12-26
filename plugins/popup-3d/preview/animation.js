import * as THREE from "three";
import { hinge, makeCard, paperTextures } from "paperkit-3d";

function ease(time, start, duration) {
  const progress = Math.max(0, Math.min(1, (time - start) / duration));
  return progress * progress * (3 - 2 * progress);
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".paper-stage");
  if (!canvas) throw new Error("Missing Papercraft canvas");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#efe3ce");

  const aspect = canvas.width / canvas.height;
  const camera = new THREE.OrthographicCamera(-2.2 * aspect, 2.2 * aspect, 2.2, -2.2, 0.1, 30);
  camera.position.set(4.2, 4.0, 7.5);
  camera.lookAt(0, 0.65, 0);
  const key = new THREE.DirectionalLight("#fff0c8", 2.2);
  key.position.set(-3, 6, 4);
  scene.add(key, new THREE.HemisphereLight("#c9ddf0", "#938269", 2.3));

  const page = new THREE.Mesh(
    new THREE.BoxGeometry(5, 0.15, 3.8),
    new THREE.MeshLambertMaterial({ color: "#487c88" }),
  );
  page.position.y = -0.075;
  scene.add(page);

  const paper = paperTextures(renderer, { color: "#f2e5cb", size: 128, seed: 31 });
  const tower = makeCard([
    [-0.52, 0], [0.52, 0], [0.29, 1.62], [0.5, 1.62], [0, 2.12],
    [-0.5, 1.62], [-0.29, 1.62],
  ], { paper, thickness: 0.045, seed: 22, paint: print => print.fill("#e89e57") });
  const hill = makeCard([
    [-1.4, 0], [1.4, 0], [1.15, 0.32], [0.65, 0.28], [-0.12, 0.7], [-0.8, 0.36],
  ], { paper, thickness: 0.035, seed: 51, paint: print => print.fill("#4a8171") });
  const towerFold = hinge(tower, { open: 0, at: new THREE.Vector3(0.32, 0.02, -0.45) });
  const hillFold = hinge(hill, { open: 0, at: new THREE.Vector3(-0.5, 0.02, 0.74) });
  scene.add(towerFold.group, hillFold.group);

  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      hillFold.reset(ease(seconds, 0.12, 0.9));
      towerFold.reset(ease(seconds, 0.46, 1.12));
      renderer.render(scene, camera);
    },
    dispose() {
      const textures = new Set([paper.map, paper.normalMap]);
      for (const mesh of [tower, hill, page]) {
        mesh.geometry.dispose();
        for (const material of [mesh.material].flat()) {
          for (const texture of [material.map, material.emissiveMap]) {
            if (texture) textures.add(texture);
          }
          material.dispose();
        }
      }
      for (const texture of textures) texture.dispose();
      renderer.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
