import * as THREE from "three";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

function makeWoodTex() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#4a2e1b";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "#362012";
  ctx.lineWidth = 2;
  for (let y = 0; y < 256; y += 10) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y + Math.sin(y * 0.2) * 4);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const specsEl = root.querySelector("[data-specs]");
  if (!canvas) throw new Error("Missing Three.js Comp canvas");

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: false,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#241710");
  scene.fog = new THREE.Fog("#241710", 8, 22);

  const camera = new THREE.PerspectiveCamera(35, canvas.width / canvas.height, 0.1, 60);

  // Warm desk lamp lighting
  scene.add(new THREE.HemisphereLight("#ffd8a8", "#241710", 0.75));
  const lampLight = new THREE.SpotLight("#ffd180", 42, 16, Math.PI / 3.5, 0.55, 1.3);
  lampLight.position.set(-3.2, 4.4, 1.8);
  lampLight.castShadow = true;
  lampLight.shadow.mapSize.set(1024, 1024);
  scene.add(lampLight);

  const paper = (color) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0.02, side: THREE.DoubleSide });

  // Dark wooden desk
  const desk = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 16),
    new THREE.MeshStandardMaterial({ map: makeWoodTex(), roughness: 0.78 })
  );
  desk.rotation.x = -Math.PI / 2;
  desk.receiveShadow = true;
  scene.add(desk);

  // Desk lamp silhouette on the left
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.14, 20), paper("#7c2d12"));
  lampBase.position.set(-3.8, 0.07, -0.5);
  const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.6, 12), paper("#b45309"));
  lampStem.position.set(-3.8, 1.8, -0.5);
  lampStem.rotation.z = -0.25;
  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.78, 20), paper("#c2410c"));
  lampShade.position.set(-3.1, 3.6, 0.1);
  lampShade.rotation.z = -0.7;
  scene.add(lampBase, lampStem, lampShade);

  // Origami House Walls (folding up from flat creases)
  const house = new THREE.Group();
  const frontHinge = new THREE.Group();
  frontHinge.position.set(0, 0.02, 0.85);
  const frontWall = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.45), paper("#fdf6e9"));
  frontWall.position.y = 0.725;
  frontWall.castShadow = true;
  frontHinge.add(frontWall);

  // Glowing yellow window & door
  const glowMat = new THREE.MeshBasicMaterial({ color: "#fde047" });
  const winL = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.45), glowMat);
  winL.position.set(-0.65, 0.85, 0.02);
  const winR = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.45), glowMat);
  winR.position.set(0.65, 0.85, 0.02);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.78), glowMat);
  door.position.set(0, 0.4, 0.02);
  frontHinge.add(winL, winR, door);

  const backHinge = new THREE.Group();
  backHinge.position.set(0, 0.02, -0.85);
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.45), paper("#f5ebd6"));
  backWall.position.y = 0.725;
  backWall.castShadow = true;
  backHinge.add(backWall);

  const leftHinge = new THREE.Group();
  leftHinge.position.set(-1.2, 0.02, 0);
  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.45), paper("#ede0c8"));
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.y = 0.725;
  leftWall.castShadow = true;
  leftHinge.add(leftWall);

  const rightHinge = new THREE.Group();
  rightHinge.position.set(1.2, 0.02, 0);
  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.45), paper("#ede0c8"));
  rightWall.rotation.y = Math.PI / 2;
  rightWall.position.y = 0.725;
  rightWall.castShadow = true;
  rightHinge.add(rightWall);

  // Roof slopes
  const roofL = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.25), paper("#dc2626"));
  roofL.position.set(0, 1.82, 0.48);
  roofL.rotation.x = 0.68;
  roofL.castShadow = true;
  const roofR = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.25), paper("#b91c1c"));
  roofR.position.set(0, 1.82, -0.48);
  roofR.rotation.x = -0.68;
  roofR.castShadow = true;
  const roofGroup = new THREE.Group();
  roofGroup.add(roofL, roofR);

  house.add(frontHinge, backHinge, leftHinge, rightHinge, roofGroup);
  scene.add(house);

  // Red-orange Origami Crane flying across
  const crane = new THREE.Group();
  const craneBody = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.72, 4), paper("#ea580c"));
  craneBody.rotation.z = -Math.PI / 2;
  crane.add(craneBody);
  const wingGeo = new THREE.PlaneGeometry(0.32, 0.65);
  const wingL = new THREE.Mesh(wingGeo, paper("#f97316"));
  wingL.position.set(0, 0.05, 0.28);
  wingL.rotation.x = Math.PI / 2;
  const wingR = new THREE.Mesh(wingGeo, paper("#ea580c"));
  wingR.position.set(0, 0.05, -0.28);
  wingR.rotation.x = Math.PI / 2;
  crane.add(wingL, wingR);
  // Golden key
  const keyRing = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.02, 8, 16), paper("#facc15"));
  keyRing.position.set(0.35, -0.18, 0);
  crane.add(keyRing);
  scene.add(crane);

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // 0.0 - 2.2s: origami walls fold upright along creases
      const fold1 = easeInOut(clamp(t / 1.1));
      const fold2 = easeInOut(clamp((t - 0.5) / 1.1));
      frontHinge.rotation.x = -(1 - fold1) * (Math.PI / 2);
      backHinge.rotation.x = (1 - fold1) * (Math.PI / 2);
      leftHinge.rotation.z = (1 - fold2) * (Math.PI / 2);
      rightHinge.rotation.z = -(1 - fold2) * (Math.PI / 2);

      // Roof drops/unfolds into place (1.2s - 2.3s)
      const roofP = easeInOut(clamp((t - 1.2) / 1.0));
      roofGroup.position.y = (1 - roofP) * 1.6;
      roofGroup.scale.setScalar(0.2 + roofP * 0.8);

      // Window glow turns on at 1.6s
      const glowOn = clamp((t - 1.6) / 0.4);
      glowMat.color.setRGB(
        0.95 * glowOn + 0.2 * (1 - glowOn),
        0.85 * glowOn + 0.15 * (1 - glowOn),
        0.25 * glowOn + 0.1 * (1 - glowOn)
      );

      // Origami crane flies across (2.2s - 5.8s)
      const cp = clamp((t - 2.2) / 3.4);
      crane.position.set(-4.5 + cp * 9.0, 2.3 + Math.sin(t * 2.5) * 0.25, 1.4);
      wingL.rotation.x = Math.PI / 2 + Math.sin(t * 14) * 0.55;
      wingR.rotation.x = Math.PI / 2 - Math.sin(t * 14) * 0.55;

      // Camera pulls back & lowers angle
      const camP = easeInOut(clamp(t / 5.2));
      camera.position.set(1.4 - camP * 1.2, 4.2 - camP * 1.6, 6.2 + camP * 2.4);
      camera.lookAt(0, 0.9, 0);

      if (specsEl) {
        specsEl.style.opacity = String(clamp((t - 3.6) / 0.45));
      }

      renderer.render(scene, camera);
    },
    dispose() {
      const used = new Set();
      scene.traverse((obj) => {
        obj.geometry?.dispose();
        if (obj.material) used.add(obj.material);
      });
      for (const m of used) {
        m.map?.dispose?.();
        m.dispose?.();
      }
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
