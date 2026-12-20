import * as THREE from "three";
import { makeCard, paperTextures } from "paperkit-3d";

const ease = (time, from, to) => {
  const phase = THREE.MathUtils.clamp((time - from) / (to - from), 0, 1);
  return phase * phase * (3 - 2 * phase);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("canvas");
  const score = root.querySelector("[data-score]");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#c6a892");
  const aspect = canvas.width / canvas.height;
  const camera = new THREE.OrthographicCamera(-3.8 * aspect, 3.8 * aspect, 3.8, -3.8, .1, 60);
  const light = new THREE.DirectionalLight("#ffe1ab", 2.5);
  light.position.set(-3, 8, 5);
  scene.add(light, new THREE.HemisphereLight("#d5d9da", "#665462", 1.6));

  const materials = new Map();
  function paper(color) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshLambertMaterial({ color }));
    return materials.get(color);
  }
  function box(parent, width, height, depth, color, x, y, z) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), paper(color));
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  function joint(parent, x, y, z) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    parent.add(group);
    return group;
  }

  box(scene, 12.6, .58, 7.6, "#9b625d", 0, -.31, 0);
  box(scene, 12.4, .08, 7.45, "#87a57d", 0, -.02, 0);
  for (let row = 0; row < 7; row++) {
    box(scene, 12.2, .014, .48, row % 2 ? "#829e77" : "#92aa7e", 0, .034, -2.88 + row * .96);
  }
  for (const z of [-3.23, 3.23]) box(scene, 11.95, .016, .045, "#e9ddb1", 0, .043, z);
  for (const x of [-5.92, 0, 5.92]) box(scene, .044, .016, 6.5, "#e9ddb1", x, .043, 0);

  for (let row = 0; row < 5; row++) {
    const y = .2 + row * .26;
    const z = -3.2 - .36 * row;
    box(scene, 12.4, .25, .48, "#596c7c", 0, y, z);
    for (let seat = 0; seat < 32; seat++) {
      const color = ["#a66c6b", "#d09a73", "#727f8b", "#e1b483"][(seat * 7 + row * 3) % 4];
      box(scene, .23, .21 + ((seat + row) % 3) * .05, .14, color, -5.98 + seat * .38, y + .22, z);
    }
  }

  const goal = joint(scene, 4.65, 0, -.08);
  for (const z of [-1.24, 1.24]) box(goal, .12, 1.65, .12, "#f2e9cb", 0, .84, z);
  box(goal, .11, .11, 2.58, "#f2e9cb", 0, 1.68, 0);
  const net = joint(goal, .52, .04, 0);
  for (let col = 0; col <= 10; col++) box(net, .02, 1.54, .022, "#d8ccb6", 0, .78, -1.25 + .25 * col);
  for (let row = 0; row <= 7; row++) box(net, .025, .027, 2.55, "#d8ccb6", 0, .22 * row, 0);

  const torso = joint(scene, -2.14, 1.19, .6);
  box(torso, .55, .67, .18, "#a95061", 0, .31, 0);
  box(torso, .56, .09, .195, "#dfab76", 0, .26, 0);
  box(torso, .4, .38, .19, "#d4a579", .08, .88, 0);
  box(torso, .41, .12, .20, "#534252", .07, 1.02, 0);
  box(torso, .045, .035, .205, "#614751", .21, .89, 0);
  const sleeves = [-1, 1].map(direction => {
    const arm = joint(torso, direction * .25, .6, direction * .12);
    box(arm, .17, .45, .13, "#bc6971", 0, -.22, 0);
    box(arm, .13, .17, .13, "#d4a579", 0, -.5, 0);
    return arm;
  });
  const support = joint(scene, -2.24, .03, .42);
  box(support, .37, .14, .20, "#514459", .08, .08, 0);
  box(support, .23, 1.15, .19, "#5e6480", 0, .68, 0);
  const hip = joint(torso, .14, -.05, .19);
  const knee = joint(hip, 0, -.52, 0);
  box(hip, .24, .55, .19, "#67718d", 0, -.27, 0);
  box(knee, .20, .40, .19, "#67718d", 0, -.2, 0);
  box(knee, .39, .14, .23, "#f4d9a6", .10, -.42, 0);
  const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(.19, 1), paper("#f0dcb6"));
  scene.add(ball);
  for (const [x, y, z] of [[.091, .106, .114], [.094, -.095, .117], [-.103, .045, .142]]) {
    const patch = new THREE.Mesh(new THREE.IcosahedronGeometry(.067, 0), paper("#6f5b6e"));
    patch.position.set(x, y, z);
    ball.add(patch);
  }
  const flagPaper = paperTextures(renderer, { color: "#ead6b4", size: 128, seed: 149 });
  const flags = Array.from({ length: 8 }, (_, index) => {
    const flag = joint(scene, -5.5 + index * 1.5, 1.5 + (index % 3) * .10, -4.97);
    box(flag, .065, .85, .06, "#b89984", 0, .40, 0);
    const banner = makeCard([[0, 0], [.46, .03], [.44, .24], [0, .24]], {
      paper: flagPaper,
      thickness: .035,
      seed: 150 + index,
      paint: print => print.fill(index % 2 ? "#a96773" : "#dba97d"),
    });
    banner.position.y = .62;
    flag.add(banner);
    return flag;
  });

  return {
    renderFrame({ timeTicks }) {
      const time = timeTicks / ticksPerSecond;
      const anticipate = ease(time, .45, 2.02);
      const contact = ease(time, 2.02, 2.50);
      const followThrough = ease(time, 2.50, 3.32);
      const flight = ease(time, 2.50, 4.35);
      const impact = ease(time, 4.32, 4.49) * (1 - ease(time, 4.49, 5.08));
      torso.rotation.z = .20 * anticipate - .31 * contact + .08 * followThrough;
      hip.rotation.z = -.79 * anticipate + 2.10 * contact - .79 * followThrough;
      knee.rotation.z = -.57 * anticipate + .65 * contact - .43 * followThrough;
      sleeves[0].rotation.z = -.28 - .42 * contact;
      sleeves[1].rotation.z = .32 + .50 * contact;
      ball.position.set(-.99 + flight * 6.04, .20 + flight * .86 + Math.sin(Math.PI * flight) * 1.30, .8 - flight * 1.39);
      ball.rotation.set(flight * 9, flight * 5, flight * 14);
      net.position.x = .52 + impact * .29;
      score.textContent = time < 4.35 ? "0 : 0" : "1 : 0";
      flags.forEach((flag, index) => {
        flag.rotation.z = Math.sin(time * 3.3 + index) * (.09 + .20 * ease(time, 4.28, 5.15));
      });
      const push = ease(time, .2, 5.85);
      camera.position.set(5.6 - 1.6 * push, 4.4 - 1.20 * push, 10.8);
      camera.lookAt(push * .9, .67, -.3);
      camera.zoom = 1 + push * .19;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    },
    dispose() {
      const usedMaterials = new Set(materials.values());
      const textures = new Set([flagPaper.map, flagPaper.normalMap]);
      scene.traverse(object => {
        object.geometry?.dispose();
        for (const material of [object.material].flat()) {
          if (!material) continue;
          usedMaterials.add(material);
          for (const texture of [material.map, material.emissiveMap]) {
            if (texture) textures.add(texture);
          }
        }
      });
      for (const material of usedMaterials) material.dispose();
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
