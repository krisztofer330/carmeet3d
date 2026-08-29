
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x111318);
scene.fog=new THREE.FogExp2(0x1b1e24,.0022);

const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,1200);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
renderer.setSize(innerWidth,innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.15;
document.body.appendChild(renderer.domElement);

// warm sunset / city lighting
scene.add(new THREE.HemisphereLight(0xffd8b0,0x202633,1.3));
const sun=new THREE.DirectionalLight(0xffd0a0,3.3);
sun.position.set(-90,100,-140); sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048); scene.add(sun);

const sky=new THREE.Mesh(
 new THREE.SphereGeometry(650,32,16),
 new THREE.ShaderMaterial({
  side:THREE.BackSide,
  uniforms:{top:{value:new THREE.Color(0x3a435b)},bottom:{value:new THREE.Color(0xe48a5a)}},
  vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 v;uniform vec3 top;uniform vec3 bottom;void main(){float h=normalize(v).y*.5+.5;gl_FragColor=vec4(mix(bottom,top,smoothstep(.05,.85,h)),1.);}`
 })
); scene.add(sky);

// asphalt lot
const groundMat=new THREE.MeshStandardMaterial({color:0x292b2e,roughness:.9,metalness:.05});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(520,520),groundMat);
ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);

// concrete islands
const curbMat=new THREE.MeshStandardMaterial({color:0xc0c0b9,roughness:.95});
for(let i=-4;i<=4;i++){
 const island=new THREE.Mesh(new THREE.BoxGeometry(7,.35,38),curbMat);
 island.position.set(i*26,.17,-45); scene.add(island);
}

// parking markings
const lineMat=new THREE.MeshBasicMaterial({color:0xe7e2d2});
for(let x=-105;x<=105;x+=13){
 for(const z of [-20,-70]){
   const ln=new THREE.Mesh(new THREE.BoxGeometry(.09,.018,9),lineMat);
   ln.position.set(x,.012,z);scene.add(ln);
 }
}

// meet banners
function banner(x,z,rot,textColor=0xf7f7f7){
 const frame=new THREE.Mesh(new THREE.BoxGeometry(13,5,.25),new THREE.MeshStandardMaterial({color:0x121417,metalness:.7,roughness:.25}));
 frame.position.set(x,2.6,z);frame.rotation.y=rot;scene.add(frame);
 const glow=new THREE.PointLight(textColor,12,28,2);glow.position.set(x,4,z);scene.add(glow);
}
banner(-80,30,.3,0xff5a36);banner(80,30,-.3,0xc7ff3d);

// urban background
const buildingMats=[
 new THREE.MeshStandardMaterial({color:0x494d55,roughness:.82}),
 new THREE.MeshStandardMaterial({color:0x31353c,roughness:.9}),
 new THREE.MeshStandardMaterial({color:0x5a514c,roughness:.9})
];
for(let i=0;i<70;i++){
 const w=10+Math.random()*24,d=10+Math.random()*22,h=15+Math.random()*65;
 const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),buildingMats[i%buildingMats.length]);
 const side=i%4,edge=185+Math.random()*45;
 if(side===0)m.position.set(-edge,h/2,(Math.random()-.5)*450);
 if(side===1)m.position.set(edge,h/2,(Math.random()-.5)*450);
 if(side===2)m.position.set((Math.random()-.5)*450,h/2,-edge);
 if(side===3)m.position.set((Math.random()-.5)*450,h/2,edge);
 m.castShadow=true;scene.add(m);
}

// lamp posts
for(let x=-120;x<=120;x+=40){
 for(const z of [110,-110]){
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(.1,.14,8,10),new THREE.MeshStandardMaterial({color:0x22252a,metalness:.8,roughness:.35}));
  pole.position.set(x,4,z);scene.add(pole);
  const l=new THREE.PointLight(0xffe5c7,16,32,2);l.position.set(x,7.7,z);scene.add(l);
 }
}

// modern coupe
const car=new THREE.Group();scene.add(car);
const bodyMat=new THREE.MeshPhysicalMaterial({color:0xd9d9d9,metalness:.78,roughness:.18,clearcoat:1,clearcoatRoughness:.13});
const blackMat=new THREE.MeshStandardMaterial({color:0x060708,metalness:.75,roughness:.22});
const glassMat=new THREE.MeshPhysicalMaterial({color:0x121a22,metalness:.2,roughness:.08,transparent:true,opacity:.68});
const caliperMat=new THREE.MeshStandardMaterial({color:0xff3b30,metalness:.4,roughness:.25});

const shell=new THREE.Mesh(new THREE.BoxGeometry(4.55,.72,8.1),bodyMat);shell.position.y=1.05;shell.castShadow=true;car.add(shell);
const nose=new THREE.Mesh(new THREE.BoxGeometry(4.35,.52,2.4),bodyMat);nose.position.set(0,1.5,-2.55);nose.castShadow=true;car.add(nose);
const rear=new THREE.Mesh(new THREE.BoxGeometry(4.25,.5,1.9),bodyMat);rear.position.set(0,1.45,2.8);car.add(rear);
const cabin=new THREE.Mesh(new THREE.BoxGeometry(3.55,1.15,3.35),glassMat);cabin.position.set(0,2,.1);cabin.castShadow=true;car.add(cabin);
const roof=new THREE.Mesh(new THREE.BoxGeometry(3.4,.16,2.45),bodyMat);roof.position.set(0,2.62,.15);car.add(roof);

const splitter=new THREE.Mesh(new THREE.BoxGeometry(4.5,.12,.65),blackMat);splitter.position.set(0,.73,-4.15);car.add(splitter);
const diffuser=new THREE.Mesh(new THREE.BoxGeometry(4.3,.16,.75),blackMat);diffuser.position.set(0,.72,4.08);car.add(diffuser);
const spoiler=new THREE.Mesh(new THREE.BoxGeometry(4.2,.12,.52),blackMat);spoiler.position.set(0,2.08,3.55);car.add(spoiler);

const wheelGroups=[];
for(const sx of [-1,1])for(const sz of [-1,1]){
 const wg=new THREE.Group();
 const tire=new THREE.Mesh(new THREE.CylinderGeometry(.73,.73,.5,32),blackMat);tire.rotation.z=Math.PI/2;wg.add(tire);
 const rim=new THREE.Mesh(new THREE.CylinderGeometry(.48,.48,.53,16),new THREE.MeshStandardMaterial({color:0x90949a,metalness:1,roughness:.12}));rim.rotation.z=Math.PI/2;wg.add(rim);
 const cal=new THREE.Mesh(new THREE.BoxGeometry(.16,.48,.2),caliperMat);cal.position.set(sx*.25,0,.1);wg.add(cal);
 wg.position.set(sx*2.12,.78,sz*2.55);car.add(wg);wheelGroups.push(wg);
}

const whiteLight=new THREE.MeshBasicMaterial({color:0xf3fbff});
for(const xx of [-1.38,1.38]){const m=new THREE.Mesh(new THREE.BoxGeometry(.88,.18,.08),whiteLight);m.position.set(xx,1.35,-4.08);car.add(m)}
const redLight=new THREE.MeshBasicMaterial({color:0xff3145});
for(const xx of [-1.35,1.35]){const m=new THREE.Mesh(new THREE.BoxGeometry(.95,.2,.08),redLight);m.position.set(xx,1.28,4.08);car.add(m)}
const underglow=new THREE.PointLight(0x6fe7ff,0,11,2);underglow.position.set(0,.22,0);car.add(underglow);

car.position.set(0,0,92);car.rotation.y=Math.PI;

const keys=new Set();
addEventListener("keydown",e=>{keys.add(e.code);if(e.code==="KeyG")openGarage()});
addEventListener("keyup",e=>keys.delete(e.code));
document.querySelectorAll("#mobile button").forEach(b=>{
 const k=b.dataset.key, on=e=>{e.preventDefault();keys.add(k)}, off=e=>{e.preventDefault();keys.delete(k)};
 b.addEventListener("pointerdown",on);b.addEventListener("pointerup",off);b.addEventListener("pointercancel",off);b.addEventListener("pointerleave",off);
});

const garage=document.getElementById("garage");
const openGarage=()=>garage.classList.remove("hidden");
garageBtn.onclick=openGarage;closeGarage.onclick=()=>garage.classList.add("hidden");
document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{
 document.querySelectorAll(".tab").forEach(z=>z.classList.remove("active"));t.classList.add("active");
 document.querySelectorAll(".tabpane").forEach(z=>z.classList.add("hidden"));
 document.getElementById(t.dataset.tab).classList.remove("hidden");
});

let stage=0,popsOn=false,launchOn=false,ride=.48,wheelSize=19,camber=1;
saveBuild.onclick=()=>{
 bodyMat.color.set(bodyColor.value);caliperMat.color.set(caliperColor.value);
 glassMat.opacity=Math.max(.12,1-(+tint.value/100));
 underglow.intensity=underglow.checked?24:0;
 stage=+ecu.value;popsOn=pops.checked;launchOn=launch.checked;
 ride=+rideHeight.value/100;wheelSize=+document.getElementById("wheelSize").value;camber=+document.getElementById("camber").value;
 wheelGroups.forEach(w=>{const s=.88+(wheelSize-17)*.035;w.scale.setScalar(s);w.rotation.z=(w.position.x<0?-1:1)*camber*.012});
 shell.position.y=.87+ride*.38;garage.classList.add("hidden");
};

let audioCtx,engineOsc,engineGain;
function initAudio(){
 if(audioCtx)return;
 audioCtx=new AudioContext();engineOsc=audioCtx.createOscillator();engineGain=audioCtx.createGain();
 engineOsc.type="sawtooth";engineGain.gain.value=.012;engineOsc.connect(engineGain).connect(audioCtx.destination);engineOsc.start();
}
addEventListener("pointerdown",initAudio,{once:true});addEventListener("keydown",initAudio,{once:true});
function bang(){
 if(!audioCtx)return;
 const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type="square";
 o.frequency.setValueAtTime(110,audioCtx.currentTime);o.frequency.exponentialRampToValueAtTime(25,audioCtx.currentTime+.07);
 g.gain.setValueAtTime(.16,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.09);
 o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.1);
}

let speed=0,heading=Math.PI,popCd=0,wasGas=false;
const clock=new THREE.Clock();
function update(){
 const dt=Math.min(clock.getDelta(),.033),gas=keys.has("KeyW")||keys.has("ArrowUp"),brake=keys.has("KeyS")||keys.has("ArrowDown"),left=keys.has("KeyA")||keys.has("ArrowLeft"),right=keys.has("KeyD")||keys.has("ArrowRight"),drift=keys.has("Space"),boost=keys.has("ShiftLeft")||keys.has("ShiftRight");
 const mult=[1,1.12,1.28,1.48][stage],max=(34*mult)*(boost?1.16:1),acc=16*mult;
 if(gas)speed+=acc*dt;if(brake)speed-=22*dt;if(!gas&&!brake)speed*=Math.pow(.76,dt);
 if(drift)speed*=Math.pow(.5,dt);speed=THREE.MathUtils.clamp(speed,-10,max);
 const steer=(left?1:0)+(right?-1:0),steerScale=Math.min(1,Math.abs(speed)/6);
 heading+=steer*(drift?2.35:1.5)*steerScale*dt*(speed>=0?1:-1);
 car.rotation.y=heading;car.position.x+=Math.sin(heading)*speed*dt;car.position.z+=Math.cos(heading)*speed*dt;
 car.position.x=THREE.MathUtils.clamp(car.position.x,-245,245);car.position.z=THREE.MathUtils.clamp(car.position.z,-245,245);
 wheelGroups.forEach(w=>w.children[0].rotation.x-=speed*dt*1.4);

 const kmh=Math.abs(speed)*3.6;document.getElementById("speed").textContent=Math.round(kmh);
 const gear=kmh<2?"N":speed<0?"R":kmh<40?"1":kmh<75?"2":kmh<115?"3":kmh<160?"4":"5";document.getElementById("gear").textContent=gear;
 stageTxt.textContent=["STOCK","STAGE 1","STAGE 2","STAGE 3"][stage];
 rpmBar.style.width=Math.min(100,12+Math.abs(speed)/max*88)+"%";

 if(audioCtx&&engineOsc){engineOsc.frequency.setTargetAtTime(52+Math.abs(speed)*7.5,audioCtx.currentTime,.05);engineGain.gain.setTargetAtTime(gas?.035:.012,audioCtx.currentTime,.08)}
 popCd-=dt;if(popsOn&&wasGas&&!gas&&Math.abs(speed)>9&&popCd<=0){bang();popCd=.3}
 wasGas=gas;

 const back=new THREE.Vector3(0,4.6,11.2).applyAxisAngle(new THREE.Vector3(0,1,0),heading);
 const targetPos=car.position.clone().add(back);camera.position.lerp(targetPos,1-Math.pow(.001,dt));
 const look=car.position.clone().add(new THREE.Vector3(0,1.2,0));camera.lookAt(look);
}
function loop(){requestAnimationFrame(loop);update();renderer.render(scene,camera)}
loop();

setTimeout(()=>{const b=document.getElementById("boot");b.style.opacity=0;setTimeout(()=>b.remove(),650)},900);
addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
