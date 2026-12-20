
import * as THREE from 'three';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';
const host=document.getElementById('logo3d'),src=document.getElementById('mca');
if(host&&src){try{
  const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(32,1,10,5000);camera.position.set(0,0,1420);
  scene.add(new THREE.HemisphereLight(0xfff3e6,0x2a160e,1.1));
  const key=new THREE.DirectionalLight(0xffe9d2,2.4);key.position.set(-500,700,900);scene.add(key);
  const rim=new THREE.DirectionalLight(0xff8a3d,1.6);rim.position.set(700,-200,-600);scene.add(rim);
  const fill=new THREE.DirectionalLight(0x8fd0a8,.55);fill.position.set(-800,-400,300);scene.add(fill);
  const depth={0:70,1:70,14:70,12:30,5:46,6:46,7:52,18:52,13:52,15:84,16:84,17:84,8:50,9:50};
  const data=new SVGLoader().parse('<svg xmlns="http://www.w3.org/2000/svg" viewBox="150 150 675 675">'+src.innerHTML+'</svg>');const logo=new THREE.Group();
  data.paths.forEach((p,i)=>{
    const d=depth[i]||36;
    const mat=new THREE.MeshStandardMaterial({color:p.color,roughness:.38,metalness:.06});
    SVGLoader.createShapes(p).forEach(sh=>{
      const g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelThickness:3,bevelSize:2,bevelSegments:3,curveSegments:24});
      const m=new THREE.Mesh(g,mat);logo.add(m);
    });
  });
  const r=150,x0=138,y0=138,x1=837,y1=837,bs=new THREE.Shape();
  bs.moveTo(x0+r,y0);bs.lineTo(x1-r,y0);bs.quadraticCurveTo(x1,y0,x1,y0+r);bs.lineTo(x1,y1-r);bs.quadraticCurveTo(x1,y1,x1-r,y1);bs.lineTo(x0+r,y1);bs.quadraticCurveTo(x0,y1,x0,y1-r);bs.lineTo(x0,y0+r);bs.quadraticCurveTo(x0,y0,x0+r,y0);
  const base=new THREE.Mesh(new THREE.ExtrudeGeometry(bs,{depth:34,bevelEnabled:true,bevelThickness:10,bevelSize:10,bevelSegments:6,curveSegments:32}),new THREE.MeshStandardMaterial({color:0xFFF6EA,roughness:.55,metalness:0}));
  base.position.z=-36;logo.add(base);
  logo.scale.set(1,-1,1);
  const box=new THREE.Box3().setFromObject(logo),c=box.getCenter(new THREE.Vector3());
  logo.position.set(-c.x,-c.y,-c.z);
  const pivot=new THREE.Group();pivot.add(logo);scene.add(pivot);
  host.appendChild(renderer.domElement);
  const size=()=>{const w=host.clientWidth||200;renderer.setSize(w,w,false);camera.aspect=1;camera.updateProjectionMatrix();};
  size();addEventListener('resize',size);
  let mx=0,my=0,tx=0,ty=0,visible=true;
  addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2;},{passive:true});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;},{threshold:0}).observe(host);
  const clock=new THREE.Clock();
  const frame=()=>{const t=clock.getElapsedTime();mx+=(tx-mx)*.06;my+=(ty-my)*.06;
    pivot.rotation.y=-.42+Math.sin(t*.55)*.32+mx*.35;pivot.rotation.x=.16+Math.sin(t*.4)*.06+my*.2;pivot.position.y=Math.sin(t*1.1)*10;
    renderer.render(scene,camera);};
  if(reduce){pivot.rotation.set(.16,-.42,0);renderer.render(scene,camera);}
  else renderer.setAnimationLoop(()=>{if(visible)frame();});
  host.classList.add('ready');
}catch(err){console.warn('Logo 3D tidak tersedia, pakai logo 2D:',err);}}
