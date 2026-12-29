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
  const skyLight=new T.HemisphereLight(0xfffaff,0xbbcaff,1.9);
  scene.add(skyLight);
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
  const ground=shape(scene,0x71cb77,0,-.24,-38,160,.4,110);
  const road=shape(scene,0x46526f,0,-.1,-38,7,.2,110);
  const clouds=group(scene);
  for(let i=0;i<7;i++){
    const cloud=group(clouds,(i-3)*12,8+(i%3)*3,-35-i%2*10);
    for(let j=-1;j<=1;j++)shape(cloud,white,j*2,-Math.abs(j)*.8,0,5,2.7,3,ball);
  }
  const cone=new T.ConeGeometry(.5,1,8);
  const batches=[],matrix=new T.Matrix4();
  // Build only the active district. Its scenery wraps every 80 metres.
  function street(block,i,zone){
    const box=(...args)=>shape(block,...args);
    for(const side of [-1,1]){
      const s=side, n=i+(s>0?1:0);
      const lane=zone===3?8:zone>=4?1.1:3;
      box(zone>=4?0xc99361:white,s*1.1,.008,0,.055,.012,lane);
      box(zone>=4?0x83613e:zone===2?gold:white,s*3.45,.018,0,.1,.035,8);
      if(zone===0){
        // Two-tone lockers, classroom doors and framed displays.
        box(0xffe8bc,s*4.45,3,0,.3,6,8);
        box(0x3c728a,s*4.22,.72,0,.18,1.44,8);
        if(n%3===0){
          box(0x905343,s*4,1.85,0,.36,3.7,2.35);
          box(0x99dfef,s*3.8,2.58,0,.1,1.5,1.52);
          box(gold,s*3.73,1.5,.89,.15,.22,.22,ball);
          box(0x17558c,s*4,4.1,0,.18,.6,1.7);
        }else{
          for(let j=-2;j<=2;j++){
            const z=j*1.04;
            box(n%2?0x147fb0:0x1da2aa,s*4,1.55,z,.68,3.1,.99);
            for(const y of [2.52,2.71])box(navy,s*3.65,y,z,.035,.06,.56);
            box(white,s*3.63,1.48,z+.31,.08,.3,.065);
          }
          box(0x204d6c,s*3.95,4.18,0,.18,1.68,4.7);
          for(let j=-1;j<=1;j++)box([0xffcd54,0xff8465,0xa4f5ed][j+1],s*3.83,4.18,j*1.34,.08,1.12,.99).rotation.x=j*.09;
        }
      }else if(zone===1){
        // Alternating swings and climbing towers with slides.
        box(0xffd589,s*6,.01,0,4.8,.04,7.7);
        if(n%2){
          for(const z of [-2,2]){
            box(0xe24a4d,s*4.45,1.72,z,.19,3.5,.19);
            box(0xe24a4d,s*6.1,1.72,z,.19,3.5,.19);
            box(gold,s*5.28,3.4,z,1.9,.24,.24);
          }
          box(gold,s*5.28,3.4,0,.22,.21,4.25);
          for(const z of [-1,1]){
            for(const dz of [-.42,.42])box(navy,s*5.28,2.08,z+dz,.045,2.6,.045);
            box(0x4160c6,s*5.28,.78,z,.72,.16,1.12);
          }
        }else{
          box(0x2862b6,s*5,1.1,-2,1.9,2.2,1.9);
          for(const z of [-2.8,-1.2])box(0xf47843,s*4.2,3,z,.17,1.8,.17);
          box(0xff4f5f,s*5,4,-2,3.6,1.7,3.6,cone);
          box(gold,s*5,1.16,.7,1.55,.2,4.25).rotation.x=.53;
          for(const x of [4.2,5.8])box(0xff7832,s*x,1.33,.7,.14,.38,4.25).rotation.x=.53;
        }
        box(0x128064,s*8.2,2.7,1,4,5.6,4,ball);
      }else if(zone===2){
        box(0xa5b5c9,s*4.6,.04,0,2.2,.1,8);
        box(navy,s*4.36,2.4,1,.13,4.8,.13);
        box(navy,s*3.95,4.8,1,1,.14,.18);
        box(0xffec8f,s*3.61,4.64,1,.65,.2,.52);
        const floors=2+n%4;
        box([0xe68066,0x4a79ae,0xc78a56][n%3],s*8,floors,0,5,2*floors,7.2);
        for(let y=1;y<2*floors;y+=2)for(let z=-2;z<=2;z+=2)
          box((z+y+n)%3?0xffdd8f:0x254a72,s*5.45,y,z,.16,1.04,1.22);
      }else if(zone===3){
        for(let k=0;k<6;k++)box(k%2?0x3b4da4:white,s*(4.8+k),k*.63,0,1,.7,8);
        box(white,s*4.15,2,0,.1,4,.1);
        box(n%2?0xff505e:gold,s*4.15,3.56,.7,.1,.86,1.4);
        if(n%3===0){
          box(navy,s*6,3.6,-2,.24,7.2,.24);
          for(let j=-1;j<=1;j++)box(0xfffaca,s*(6+j*.73),7,-2,.69,.85,.4);
        }
      }else if(zone===4){
        for(let j=0;j<3;j++){
          const x=s*(4.7+j*2.6),z=(n+j*3)%7-3;
          box(0x804830,x,1.8,z,.54,3.6,.54);
          for(let l=0;l<3;l++)box([0x075044,0x137157,0x31966a][l],x,3+l*1.6+j*.7,z,4.4-l,4,4.4-l,cone);
        }
        box(0x7d8c84,s*4.15,.23,2,1.2,.86,1.4,ball);
        for(let j=0;j<3;j++)box(0xe94b42,s*(3.8+j*.25),.3,-1+j*.37,.49,.4,.49,ball);
      }else{
        box(0x68452b,s*5.6,4,0,1.1,8,1.1).rotation.z=s*.12;
        box(0x095438,s*5.2,7.7,0,9,4,10,ball);
        for(let j=-2;j<=2;j++){
          box(0x2b8042,s*3.83,6.4,j*1.65,.085,2.4+(n+j)%3,.085);
          box(j%2?0x46b548:0x1e8537,s*4.52,1,j*1.54,2.68,.68,1.33,ball).rotation.z=s*(j*.33);
          box(j%2?0xff673d:gold,s*3.85,1.43,j*1.54,.53,.65,.6,ball);
        }
      }
    }
    if(zone===0){
      box(0xfff5de,0,5.7,0,9,.18,8);
      box(white,0,5.48,0,2.7,.16,1.38);
      box(0x225786,0,5.35,3.8,9,.45,.3);
    }
    if(zone===2 && i%4===0)for(let j=-3;j<=3;j++)box(white,j,.016,0,.67,.02,1.5);
    if(zone===3 && i%3===0)box(white,0,.018,0,6.9,.012,.15);
  }
  function clearStreet(){
    for(const {mesh} of batches){scene.remove(mesh);mesh.dispose();mesh.material.dispose();}
    batches.length=0;
  }
  function build(zone){
    clearStreet();
    const groups=new Map();
    for(let i=0;i<10;i++){
      const b=new T.Group();
      street(b,i,zone);
      b.updateMatrixWorld();
      for(const m of b.children){
        if(!groups.has(m.geometry))groups.set(m.geometry,[]);
        groups.get(m.geometry).push({m,i});
      }
    }
    for(const [geo,parts] of groups){
      const mesh=new T.InstancedMesh(geo,new T.MeshLambertMaterial({flatShading:true}),parts.length);
      mesh.frustumCulled=false;
      parts.forEach(({m},j)=>mesh.setColorAt(j,m.material.color));
      scene.add(mesh);batches.push({mesh,parts});
    }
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
  const board=gear[2] && shape(scene,0x20f4db,0,0,0,.86,.13,1.55,ball);
  const shadow=shape(scene,0x303b55,0,.028,0,1.1,.015,.8,ball);
  const hurdles=group(scene);
  for(const s of [-1,1])shape(hurdles,navy,s*.87,.43,0,.12,.86,.14);
  for(let i=-3;i<=3;i++)shape(hurdles,i%2?white:0xff6721,i*.28,.76,0,.28,.28,.2);
  const coinGeo=new T.CylinderGeometry(.34,.34,.13,12);
  coinGeo.rotateX(Math.PI/2);
  const stamp=document.createElement('canvas');
  stamp.width=stamp.height=128;
  const face=stamp.getContext('2d');
  face.fillStyle='#ffb020';face.fillRect(0,0,128,128);
  face.strokeStyle='#ffe988';face.lineWidth=7;
  face.beginPath();face.arc(64,64,54,0,Math.PI*2);face.stroke();
  face.beginPath();
  for(let i=0;i<10;i++){
    const a=i*Math.PI/5,r=i%2?19:43;
    face.lineTo(64+r*Math.sin(a),64-r*Math.cos(a));
  }
  face.fillStyle='#fff6a9';face.fill();
  const stampTexture=new T.CanvasTexture(stamp);
  stampTexture.colorSpace=T.SRGBColorSpace;
  // At most two coins per row, spaced at least 2.25 m apart in a 60 m window.
  const coins=new T.InstancedMesh(coinGeo,new T.MeshBasicMaterial({map:stampTexture}),60);
  coins.frustumCulled=false;
  scene.add(coins);
  const drops=new Float32Array(240*6);
  const streaks=Array.from({length:240},()=>[Math.random()*22-11,Math.random()*13,Math.random()*34]);
  const rainGeo=new T.BufferGeometry();
  rainGeo.setAttribute('position',new T.BufferAttribute(drops,3));
  const rain=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0xd5f5ff,transparent:true,opacity:.58}));
  rain.frustumCulled=false;
  const skyGeo=new T.BufferGeometry(),dots=[];
  for(let i=0;i<360;i++)dots.push(Math.random()*90-45,Math.random()*32+1,-35-Math.random()*17);
  skyGeo.setAttribute('position',new T.Float32BufferAttribute(dots,3));
  const stars=new T.Points(skyGeo,new T.PointsMaterial({color:0xfff6d6,size:.21,fog:false}));
  scene.add(stars,rain);
  const sparks=Array.from({length:10},()=>shape(scene,gold,0,0,0,.12,.12,.12,ball));
  const gateColors=[0x12c6a6,0xf44365].map(color=>new T.MeshLambertMaterial({color}));
  const cones=group(scene),drums=group(scene),crates=group(scene);
  for(const x of [-.49,.49]){
    shape(cones,navy,x,.06,0,.91,.12,.82);
    for(let j=0;j<4;j++)shape(cones,j===2?white:0xff6721,x,.21+j*.2,0,.77-j*.17,.21,.77-j*.17);
    for(let j=0;j<5;j++)shape(drums,j%2?gold:0xd63759,x,.095+j*.19,0,.86,.19,.78);
  }
  for(const h of [.65,1.95]){
    shape(crates,0xb54134,0,h,0,1.88,1.26,1.1);
    shape(crates,0xf4953f,0,h,.56,1.68,1.07,.04);
    for(const side of [-1,1])shape(crates,0xffee90,0,h,.61,.14,1.85,.04).rotation.z=side*1.04;
  }
  const gap=group(scene),slide=group(scene),moving=group(scene);
  const beam=group(slide);
  shape(gap,0x110e29,0,.046,0,2.21,.05,2.5);
  for(const side of [-1,1]){
    shape(gap,0xff5a35,0,.09,side*1.24,2.2,.09,.14);
    shape(slide,navy,side,1.5,0,.11,3,.22);
    shape(moving,navy,side*.68,.28,0,.46,.52,1,ball);
    shape(moving,white,side*.68,.29,.49,.21,.21,.06,ball);
  }
  for(let j=-3;j<=3;j++){
    shape(beam,j%2?0xffca27:navy,j*.28,1.61,0,.28,.84,.26);
    shape(gap,j%2?gold:navy,j*.31,.1,1.25,.31,.08,.17);
  }
  shape(beam,0x15efff,0,1.16,0,2.1,.1,.28);
  shape(moving,0x672ba8,0,1.21,0,1.86,1.55,.9);
  shape(moving,0xf1246f,0,2.06,0,1.96,.24,1);
  for(const side of [-1,1])for(const angle of [-1,1])
    shape(moving,white,side*.57,1.26+angle*.16,.47,.52,.14,.04).rotation.z=-side*angle*.72;
  const obstacles=Object.entries({hurdle:hurdles,cones,drums,crates,gap,slide,moving}).map(([name,model])=>{
    const copies=[model,model.clone(),model.clone()];
    scene.add(copies[1],copies[2]);
    return {name,copies};
  });
  const orb=shape(scene,0xffefac,-13,12,-48,9,9,9,ball);
  orb.material.emissive.setHex(0xffbe55);
  // Reuse the sign textures, repainting once per choice gate.
  let lastGate;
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
    zone(i,weather){
      const night=weather==='Night',wet=weather==='Rain';
      scene.background.setHex(night?0x101635:wet?0x7896b0:0x99ddff);
      scene.fog.color.setHex(night?0x263461:wet?0x93abba:0xc6eaff);
      scene.fog.near=wet?13:night?25:35;
      scene.fog.far=wet?59:85;
      ground.material.color.setHex(i===5?0x145936:i===4?0x478558:0x71cb77);
      road.material.color.setHex([0xb78051,0x387d9b,0x41516c,0xb54a40,0x926342,0x795032][i]);
      sun.color.setHex(night?0x98acff:wet?0xc7dafa:0xffe5bd);
      sun.intensity=night ? .8 : wet ? 1.2 : 2.2;
      skyLight.intensity=night?1.05:1.9;
      rain.visible=wet && i!==0;stars.visible=night && i!==0;
      clouds.visible=!night && i!==0;
      orb.visible=!wet && i!==0;
      orb.material.emissive.setHex(night?0xdeeaff:0xffbe55);
      build(i);
    },
    draw(d,x,y,event,bonus,lane,sliding){
      for(const {mesh,parts} of batches){
        parts.forEach(({m,i},j)=>{

          matrix.copy(m.matrixWorld);
          matrix.elements[14]+= (d+i*8)%80-72;
          mesh.setMatrixAt(j,matrix);
        });
        mesh.instanceMatrix.needsUpdate=true;
      }
      const swing=Math.sin(d*1.45);
      hero.position.set(x,sliding?-.42:y+.09+Math.abs(swing)*.08,0);
      hero.rotation.x=sliding ? .92 : 0;
      hero.position.z=sliding?-.63:0;
      hero.rotation.z=(x-lane*2.2)*.12;
      if(board)board.position.set(x,sliding?.07:hero.position.y-.02,0);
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
        arm.rotation.x=sliding?-.9:s*(y?.9:swing*.83);
        leg.rotation.x=sliding?.77:s*(y?.68:gear[2]?.14:-swing*.78);
      });
      const positions=RushRules.positions(event,d);
      obstacles.forEach(({name,copies})=>copies.forEach((barrier,i)=>{
        barrier.visible=event.object===name && i<event.lanes.length;
        if(!barrier.visible)return;
        barrier.position.set(positions[i]*2.2,0,d-event.at);
        if(name==='slide')barrier.children[0].position.y=RushRules.barLift(event,d);
      }));
      let count=0;
      for(const coin of event.coins){
        if(coin.at-d>53)break;
        if(coin.picked)continue;
        matrix.makeRotationY(Math.sin(d*.38+coin.at*.14)*1.17);
        matrix.setPosition(coin.x,.9,d-coin.at);
        coins.setMatrixAt(count++,matrix);
      }
      coins.count=count;
      coins.instanceMatrix.needsUpdate=true;
      if(rain.visible){
        const time=performance.now()*.001;
        for(let j=0;j<drops.length;j+=6){
          const [x,start,depth]=streaks[j/6];
          const y=12-((start+time*14)%13), z=5-((depth+34-d%34)%34);
          drops[j]=x;drops[j+1]=y;drops[j+2]=z;
          drops[j+3]=x-.035;drops[j+4]=y-.42;drops[j+5]=z+.12;
        }
        rainGeo.attributes.position.needsUpdate=true;
      }
      if(event.type==='gate' && event!==lastGate){
        signs.forEach((sign,i)=>paint(sign,event.labels[i],event.good===i));
        lastGate=event;
      }
      gates.forEach((gate,i)=>{
        gate.visible=event.type==='gate';
        const remaining=Math.max(0,event.at-d);
        gate.position.z=-remaining*46/(46+remaining);
        gate.children.forEach(m=>{if(m!==signs[i].panel)m.material=gateColors[event.good===i?0:1];});
      });
      renderer.render(scene,camera);
    },
    dispose(){
      observer.disconnect();signs.forEach(({panel,texture})=>{panel.geometry.dispose();panel.material.dispose();texture.dispose();});gateColors.forEach(m=>m.dispose());
      clearStreet();cone.dispose();
      for(const obj of [rain,stars,coins]){obj.geometry.dispose();obj.material.dispose();}
      coins.dispose();stampTexture.dispose();
      mats.forEach(m=>m.dispose()); cube.dispose(); ball.dispose(); renderer.dispose();
    }
  };
}
