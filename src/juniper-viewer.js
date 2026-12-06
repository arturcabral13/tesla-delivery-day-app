import {
  ACESFilmicToneMapping, Box3, CanvasTexture, Color, DirectionalLight, Float32BufferAttribute, Group, HemisphereLight,
  Mesh, MeshBasicMaterial, OrthographicCamera, PlaneGeometry, PMREMGenerator, Scene,
  Vector3, WebGLRenderer
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const defaults = [0.79, 0.30];
const zones = {
  front: [[0, .82, 2.42], [0, .08, 1]],
  frunk: [[0, 1.03, 1.57], [0, 1, .28]],
  driver: [[.95, .82, .05], [1, 0, 0]],
  passenger: [[-.95, .82, .05], [-1, 0, 0]],
  rear: [[0, .83, -2.40], [0, .08, -1]],
  trunk: [[0, 1.27, -1.88], [0, .65, -.72]],
  "interior-front": [[0, 1.59, .48], [0, 1, .05]],
  "interior-rear": [[0, 1.65, -.66], [0, 1, -.06]],
  charging: [[.93, 1.02, -1.76], [1, 0, -.22]]
};
const model3Adjust={
  front:[[0,.60,2.37],[0,.08,1]], frunk:[[0,.85,1.60],[0,1,.28]], rear:[[0,.62,-2.37],[0,.08,-1]],
  trunk:[[0,1.01,-1.88],[0,.68,-.72]], driver:[[.92,.68,.04],[1,0,0]],passenger:[[-.92,.68,.04],[-1,0,0]],
  charging:[[.89,.87,-1.74],[1,0,-.22]],"interior-front":[[0,1.37,.47],[0,1,.05]],"interior-rear":[[0,1.42,-.60],[0,1,-.06]]
};
const truckAdjust={
  front:[[0,1.12,2.84],[0,.08,1]], frunk:[[0,1.28,1.98],[0,1,.35]], rear:[[0,.97,-2.82],[0,.10,-1]],
  trunk:[[0,1.42,-2.05],[0,.68,-.72]], driver:[[1.01,.97,.15],[1,0,0]],passenger:[[-1.01,.97,.15],[-1,0,0]],
  charging:[[1.01,.99,-2.32],[1,0,-.24]],"interior-front":[[0,1.71,.64],[0,1,.05]],"interior-rear":[[0,1.73,-.38],[0,1,-.06]]
};

/* The compressed truck is a single material. Shade its glass and lower trim
   using triangle positions on the normalized shell, not painted overlays. */
function finishTruck(root, shell) {
  root.updateMatrixWorld(true);
  const body=shell.geometry.index?shell.geometry.toNonIndexed():shell.geometry.clone();
  const pos=body.getAttribute("position"), coords=new Vector3();
  const steel=new Color("#a5acb1"), glass=new Color("#243341"), trim=new Color("#333a43");
  const lamp=new Color("#e6f4ff"), tail=new Color("#b51c2b"), c=new Color(), colors=new Float32Array(pos.count*3);
  const ramp=(n,a,b)=>{const t=Math.max(0,Math.min(1,(n-a)/(b-a)));return t*t*(3-2*t);};
  for(let i=0;i<pos.count;i++){
    const {x,y,z}=coords.fromBufferAttribute(pos,i).applyMatrix4(shell.matrixWorld), ax=Math.abs(x);
    const frontGlass=ramp(z,.38,.50)*(1-ramp(z,1.46,1.64))
      *ramp(y,1.42-(z-.40)*.21,1.55-(z-.40)*.21)*(1-ramp(ax,.83,.99));
    const sideGlass=ramp(ax,.72,.88)*ramp(y,1.26,1.43)*(1-ramp(y,1.62,1.75))
      *ramp(z,-.89,-.69)*(1-ramp(z,.86,1.22));
    const roofGlass=(1-ramp(ax,.64,.84))*ramp(y,1.64,1.75)*ramp(z,-.66,-.36)*(1-ramp(z,.56,.98));
    const lower=1-ramp(y,.51,.69);
    c.copy(steel).lerp(trim,lower*.93).lerp(glass,Math.max(frontGlass,sideGlass,roofGlass));
    const strip=Math.max(0,1-Math.abs(y-1.14)/.041)*(1-ramp(ax,.76,.91));
    c.lerp(lamp,strip*ramp(z,2.38,2.64)).lerp(tail,strip*(1-ramp(z,-2.75,-2.48)));
    c.toArray(colors,i*3);
  }
  body.setAttribute("color",new Float32BufferAttribute(colors,3));
  shell.geometry.dispose();shell.geometry=body;
  const original=shell.material;
  shell.material=original.clone();original.dispose();
  Object.assign(shell.material,{vertexColors:true,metalness:.47,roughness:.48,envMapIntensity:.83});
  shell.material.color.set("#ffffff");

}
function disposeTree(root) {
  const found = new Set();
  root.traverse(child=>{
    if(child.geometry) found.add(child.geometry);
    for(const mat of [].concat(child.material||[])){
      for(const v of Object.values(mat)) if(v?.isTexture) found.add(v);
      found.add(mat);
    }
  });
  for(const item of found) item.dispose();
}

function styleMaterial(m) {
  switch (m.name) {
    case "carpaint":
      m.color.set("#c9d2da"); m.metalness = .33; m.roughness = .27;
      m.envMapIntensity = 1.07;
      if ("clearcoat" in m) { m.clearcoat = .64; m.clearcoatRoughness = .22; }
      break;
    case "glass": case "d_glass": case "vd_glass":
      m.color.set("#142337"); m.opacity = m.name === "glass" ? .82 : .78;
      m.roughness = .17; m.metalness = .25; m.envMapIntensity = .9;
      m.transparent = true; m.depthWrite = false;
      break;
    case "chrome": case "chrome2": case "rim": case "wheel_metal":
      m.color.set(m.name === "rim" ? "#7c838c" : "#89919a");
      m.metalness = .57; m.roughness = .30; break;
    case "tire": m.color.set("#292a2d"); m.metalness = 0; m.roughness = .93; break;
    case "lights1":
      m.color.set("#edf5ff"); m.emissive.set("#e4f0ff"); m.emissiveIntensity = .65;
      m.opacity = 1; m.transparent = false; m.depthWrite = true; break;
    case "light3":
      m.color.set("#700e1a"); m.emissive.set("#e01b27"); m.emissiveIntensity = .44;
      m.opacity = 1; m.transparent = false; m.depthWrite = true; break;
    case "lights2":
      m.color.set("#d52726"); m.emissive.set("#e01916"); m.emissiveIntensity = .20; break;
    case "red_s":
      m.color.set("#ac1724"); m.emissive.set("#eb1428"); m.emissiveIntensity = .17; break;
    case "black_matt": case "black_shiny":
      m.metalness = .06; m.roughness = m.name === "black_matt" ? .63 : .28; break;
  }
}

function makeShadow() {
  const stamp = document.createElement("canvas");
  stamp.width = stamp.height = 128;
  const ctx = stamp.getContext("2d");
  if (!ctx) return null;
  const grad = ctx.createRadialGradient(64,64,0,64,64,63);
  grad.addColorStop(0,"rgba(5,10,19,0.76)");
  grad.addColorStop(.46,"rgba(5,10,19,0.58)");
  grad.addColorStop(1,"rgba(5,10,19,0)");
  ctx.fillStyle = grad; ctx.fillRect(0,0,128,128);
  const mat = new MeshBasicMaterial({ map: new CanvasTexture(stamp), transparent:true, depthWrite:false, toneMapped:false });
  const plane = new Mesh(new PlaneGeometry(3.42,6.36), mat);
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = -.014;
  return plane;
}

function initVehicle(stage,vehicle) {
  const {id,file,length}=vehicle;
  const truck=id==="ct", sedan=id==="m3";
  const anchors=truck?truckAdjust:sedan?model3Adjust:zones;
  const modelURL=new URL(`assets/${file}.glb`,document.baseURI).href;
  const abort=new AbortController();
  let removed=false, environment;
  const canvas = stage.querySelector("canvas");
  const toolbar = stage.parentElement.querySelector(".viewer-toolbar");
  const pins = Array.from(stage.querySelectorAll("[data-pin]"));
  const projected = pins.map(pin => {
    const [loc, normal] = anchors[pin.dataset.pin];
    return {pin, point:new Vector3(...loc), normal:new Vector3(...normal).normalize()};
  });
  const scene = new Scene(), camera = new OrthographicCamera(-3,3,2,-2,.1,50);
  const focus = new Vector3(0,truck?.90:sedan?.74:.83,0), direction = new Vector3(), screen = new Vector3();
  let renderer, model, frame=0, drag=null, [yaw,pitch]=defaults;
  const fail = () => {
    stage.classList.remove("is-loading");
    stage.classList.add("is-unavailable");
    for (const {pin} of projected) pin.hidden=true;
  };

  try {
    renderer = new WebGLRenderer({canvas, alpha:true, antialias:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    const gen = new PMREMGenerator(renderer), room = new RoomEnvironment();
    environment = gen.fromScene(room,.06);
    scene.environment = environment.texture;
    scene.environmentIntensity = .79;
    room.dispose(); gen.dispose();
  } catch {
    environment?.dispose(); renderer?.dispose(); renderer?.forceContextLoss(); fail(); return;
  }
  scene.add(new HemisphereLight(0xeaf3ff,0x676f80,1.60));
  for (const [color,power,position] of [
    [0xfff7ee,2.30,[4,6,2.5]], [0xccdeff,1.45,[-4,3,4]], [0xffffff,1.55,[1,4,-5]]
  ]) {
    const lamp = new DirectionalLight(color,power);
    lamp.position.set(...position);
    scene.add(lamp);
  }
  const shadow = makeShadow();
  if (shadow) scene.add(shadow);

  function draw() {
    frame=0;
    if (!model || renderer.getContext().isContextLost()) return;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w,h,false);
    const span=Math.max(length+0.82,(truck?3.68:3.42)*w/h), vspan=span*h/w;
    Object.assign(camera,{left:-span/2,right:span/2,top:vspan/2,bottom:-vspan/2});
    camera.updateProjectionMatrix();
    direction.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
    camera.position.copy(direction).multiplyScalar(10).add(focus);
    camera.lookAt(focus);
    renderer.render(scene,camera);
    const placed=[];
    for (const {pin, point, normal} of projected) {
      screen.copy(point).project(camera);
      const x=w*(screen.x+1)/2, y=h*(1-screen.y)/2;
      const farHood=pin.dataset.pin==="frunk" && direction.z<-.24 && direction.y<.65;
      const visible=!farHood && direction.dot(normal)>.24 && x>20 && x<w-20 && y>20 && y<h-20
        && !placed.some(([px,py]) => Math.hypot(px-x,py-y)<44);
      pin.hidden=!visible;
      if(visible){placed.push([x,y]);pin.style.left=x+"px";pin.style.top=y+"px";}
    }
  }
  const redraw=()=>{ if(!frame) frame=requestAnimationFrame(draw); };
  const rotate=(x,y)=>{yaw=(yaw+x)%(2*Math.PI); pitch=Math.max(.12,Math.min(1.17,pitch+y)); redraw();};
  const reset=()=>{ [yaw,pitch]=defaults; redraw(); };
  stage.classList.add("is-loading");
  stage.setAttribute("aria-busy","true");
  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  fetch(modelURL,{signal:abort.signal}).then(response=>{
    if(!response.ok) throw new Error("Vehicle asset unavailable");
    return response.arrayBuffer();
  }).then(bytes=>loader.parseAsync(bytes,modelURL.replace(/[^/]*$/,""))).then(gltf=>{
    const raw=gltf.scene;
    if(removed){disposeTree(raw);return;}
    let shell;
    if(truck){
      const extras=[];
      raw.traverse(o=>{
        if(!o.isMesh)return;
        if(o.geometry.index?.count===144) extras.push(o);
        else shell=o;
      });
      for(const extra of extras){extra.removeFromParent();extra.geometry.dispose();}
      raw.rotation.y=Math.PI;
    }
    if(sedan) raw.rotation.y=-Math.PI/2;
    const box=new Box3().setFromObject(raw,true);
    const center=box.getCenter(new Vector3());
    const size=box.getSize(new Vector3());
    if(!Number.isFinite(size.z)||size.z<=0) {disposeTree(raw);throw new Error("Invalid vehicle bounds");}
    const scale=length/size.z;
    model=new Group();
    const fitted=new Group();
    const xscale=truck?2.032/size.x:scale;
    fitted.scale.set(xscale,scale,scale);
    fitted.position.set(-center.x*xscale,-box.min.y*scale,-center.z*scale);
    fitted.add(raw); model.add(fitted);
    if(shell) finishTruck(model,shell);
    if(!truck){
      const seen=new Set();
      raw.traverse(child=>{
        if (!child.isMesh) return;
        for (const mat of [].concat(child.material)) {
          if (seen.has(mat)) continue;
          seen.add(mat); styleMaterial(mat);
        }
      });
    }
    scene.add(model); stage.classList.remove("is-loading");
    stage.removeAttribute("aria-busy"); redraw();
  }).catch(()=>{
    if(!removed){stage.removeAttribute("aria-busy");fail();}
  });

  stage.addEventListener("pointerdown",e=>{
    if(!model || e.target!==canvas || !e.isPrimary || e.button!==0) return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY};
    stage.setPointerCapture(e.pointerId); stage.classList.add("is-dragging");
  });
  stage.addEventListener("pointermove",e=>{
    if(drag?.id!==e.pointerId) return;
    rotate(-(e.clientX-drag.x)*.012,(e.clientY-drag.y)*.008);
    drag.x=e.clientX; drag.y=e.clientY;
  });
  for(const event of ["pointerup","pointercancel","lostpointercapture"]) {
    stage.addEventListener(event,e=>{if(drag?.id===e.pointerId){drag=null;stage.classList.remove("is-dragging");}});
  }
  canvas.addEventListener("keydown",e=>{
    const deltas={ArrowLeft:[.22,0],ArrowRight:[-.22,0],ArrowUp:[0,.13],ArrowDown:[0,-.13]};
    if(deltas[e.key]){e.preventDefault();rotate(...deltas[e.key]);}
    if(e.key==="Home"){e.preventDefault();reset();}
  });
  toolbar.addEventListener("click",e=>{
    const view=e.target.closest("[data-view]")?.dataset.view;
    if(view==="left") rotate(.55,0);
    if(view==="right") rotate(-.55,0);
    if(view==="reset") reset();
    if(view==="top"){ pitch=1.17; redraw(); }
  });
  canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();if(!removed)fail();});
  canvas.addEventListener("webglcontextrestored",()=>{
    if(model){stage.classList.remove("is-unavailable");redraw();}
  });
  const observe=new ResizeObserver(redraw); observe.observe(canvas);
  return ()=>{
    removed=true; abort.abort(); observe.disconnect(); cancelAnimationFrame(frame);
    disposeTree(scene); environment?.dispose(); renderer.dispose(); renderer.forceContextLoss();
  };
}

window.initJuniperInspection=initVehicle;
