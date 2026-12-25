import * as T from '/runner-lib/three.module.min.js';

export function course(root, gear) {
  const renderer = new T.WebGLRenderer({antialias:true});
  root.prepend(renderer.domElement);
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(58,1,.1,140);
  scene.background = new T.Color(0x99ddff);
  scene.fog = new T.Fog(0xa4e3ff,34,90);
  camera.position.set(0,4.3,7);
  camera.rotation.x = -.29;
  function resize() {
    camera.aspect = root.clientWidth/root.clientHeight;
    camera.fov = Math.max(55, 2*Math.atan(.46/camera.aspect)*180/Math.PI);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
    renderer.setSize(root.clientWidth,root.clientHeight);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(root);
  resize();
  scene.add(new T.HemisphereLight(0xfffaff,0xbbcaff,1.9));
  const sun = new T.DirectionalLight(0xffe5bd,2.2);
  sun.position.set(-8,12,5);
  scene.add(sun);
  const cube = new T.BoxGeometry(), ball = new T.IcosahedronGeometry(.55,1);
  const mats = new Map();
  function group(parent,x=0,y=0,z=0) {
    const g = new T.Group();
    parent.add(g); g.position.set(x,y,z); return g;
  }
  function shape(parent,color,x,y,z,w,h,d,geo=cube) {
    if(!mats.has(color)) mats.set(color,new T.MeshLambertMaterial({color,flatShading:true}));
    const m = new T.Mesh(geo,mats.get(color));
    parent.add(m); m.position.set(x,y,z); m.scale.set(w,h,d); return m;
  }
  const white=0xfffafa, navy=0x202841, gold=0xffbb16;
  shape(scene,0x71cb77,0,-.24,-38,160,.4,110);
  shape(scene,0x46526f,0,-.1,-38,7,.2,110);
  for(const side of [-1,1]){
    shape(scene,0xcbd5dc,side*4.25,.02,-38,1.5,.1,110);
    shape(scene,gold,side*3.5,.05,-38,.13,.12,110);
  }
  for(let i=0;i<7;i++){
    const cloud=group(scene,(i-3)*12,8+(i%3)*3,-35-i%2*10);
    for(let j=-1;j<=1;j++)shape(cloud,white,j*2,-Math.abs(j)*.8,0,5,2.7,3,ball);
  }
  const blocks = Array.from({length:10},(_,i)=>{
    const b=group(scene);
    for(const s of [-1,1]){
      for(const z of [-2,2]) shape(b,white,s*1.1,.01,z,.07,.02,2);
      shape(b,0x764532,s*5.6,1,0,.32,2,.32);
      shape(b,i%2?0x13895c:0x29ab65,s*5.6,2.45,0,2.3,3,2.3,ball);
      if((i+(s===1?1:0))%3===0){
        shape(b,navy,s*4.75,1.95,-3,.12,3.9,.12);
        shape(b,navy,s*4.2,3.9,-3,1.18,.13,.13);
        shape(b,white,s*3.7,3.78,-3,.6,.18,.4);
        continue;
      }
      const school = group(b,s*10,0,-3);
      shape(school,[0xeb9571,0xffd38e,0xffecd2][i%3],0,2,0,6,4,6);
      shape(school,0x38618b,0,4,0,6.4,.35,6.4);
      for(const y of [1.15,2.95]) for(const z of [-1.8,0,1.8])
        shape(school,0x41749b,-s*3,y,z,.08,1,1.25);
      shape(school,navy,0,1,3,1.6,2,.1);
    }
    if(i%4===0) for(let k=-3;k<=3;k++)shape(b,white,k,.016,0,.65,.02,1.5);
    return b;
  });
  // Batch the repeating street geometry to keep draw calls low on phones.
  const batches = [];
  const matrix=new T.Matrix4();
  for(const geo of [cube,ball]){
    const parts=[];
    blocks.forEach((block,i)=>{
      block.updateMatrixWorld();
      block.traverse(m=>{if(m.geometry===geo) parts.push({m,i});});
      block.visible=false;
    });
    const material=new T.MeshLambertMaterial({flatShading:true});
    const mesh=new T.InstancedMesh(geo,material,parts.length);
    mesh.frustumCulled=false;
    parts.forEach(({m},j)=>mesh.setColorAt(j,m.material.color));
    scene.add(mesh);
    batches.push({parts,mesh});
  }
  const hero=group(scene), pink=gear[0]?0x8851fa:0xf44365, shirt=gear[1]?gold:0x13cabc;
  shape(hero,shirt,0,.91,0,.61,.74,.42,ball);
  shape(hero,0xad6344,0,1.46,0,.65,.67,.64,ball);
  shape(hero,navy,0,1.49,.085,.68,.61,.56,ball);
  shape(hero,pink,0,1.72,0,.77,.42,.77,ball);
  shape(hero,pink,0,1.66,-.32,.69,.08,.53);
  shape(hero,0x6245dd,0,.96,.24,.52,.6,.21);
  shape(hero,gold,0,1,.36,.18,.18,.03).rotation.z=.785;
  const limbs=[-1,1].map(s=>{
    const arm=group(hero,s*.35,1.16), leg=group(hero,s*.16,.66);
    shape(arm,shirt,0,-.2,0,.18,.44,.22);
    shape(arm,0xad6344,0,-.45,0,.21,.23,.21,ball);
    shape(leg,navy,0,-.27,0,.24,.55,.25);
    shape(leg,white,0,-.55,-.06,.27,.16,.42);
    shape(leg,pink,0,-.51,.13,.26,.1,.06);
    return {arm,leg,s};
  });
  if(gear[2]) shape(hero,0x20f4db,0,-.02,0,.86,.13,1.55,ball);
  const shadow=shape(scene,0x303b55,0,.028,0,1.1,.015,.8,ball);
  const hurdles=group(scene);
  for(const s of [-1,1])shape(hurdles,navy,s*.87,.43,0,.12,.86,.14);
  for(let i=-3;i<=3;i++)shape(hurdles,i%2?white:0xff6721,i*.28,.76,0,.28,.28,.2);
  const coins=Array.from({length:6},()=>{
    const c=group(scene);
    shape(c,gold,0,0,0,.69,.69,.21,ball);
    shape(c,0xfff393,0,0,.11,.32,.32,.05).rotation.z=.785;
    return c;
  });
  const sparks=Array.from({length:10},()=>shape(scene,gold,0,0,0,.12,.12,.12,ball));
  const gateColors=[0x12c6a6,0xf44365].map(color=>new T.MeshLambertMaterial({color}));
  const banner=group(scene);
  for(const s of [-1,1])shape(banner,navy,s*3.4,2.4,0,.15,4.8,.15);
  for(let i=0;i<14;i++)for(let j=0;j<2;j++)
    shape(banner,(i+j)%2?white:navy,i*.5-3.25,4.05+j*.5,0,.5,.5,.15);
  const gates=[-1,1].map(s=>{
    const g=group(scene,s*1.67);
    for(const x of [-1.57,1.57])shape(g,white,x,1.5,0,.11,3,.15);
    shape(g,white,0,3,0,3.25,.48,.18);
    shape(g,white,0,.04,0,3.1,.04,1.2);
    return g;
  });
  return {
    zone(i){
      scene.background.setHex([0x99ddff,0x85e0de,0xffb589][i]);
      scene.fog.color.setHex([0xa4e3ff,0xb1f4dd,0xffd2af][i]);
      mats.get(0x46526f).color.setHex([0x46526f,0x487274,0xa84d51][i]);
      sun.color.setHex([0xffe5bd,0xfffcde,0xffbf98][i]);
      batches.forEach(({parts,mesh})=>{
        parts.forEach(({m},j)=>{
          const tree=[0x13895c,0x29ab65].includes(m.material.color.getHex());
          mesh.setColorAt(j,tree && i?new T.Color(i===1?0x42b259:0xec8340):m.material.color);
        });
        mesh.instanceColor.needsUpdate=true;
      });
    },
    draw(d,x,y,event,bonus,lane){
      for(const {mesh,parts} of batches){
        parts.forEach(({m,i},j)=>{
          matrix.copy(m.matrixWorld);
          matrix.elements[14]+= (d+i*8)%80-72;
          mesh.setMatrixAt(j,matrix);
        });
        mesh.instanceMatrix.needsUpdate=true;
      }
      const swing=Math.sin(d*1.45);
      hero.position.set(x, y+.09+Math.abs(swing)*.08,0);
      hero.rotation.z=(x-lane*2.2)*.12;
      shadow.position.x=x;
      sparks.forEach((m,i)=>{
        m.visible=bonus>0;
        if(m.visible){
          const t=1-bonus/.36;
          m.position.set(x+Math.sin(i*2.4)*t,1+t*Math.cos(i*2.4)+t*.5,t*1.2);
          m.scale.setScalar(.17*(1-t));
        }
      });
      limbs.forEach(({arm,leg,s})=>{
        arm.rotation.x=s*(y?.9:swing*.83);
        leg.rotation.x=s*(y?.68:gear[2]?.14:-swing*.78);
      });
      banner.visible=d>1120;
      banner.position.z=d-1200;
      hurdles.visible=event.type==='jump';
      hurdles.position.set(event.lane*2.2,0,d-event.at);
      coins.forEach((coin,i)=>{
        coin.visible=event.type==='coins' && i>=event.taken;
        coin.position.set(event.lane*2.2,.9,d-event.at-i*2);
        coin.rotation.y=d*.32;
      });
      gates.forEach((gate,i)=>{
        gate.visible=event.type==='gate';
        gate.position.z=d-event.at;
        gate.children.forEach(m=>m.material=gateColors[event.good===i?0:1]);
      });
      renderer.render(scene,camera);
    },
    dispose(){
      observer.disconnect();gateColors.forEach(m=>m.dispose());
      batches.forEach(({mesh})=>{mesh.dispose();mesh.material.dispose();});
      mats.forEach(m=>m.dispose()); cube.dispose(); ball.dispose(); renderer.dispose();
    }
  };
}
