import * as THREE from "three";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const pillBefore = root.querySelector("[data-pill-before]");
  const pillMid = root.querySelector("[data-pill-mid]");
  const pillAfter = root.querySelector("[data-pill-after]");
  const popEl = root.querySelector("[data-pop]");
  const bottomEl = root.querySelector("[data-bottom]");
  const fillEl = root.querySelector("[data-fill]");
  if (!canvas) throw new Error("Missing Three.js Comp canvas");

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: false,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(canvas.width, canvas.height, false);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#f9d5e5");

  const camera = new THREE.PerspectiveCamera(35, canvas.width / canvas.height, 0.1, 60);
  camera.position.set(0, 1.35, 8.8);
  camera.lookAt(0, 0.45, 0);

  const key = new THREE.DirectionalLight("#fff5fa", 1.8);
  key.position.set(-4, 7, 6);
  scene.add(key);
  scene.add(new THREE.HemisphereLight("#ffe4f2", "#c4b5fd", 1.35));

  const pastel = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.68 });

  // Pastel candy hills
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(24, 16), pastel("#fbcfe8"));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.0;
  scene.add(ground);

  for (const [hx, hz, hr, col] of [
    [-4.5, -4, 3.2, "#e9d5ff"],
    [4.6, -4.5, 3.6, "#ddd6fe"],
    [0, -5.5, 4.0, "#f5d0fe"],
  ]) {
    const hill = new THREE.Mesh(new THREE.SphereGeometry(hr, 24, 16), pastel(col));
    hill.scale.set(1.4, 0.55, 0.8);
    hill.position.set(hx, -1.0, hz);
    scene.add(hill);
  }

  // Mint Candy Grooming Van in center
  const van = new THREE.Group();
  van.position.set(0, 0.25, -0.4);
  const vanBody = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.9, 1.8), pastel("#6ee7b7"));
  vanBody.position.y = 0.2;
  const vanRoof = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 2.8, 20), pastel("#a7f3d0"));
  vanRoof.rotation.z = Math.PI / 2;
  vanRoof.position.y = 1.15;
  const vanDoor = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.4, 0.12), pastel("#2A1E3A"));
  vanDoor.position.set(0, -0.05, 0.92);
  van.add(vanBody, vanRoof, vanDoor);
  scene.add(van);

  // Shell-textured Fluffy Sphere Character (14 layers within 18-layer budget)
  const fluffGroup = new THREE.Group();
  const sphereGeo = new THREE.SphereGeometry(0.75, 24, 18);
  const LAYERS = 14;
  const furUniforms = {
    uClean: { value: 0 },
  };

  for (let i = 0; i < LAYERS; i++) {
    const layerRatio = i / (LAYERS - 1);
    const furMat = new THREE.ShaderMaterial({
      uniforms: {
        uLayer: { value: layerRatio },
        uClean: furUniforms.uClean,
      },
      vertexShader: `
        uniform float uLayer;
        uniform float uClean;
        varying vec2 vUv;
        varying vec3 vNormal;
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          float len = mix(0.22, 0.16, uClean);
          vec3 pos = position + normal * (uLayer * len);
          pos.y -= (1.0 - uClean) * uLayer * 0.08;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uLayer;
        uniform float uClean;
        varying vec2 vUv;
        varying vec3 vNormal;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main() {
          float n = hash(floor(vUv * 150.0));
          if (uLayer > 0.01 && n < uLayer * 0.92) discard;
          vec3 dirtyCol = mix(vec3(0.32, 0.22, 0.16), vec3(0.58, 0.44, 0.34), uLayer);
          vec3 cleanCol = mix(vec3(0.92, 0.94, 0.98), vec3(1.0, 1.0, 1.0), uLayer);
          float rim = pow(1.0 - max(0.0, vNormal.z), 2.2) * uClean * 0.25;
          gl_FragColor = vec4(mix(dirtyCol, cleanCol, uClean) + rim, 1.0);
          #include <colorspace_fragment>
        }
      `,
    });
    const shell = new THREE.Mesh(sphereGeo, furMat);
    fluffGroup.add(shell);
  }
  scene.add(fluffGroup);

  // Iridescent Fresnel Bubbles
  const bubbles = [];
  const bubbleMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec3 vN; void main(){ vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime; varying vec3 vN;
      void main() {
        float fres = pow(1.0 - abs(vN.z), 2.5);
        vec3 col = 0.5 + 0.5 * cos(vec3(0.0, 2.0, 4.0) + fres * 6.0 + uTime);
        gl_FragColor = vec4(col, fres * 0.75 + 0.12);
        #include <colorspace_fragment>
      }
    `,
  });
  for (let i = 0; i < 8; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), bubbleMat);
    scene.add(b);
    bubbles.push({ mesh: b, x: (i - 3.5) * 1.1, phase: i * 0.65 });
  }

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      bubbleMat.uniforms.uTime.value = t;

      // 0 - 1.8s: muddy ball rolls into van; 1.8 - 3.4s: van shakes; 3.4 - 6.0s: clean fluffy ball bounces out
      const inVan = t >= 1.75 && t < 3.45;
      const isClean = t >= 3.45;
      furUniforms.uClean.value = isClean ? 1.0 : 0.0;

      fluffGroup.visible = !inVan;
      if (!inVan) {
        if (!isClean) {
          const p = easeInOut(clamp(t / 1.75));
          fluffGroup.position.set(-3.6 + p * 3.6, -0.2 + Math.abs(Math.sin(t * 6)) * 0.18, 1.1 - p * 1.2);
          fluffGroup.rotation.z = -p * 4;
        } else {
          const p = easeInOut(clamp((t - 3.45) / 0.9));
          fluffGroup.position.set(p * 1.2, -0.15 + Math.abs(Math.sin(t * 7)) * 0.35, 1.3);
          fluffGroup.rotation.z = Math.sin(t * 4) * 0.12;
        }
      }

      // Van shake during wash
      if (inVan) {
        van.position.x = Math.sin(t * 55) * 0.12;
        van.rotation.z = Math.sin(t * 45) * 0.04;
      } else {
        van.position.x = 0;
        van.rotation.z = 0;
      }

      // Floating soap bubbles
      for (const b of bubbles) {
        const life = (t * 0.45 + b.phase) % 1;
        b.mesh.position.set(b.x + Math.sin(t * 2 + b.phase) * 0.25, -0.8 + life * 3.8, 1.6);
        b.mesh.visible = t >= 1.8;
      }

      // Pills & HUD
      if (pillBefore) pillBefore.style.opacity = !inVan && !isClean ? "1" : "0.35";
      if (pillMid) pillMid.style.opacity = inVan ? "1" : "0.35";
      if (pillAfter) pillAfter.style.opacity = isClean ? "1" : "0.35";
      if (popEl) popEl.style.opacity = inVan ? "1" : "0";
      if (bottomEl) bottomEl.style.opacity = isClean ? "1" : "0";
      if (fillEl) fillEl.style.width = `${Math.round(clamp((t - 3.45) / 1.4) * 100)}%`;

      renderer.render(scene, camera);
    },
    dispose() {
      const used = new Set();
      scene.traverse((obj) => {
        obj.geometry?.dispose();
        if (obj.material) used.add(obj.material);
      });
      for (const m of used) m.dispose?.();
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
