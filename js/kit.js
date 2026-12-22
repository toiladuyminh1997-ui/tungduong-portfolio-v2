import * as THREE from 'three';import {RoomEnvironment} from './vendor/RoomEnvironment.js';import {GLTFLoader} from './vendor/GLTFLoader.js';
export {THREE};
export function stage(el,fov=35,alpha=false){const r=new THREE.WebGLRenderer({antialias:true,alpha,powerPreference:'high-performance'});r.toneMapping=THREE.ACESFilmicToneMapping;el.prepend(r.domElement);const s=new THREE.Scene(),c=new THREE.PerspectiveCamera(fov,1,.01,200);
 const pm=new THREE.PMREMGenerator(r);s.environment=pm.fromScene(new RoomEnvironment(),.03).texture;
 const fit=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;r.setPixelRatio(Math.min(devicePixelRatio,innerWidth<800?1.4:1.6));r.setSize(w,h,false);c.aspect=w/h;c.updateProjectionMatrix()};new ResizeObserver(fit).observe(el);fit();
 return{r,s,c,run(f){let on=false,l=0;const k=t=>{if(!on)return;const d=Math.min(.05,(t-l)/1000||.016);l=t;f(t/1000,d);r.render(s,c);requestAnimationFrame(k)};new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(k)}else if(!v)on=false},{rootMargin:'120px'}).observe(el)}}}
export const load=n=>new GLTFLoader().loadAsync(`models/${n}.glb`).then(g=>g.scene);
// three pieces taken from the Moiré mark : resonance star , wave ring , eye
export function pieces(){const ex={depth:.5,bevelEnabled:true,bevelThickness:.12,bevelSize:.12,bevelSegments:4,curveSegments:18},mk=(s,o=ex)=>{const g=new THREE.ExtrudeGeometry(s,o);g.center();return g};
 const a=new THREE.Shape(),R=1.02,q=.2;a.moveTo(0,R);for(const [x,y,cx,cy] of[[R,0,q,q],[0,-R,q,-q],[-R,0,-q,-q],[0,R,-q,q]])a.quadraticCurveTo(cx,cy,x,y);
 const e=new THREE.Shape();e.moveTo(-1.1,0);e.quadraticCurveTo(0,1.22,1.1,0);e.quadraticCurveTo(0,-1.22,-1.1,0);const h=new THREE.Path();h.absarc(0,0,.3,0,Math.PI*2,true);e.holes.push(h);
 return[mk(a),new THREE.TorusGeometry(.72,.27,24,56),mk(e,{...ex,depth:.34})]}
