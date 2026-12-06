/* Original, procedural 2026 Model Y Juniper mesh. No external assets or runtime dependencies. */
(() => {
  "use strict";
  const {sin, cos, sqrt, PI, hypot} = Math;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const mix = (a, b, k) => a + (b - a) * k;
  const sub = (a, b) => a.map((v, i) => v - b[i]);
  const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  const cross = ([a,b,c], [d,e,f]) => [b*f-c*e, c*d-a*f, a*e-b*d];
  const unit = v => { const m = hypot(...v) || 1; return v.map(n => n / m); };
  const body = [.80,.83,.88], glass = [.075,.115,.16], roof = [.045,.074,.11];
  const dark = [.058,.067,.082], seam = [.19,.23,.29], rubber = [.036,.04,.05];
  const white = [.85,.97,1], red = [1,.085,.14];
  const vertices = [];
  function triangle(a,b,c,color,out,shine) {
    let n = unit(cross(sub(b,a),sub(c,a)));
    if (out && dot(n,out) < 0) n = n.map(x=>-x);
    for (const p of [a,b,c]) vertices.push(...p,...n,...color,shine);
  }
  function panel(a,b,c,d,color,out,shine=.35) {
    triangle(a,b,c,color,out,shine); triangle(a,c,d,color,out,shine);
  }

  const profile = [
    // x, center height, shoulder height, half-width, lower height
    [-2.37,1.005,.996,.75,.44],[-2.31,1.04,1.01,.81,.33],[-2.19,1.14,1.11,.93,.29],
    [-1.93,1.17,1.15,.974,.28],[-1.54,1.18,1.15,.984,.28],[-1.18,1.17,1.13,.98,.25],
    [-.73,1.16,1.10,.955,.25],[0,1.15,1.07,.946,.25],[.64,1.14,1.065,.95,.25],
    [1.03,1.135,1.06,.974,.26],[1.43,1.12,1.04,.989,.27],[1.72,1.06,1.014,.978,.27],
    [1.97,1.00,.971,.921,.28],[2.19,.932,.914,.843,.29],[2.31,.87,.857,.72,.36],
    [2.36,.865,.858,.71,.44]
  ];
  function sample(rows,x) {
    const i = rows.findIndex(r=>r[0]>=x);
    if(i<=0) return rows[i===0?0:rows.length-1].slice(1);
    const a=rows[i-1], b=rows[i], k=(x-a[0])/(b[0]-a[0]);
    return a.slice(1).map((v,j)=>mix(v,b[j+1],k));
  }
  const axles=[-1.425,1.432], axleY=.362, wheelR=.365, archR=.446;
  function arch(x,lo) {
    const d=Math.min(...axles.map(a=>Math.abs(x-a)));
    if(d>=archR) return lo;
    const edge=clamp((archR-d)/.028,0,1);
    return Math.max(lo,mix(lo,axleY+sqrt(archR**2-d**2),edge));
  }
  function side(x, s, fraction) {
    const [,h,w,lo] = sample(profile,x), y=arch(x,lo);
    return [x,mix(y,h,fraction),s*(w - .048*(1-fraction)**2 + .003*sin(fraction*PI))];
  }
  const track=[...new Set([...profile.map(r=>r[0]),...axles.flatMap(x=>Array.from({length:33},(_,i)=>x+archR*(i/16-1)))])].sort((a,b)=>a-b);
  function deck(x,t) {
    const [top,h,w]=sample(profile,x);
    return [x,mix(top,h,Math.abs(t)**2),t*w];
  }
  for(let i=1;i<track.length;i++) {
    const a=track[i-1],b=track[i];
    for(let j=0;j<10;j++) {
      const u=j/5-1,v=(j+1)/5-1;
      panel(deck(a,u),deck(b,u),deck(b,v),deck(a,v),body,[0,1,0],.7);
    }
    for(const s of [-1,1]) {
      const w=f=>[side(a,s,f),side(b,s,f)];
      const [a0,b0]=w(0),[a1,b1]=w(.075),[a2,b2]=w(.53),[a3,b3]=w(1);
      panel(a0,b0,b1,a1,dark,[0,0,s],.1);
      panel(a1,b1,b2,a2,body,[0,0,s],.52);
      panel(a2,b2,b3,a3,body,[0,0,s],.68);
      const d=Math.min(...axles.map(x=>Math.abs((a+b)/2-x)));
      if(d<archR) panel(a0,b0,[b0[0],b0[1]-.03,s*.68],[a0[0],a0[1]-.03,s*.68],dark,[0,-1,s],.05);
    }
  }

  // Lower front fascia, closed nose, rear hatch, indirect red cross-car light.
  for(const s of [-1,1]) {
    // Each fascia is one continuous surface; lighting follows the same curved panel.
    const rows=s===1?[
      [.33,2.23,.70,.08],[.444,2.32,.78,.145],[.608,2.376,.83,.12],
      [.762,2.376,.797,.10],[.825,2.365,.765,.086],[.865,2.36,.71,0]
    ]:[
      [.32,-2.19,.73,.08],[.44,-2.32,.815,.135],[.643,-2.371,.86,.13],
      [.887,-2.39,.876,.115],[.947,-2.392,.836,.115],[1.005,-2.37,.75,0]
    ];
    function face(y,t,offset=0) {
      const [x,w,curve]=sample(rows,y);
      const side=Math.abs(t);
      return [x+s*(offset-curve*side**4),y-side**2*.008,t*w];
    }
    for(let i=1;i<rows.length;i++) for(let j=-10;j<10;j++) {
      const y=rows[i-1][0],yy=rows[i][0], t=j/10,tt=(j+1)/10;
      panel(face(y,t),face(y,tt),face(yy,tt),face(yy,t),i===1?dark:body,[s,0,0],.64);
    }
    function ribbon(y,yy,a,b,color,offset,shine) {
      for(let i=0;i<12;i++){
        const t=mix(a,b,i/12),tt=mix(a,b,(i+1)/12);
        panel(face(y,t,offset),face(y,tt,offset),face(yy,tt,offset),face(yy,t,offset),color,[s,0,0],shine);
      }
    }
    if(s===1) {
      ribbon(.793,.824,-.99,.99,dark,.007,.2);
      for(const [a,b] of [[-.98,-.63],[-.61,.61],[.63,.98]]) ribbon(.803,.817,a,b,white,.012,-1);
      for(const [a,b] of [[-.98,-.68],[.68,.98]]) {
        ribbon(.545,.629,a,b,dark,.009,.16);
        ribbon(.603,.619,a*.995,b*.995,white,.015,-1);
      }
      ribbon(.402,.475,-.65,.65,dark,.012,.11);
    } else {
      ribbon(.899,.959,-.986,.986,dark,.007,.25);
      ribbon(.923,.944,-.965,.965,red,.012,-1);
      ribbon(.911,.921,-.93,.93,[.67,.035,.08],.012,-1);
      ribbon(.535,.654,-.245,.245,seam,.008,.12);
    }
  }

  // Continuous fastback greenhouse with wraparound windshield, glass roof and rear glass.
  const upper=[
    [-2.16,1.14,.72,1.12,.81],[-2.03,1.198,.72,1.142,.84],[-1.78,1.322,.70,1.153,.86],
    [-1.45,1.47,.683,1.147,.853],[-1.08,1.593,.658,1.129,.842],
    [-.66,1.654,.649,1.115,.842],[-.25,1.661,.641,1.105,.84],
    [.13,1.644,.632,1.095,.832],[.46,1.595,.614,1.083,.826],[.69,1.478,.614,1.08,.824],
    [.94,1.30,.631,1.073,.817],[1.205,1.13,.66,1.055,.803]
  ];
  function cabin(x,t) {
    const [top,w,base,wide]=sample(upper,x);
    const v=Math.abs(t);
    return [x,v<=.72?top-.052*(v/.72)**2:mix(top-.052,base,(v-.72)/.28),
      Math.sign(t)*(v<=.72?w*v/.72:mix(w,wide,(v-.72)/.28))];
  }
  const boundaries=[-1,-.974,-.94,-.8,-.75,-.71,-.55,-.3,0,.3,.55,.71,.75,.8,.94,.974,1];
  const pillars=[[-1.78,-1.58],[-.255,-.17],[.46,.59]];
  const roofX=[...new Set([...upper.map(r=>r[0]),...pillars.flat(),-1.36,.392,.42])].sort((a,b)=>a-b);
  for(let i=1;i<roofX.length;i++) for(let j=1;j<boundaries.length;j++) {
    const x=roofX[i-1],xx=roofX[i],t=boundaries[j-1],tt=boundaries[j];
    const m=(x+xx)/2,v=Math.abs((t+tt)/2), s=Math.sign(t+tt);
    const pillar=pillars.some(([a,b])=>m>a&&m<b);
    const color=v>.953||v>.73&&pillar?body:v>.717&&v<.775?dark:
      v>.775?glass:m< -1.36||m>.42?glass:m>.392?dark:roof;
    panel(cabin(x,t),cabin(xx,t),cabin(xx,tt),cabin(x,tt),color,[0,1,s],.86);
  }
  // Rear lip spoiler, hood parting line, doors, handles, mirrors and charge flap.
  panel([-2.19,1.146,-.82],[-2.19,1.146,.82],[-2.04,1.186,.78],[-2.04,1.186,-.78],dark,[0,1,0],.32);
  for(const s of [-1,1]) {
    const p=(x,t)=>{const q=side(x,s,t);q[2]+=.009*s;return q;};
    for(const [top,bot] of [[-.23,-.21],[.94,1.045],[-1.35,-1.015]]) {
      panel(p(top-.009,.985),p(top+.009,.985),p(bot+.009,.146),p(bot-.009,.146),seam,[0,0,s],.1);
    }
    for(const x of [-.95,.015]) panel(p(x-.097,.828),p(x+.09,.828),p(x+.094,.791),p(x-.097,.791),dark,[0,0,s],.2);
    const box=(x,y,z)=>[x,y,s*z];
    const a=box(.64,1.14,.89),b=box(.8,1.15,.88),c=box(.83,1.21,1.13),d=box(.588,1.218,1.14);
    const e=box(.57,1.286,.963),f=box(.779,1.282,.953),g=box(.796,1.262,1.162),h=box(.559,1.272,1.156);
    panel(e,f,g,h,body,[0,1,0],.55);panel(a,b,c,d,dark,[0,-1,0]);panel(d,c,g,h,body,[0,0,s]);
    panel(b,f,g,c,body,[1,0,0]);panel(a,e,h,d,glass,[-1,0,0]);
    if(s===-1) {
      const a=p(-1.88,.84),b=p(-1.70,.85),c=p(-1.71,.66),d=p(-1.88,.67);
      panel(a,b,c,d,seam,[0,0,s],.38);
    }
  }
  for(let j=-8;j<8;j++) {
    const t=j/10,b=(j+1)/10, a=1.909+.174*(Math.abs(t)/.8)**2,x=1.909+.174*(Math.abs(b)/.8)**2;
    const p=(x,t)=>{const q=deck(x,t);q[1]+=.002;return q;};
    panel(p(a,t),p(x,b),p(x+.013,b),p(a+.013,t),seam,[0,1,0],.2);
  }

  // Four tires, machined wheel faces and swept aero spokes.
  for(const x of axles) for(const s of [-1,1]) {
    function ring(r,z,t){return [x+r*cos(t),axleY+r*sin(t),s*z];}
    const layers=[[.345,.727],[.363,.759],[wheelR,.892],[.351,.937],[.312,.955],[.275,.963],[.262,.958],[.248,.961]];
    for(let i=0;i<56;i++){
      const a=i*PI/28,b=(i+1)*PI/28,m=(a+b)/2;
      for(let j=1;j<layers.length;j++){
        const [r,z]=layers[j-1],[rr,zz]=layers[j];
        panel(ring(r,z,a),ring(r,z,b),ring(rr,zz,b),ring(rr,zz,a),
          j<3?rubber:j<6?[.075,.081,.093]:[.35,.39,.45],j<4?[cos(m),sin(m),s*.32]:[0,0,s],j<5?.11:.52);
      }
      triangle([x,axleY,s*.96],ring(.249,.96,a),ring(.249,.96,b),dark,[0,0,s],.13);
    }
    for(let i=0;i<10;i++){
      const a=i*PI/5;
      panel(ring(.065,.967,a-.21),ring(.239,.968,a+.12),ring(.252,.968,a+.25),ring(.073,.967,a+.51),[.37,.415,.47],[0,0,s],.62);
    }
    for(let i=0;i<24;i++){
      triangle([x,axleY,s*.973],ring(.089,.971,i*PI/12),ring(.089,.971,(i+1)*PI/12),[.22,.25,.30],[0,0,s],.43);
    }
  }

  // View matrix is shared by the GPU mesh and accessible HTML inspection buttons.
  const start=[-.89,.35];
  const anchors={
    front:[[2.38,.72,0],[1,.1,0]], frunk:[[1.67,1.07,0],[.1,1,0]],
    driver:[[.19,.77,-.933],[0,0,-1]], passenger:[[.19,.77,.933],[0,0,1]],
    rear:[[-2.37,.72,0],[-1,.1,0]], trunk:[[-1.86,1.30,0],[-.66,.67,0]],
    "interior-front":[[.48,1.58,.05],[.13,1,0]], "interior-rear":[[-.71,1.65,0],[-.05,1,0]],
    charging:[[-1.82,1.04,-.967],[-.27,0,-1]]
  };
  const vertexSource=`
    attribute vec3 pos, normal, color; attribute float shine;
    uniform vec3 right, up, eye; uniform vec2 size; uniform float scale;
    varying vec3 vColor, vNormal; varying float vShine; varying vec3 vEye;
    void main() {
      vec3 p=pos-vec3(0.,.78,0.);
      gl_Position=vec4(dot(p,right)*2.*scale/size.x,dot(p,up)*2.*scale/size.y+.035,-dot(p,eye)*.24,1.);
      vColor=color; vNormal=normal; vShine=shine; vEye=eye;
    }`;
  const fragmentSource=`
    precision mediump float;
    varying vec3 vColor, vNormal; varying float vShine; varying vec3 vEye;
    void main(){
      vec3 n=normalize(vNormal);
      vec3 light=normalize(vec3(.32,.79,-.45));
      float diffuse=max(dot(n,light),0.);
      float hemi=.54+.27*max(n.y,0.);
      float spec=pow(max(dot(n,normalize(light+vEye)),0.),28.);
      float reflectivity=pow(max(0.,1.-abs(dot(n,vEye))),2.);
      vec3 c=vColor*(hemi+.32*diffuse)+vec3(.56,.71,.94)*(spec*.24+reflectivity*.10)*max(vShine,0.);
      gl_FragColor=vec4(vShine<0.?vColor:c,1.);
    }`;

  function initVehicle(stage) {
    const canvas=stage.querySelector("canvas");
    const pins=[...stage.querySelectorAll("[data-pin]")];
    let gl, program, mesh, frame=0, yaw=start[0], pitch=start[1], drag=null;
    let ro;
    const fail=()=>{stage.classList.add("is-unavailable"); for(const b of pins) b.hidden=true;};
    function initGL() {
      gl=canvas.getContext("webgl",{alpha:true,antialias:true});
      if(!gl) return false;
      program=gl.createProgram();
      for(const [type,source] of [[gl.VERTEX_SHADER,vertexSource],[gl.FRAGMENT_SHADER,fragmentSource]]){
        const shader=gl.createShader(type);
        gl.shaderSource(shader,source);gl.compileShader(shader);
        if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) return false;
        gl.attachShader(program,shader); gl.deleteShader(shader);
      }
      gl.linkProgram(program);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS)) return false;
      gl.useProgram(program);
      mesh=gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER,mesh);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
      for(const [name,count,offset] of [["pos",3,0],["normal",3,12],["color",3,24],["shine",1,36]]) {
        const loc=gl.getAttribLocation(program,name);
        gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,count,gl.FLOAT,false,40,offset);
      }
      gl.enable(gl.DEPTH_TEST);
      gl.clearColor(0,0,0,0);
      return true;
    }
    try {if(!initGL()){fail();return ()=>{};}} catch {fail();return ()=>{};}
    let uniforms;
    const draw=()=>{
      frame=0;
      if(gl.isContextLost()) return;
      const w=canvas.clientWidth,h=canvas.clientHeight;
      if (!w||!h) return;
      const dpr=Math.min(window.devicePixelRatio||1,2), pw=Math.round(w*dpr), ph=Math.round(h*dpr);
      if(canvas.width!==pw||canvas.height!==ph) {canvas.width=pw;canvas.height=ph;}
      gl.viewport(0,0,pw,ph);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      uniforms ||= Object.fromEntries(["right","up","eye","size","scale"].map(k=>[k,gl.getUniformLocation(program,k)]));
      const eye=[cos(yaw)*cos(pitch),sin(pitch),sin(yaw)*cos(pitch)];
      const right=[sin(yaw),0,-cos(yaw)], up=cross(eye,right), scale=Math.min(w/5.48,h/3.63);
      gl.uniform3fv(uniforms.eye,eye);gl.uniform3fv(uniforms.right,right);gl.uniform3fv(uniforms.up,up);
      gl.uniform2f(uniforms.size,w,h);gl.uniform1f(uniforms.scale,scale);
      gl.drawArrays(gl.TRIANGLES,0,vertices.length/10);
      const placed=[];
      for(const pin of pins) {
        const [p,n]=anchors[pin.dataset.pin], rel=[p[0],p[1]-.78,p[2]];
        const x=w/2+dot(rel,right)*scale, y=h*.4825-dot(rel,up)*scale;
        const visible=dot(eye,n)>.22 && !placed.some(([px,py])=>hypot(px-x,py-y)<39);
        pin.hidden=!visible;
        if(visible) {placed.push([x,y]);pin.style.left=x+"px";pin.style.top=y+"px";}
      }
    };
    const redraw=()=>{if(!frame) frame=requestAnimationFrame(draw);};
    const rotate=(x,y)=>{yaw=(yaw+x)%(2*PI);pitch=clamp(pitch+y,.19,1.04);redraw();};
    stage.addEventListener("pointerdown",e=>{
      if(e.target!==canvas || !e.isPrimary || e.button!==0) return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY};
      stage.setPointerCapture(e.pointerId);stage.classList.add("is-dragging");
    });
    stage.addEventListener("pointermove",e=>{
      if(!drag||drag.id!==e.pointerId) return;
      rotate(-(e.clientX-drag.x)*.013,(e.clientY-drag.y)*.008);
      drag.x=e.clientX;drag.y=e.clientY;
    });
    for(const type of ["pointerup","pointercancel","lostpointercapture"]) {
      stage.addEventListener(type,e=>{if(drag?.id===e.pointerId){drag=null;stage.classList.remove("is-dragging");}});
    }
    stage.addEventListener("keydown",e=>{
      if(e.target!==canvas) return;
      const delta={ArrowLeft:[.21,0],ArrowRight:[-.21,0],ArrowUp:[0,.13],ArrowDown:[0,-.13]}[e.key];
      if(delta){e.preventDefault();rotate(...delta);}
      if(e.key==="Home"){e.preventDefault();[yaw,pitch]=start;redraw();}
    });
    const toolbar=stage.parentElement.querySelector(".viewer-toolbar");
    const controls=e=>{
      const view=e.target.closest("[data-view]")?.dataset.view;
      if(view==="left") rotate(.55,0);
      if(view==="right") rotate(-.55,0);
      if(view==="reset"){[yaw,pitch]=start;redraw();}
      if(view==="top"){pitch=1.04;redraw();}
    };
    toolbar.addEventListener("click",controls);
    canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();fail();});
    canvas.addEventListener("webglcontextrestored",()=>{
      uniforms=null;
      if(initGL()){stage.classList.remove("is-unavailable");redraw();}
    });
    ro=new ResizeObserver(redraw);ro.observe(canvas);redraw();
    return ()=>{ro.disconnect();toolbar.removeEventListener("click",controls);cancelAnimationFrame(frame);gl.deleteBuffer(mesh);gl.deleteProgram(program);gl.getExtension("WEBGL_lose_context")?.loseContext();};
  }
  window.initJuniperInspection = initVehicle;
})();
