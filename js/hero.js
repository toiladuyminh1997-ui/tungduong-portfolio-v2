import {THREE,stage,pieces} from './kit.js';import {calm} from './site.js';
// floating pieces pulled to the centre , pushed away by the pointer ; a click changes the colours
const PAL=[['#4d8f9e','#f2f6f6','#0c1418'],['#acd2ca','#132127','#4d8f9e'],['#5f6594','#eef1f6','#0f1220'],['#f3f6f6','#57715d','#101815']];
export function hero(el){const {r,s,c,run}=stage(el,30);s.background=new THREE.Color('#0b1519');s.fog=new THREE.Fog('#0b1519',15,24);c.position.z=16;s.environmentIntensity=.55;
 const k=new THREE.DirectionalLight('#fff',3.2);k.position.set(5,8,9);s.add(k);const l2=new THREE.PointLight('#7fe0ec',60,30);l2.position.set(-7,-4,4);s.add(l2);
 const G=pieces(),M=[0,1,2].map(i=>new THREE.MeshPhysicalMaterial({color:PAL[0][i],roughness:[.42,.5,.14][i],clearcoat:i==2?1:.25,metalness:0}));let pal=0;
 const N=innerWidth<800?20:34,B=[...Array(N)].map((_,i)=>{const m=new THREE.Mesh(G[i%3],M[(i+(i/3|0))%3]),z=.82+(i*7%5)*.09;m.scale.setScalar(z);m.position.set((Math.random()-.5)*16,(Math.random()-.5)*9,(Math.random()-.5)*4);m.rotation.set(Math.random()*6,Math.random()*6,0);s.add(m);return{m,r:z*1.0,v:new THREE.Vector3(),w:new THREE.Vector3((Math.random()-.5),(Math.random()-.5),(Math.random()-.5))}});
 const P=new THREE.Vector3(99,0,0),ray=new THREE.Raycaster(),pl=new THREE.Plane(new THREE.Vector3(0,0,1),0),mo=new THREE.Vector2(),d=new THREE.Vector3(),last=new THREE.Vector3();
 addEventListener('pointermove',e=>{const b=el.getBoundingClientRect();mo.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);if(Math.abs(mo.x)>1.1||Math.abs(mo.y)>1.2){P.x=99;return}ray.setFromCamera(mo,c);ray.ray.intersectPlane(pl,P)});
 el.addEventListener('click',()=>{pal=(pal+1)%PAL.length;for(const b of B)b.v.add(d.copy(b.m.position).normalize().multiplyScalar(9))});
 const cc=new THREE.Color();
 const step=dt=>{const wide=Math.min(1.9,Math.max(.7,c.aspect*.75));for(let i=0;i<N;i++){const b=B[i],p=b.m.position;b.v.x-=p.x*dt*5/wide;b.v.y-=p.y*dt*8;b.v.z-=p.z*dt*8;d.subVectors(p,P);const L=d.length();if(L<2.7){b.v.addScaledVector(d,(2.7-L)*dt*42/(L+.1));b.w.x+=d.y*dt*2;b.w.y-=d.x*dt*2}
   for(let j=i+1;j<N;j++){const q=B[j];d.subVectors(p,q.m.position);const D=d.length()||.01,o=b.r+q.r-D;if(o>0){d.multiplyScalar(o*.5/D);p.add(d);q.m.position.sub(d);d.multiplyScalar(5);b.v.add(d);q.v.sub(d);b.w.x+=d.y*.12;b.w.y-=d.x*.12}}
   const f=Math.exp(-dt*2.6);b.v.multiplyScalar(f);b.v.clampLength(0,14);p.addScaledVector(b.v,dt);b.w.multiplyScalar(Math.exp(-dt*.7)).clampLength(.05,3);b.m.rotateX(b.w.x*dt);b.m.rotateY(b.w.y*dt);b.m.rotateZ(b.w.z*dt)}};
 for(let i=0;i<200;i++)step(.016);
 run((t,dt)=>{const Z=16*Math.max(1,1.25/c.aspect);c.position.z=Z;s.fog.near=Z-1;s.fog.far=Z+8;if(!calm)step(dt);M.forEach((m,i)=>m.color.lerp(cc.set(PAL[pal][i]),.06));c.position.x+=((mo.x*.8)-c.position.x)*.04;c.position.y+=(mo.y*.5-c.position.y)*.04;c.lookAt(0,0,0)});r.render(s,c)}
