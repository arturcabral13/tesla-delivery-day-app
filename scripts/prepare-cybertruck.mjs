/* Sculpted material pass for the pinned Nieve5677 / Tesla Studio GLB.
   Source: https://github.com/aditano/tesla-studio/tree/main/public/models/cybertruck-import
   Run with three@0.186.0 installed. See assets/cybertruck.LICENSE.txt. */
import {readFile,writeFile} from "node:fs/promises";
import {Box3, BoxGeometry, BufferAttribute, BufferGeometry, DoubleSide,
   Group, Mesh, MeshPhysicalMaterial, Raycaster, Vector3} from "three";
import {GLTFLoader} from "three/addons/loaders/GLTFLoader.js";
import {GLTFExporter} from "three/addons/exporters/GLTFExporter.js";
import {MeshoptDecoder} from "three/addons/libs/meshopt_decoder.module.js";

globalThis.FileReader ??= class {
  readAsArrayBuffer(blob){
    blob.arrayBuffer().then(result=>{this.result=result;this.onloadend?.();});
  }
};
const [input, output]=process.argv.slice(2);
if(!input||!output) throw new Error("Usage: node scripts/prepare-cybertruck.mjs original.glb output.glb");
const raw=(await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(
  Uint8Array.from(await readFile(input)).buffer,""
)).scene;
raw.updateMatrixWorld(true);
const shell=raw.getObjectByName("desirefxme_001");
if(!shell?.isMesh || shell.geometry.index?.count!==217584) throw Error("Does not match the pinned source mesh");
const geo=shell.geometry,idx=geo.index.array;
const box=new Box3().setFromObject(shell,true),center=box.getCenter(new Vector3());
const size=box.getSize(new Vector3()), scale=5.683/size.z;
const xscale=2.032/(size.x*.88); // the source width includes the extended mirrors
const vertices=geo.attributes.position, normals=geo.attributes.normal;
const pt=(i)=>new Vector3().fromBufferAttribute(vertices,i).applyMatrix4(shell.matrixWorld);
const parent=Int32Array.from({length:vertices.count},(_,i)=>i);
const find=i=>{while(i!==parent[i]) {const j=parent[i];parent[i]=parent[j];i=j;}return i;};
const unite=(a,b)=>{const u=find(a),v=find(b);if(u!==v)parent[v]=u;};
for(let i=0;i<idx.length;i+=3){unite(idx[i],idx[i+1]);unite(idx[i],idx[i+2]);}
const components=new Map();
for(let i=0;i<idx.length;i+=3){
  const id=find(idx[i]);
  if(!components.has(id))components.set(id,[]);
  components.get(id).push(i);
}
const ordered=[...components.values()].sort((a,b)=>b.length-a.length);
if(ordered.length!==258 || ordered[31].length!==416 || ordered[75].length!==224) throw Error("Component map is for the original asset only");
const groups={
  // Distinct physical pieces; indices refer to components in the pinned indexed mesh.
  windscreen:[31], roof:[38],
  glass:[96,97,110,111,181,183,221,223,231,233,83],
  discard:[32,39,84,182,184,222,224,232,234],
  tire:[44,45,46,47,79,80,81,82],
  wheels:[0,1,2,3,7,8,9,10,23,24,26,27,35,36,50,51,66,67,68,69,92,93,94,95],
  trim:[4,5,6,15,16,17,18,19,34,52,53,54,61,64,65,72,77,78,98,101,103,117,125,126,127,128,131,132,133,134,144,157,158,159,160,161,162,163,164,165,166,167,168,169,213,214,217,218],
  mirror:[104,105], bed:[122], led:[75], headlamps:[73,74],
  cabin:[11,12,28,29,43,48,49,62,63,76,85,86,91,106,107,108,109,143,155,179,230,235,238,245,246,247,248]
};
const role=new Map(Object.entries(groups).flatMap(([name,ids])=>ids.map(i=>[i,name])));
const mat=(name,color,rest={})=>new MeshPhysicalMaterial({name,color,side:DoubleSide,...rest});
const materials={
  steel:mat("Brushed stainless","#a7adb1",{metalness:.67,roughness:.39}),
  trim:mat("Satin exterior cladding","#2c2e31",{metalness:.08,roughness:.77}),
  tire:mat("Tire rubber","#242526",{metalness:0,roughness:.94}),
  wheels:mat("Satin graphite wheels","#55595e",{metalness:.43,roughness:.47}),
  glass:mat("Privacy glass","#1e2a34",{metalness:.04,roughness:.23,specularIntensity:.23,clearcoat:.22,clearcoatRoughness:.16}),
  windscreen:mat("Windshield","#273641",{metalness:.04,roughness:.23,specularIntensity:.20,clearcoat:.18,clearcoatRoughness:.17}),
  roof:mat("Panoramic glass","#1b242c",{metalness:.04,roughness:.23,specularIntensity:.24,clearcoat:.25}),
  mirror:mat("Mirror glass","#566371",{metalness:.83,roughness:.21}),
  bed:mat("Charcoal rolling tonneau","#3e4145",{metalness:.25,roughness:.58}),
  led:mat("White signature LED","#e5f1f8",{emissive:"#daeefe",emissiveIntensity:1.1,roughness:.28}),
  headlamps:mat("Headlamp lenses","#677385",{emissive:"#b8d1e5",emissiveIntensity:.16,roughness:.23}),
  cabin:mat("Cabin trim","#24272a",{metalness:.03,roughness:.64}),
  tail:mat("Rear LED","#ad1827",{emissive:"#eb162c",emissiveIntensity:.5,roughness:.30})
};
const slices=new Map(), seen=new Set();
const points=Array.from({length:vertices.count},(_,i)=>{
  const p=pt(i);return [(p.x-center.x)*xscale,(p.y-box.min.y)*scale,(p.z-center.z)*scale];
});
const positionKey=p=>p.map(x=>Math.round(x*20000)).join("/");
for(const [id,triangleStarts] of ordered.entries()){
  const name=role.get(id)||"steel";
  if(name==="discard")continue;
  if(!slices.has(name))slices.set(name,{pos:[],norm:[],idx:[],keys:new Map()});
  const piece=slices.get(name);
  for(const i of triangleStarts){
    const verts=[idx[i],idx[i+1],idx[i+2]];
    const key=verts.map(i=>positionKey(points[i])).sort().join("|");
    if(seen.has(key))continue;
    seen.add(key);
    for(const j of verts){
      if(!piece.keys.has(j)){
        piece.keys.set(j,piece.pos.length/3);
        piece.pos.push(...points[j]);
        const n=new Vector3().fromBufferAttribute(normals,j).transformDirection(shell.matrixWorld);
        n.set(n.x/xscale,n.y/scale,n.z/scale).normalize();
        piece.norm.push(n.x,n.y,n.z);
      }
      piece.idx.push(piece.keys.get(j));
    }
  }
}
const result=new Group(); result.name="Cybertruck";
for(const [name,piece] of slices){
  const g=new BufferGeometry();
  g.setAttribute("position",new BufferAttribute(Float32Array.from(piece.pos),3));
  g.setAttribute("normal",new BufferAttribute(Float32Array.from(piece.norm),3));
  g.setIndex(piece.idx);
  const pieceMesh=new Mesh(g,materials[name]);pieceMesh.name=name;result.add(pieceMesh);
}
// Project trim onto the existing exterior so the light line and bed ribs
// conform to the fascia and never float in front of it at side angles.
result.updateMatrixWorld(true);
const skin=result.children.slice(), ray=new Raycaster(), inward=new Vector3(0,0,-1);
const down=new Vector3(0,-1,0);
function lineRibbon(name,material,steps,pair) {
  const pos=[], inds=[];
  for(let i=0;i<=steps;i++) for(const edge of [-1,1]) pos.push(...pair(i/steps,edge));
  for(let i=0;i<steps;i++){const j=i*2; inds.push(j,j+1,j+2,j+2,j+1,j+3);}
  const g=new BufferGeometry();
  g.setAttribute("position",new BufferAttribute(Float32Array.from(pos),3));
  g.setIndex(inds);g.computeVertexNormals();
  const ribbon=new Mesh(g,material);ribbon.name=name;result.add(ribbon);
}
lineRibbon("Signature DRL",materials.led,48,(t,edge)=>{
  const x=-.982+1.964*t, y=1.012-.023*(Math.abs(x)/.982)**2+edge*.011;
  ray.set(new Vector3(x,y,4),inward);
  const hit=ray.intersectObjects(skin,false)[0];
  return [x,y,(hit?.point.z||2.51)+.006];
});
const lens=new Mesh(new BoxGeometry(1.665,.023,.008),materials.tail);
lens.name="Tail light";lens.position.set(0,1.238,-2.802);result.add(lens);
const seam=mat("Tonneau seals","#25282b",{metalness:.05,roughness:.81});
const bedMesh=skin.find(mesh=>mesh.name==="bed");
for(let z=-2.59;z<=-1.22;z+=.114){
  lineRibbon("Tonneau rib",seam,10,(t,edge)=>{
    const x=-.77+1.54*t, zz=z+edge*.003;
    ray.set(new Vector3(x,3,zz),down);
    const hit=ray.intersectObject(bedMesh,false)[0];
    return [x,(hit?.point.y||1.572+(zz+1.15)*.152)+.002,zz];
  });
}
result.userData={source:"Nieve5677 / Tesla Studio (CC BY 4.0)",forward:"+Z",modifications:"Part-separated materials, removed coincident faces and floating blocks, production-reference lenses, closed tonneau trim, normalized body"};
const payload=await new GLTFExporter().parseAsync(result,{binary:true,onlyVisible:true});
await writeFile(output,Buffer.from(payload));
