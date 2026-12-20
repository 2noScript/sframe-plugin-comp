import * as THREE from "three";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

function makeDarkWoodTex() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#2b1a12";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "#1b100b";
  ctx.lineWidth = 2.5;
  for (let y = 0; y < 256; y += 11) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(85, y + 6, 170, y - 6, 256, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCitrusSliceTex() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#ffedd5";
  ctx.beginPath();
  ctx.arc(128, 128, 122, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fb923c";
  for (let i = 0; i < 8; i++) {
    const a0 = (i * Math.PI * 2) / 8 + 0.06;
    const a1 = ((i + 1) * Math.PI * 2) / 8 - 0.06;
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.arc(128, 128, 108, a0, a1);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = "#fff7ed";
  ctx.beginPath();
  ctx.arc(128, 128, 16, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const captionEl = root.querySelector("[data-caption]");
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
  scene.background = new THREE.Color("#120d0a");
  scene.fog = new THREE.Fog("#120d0a", 8, 22);

  const camera = new THREE.PerspectiveCamera(34, canvas.width / canvas.height, 0.1, 50);
  camera.position.set(1.6, 2.3, 6.2);
  camera.lookAt(0, 0.45, 0);

  const key = new THREE.SpotLight("#fff3e0", 28, 18, Math.PI / 4, 0.6, 1.3);
  key.position.set(-2.8, 5.5, 3.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  scene.add(key);
  scene.add(new THREE.HemisphereLight("#ffd8a8", "#1a100c", 0.7));

  // Dark wooden table
  const table = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 14),
    new THREE.MeshStandardMaterial({ map: makeDarkWoodTex(), roughness: 0.48 })
  );
  table.rotation.x = -Math.PI / 2;
  table.receiveShadow = true;
  scene.add(table);

  // Rippling orange caustic glow on wood surface
  const causticMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uStrength: { value: 0.35 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `
      varying vec2 vUv; uniform float uTime; uniform float uStrength;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float w = 0.5 + 0.5 * sin(r * 16.0 - uTime * 3.5 + sin(p.x * 6.0) * 1.5);
        float alpha = smoothstep(1.0, 0.15, r) * w * uStrength;
        gl_FragColor = vec4(1.0, 0.52, 0.14, alpha);
      }
    `,
  });
  const caustic = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.8), causticMat);
  caustic.rotation.x = -Math.PI / 2;
  caustic.position.set(0.3, 0.01, 0.5);
  scene.add(caustic);

  // Translucent Glass Orange (left & right hemispheres)
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: "#ff8c2b",
    roughness: 0.08,
    metalness: 0.05,
    transmission: 0.72,
    transparent: true,
    opacity: 0.88,
    ior: 1.5,
  });
  const sliceMat = new THREE.MeshStandardMaterial({
    map: makeCitrusSliceTex(),
    roughness: 0.2,
    emissive: "#ff6a00",
    emissiveIntensity: 0.25,
  });

  const leftHalf = new THREE.Group();
  leftHalf.position.set(0, 0.92, 0);
  const hemiL = new THREE.Mesh(new THREE.SphereGeometry(0.92, 28, 20, 0, Math.PI), glassMat);
  hemiL.rotation.y = Math.PI / 2;
  hemiL.castShadow = true;
  const capL = new THREE.Mesh(new THREE.CircleGeometry(0.92, 28), sliceMat);
  capL.rotation.y = Math.PI / 2;
  leftHalf.add(hemiL, capL);
  scene.add(leftHalf);

  const rightHalf = new THREE.Group();
  rightHalf.position.set(0, 0.92, 0);
  const hemiR = new THREE.Mesh(new THREE.SphereGeometry(0.92, 28, 20, 0, Math.PI), glassMat);
  hemiR.rotation.y = -Math.PI / 2;
  hemiR.castShadow = true;
  const capR = new THREE.Mesh(new THREE.CircleGeometry(0.92, 28), sliceMat);
  capR.rotation.y = -Math.PI / 2;
  rightHalf.add(hemiR, capR);
  scene.add(rightHalf);

  // Gleaming Steel Chef Knife
  const knife = new THREE.Group();
  const blade = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.62, 2.8),
    new THREE.MeshStandardMaterial({ color: "#e2e8f0", metalness: 0.88, roughness: 0.16 })
  );
  blade.castShadow = true;
  const handle = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.24, 1.1),
    new THREE.MeshStandardMaterial({ color: "#1e1b18", roughness: 0.65 })
  );
  handle.position.set(0, 0.14, 1.85);
  knife.add(blade, handle);
  knife.position.set(0, 2.35, 0.2);
  scene.add(knife);

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      causticMat.uniforms.uTime.value = t;

      // 0.3 - 2.3s: knife slices cleanly down through the glass orange
      const sliceP = easeInOut(clamp((t - 0.3) / 1.9));
      knife.position.y = 2.35 - sliceP * 2.02;

      // 2.2 - 3.6s: front/right half tilts open onto the wood table
      const openP = easeInOut(clamp((t - 2.2) / 1.2));
      rightHalf.position.set(openP * 0.72, 0.92 - openP * 0.35, openP * 0.15);
      rightHalf.rotation.z = -openP * 1.15;
      causticMat.uniforms.uStrength.value = 0.35 + openP * 0.45;

      // Subtle camera push-in
      const camP = clamp(t / 6.0);
      camera.position.set(1.6 - camP * 0.45, 2.3 - camP * 0.2, 6.2 - camP * 0.7);
      camera.lookAt(0.15, 0.55, 0);

      if (captionEl) {
        captionEl.style.opacity = String(easeInOut(clamp((t - 3.5) / 0.5)));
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
