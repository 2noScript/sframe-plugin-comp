import * as THREE from "three";
import { boxFold, crossCard, hinge, makeCard, paperTextures } from "paperkit-3d";

function phase(seconds, start) {
  const amount = Math.max(0, Math.min(1, (seconds - start) / 1.55));
  return amount * amount * (3 - 2 * amount);
}

function paintLantern(print) {
  print.gradient("#842b43", "#cf7048");
  print.draw(ink => {
    ink.fillStyle = "#f2c782";
    ink.fillRect(-0.23, 0.35, 0.46, 0.44);
    ink.strokeStyle = "#834a46";
    ink.lineWidth = 0.027;
    ink.strokeRect(-0.23, 0.35, 0.46, 0.44);
    ink.beginPath();
    ink.moveTo(0, 0.35);
    ink.lineTo(0, 0.79);
    ink.moveTo(-0.23, 0.57);
    ink.lineTo(0.23, 0.57);
    ink.stroke();
  });
}

function paintTree(print) {
  print.gradient("#315b4f", "#79a663");
  print.marks("leaf", { color: "#d3daad", alpha: 0.65, size: 0.1, density: 0.35 });
}

function paintHouse(print) {
  print.gradient("#c69469", "#f1dbab");
  print.marks("brick", { color: "#b78370", alpha: 0.35, size: 0.15, width: 1 });
  print.draw(ink => {
    ink.fillStyle = "#6b4c57";
    ink.fillRect(-0.13, 0, 0.26, 0.52);
    for (const x of [-0.46, 0.22]) {
      ink.fillStyle = "#96555d";
      ink.fillRect(x, 0.38, 0.23, 0.26);
      ink.fillStyle = "#ffe5a2";
      ink.fillRect(x + 0.035, 0.415, 0.16, 0.19);
    }
  });
}

function disposeScene(scene, textures) {
  const geometry = new Set();
  const materials = new Set();
  scene.traverse(object => {
    if (!object.isMesh) return;
    geometry.add(object.geometry);
    for (const material of [object.material].flat()) {
      materials.add(material);
      for (const asset of [material.map, material.normalMap, material.emissiveMap]) {
        if (asset) textures.add(asset);
      }
    }
  });
  for (const asset of geometry) asset.dispose();
  for (const asset of materials) asset.dispose();
  for (const asset of textures) asset.dispose();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".paper-stage");
  if (!canvas) throw new Error("Missing papercraft canvas");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#dac5a5");
  const camera = new THREE.PerspectiveCamera(31, canvas.width / canvas.height, 0.1, 40);
  const light = new THREE.DirectionalLight("#ffdeb4", 2.1);
  light.position.set(-4, 7, 5);
  scene.add(light, new THREE.HemisphereLight("#e9e7d7", "#76617c", 2));

  const paper = paperTextures(renderer, { color: "#ede3c8", size: 128, seed: 47 });
  const page = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.13, 4), new THREE.MeshLambertMaterial({
    color: "#567e7c", map: paper.map, normalMap: paper.normalMap, normalScale: new THREE.Vector2(0.18, 0.18),
  }));
  page.position.y = -0.065;
  scene.add(page);

  const lantern = makeCard([
    [-0.36, 0], [0.36, 0], [0.36, 0.84], [0.46, 0.84], [0, 1.3], [-0.46, 0.84], [-0.36, 0.84],
  ], { paper, seed: 8, thickness: 0.031, paint: paintLantern });
  const tree = crossCard([
    [-0.14, 0], [0.14, 0], [0.16, 0.32], [0.57, 0.37], [0.4, 0.78], [0.55, 0.79],
    [0.28, 1.18], [0.35, 1.2], [0, 1.88], [-0.35, 1.2], [-0.28, 1.18], [-0.55, 0.79],
    [-0.4, 0.78], [-0.57, 0.37], [-0.16, 0.32],
  ], { paper, seed: 22, thickness: 0.034, paint: paintTree });
  const house = boxFold({
    w: 1.48, d: 1.1, wallH: 0.9, roofH: 0.48, overhang: 0.086,
    paper, seed: 44, thickness: 0.044,
    paints: {
      front: paintHouse,
      gable: print => { print.gradient("#b78a60", "#e4c28d"); },
      roof: print => {
        print.gradient("#693d50", "#9b534f");
        print.marks("scallop", { color: "#f2ba9b", alpha: 0.35, size: 0.12, width: 0.9 });
      },
    },
  });
  const folds = [
    hinge(lantern, { open: 0, at: new THREE.Vector3(-2.4, 0.02, 0.5) }),
    hinge(tree, { open: 0, at: new THREE.Vector3(-0.4, 0.023, 0.35) }),
    hinge(house, { open: 0, at: new THREE.Vector3(2.02, 0.028, 0.55) }),
  ];
  scene.add(...folds.map(fold => fold.group));
  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      camera.position.set(3.05 - seconds * 0.48, 4.25, 8.9 - seconds * 0.14);
      camera.lookAt(0, 0.48, 0);
      for (const [index, fold] of folds.entries()) fold.reset(phase(seconds, 0.28 + index * 0.52));
      renderer.render(scene, camera);
    },
    dispose() {
      disposeScene(scene, new Set([paper.map, paper.normalMap]));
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
