import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const canvas = document.querySelector('#game');
const renderer = new THREE.WebGLRenderer({canvas, antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x91b7c8);
scene.fog = new THREE.Fog(0x91b7c8, 100, 430);

const camera = new THREE.PerspectiveCamera(62, 1, .1, 700);
const hemi = new THREE.HemisphereLight(0xd9edff, 0x59634c, 2.0); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe3bd, 2.5); sun.position.set(-70,110,45); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); scene.add(sun);

const mat=(color,roughness=.85)=>new THREE.MeshStandardMaterial({color,roughness});
const asphalt=mat(0x30363a), sidewalk=mat(0x9a9689), grass=mat(0x607b51), lane=mat(0xe5dcb8), glass=new THREE.MeshStandardMaterial({color:0x8fc1d0,metalness:.25,roughness:.22});
const world=new THREE.Group(); scene.add(world);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(1000,1000),grass);ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;world.add(ground);
const road=new THREE.Mesh(new THREE.PlaneGeometry(23,900),asphalt);road.rotation.x=-Math.PI/2;road.position.y=0;road.receiveShadow=true;world.add(road);
for(const x of [-12,12]){const curb=new THREE.Mesh(new THREE.BoxGeometry(.45,.18,900),sidewalk);curb.position.set(x,.05,0);world.add(curb)}
for(let z=-440;z<450;z+=12){const dash=new THREE.Mesh(new THREE.BoxGeometry(.16,.025,5),lane);dash.position.set(0,.025,z);world.add(dash)}
// Sidewalks, street lamps and a repeating Indian-city block.
for(let z=-420;z<430;z+=28){
  for(const side of [-1,1]){
    const walk=new THREE.Mesh(new THREE.BoxGeometry(5,.12,26),sidewalk);walk.position.set(side*14,.02,z);world.add(walk);
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(.09,.13,5,8),mat(0x343a3d));pole.position.set(side*17,2.5,z-7);world.add(pole);
    const lamp=new THREE.Mesh(new THREE.BoxGeometry(.8,.12,.18),mat(0xd7c58d));lamp.position.set(side*16.7,5,z-7);world.add(lamp);
    const width=7+(Math.abs(Math.sin(z*1.7))*5),height=8+(Math.abs(Math.cos(z*.31))*17);
    const colors=[0xb9a48a,0x9aaba9,0xc4b79e,0x8d969b,0xd0b99a];
    const building=new THREE.Mesh(new THREE.BoxGeometry(width,height,17),mat(colors[Math.floor(Math.abs(z/28))%colors.length]));
    building.position.set(side*(21+width/2),height/2,z);building.castShadow=true;building.receiveShadow=true;world.add(building);
    // Window bands and rooftop details
    for(let yy=2.5;yy<height-1;yy+=3.2){
      const win=new THREE.Mesh(new THREE.BoxGeometry(.08,.9,12),glass);win.position.set(side*(21+width+.01),yy,z);world.add(win);
    }
    const roof=new THREE.Mesh(new THREE.BoxGeometry(width*.35,.8,3),mat(0x777a78));roof.position.set(side*(21+width/2),height+.4,z+2);world.add(roof);
  }
}
const treeMat=mat(0x315e3d),trunkMat=mat(0x654b35);
for(let z=-400;z<430;z+=22)for(const side of [-1,1]){
 const px=side*(17.3+Math.sin(z)*.6);
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.17,.23,2,7),trunkMat);trunk.position.set(px,1,z);world.add(trunk);
 const crown=new THREE.Mesh(new THREE.SphereGeometry(1.5,8,7),treeMat);crown.position.set(px,3,z);crown.scale.set(1,1.2,1);world.add(crown);
}

function makeCar(color=0xc52c3d){
 const g=new THREE.Group(),body=new THREE.Mesh(new THREE.BoxGeometry(2.05,.65,4.1),mat(color,.48));body.position.y=.85;body.castShadow=true;g.add(body);
 const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.65,.72,1.9),glass);cabin.position.set(0,1.48,-.15);g.add(cabin);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(1.62,.12,1.85),mat(0x252c31));roof.position.set(0,1.85,-.15);g.add(roof);
 const wheelMat=mat(0x151719),wheelGeo=new THREE.CylinderGeometry(.42,.42,.22,16);
 for(const xx of [-1,1])for(const zz of [-1.35,1.35]){const w=new THREE.Mesh(wheelGeo,wheelMat);w.rotation.z=Math.PI/2;w.position.set(xx, .48, zz);g.add(w)}
 const lampMat=new THREE.MeshStandardMaterial({color:0xffefbd,emissive:0x44391b});
 for(const xx of [-.68,.68]){const l=new THREE.Mesh(new THREE.BoxGeometry(.35,.17,.08),lampMat);l.position.set(xx,.92,-2.08);g.add(l)}
 return g;
}
function makeBike(){
 const g=new THREE.Group(),red=mat(0xd52d3d,.45),black=mat(0x171b20),rubber=mat(0x101214);
 for(const z of [-1,1]){const wheel=new THREE.Mesh(new THREE.TorusGeometry(.43,.13,8,16),rubber);wheel.rotation.y=Math.PI/2;wheel.position.set(0,.52,z*.85);g.add(wheel)}
 const frame=new THREE.Mesh(new THREE.BoxGeometry(.3,.3,1.45),red);frame.position.set(0,.92,0);g.add(frame);
 const tank=new THREE.Mesh(new THREE.SphereGeometry(.48,12,9),red);tank.scale.set(.75,.65,1.1);tank.position.set(0,1.15,-.1);g.add(tank);
 const seat=new THREE.Mesh(new THREE.BoxGeometry(.48,.16,.72),black);seat.position.set(0,1.22,.65);g.add(seat);
 const bar=new THREE.Mesh(new THREE.BoxGeometry(1.1,.09,.09),mat(0x92999d));bar.position.set(0,1.55,-.9);g.add(bar);
 const rider=new THREE.Mesh(new THREE.SphereGeometry(.28,12,10),mat(0x202b35));rider.position.set(0,1.65,.25);g.add(rider);
 return g;
}
let vehicle='car',vehicleMesh=makeCar(),running=false,paused=false,firstPerson=false;
vehicleMesh.position.set(0,0,8);scene.add(vehicleMesh);
const traffic=[];
for(let i=0;i<9;i++){const v=makeCar([0xd7a14b,0x547b9e,0xb8b8ae,0x52775c][i%4]);v.scale.setScalar(.78);v.position.set(i%2?4.2:-4.2,.0,-35-i*43);scene.add(v);traffic.push(v)}
const keys={};let speed=0,steer=0,fuel=100,gear=1,last=performance.now(),distance=0;
const speedEl=document.querySelector('#speed'),fuelEl=document.querySelector('#fuel'),gearEl=document.querySelector('#gear'),vehicleEl=document.querySelector('#vehicleName');
function selectVehicle(v){vehicle=v;scene.remove(vehicleMesh);vehicleMesh=v==='car'?makeCar():makeBike();vehicleMesh.position.set(0,0,8);scene.add(vehicleMesh);vehicleEl.textContent=v==='car'?'SPORT CAR':'STREET BIKE';speed=0}
function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
new ResizeObserver(resize).observe(canvas);resize();
function setCamera(){
 if(firstPerson){
   const y=vehicle==='car'?1.65:1.85;camera.position.set(vehicleMesh.position.x, y, vehicleMesh.position.z-0.15);
   camera.lookAt(vehicleMesh.position.x,1.5,vehicleMesh.position.z-45);
 }else{
   const target=new THREE.Vector3(vehicleMesh.position.x,vehicle==='car'?5.7:5.2,vehicleMesh.position.z+10);
   camera.position.lerp(target,.12);camera.lookAt(vehicleMesh.position.x,1,vehicleMesh.position.z-12);
 }
}
function updateHUD(){speedEl.textContent=String(Math.round(Math.abs(speed)*1.7)).padStart(3,'0');fuelEl.textContent=Math.round(fuel)+'%';gearEl.textContent=speed<1?'N':gear}
function animate(now){
 requestAnimationFrame(animate);const dt=Math.min((now-last)/16.67,2);last=now;
 if(running&&!paused){
  const gas=keys.gas||keys.ArrowUp||keys.w,brake=keys.brake||keys.ArrowDown||keys.s;
  const max=vehicle==='car'?48:39,target=gas?max*gear/5:0;
  speed+=(target-speed)*(gas?.018:brake?.045:.008)*dt;
  if(brake)speed=Math.max(0,speed-1.0*dt);
  const steerInput=(keys.left||keys.ArrowLeft||keys.a?-1:0)+(keys.right||keys.ArrowRight||keys.d?1:0);
  steer=THREE.MathUtils.lerp(steer,steerInput,.12);
  vehicleMesh.position.x=THREE.MathUtils.clamp(vehicleMesh.position.x+steer*speed*.012*dt,-8.4,8.4);
  vehicleMesh.rotation.y=THREE.MathUtils.lerp(vehicleMesh.rotation.y,-steer*.22,.1);
  if(vehicle==='bike')vehicleMesh.rotation.z=THREE.MathUtils.lerp(vehicleMesh.rotation.z,-steer*.13,.1);
  vehicleMesh.position.z-=speed*.045*dt;distance+=speed*.045*dt;
  // Keep the vehicle in a repeating city corridor while moving forward.
  if(vehicleMesh.position.z < -160){vehicleMesh.position.z=8;traffic.forEach((t,i)=>t.position.z-=320)}
  traffic.forEach((t,i)=>{if(t.position.z>vehicleMesh.position.z+30)t.position.z=vehicleMesh.position.z-65-i*37});
  fuel=Math.max(0,fuel-(gas?.0008:0)*dt);
  if(fuel===0){speed=0;running=false;document.querySelector('#mission').textContent='FUEL EMPTY · RESET TO CONTINUE'}
  updateHUD();
 }
 setCamera();renderer.render(scene,camera);
}
requestAnimationFrame(animate);

document.querySelectorAll('[data-vehicle]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-vehicle]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');selectVehicle(b.dataset.vehicle)}));
document.querySelector('#startBtn').onclick=()=>{running=true;paused=false;document.querySelector('#startOverlay').classList.add('hidden')};
document.querySelector('#pauseBtn').onclick=()=>{if(!running)return;paused=!paused;document.querySelector('#pauseOverlay').classList.toggle('hidden',!paused)};
document.querySelector('#resumeBtn').onclick=()=>{paused=false;document.querySelector('#pauseOverlay').classList.add('hidden')};
document.querySelector('#cameraBtn').onclick=()=>{firstPerson=!firstPerson;document.querySelector('#cameraBtn').textContent='CAMERA: '+(firstPerson?'COCKPIT':'CHASE')};
document.querySelector('#switchBtn').onclick=()=>selectVehicle(vehicle==='car'?'bike':'car');
document.querySelector('#resetBtn').onclick=()=>{vehicleMesh.position.set(0,0,8);vehicleMesh.rotation.set(0,0,0);speed=0;fuel=100;gear=1;updateHUD();document.querySelector('#mission').textContent='CITY DRIVE · Explore the streets'};
document.querySelectorAll('[data-control]').forEach(b=>{
 const k=b.dataset.control;
 const down=e=>{e.preventDefault();keys[k]=true};const up=()=>keys[k]=false;
 b.addEventListener('pointerdown',down);['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,up));
});
window.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();keys[e.key]=true;if(e.key==='e'||e.key==='E'){gear=gear%5+1;gearEl.textContent=gear}});
window.addEventListener('keyup',e=>keys[e.key]=false);
window.addEventListener('blur',()=>Object.keys(keys).forEach(k=>keys[k]=false));
updateHUD();
