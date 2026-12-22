import {THREE,stage,load,pieces} from './kit.js';import {calm} from './site.js';
// one long scroll : close-up in a frame > drifting away > tunnel > moiré room > stars and goodbye
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
export function world(sec){const st=sec.querySelector('.st'),wc=sec.querySelector('.wc'),side=sec.querySelector('.side'),step=sec.querySelector('.step'),fin=sec.querySelector('.fin'),{r,s,c,run}=stage(wc,32);
 s.background=new THREE.Color('#05090b');s.environmentIntensity=.35;
 const key=new THREE.DirectionalLight('#ffffff',3);key.position.set(1.5,2.5,3);const rimA=new THREE.DirectionalLight('#7fe6f2',4);rimA.position.set(-3,1,-2.5);const rimB=new THREE.DirectionalLight('#bfe9df',3);rimB.position.set(3,1.5,-2);s.add(key,rimA,rimB);
 // the rabbit : arms and legs bend in the vertex shader , no skeleton needed
 const rig=new THREE.Group(),U={uT:{value:0},uA:{value:new THREE.Vector2(.9,.9)},uL:{value:0}};s.add(rig);
 load('rabbit').then(m=>{m.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;o.material.onBeforeCompile=q=>{Object.assign(q.uniforms,U);
  q.vertexShader=q.vertexShader.replace('#include <common>',`#include <common>
uniform float uT,uL;uniform vec2 uA;mat2 R2(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void bend(inout vec3 p,inout vec3 n){float sd=p.x<0.?-1.:1.,ax=abs(p.x);float xb=.058+(.43-p.y)*.13;
 float w=smoothstep(-.006,.012,ax-xb)*smoothstep(.215,.235,p.y)*(1.-smoothstep(.415,.435,p.y));
 vec2 pv=vec2(.056,.405);float d=length(vec2(ax,p.y)-pv);float a=w*smoothstep(.0,.075,d)*(sd<0.?uA.x:uA.y);mat2 m=R2(a);vec2 q=m*(vec2(ax,p.y)-pv)+pv;p.x=q.x*sd;p.y=q.y;vec2 k=m*vec2(n.x*sd,n.y);n.x=k.x*sd;n.y=k.y;
 float lw=smoothstep(.25,.06,p.y)*smoothstep(0.,.02,ax)*(1.-w);float b=lw*uL*sd+lw*.12;mat2 l=R2(b);vec2 z=l*(p.zy-vec2(0.,.25))+vec2(0.,.25);p.z=z.x;p.y=z.y;n.zy=l*n.zy;}`)
  .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvec3 bp=position;bend(bp,objectNormal);').replace('#include <begin_vertex>','vec3 transformed=bp;')}});m.position.y=-.36;rig.add(m);warm()}).catch(e=>console.error(e));
 // tunnel
 const N=innerWidth<800?700:1500,D=46,box=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:'#fff',roughness:.35,metalness:.7}),N),glow=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:'#fff',toneMapped:false}),N/5|0),o=new THREE.Object3D(),tun=new THREE.Group();
 const put=(im,n,g)=>{for(let i=0;i<n;i++){const a=Math.random()*4|0,q=(Math.random()-.5)*5.6,w=2.5+Math.random()*1.3,z=-Math.random()*D;o.position.set(a<2?(a?w:-w):q,a<2?q:(a==2?w:-w),z);o.scale.set(g?.02:.05+Math.random()*.12,g?.02:.05+Math.random()*.12,.3+Math.random()**3*(g?2:4));if(!g&&Math.random()<.3){o.scale.set(a<2?.05:.5+Math.random()*1.4,a<2?.5+Math.random()*1.4:.05,.06)}o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.frustumCulled=false;tun.add(im)};put(box,N,0);put(glow,N/5|0,1);s.add(tun);
 const tl=new THREE.PointLight('#4fd3e6',60,16);tl.position.z=-9;tun.add(tl);const fog=new THREE.Fog('#05090b',6,30);
 // moiré room : two families of rings interfering on the walls
 const ru={uT:{value:0},uC:{value:new THREE.Color('#1f6f86')}},room=new THREE.Mesh(new THREE.BoxGeometry(6,4,30),new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:ru,vertexShader:'varying vec3 p,n;void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 p,n;uniform float uT;uniform vec3 uC;float ring(float d){float f=abs(fract(d)-.5);float w=fwidth(d);return smoothstep(.25-w,.25+w,f);}
void main(){vec2 u=abs(n.x)>.5?p.zy:abs(n.y)>.5?p.zx:p.xy;vec2 g=u;g.x=mod(u.x+3.,6.)-3.;float a=ring(length(g-vec2(-.55,0.))*2.6-uT*.5),b=ring(length(g-vec2(.55,0.))*2.6-uT*.5);float m=abs(a-b);vec3 c=mix(uC,vec3(.9,.97,.97),m);float lit=.5+.5*smoothstep(-15.,3.,p.z)*(abs(n.y)>.5?.8:1.);if(n.z>.5)c=vec3(1.);gl_FragColor=vec4(c*lit,1.);
#include <colorspace_fragment>
}`}));room.position.z=-9;s.add(room);
 // stars at the end + glass splinters
 const G=pieces(),fl=new THREE.Group(),FM=['#4d8f9e','#f4f7f7','#acd2ca','#5f6594'].map(k=>new THREE.MeshPhysicalMaterial({color:k,roughness:.2,clearcoat:1})),F=[];for(let i=0;i<26;i++){const m=new THREE.Mesh(G[i%3],FM[i%4]),a=i*2.4;m.userData={x:(i%2?1:-1)*(.75+(i*7%11)*.11),y:(i/26-.5)*3.2,z:-3.1+(i*7%10)*.1,s:.055+(i%4)*.026};m.scale.setScalar(m.userData.s);F.push(m);fl.add(m)}s.add(fl);
 const sh=new THREE.InstancedMesh(new THREE.TetrahedronGeometry(1,0),new THREE.MeshPhysicalMaterial({color:'#8fd0da',roughness:.05,metalness:.6,flatShading:true}),170),SD=[...Array(170)].map(()=>({d:new THREE.Vector3().randomDirection(),k:.4+Math.random(),r:Math.random()*6,s:.015+Math.random()*.07}));sh.frustumCulled=false;s.add(sh);
 s.fog=fog;// build every shader and upload textures before they are needed , so the scroll never stalls
 const warm=()=>{const L=[tun,room,fl,sh],v=L.map(o=>o.visible);L.forEach(o=>o.visible=true);r.render(s,c);L.forEach((o,i)=>o.visible=v[i])};
 const cA=new THREE.Color('#e9f4f5'),cB=new THREE.Color('#38c3d8'),cC=new THREE.Color('#7a80e0'),col=new THREE.Color(),bg=new THREE.Color();let p=0,mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
 run((t,dt)=>{const b=sec.getBoundingClientRect(),goal=cl(-b.top/(b.height-innerHeight));p+=(goal-p)*(calm?1:Math.min(1,dt*7));if(calm)t=0;const mob=innerWidth<800;
  // frame opening
  const o1=sm(.02,.1,p),pd=mob?18:Math.max(18,innerWidth*.05);wc.style.clipPath=o1>=1?'none':mob?`inset(${mix(54,0,o1)}% ${mix(pd,0,o1)}px ${mix(6,0,o1)}% ${mix(pd,0,o1)}px round ${mix(20,0,o1)}px)`:`inset(${mix(16,0,o1)}% ${mix(52,0,o1)}% ${mix(16,0,o1)}% ${mix(pd,0,o1)}px round ${mix(26,0,o1)}px)`;
  sec.dataset.dark=o1<.8?'0':p>.635&&p<.835?'2':'1';side.style.opacity=1-sm(.015,.05,p);side.style.visibility=p>.06?'hidden':'visible';
  // character
  const away=sm(.13,.34,p),tu=sm(.34,.62,p),rm=p>.655&&p<.835,end=sm(.835,.88,p),x0=mob?0:-.235*c.aspect*.75*(1-o1),z=mix(mix(-1.0,-1.15,o1),-2.5,away);
  rig.visible=true;rig.position.set(x0+Math.sin(t*.5)*.02,mix(mob&&o1<1?mix(-.36,-.1,o1):-.13,0,away)+Math.sin(t*.8)*.018,z);rig.rotation.set(mix(.05,-.25,away)+Math.sin(tu*9)*.5,Math.sin(t*.35)*.12+mx*.35+(1-o1)*.15,Math.sin(t*.4)*.06+Math.sin(tu*6.28)*.7);rig.scale.setScalar(1);U.uA.value.set(1.0+Math.sin(t*1.1)*.14,1.05+Math.sin(t*1.1+1.4)*.14);U.uL.value=.18+Math.sin(t*.9)*.12;
  if(rm){const k=(p-.655)/.18;rig.position.set(0,-.1+Math.sin(t)*.03,mix(-4.6,-1.35,k));rig.rotation.set(-.12,Math.sin(t*.6)*.25+mx*.4,Math.sin(t*.5)*.1)}
  if(p>=.835){rig.position.set(0,mix(-.05,-.16,end)+Math.sin(t*.9)*.015,mix(-1.6,-1.45,end));rig.rotation.set(.03,Math.sin(t*.4)*.1+mx*.5,Math.sin(t*.5)*.03);U.uA.value.set(.45+Math.sin(t)*.06,2.25+Math.sin(t*5)*.22)}
  // tunnel
  tun.visible=p>.27&&!rm&&p<.835;if(tun.visible){const k=(p-.27)/.385;tun.position.z=(k*70)%D*.75-2;tun.rotation.z=k*1.4;const cc=(p-.36)*9;col.copy(cA).lerp(cB,sm(0,1,cc)).lerp(cC,sm(1.2,2.2,cc));box.material.color.copy(col).multiplyScalar(.75);glow.material.color.copy(col).multiplyScalar(1.2+sm(.55,.655,p)*5);tl.color.copy(col);tl.intensity=30+150*sm(.3,.6,p);box.material.opacity=1;fog.near=mix(3,6,sm(.27,.36,p));fog.far=mix(4,32,sm(.27,.38,p))}else{fog.near=900;fog.far=1000}
  room.visible=rm;ru.uT.value=t+p*30;
  const fsh=Math.max(sm(.61,.655,p)*(p<.655?1:1-sm(.655,.69,p)),p>=.655&&p<.69?1-sm(.655,.69,p):0);bg.set('#05090b').lerp(col.set('#e4fbff'),p<.655?fsh:0);s.background.copy(bg);r.domElement.style.filter=fsh>.01?`brightness(${1+fsh*5})`:'';fog.color.copy(bg);
  // splinters + stars
  sh.visible=p>=.835&&p<.97;if(sh.visible){const k=(p-.835)*22;SD.forEach((q,i)=>{o.position.copy(q.d).multiplyScalar(k*q.k*.9+.25);o.position.z=o.position.z*.9-1.6;o.rotation.set(q.r+k*q.k*2,q.r,k);o.scale.setScalar(q.s*(1-sm(.5,1.5,k)));o.updateMatrix();sh.setMatrixAt(i,o.matrix)});sh.instanceMatrix.needsUpdate=true}
  fl.visible=p>.85;const e2=sm(.86,.93,p);if(fl.visible)F.forEach((m,i)=>{const u=m.userData;m.position.set(u.x*(mob?.34:1)*(.4+.6*e2)+mx*(.1+i%3*.06),u.y*.42+Math.sin(t*.7+i)*.04-my*.1,u.z);m.scale.setScalar(u.s*e2*(mob?.7:1));m.rotation.set(t*.4+i,t*.3+i*2,0)});
  // words
  const w1=sm(.12,.15,p)*(1-sm(.27,.31,p));step.style.opacity=w1;const sp=sm(.17,.27,p);step.style.setProperty('--g',mix(.26,mob?.5:1.7,sp)+'em');
  const f=sm(.88,.92,p);fin.style.opacity=f;fin.classList.toggle('on',f>.6);fin.style.transform=`translateY(${(1-f)*40}px)`;
  c.position.set(mx*.06*o1,-my*.05*o1,0);c.rotation.z=tu>0&&p<.655?Math.sin(p*30)*.08:0;c.fov=mix(mob?46:32,60,sm(.34,.5,p)*(p<.835?1:0));if(p>=.835)c.fov=mob?42:32;c.updateProjectionMatrix()})}
