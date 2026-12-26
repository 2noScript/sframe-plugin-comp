import * as THREE from "three";

const clamp = (value) => THREE.MathUtils.clamp(value, 0, 1);
const mix = THREE.MathUtils.lerp;
const ease = (seconds, from, until) => {
  const progress = clamp((seconds - from) / (until - from));
  return progress * progress * (3 - 2 * progress);
};
const random = (index) => {
  const value = Math.sin(index * 218.47 + 19.53) * 15731.743;
  return value - Math.floor(value);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  if (!canvas) throw new Error("Missing Three.js Comp canvas");
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#344551");
  const camera = new THREE.PerspectiveCamera(36, canvas.width / canvas.height, .05, 160);
  const key = new THREE.DirectionalLight("#fff0dd", 2.55);
  key.position.set(-5, 9, 6);
  scene.add(key, new THREE.HemisphereLight("#eef2ff", "#6a546d", 1.45));

  const materials = new Map();
  const shaderMaterials = new Set();
  function matte(color) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshLambertMaterial({ color }));
    return materials.get(color);
  }
  function mesh(geometry, material, x = 0, y = 0, z = 0, parent = scene) {
    const item = new THREE.Mesh(geometry, typeof material === "string" ? matte(material) : material);
    item.position.set(x, y, z);
    parent.add(item);
    return item;
  }
  const box = (w, h, d, material, x, y, z, parent) => mesh(new THREE.BoxGeometry(w, h, d), material, x, y, z, parent);
  const ball = (r, material, x, y, z, parent) => mesh(new THREE.SphereGeometry(r, 32, 18), material, x, y, z, parent);
  const cylinder = (r1, r2, h, material, x, y, z, parent, segments = 32) => mesh(new THREE.CylinderGeometry(r1, r2, h, segments), material, x, y, z, parent);
  const torus = (r, width, material, x, y, z, parent, arc = Math.PI * 2) => mesh(new THREE.TorusGeometry(r, width, 10, 48, arc), material, x, y, z, parent);
  function group(x, y, z, parent = scene) {
    const result = new THREE.Group();
    result.position.set(x, y, z);
    parent.add(result);
    return result;
  }
  function view(x, y, z, targetX = 0, targetY = 0, targetZ = 0) {
    camera.position.set(x, y, z);
    camera.lookAt(targetX, targetY, targetZ);
  }
  function shader(fragment, color, accent, { transparent = false } = {}) {
    const material = new THREE.ShaderMaterial({
      uniforms: {
        tint: { value: new THREE.Color(color) },
        accent: { value: new THREE.Color(accent) },
        seconds: { value: 0 },
      },
      vertexShader: `
        varying vec2 vSurface;
        varying vec3 vDirection;
        void main() {
          vSurface = uv;
          vDirection = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 tint;
        uniform vec3 accent;
        uniform float seconds;
        varying vec2 vSurface;
        varying vec3 vDirection;
        ${fragment}
      `,
      transparent,
      side: THREE.DoubleSide,
      depthWrite: !transparent,
    });
    shaderMaterials.add(material);
    return material;
  }

  const copper=shader(`void main(){
    float pulse=pow(.5+.5*sin(vSurface.x*16.+vSurface.y*9.-seconds*8.),7.);
    float up=smoothstep(.3,2.4,seconds);
    gl_FragColor=vec4(mix(tint,accent,.12+(.14+.72*pulse)*up),1.);
    #include <colorspace_fragment>
  }`,"#ab795f","#ffd08a");
  box(15,.14,9,"#4b4050",0,-.29,0);
  box(9.4,.29,5.9,"#466e65",0,-.10,0);
  for(let i=0;i<14;i++){
    const y=-2.65+i*.39;
    box(2.95,.024,.035,copper,-2.92,.071,y);
    box(.035,.027,.60,copper,-1.45,.077,y+.19);
    box(3.83,.025,.036,copper,2.12,.076,y+.2);
    cylinder(.067,.067,.040,"#b48e6c",-4.21,.077,y,scene,14);
  }
  for(const x of [-3.27,-1.81,1.44,2.49,3.56]){
    box(.67,.18,.51,"#5a546a",x,.16,-.24);
    for(let pin=0;pin<6;pin++)box(.032,.05,.72,copper,x-.26+pin*.104,.104,-.24);
  }
  const arc=torus(.53,.04,copper,0,.65,0);
  arc.rotation.x=-Math.PI/2;
  const screen=group(0,2.78,.30);
  box(3.43,.28,2.28,"#736f86",0,0,0,screen);
  box(3.12,.039,1.98,"#3e4e6d",0,.158,0,screen);
  const indicator=box(.83,.045,.11,copper,0,.19,.13,screen);
  function pose(t){
    const land=ease(t,3.42,5.06);
    screen.position.set(0,2.75-land*2.12,.20+(.84*(1-land)));
    screen.rotation.x=.20*(1-land);
    indicator.visible=t>4.43;
    arc.scale.setScalar(.5+.69*Math.abs(Math.sin(t*5.0)));
    arc.visible=t<3.7;
    view(4.85-1.2*land,5.75-1.1*land,7.4,0,.3,0);
  }

  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      for (const material of shaderMaterials) material.uniforms.seconds.value = seconds;
      pose(seconds);
      renderer.render(scene, camera);
    },
    dispose() {
      const usedMaterials = new Set();
      scene.traverse(object => {
        object.geometry?.dispose();
        if (object.material) usedMaterials.add(object.material);
      });
      for (const material of usedMaterials) material.dispose();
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
