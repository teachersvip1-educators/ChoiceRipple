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
  // Each district uses the same recycled blocks with its own landmarks.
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
      const park=group(b,s*8,0,-2);
      park.userData.zone=1;
      shape(park,0x88543b,0,1.5,0,.5,3,.5);
      shape(park,0xff8ea0,0,3.5,0,4,4,4,ball);
      for(const z of [-2,2])shape(park,0x33925a,-s,.44,z,2,.95,2,ball);
      const stands=group(b,s*7,0,-2);
      stands.userData.zone=3;
      for(let k=0;k<6;k++)shape(stands,k%2?0x4457bf:white,s*k,k*.63,0,1,.7,8);
      shape(stands,white,0,2,0,.09,4,.09);
      shape(stands,0xff4b52,0,3.6,.7,.1,.8,1.4);
      const school = group(b,s*10,0,-3);
      school.userData.school=true;
      shape(school,[0xeb9571,0xffd38e,0xffecd2][i%3],0,2,0,6,4,6);
      shape(school,0x38618b,0,4,0,6.4,.35,6.4);
      for(const y of [1.15,2.95]) for(const z of [-1.8,0,1.8])
        shape(school,0x41749b,-s*3,y,z,.08,1,1.25);
      shape(school,navy,0,1,3,1.6,2,.1);
      const tower=group(b,s*10,4,-3);
      tower.userData.zone=2;
      shape(tower,0xde7051,0,1.4,0,5,3,5);
      shape(tower,0x384882,0,3,0,5.5,.4,5.5);
      shape(tower,white,-s*2.55,1.5,0,.18,2.1,2.1,ball);
      shape(tower,navy,-s*2.68,1.85,0,.1,.72,.11);
      shape(tower,navy,-s*2.68,1.5,.24,.1,.11,.48);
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
  const barriers=[hurdles,hurdles.clone(),hurdles.clone()];
  scene.add(barriers[1],barriers[2]);
  const orb=shape(scene,0xffefac,-13,12,-48,9,9,9,ball);
  orb.material.emissive.setHex(0xffbe55);
  // Reuse the sign textures, repainting once per choice gate.
  let lastGate,coinRow;
  const signs=[];
  function paint({canvas,texture},label,good){
    const ctx=canvas.getContext('2d');
    ctx.fillStyle=good?'#006551':'#a52543';
    ctx.fillRect(0,0,768,320);
    ctx.fillStyle='#fff';ctx.textBaseline='middle';ctx.textAlign='center';
    let rows,size;
    for(size=68;size>=20;size-=2){
      ctx.font='800 '+size+'px system-ui';
      rows=[''];
      for(const word of label.split(/\s+/)){
        const line=(rows.at(-1)+' '+word).trim();
        if(ctx.measureText(line).width>716)rows.push(word);
        else rows[rows.length-1]=line;
      }
      if(rows.length*size*1.14<296)break;
    }
    rows.forEach((line,i)=>ctx.fillText(line,384,160+(i-(rows.length-1)/2)*size*1.14,716));
    texture.needsUpdate=true;
  }
  const gates=[-1,1].map(s=>{
    const g=group(scene,s*1.67);
    for(const x of [-1.57,1.57])shape(g,white,x,1.5,0,.11,3,.15);
    shape(g,white,0,3,0,3.25,.48,.18);
    shape(g,white,0,.04,0,3.1,.04,1.2);
    const canvas=document.createElement('canvas');
    canvas.width=768;canvas.height=320;
    const texture=new T.CanvasTexture(canvas);
    texture.colorSpace=T.SRGBColorSpace;
    const panel=new T.Mesh(new T.PlaneGeometry(3.18,1.325),new T.MeshBasicMaterial({map:texture}));
    panel.position.set(0,3.22,.12);
    g.add(panel);
    signs.push({canvas,texture,panel});
    return g;
  });
  return {
    zone(i){
      scene.background.setHex([0x99ddff,0x85e0de,0xb6b6ff,0xffb589][i]);
      scene.fog.color.setHex([0xa4e3ff,0xb1f4dd,0xdcd9ff,0xffd2af][i]);
      mats.get(0x46526f).color.setHex([0x46526f,0x487274,0x454365,0xa84d51][i]);
      sun.color.setHex([0xffe5bd,0xfffcde,0xffdae8,0xffbf98][i]);
      batches.forEach(({parts,mesh})=>{
        parts.forEach(({m},j)=>{
          const tag=m.parent.userData;
          parts[j].hidden=(tag.school && i%2===1)||(tag.zone!=null && tag.zone!==i);
          const tree=[0x13895c,0x29ab65].includes(m.material.color.getHex());
          mesh.setColorAt(j,tree && i?new T.Color(i===1?0x42b259:0xec8340):m.material.color);
        });
        mesh.instanceColor.needsUpdate=true;
      });
    },
    draw(d,x,y,event,bonus,lane){
      for(const {mesh,parts} of batches){
        parts.forEach(({m,i},j)=>{
          if(parts[j].hidden){matrix.makeScale(0,0,0);mesh.setMatrixAt(j,matrix);return;}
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
      barriers.forEach((barrier,i)=>{
        barrier.visible=event.type==='jump' && i<event.lanes.length;
        if(barrier.visible)barrier.position.set(event.lanes[i]*2.2,0,d-event.at);
      });
      // The next obstacle may already be active while missed coins pass the camera.
      if(event.type==='coins')coinRow=event;
      coins.forEach((coin,i)=>{
        if(!coinRow){coin.visible=false;return;}
        const z=d-coinRow.at-i*2;
        coin.visible=z<7 && !(coinRow.picked & (1<<i));
        coin.position.set(coinRow.lane*2.2,.9,z);
        coin.rotation.y=d*.32;
      });
      if(event.type==='gate' && event!==lastGate){
        signs.forEach((sign,i)=>paint(sign,event.labels[i],event.good===i));
        lastGate=event;
      }
      gates.forEach((gate,i)=>{
        gate.visible=event.type==='gate';
        const remaining=Math.max(0,event.at-d);
        gate.position.z=-remaining*50/(50+remaining);
        gate.children.forEach(m=>{if(m!==signs[i].panel)m.material=gateColors[event.good===i?0:1];});
      });
      renderer.render(scene,camera);
    },
    dispose(){
      observer.disconnect();signs.forEach(({panel,texture})=>{panel.geometry.dispose();panel.material.dispose();texture.dispose();});gateColors.forEach(m=>m.dispose());
      batches.forEach(({mesh})=>{mesh.dispose();mesh.material.dispose();});
      mats.forEach(m=>m.dispose()); cube.dispose(); ball.dispose(); renderer.dispose();
    }
  };
}
