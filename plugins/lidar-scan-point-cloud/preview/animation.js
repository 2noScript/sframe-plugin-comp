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
  scene.background = new THREE.Color("#283d50");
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

  const positions=[], colors=[], thickness=[];
  const canopy=new THREE.Color("#74b7a0"), ruin=new THREE.Color("#dfb675");
  for(let index=0;index<6200;index++){
    const x=(random(index)-.5)*12.7, z=(random(index+6350)-.5)*7.1;
    const terraced=Math.max(0,2.8-Math.max(Math.abs(x-1.15)*1.71,Math.abs(z+.35)*2.65));
    const isGround=index%3===0;
    const color=(isGround ? ruin:canopy).clone().multiplyScalar(.61+random(index+325)*.59);
    const y=isGround ? Math.floor(terraced*1.6)/1.6 : .67+random(index+191)*1.30;
    positions.push(x,y,z); colors.push(color.r,color.g,color.b); thickness.push(isGround?1:0);
  }
  const data = new THREE.BufferGeometry();
  data.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
  data.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
  data.setAttribute("groundPoint",new THREE.Float32BufferAttribute(thickness,1));
  const pointMaterial=new THREE.ShaderMaterial({
    vertexColors:true,
    transparent:true,
    uniforms:{scan:{value:-4.1}},
    vertexShader:`
      uniform float scan; attribute float groundPoint;
      varying vec3 ink; varying float coverage;
      void main() {
        ink=color;
        float head=position.z-scan;
        coverage=mix(smoothstep(-.48,.22,head),1.-smoothstep(-.28,.36,head),groundPoint);
        vec3 point=position;
        point.y+=exp(-10.*abs(head))*(1.-groundPoint)*.40;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
        gl_PointSize=2.85+.90*exp(-7.*abs(head));
      }`,
    fragmentShader:`
      varying vec3 ink; varying float coverage;
      void main(){
        float disk=1.-smoothstep(.15,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(ink,disk*coverage);
        #include <colorspace_fragment>
      }`,
  });
  scene.add(new THREE.Points(data,pointMaterial));
  box(13.2,.15,7.6,"#304e60",0,-.16,0);
  const line=box(13.3,.05,.038,new THREE.MeshBasicMaterial({color:"#9cdfc1"}),0,.61,-4);
  const label=root.querySelector("[data-beat]");
  function pose(t){
    const p=ease(t,.14,5.15);
    pointMaterial.uniforms.scan.value=-4.1+8.2*p;
    line.position.z=pointMaterial.uniforms.scan.value;
    label.textContent=p>.82 ? "LiDAR · Khảo sát mặt bằng" : "LiDAR · lớp tán cây";
    view(2.45-.67*p,10.3,8.30,0,.29,0);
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
