window.CRRunner = (() => {
  // Start media directly from a user gesture, before loading the course.
  function effects(){
    const key='choiceLab.runnerSound';
    let enabled=true, running=false, blocked=false, closed=false, button, test;
    let ctx,master,previousSession;
    try{enabled=localStorage.getItem(key)!=='off';}catch{}
    const media=new Audio('/audio/rush-test.wav');
    const steps=new Audio('/audio/rush-steps.wav');
    steps.loop=true;
    // Some WebKit builds pause the loop when another media element starts.
    media.onended=()=>{
      if(enabled && running && !closed && steps.paused && !document.hidden)play(steps);
    };
    steps.preservesPitch=false;
    function label(){
      if(!button)return;
      const on=enabled&&!blocked;
      const menu=button.classList.contains('sound-switch');
      button.textContent=(on?'🔊':'🔇')+(menu?(blocked?' Retry sound':on?' Sound on':' Sound off'):'');
      button.setAttribute('aria-label',blocked?'Retry sound':on?'Mute sound':'Enable sound');
      button.setAttribute('aria-pressed',String(on));
      if(test)test.textContent=blocked?'Tap to retry':'Test sound';
    }
    function playback(){
      try{
        if(navigator.audioSession){
          previousSession ??= navigator.audioSession.type;
          navigator.audioSession.type='playback';
        }
      }catch{}
    }
    function restore(){
      try{if(previousSession!=null)navigator.audioSession.type=previousSession;}catch{}
      previousSession=undefined;
    }
    function play(el){
      el.play()?.then(()=>{
        if(!closed && enabled){blocked=false;label();}
      }).catch(error=>{
        if(closed || !enabled || error.name==='AbortError')return;
        if(el===media || ctx?.state!=='running'){blocked=true;label();}
      });
    }
    function nativeCue(name){
      const path='/audio/rush-'+name+'.wav';
      if(media.getAttribute('src')!==path)media.src=path;
      else media.currentTime=0;
      play(media);
    }
    function unlock(){
      if(!enabled || closed)return;
      playback();
      try{
        if(!ctx){
          ctx=new (window.AudioContext||window.webkitAudioContext)();
          master=ctx.createGain();
          master.connect(ctx.destination);
        }
        master.gain.value=1;
        if(ctx.state!=='running')ctx.resume().catch(()=>{});
      }catch{} // The media elements work independently of Web Audio.
    }
    function start(){
      running=true;
      if(!enabled)return;
      unlock();
      nativeCue('test');
      play(steps);
    }
    function pause(){
      running=false;
      steps.pause();media.pause();
      if(master)master.gain.value=0;
      restore();
    }
    function cue(from,to,duration=.16){
      if(!enabled||closed)return;
      if(ctx?.state!=='running'||!master){
        nativeCue(to<130 && duration>.3?'end':to<230?'move':from>=840?'coin':from===240?'jump':'test');
        return;
      }
      const t=ctx.currentTime,tone=ctx.createOscillator(),gain=ctx.createGain();
      tone.type='triangle';
      tone.frequency.setValueAtTime(Math.max(275,from),t);
      tone.frequency.exponentialRampToValueAtTime(Math.max(170,to),t+duration);
      gain.gain.setValueAtTime(0,t);
      gain.gain.linearRampToValueAtTime(.28,t+.008);
      gain.gain.linearRampToValueAtTime(.15,t+duration*.45);
      gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
      tone.connect(gain).connect(master);
      tone.start(t);tone.stop(t+duration);
    }
    function set(on){
      enabled=on;blocked=false;
      try{localStorage.setItem(key,on?'on':'off');}catch{}
      if(on){
        unlock();nativeCue('test');
        if(running)play(steps);
      }else{
        media.pause();steps.pause();
        if(master)master.gain.value=0;
        restore();
      }
      label();
    }
    function bind(control,preview){
      button=control;test=preview;label();
      button.onclick=()=>set(blocked||!enabled);
      if(test)test.onclick=()=>set(true);
    }
    function pace(speed,airborne){
      if(!enabled||!running)return;
      const rate=Math.round((1+(speed-11)*.025)*10)/10;
      if(Math.abs(steps.playbackRate-rate)>.01)steps.playbackRate=rate;
      if(steps.muted!==airborne){
        steps.muted=airborne;
        if(!airborne && steps.paused && media.paused && !document.hidden)play(steps);
      }
    }
    function end(){
      pause();
      if(enabled)nativeCue('end');
    }
    // Short two-part pickup and a springy glissando, independent of footsteps.
    function effect(name,parts){
      if(!enabled || closed)return;
      if(ctx?.state!=='running' || !master){nativeCue(name);return;}
      for(const [delay,from,to,length,level] of parts){
        const t=ctx.currentTime+delay,osc=ctx.createOscillator(),amp=ctx.createGain();
        osc.type=name==='coin'?'sine':'triangle';
        osc.frequency.setValueAtTime(from,t);
        osc.frequency.exponentialRampToValueAtTime(to,t+length*.72);
        amp.gain.setValueAtTime(0,t);
        amp.gain.linearRampToValueAtTime(level,t+.006);
        amp.gain.exponentialRampToValueAtTime(.001,t+length);
        osc.connect(amp).connect(master);
        osc.start(t);osc.stop(t+length);
      }
    }
    const coin=()=>effect('coin',[[0,1170,1330,.072,.32],[.045,1780,1780,.13,.25]]);
    const jump=()=>effect('jump',[[0,310,1160,.29,.48],[.075,530,1530,.225,.21]]);
    return {cue,coin,jump,bind,start,pause,pace,end,unlock,close(){
      closed=true;pause();ctx?.close().catch(()=>{});
    }};
  }
  const items=['Nova runner','Sunset outfit','Glide board'];
  const prices=[20,45,80];
  // Keep the same movement, collision, scoring and review logic without WebGL.
  function canvasCourse(root,gear){
    const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
    root.prepend(canvas);
    let w,h,zone=0,weather='Day';
    function resize(){
      w=root.clientWidth;h=root.clientHeight;
      const scale=Math.min(devicePixelRatio,2);
      canvas.width=w*scale;canvas.height=h*scale;
      canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.scale(scale,scale);
    }
    resize();window.addEventListener('resize',resize);
    function rect(x,y,a,b,color){ctx.fillStyle=color;ctx.fillRect(x,y,a,b);}
    function dot(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
    return {
      zone(i,sky){zone=i;weather=sky;},
      dispose(){window.removeEventListener('resize',resize);},
      draw(d,x,y,event){
        const horizon=.31*h,unit=Math.min(w/7.4,h/9);
        function project(lane,z){
          const k=7/(7+z);
          return [w/2+lane*k*unit,horizon+h*.38*k,k*unit];
        }
        const night=weather==='Night',wet=weather==='Rain';
        rect(0,0,w,h,night?'#192348':wet?'#7397ae':'#8fdcff');
        if(night)for(let i=0;i<60;i++)dot((i*177)%w,(i*i*19)%horizon,1,'white');
        dot(w*.72,h*.24,unit*.84,'#fff0aa');
        rect(0,horizon,w,h,night?'#224044':'#78c879');
        ctx.fillStyle=['#b88458','#367c99','#43506c','#bb5749','#986740','#78543b'][zone];
        ctx.beginPath();ctx.moveTo(w/2,horizon);ctx.lineTo(w/2+unit*6.5,h);ctx.lineTo(w/2-unit*6.5,h);ctx.fill();
        for(let i=17;i>=0;i--){
          const z=i*4-d%4;
          for(const side of [-1,1]){
            const [a,b,k]=project(side*1.1,z);
            rect(a,b,.08*k,.55*k,'#fff');
            const [u,v]=project(side*4.6,z);
            if(zone===0){
              rect(u-k,v-5*k,2*k,5*k,i%2?'#468dc4':'#3876a7');
              rect(u-.5*k,v-4*k,k,k*.18,'#193250');
              rect(u-.25*k,v-2*k,k*.2,k*.5,'#eee');
            }else if(zone===3){
              for(let j=0;j<5;j++)rect(u-k+side*j*k,v-k*.6*(j+1),2*k,.6*k,j%2?'#4256c2':'white');
            }else if(zone===1){
              rect(u-k*.6,v-2*k,k*.2,k*2,'#f96255');
              rect(u+k*.6,v-2*k,k*.2,k*2,'#f96255');
              rect(u-k*.7,v-2*k,k*1.6,.25*k,'#ffce34');
              rect(u-.4*k,v-k*.6,k,.18*k,'#2454ba');
            }else{
              rect(u,v-k*2,k*.2,k*2,'#794938');
              if(zone===4){
                ctx.fillStyle='#156755';ctx.beginPath();ctx.moveTo(u-k*1.4,v-k);
                ctx.lineTo(u,v-5*k);ctx.lineTo(u+k*1.4,v-k);ctx.fill();
              }else dot(u,v-k*2,k*(zone===5?1.8:1),'#248057');
            }
          }
        }
        for(let i=event.coins.length-1;i>=0;i--){
          const coin=event.coins[i],z=coin.at-d;
          if(z< -3 || z>48 || coin.picked)continue;
          const [a,b,k]=project(coin.x,z);
          dot(a,b-.9*k,.35*k,'#ed9b18');dot(a,b-.94*k,.27*k,'#ffde4f');
        }
        if(event.type==='jump')for(const lane of event.lanes){
          const [a,b,k]=project(lane*2.2,event.at-d);
          if(event.object==='crates'){
            for(let j=1;j<=2;j++){
              rect(a-k,b-j*1.3*k,2*k,1.25*k,'#962f50');
              rect(a-.9*k,b-(j*1.3-.12)*k,1.8*k,k,'#f47f35');
              rect(a-.13*k,b-(j*1.3-.12)*k,.26*k,k,'#ffea79');
            }
            continue;
          }
          if(event.object==='cones'){
            for(const side of [-.5,.5])for(let j=0;j<4;j++)
              rect(a+(side-.45+j*.1)*k,b-(j+1)*k*.24,(.9-j*.2)*k,k*.24,j===2?'white':'#ff6721');
            continue;
          }
          if(event.object==='drums'){
            rect(a-.93*k,b-.9*k,1.86*k,.9*k,'#d63759');
            rect(a-.93*k,b-.6*k,1.86*k,.26*k,'#ffd34d');
            continue;
          }
          rect(a-k,b-k,k*2,k,'#e0573a');
          for(let i=-2;i<3;i++)rect(a+i*.4*k,b-k,.19*k,.45*k,'white');
        }
        if(event.type==='gate')for(let i=0;i<2;i++){
          const remaining=event.at-d;
          const [a,b,k]=project(i?1.65:-1.65,remaining*46/(46+remaining));
          const color=i===event.good?'#00896e':'#cc3048';
          for(const side of [-1,1])rect(a+side*k*1.5,b-k*3,k*.13,k*3,color);
          rect(a-1.5*k,b-3*k,k*3,.6*k,color);
        }
        if(wet)for(let i=0;i<100;i++)rect(i*137%w,(d*28+i*117)%h,1,12,'#d3efff99');
        const [a,b,k]=project(x,0),feet=b-y*k;
        if(gear[2])rect(a-.65*k,feet,1.3*k,.12*k,'#35f4cb');
        for(const side of [-1,1]){
          const stride=Math.sin(d*1.4)*side*.14*k;
          rect(a+side*.17*k-.1*k,feet-.7*k,.2*k,.6*k+stride,'#18264c');
          rect(a+side*.17*k-.12*k,feet-.15*k+stride,.25*k,.15*k,'white');
        }
        rect(a-.41*k,feet-1.4*k,.82*k,.8*k,gear[1]?'#ffbb38':'#18c6ba');
        rect(a-.3*k,feet-1.27*k,.6*k,.61*k,'#673ce7');
        dot(a,feet-k,.13*k,'#ffda4d');
        dot(a,feet-1.65*k,.44*k,'#292444');
        dot(a,feet-1.85*k,.42*k,gear[0]?'#9158eb':'#ff5468');
      }
    };
  }
  function open(read,write,refresh,claim){
    if(document.querySelector('.runner')) return;
    const root=document.createElement('dialog');
    root.className='runner';
    root.setAttribute('aria-label','ChoiceLabs Runner');
    document.body.append(root);
    root.showModal();
    // A mobile browser can suppress the next compatibility click after a swipe.
    // Resolve single-finger control taps on touchend, including the results screen.
    let tap;
    root.addEventListener('touchstart',e=>{
      const control=e.target.closest('button');
      tap=control && e.touches.length===1?{control,start:e.touches[0]}:null;
    },{passive:true});
    root.addEventListener('touchmove',e=>{
      if(!tap)return;
      const t=e.touches[0];
      if(Math.hypot(t.clientX-tap.start.clientX,t.clientY-tap.start.clientY)>12)tap=null;
    },{passive:true});
    root.addEventListener('touchcancel',()=>{tap=null;});
    root.addEventListener('touchend',e=>{
      const target=tap?.control;
      tap=null;
      if(!target || !target.isConnected || !e.cancelable)return;
      e.preventDefault();
      target.click();
    },{passive:false});
    const sound=effects(), {cue}=sound;
    let frame,world,stop,starting=false;
    const close=()=>{root.close();};
    root.onclose=()=>{
      stop?.(); sound.close(); root.remove(); window.removeEventListener('hashchange',close); refresh();
    };
    window.addEventListener('hashchange',close);
    function menu(result){
      root.oncancel=null;
      const {data,left,reason,total}=read();
      const owned=items.map((_,i)=>!!data.paid?.['gear'+i]);
      const gear=owned.map((paid,i)=>paid && !!data.gear?.[i]);
      root.innerHTML=`<article><button class="exit" aria-label="Close runner">×</button>
        <svg class="rush-art" viewBox="0 0 400 112" aria-hidden="true">
          <defs><linearGradient id="dawn" x2="0" y2="1"><stop stop-color="#7068eb"/><stop offset="1" stop-color="#ffb78e"/></linearGradient></defs>
          <path fill="url(#dawn)" d="M0 0H400V112H0Z"/>
          <circle cx="204" cy="67" r="46" fill="#ffe599"/>
          <path fill="#6456ac" d="M0 33L76 66 114 46 189 81 263 55 297 68 400 19V112H0Z"/>
          <path fill="#29245b" d="M0 28H31V70H52V44H90V78H126V59H151V85H255V61H278V80H303V41H335V72H358V27H400V112H0Z"/>
          <path fill="#161a40" d="M0 87L197 80 400 87V112H0Z"/>
          <path fill="#636cca" d="M184 80H216L322 112H78Z"/>
          <path stroke="#ffeb99" stroke-width="3" stroke-dasharray="6 4" d="M196 81L165 112M204 81L235 112"/>
          <path fill="#bbff75" d="M217 14L182 49H199L186 74 224 37H206Z"/>
        </svg>
        <small>ChoiceLabs &nbsp; / &nbsp; Endless runner</small><h1>${result?(result.record?'New best!':'Good practice.'):'Campus Rush'}</h1>
        <p>${result?.message || 'Race through six places, from school halls to the jungle. Jump low obstacles, steer around tall crates and choose the helpful response.'}</p>
        <div class="rush-score">${result?result.score.toLocaleString()+' points · '+result.correct+' in a row':'Every 3 better choices boosts your score multiplier'}</div>
        <div class="stats">${result?`<strong>${result.distance} m<small>Distance</small></strong><strong>★ ${result.reward}<small>Credits</small></strong><strong>${result.correct}<small>Better choices</small></strong>`:
        '<strong>← →<small>Move</small></strong><strong>↑<small>Jump</small></strong><strong>★<small>Collect</small></strong>'}</div>
        <p>${result?result.hops+(result.hops===1?' jump · ':' jumps · '):''}Best run · ${data.best||0} m &nbsp; / &nbsp; ${left} run${left===1?"":"s"} left</p>
        <div class="rush-audio"><button class="sound-switch"></button><button class="sound-test">Test sound</button></div>
        <button class="launch">${left?(data.checkpoint?'Resume run':'Start run'):data.review?'Review this scenario':'Back to practice'}</button>
        <p>${reason || 'Swipe left or right to change lanes. Swipe up, press ↑ or Space to jump. Best score · '+Number(data.high||0).toLocaleString()}</p>
        <small>★ ${total} available · 20 per new scenario · up to 3 per run</small>
        <div class="stats">${items.map((name,i)=>`<button data-item="${i}" ${!owned[i] && total<prices[i]?'disabled':''} aria-pressed="${gear[i]}">${['🧢','👕','🛹'][i]}<br>${name}<small>${owned[i]?(gear[i]?'✓ On':'Equip'):'Buy ★ '+prices[i]}</small></button>`).join('')}</div>
        </article>`;
      sound.bind(root.querySelector('.sound-switch'),root.querySelector('.sound-test'));
      root.querySelector('.exit').onclick=close;
      root.querySelector('.launch').onclick=left?start:close;
      if(left)root.querySelector('.launch').focus({preventScroll:true});
      root.querySelectorAll('[data-item]').forEach(b=>b.onclick=()=>{
        const g=gear.slice(), i=Number(b.dataset.item);
        const current=read(), paid={...current.data.paid};
        if(!paid['gear'+i]){
          if(current.total<prices[i])return;
          paid['gear'+i]=prices[i];
        }
        g[i]=!g[i];write({gear:g,paid});menu(result);
      });
    }
    async function start(){
      if(starting)return;
      starting=true;sound.start();
      try{
        root.querySelectorAll('button').forEach(b=>b.disabled=true);
        root.oncancel=e=>e.preventDefault();
        const startButton=root.querySelector('.launch');
        startButton.disabled=true;
        startButton.textContent='Loading course…';
        const course=await Promise.race([
          import('./course.mjs?v=campus-obstacles2').then(m=>m.course).catch(()=>canvasCourse),
          new Promise(resolve=>setTimeout(()=>resolve(canvasCourse),4500))
        ]);
        if(!root.open)return;
        const r=read();
        if(!r.left){sound.pause();return menu();}
        root.innerHTML=`<div class="hud"><b id="meters"></b><b id="stars"></b><button class="audio"></button><button aria-label="Pause">Ⅱ</button></div>
          <div class="prompt"></div><div class="route"><small></small><progress max="160" value="0"></progress></div><div class="combo"></div><output class="flash"></output>`;
        const gear=items.map((_,i)=>r.data.paid?.['gear'+i] && r.data.gear?.[i]);
        // Exercise the actual renderer before consuming a reflection.
        const probe={type:'jump',object:'hurdle',lanes:[],coins:[]};
        const prepare=()=>{
          world.zone(0,'Day');
          world.draw(0,0,0,probe,0,0);
          const canvas=root.querySelector('canvas');
          if(!canvas?.width || !canvas.height)throw Error('Course not visible');
        };
        try{world=(r.resume?canvasCourse:course)(root,gear);prepare();}
        catch{
          try{world?.dispose();}catch{}
          root.querySelector('canvas')?.remove();
          world=canvasCourse(root,gear);prepare();
        }
        const id=r.pool[0].id;
        const token=r.resume?r.data.checkpoint.token:crypto.getRandomValues(new Uint32Array(4)).join('-');
        if(!r.resume)try{sessionStorage.setItem('rush:'+token,'{}');}catch{}
        const unavailable=r.resume?null:await claim(id,token);
        if(!root.open){world.dispose();return;}
        if(unavailable){
          sound.pause();world.dispose();menu();
          root.querySelector('p').textContent=unavailable;
          return;
        }
        play(r,gear,token);
      }catch(error){
        console.error(error);sound.pause();world?.dispose();menu();
        root.querySelector('p').textContent='Could not start the course. Tap Start run to retry.';
      }finally{starting=false;}
    }
    const encouragement=[
      'Small steps count, too.', 'Courage starts with one try.', 'Your voice matters.',
      'Be the friend you needed.', 'There is room for you here.', 'A pause can change a moment.',
      'You can be kind and brave.', 'Practice makes hard things easier.', 'You get to choose your next step.',
      'Keep going at your own pace.', 'One kind word can change a day.', 'You can ask for help.',
      'Your best looks different every day.', 'Listen first. Then speak up.', 'Every try teaches you something.',
      'Take a breath. Trust yourself.', 'Make room for someone new.', 'You can always try again.',
      'Quiet courage counts.', 'You can start small.', 'Good friends let you be you.',
      'A mistake is a chance to learn.', 'Cheer for someone else today.', 'You can feel nervous and still try.',
      'Kindness takes strength.', 'Look how far you have come.', 'Your ideas are worth sharing.',
      'Give yourself time to grow.', 'It takes courage to say sorry.', 'Little choices add up.',
      'Stand tall. You belong.', 'A good listener makes a great friend.', 'You can say no and still be kind.',
      'Today is another chance.', 'You have more than one way forward.', 'Be patient with yourself.'
    ];
    function play(r,gear,token){
      const {data,pool}=r;
      const checkpointKey='rush:'+token;
      if(!r.resume)write({pass:null,checkpoint:{id:pool[0].id,token},count:(data.count||0)+1});
      const meters=root.querySelector('#meters'),stars=root.querySelector('#stars'),prompt=root.querySelector('.prompt');
      let d=0,lane=0,x=0,y=0,jump=0,correct=0,collected=0,last=0,paused=false,hurdles=0;
      let score=0,quotes=[],lastQuote;
      const lapIndex=()=>Math.floor(d/(160*districts.length));
      root.oncancel=e=>{e.preventDefault();if(!paused)toggle();};
      const combo=root.querySelector('.combo');
      const districts=['School Hall','Rainbow Playground','Maple Street','Stadium Track','Pine Forest','Jungle Trail'];
      const districtOrder=districts.map((_,i)=>i);
      const conditions=['Day','Day','Rain','Night','Day','Rain'];
      const coins=[];
      let trailAt=7;
      const multiplier=()=>Math.min(5,1+Math.floor(correct/3));
      function award(n){score+=n*multiplier();}
      const gates=new Set([pool[0].id]), route=root.querySelector('.route'), flash=root.querySelector('.flash');
      let event,zone=-1,bonus=0,hops=0;
      let fallback=!!r.resume, lost=false, environment=[0,'Day'];
      function watchCanvas(){
        root.querySelector('canvas').addEventListener('webglcontextlost',()=>{lost=true;},{once:true});
      }
      watchCanvas();
      function basic(){
        try{world.dispose();}catch{}
        root.querySelector('canvas')?.remove();
        world=canvasCourse(root,gear);
        world.zone(...environment);
        fallback=true;lost=false;last=0;
      }
      function cheer(text,duration=1050){
        flash.textContent=text;
        flash.getAnimations().forEach(a=>a.cancel());
        flash.animate([{opacity:1},{opacity:1,offset:.8},{opacity:0}],{duration});
      }
      function inspire(){
        if(!quotes.length)quotes=encouragement.filter(q=>q!==lastQuote);
        lastQuote=quotes.splice(Math.floor(Math.random()*quotes.length),1)[0];
        cheer(lastQuote,2250);
      }
      function next(){
        // Resume at the start of this challenge, without duplicating its coins.
        try{sessionStorage.setItem(checkpointKey,JSON.stringify({d,score,correct,collected,hops,lane,hurdles}));}catch{}
        const lap=lapIndex(),difficulty=Math.min(12,lap);
        const type=hurdles?'jump':'gate';
        event={type,coins};
        if(type==='jump'){
          hurdles--;
          const dodge=lap>=1 && Math.random()<.16+difficulty*.022;
          event.object=dodge?'crates':['hurdle','cones','drums'][Math.floor(Math.random()*3)];
          const seconds=(dodge?1.95:1.62)+Math.random()*.42-difficulty*.045;
          event.at=d+speed()*seconds;
          event.lanes=[lane];
          if(d>150 && Math.random()<.45+difficulty*.04){
            const other=[-1,0,1].filter(l=>l!==lane);
            event.lanes.push(other[Math.floor(Math.random()*2)]);
          }
          if(!dodge && d>400 && Math.random()<.21+difficulty*.024)event.lanes=[-1,0,1];
        }else{
          // Gradually mix in doubles, then triples. Never require a blind change of lane.
          hurdles=1;
          if(Math.random()<.08+difficulty*.067)hurdles++;
          if(lap>=4 && Math.random()<(difficulty-3)*.045)hurdles++;
          const s=event.s=pool[0];
          event.good=Math.random()<.5?0:1;
          // Let the quote linger during the approach, clear before the gate.
          if(correct%2===1)inspire();
          const strong=s.choices.find(c=>c.kind==='strong') || s.choices[0];
          const risky=s.choices.find(c=>c.kind==='risky') || s.choices.find(c=>c!==strong);
          const title=s.title;
          event.labels=event.good?[risky.label,strong.label]:[strong.label,risky.label];
          // Short approach with extra time for longer decisions. Center still waits.
          const words=event.labels.join(' ').trim().split(/ +/).length;
          const seconds=Math.max(3.4,Math.min(5.2,2.5+words*.1));
          event.at=d+speed()*seconds;
          cue(340,580,.18);
          prompt.innerHTML='<span></span><div><b></b><b></b></div>';
          prompt.firstChild.textContent=title;
          prompt.querySelectorAll('b').forEach((el,i)=>{
            el.textContent=(i?'':'← ')+event.labels[i]+(i?' →':'');
            el.className=event.good===i?'helpful':'rough';

          });
        }
        if(type==='jump'){
          const safe=[-1,0,1].filter(l=>!event.lanes.includes(l)).map(l=>['left','middle','right'][l+1]);
          prompt.textContent=event.object==='crates'?'Tall crates! Move '+safe.join(' or '):
            safe.length?'Jump or switch lanes':'Jump the whole row!';
        }
        // Equal rewards on each gate path. No coins directly inside a barrier.
        const spacing=Math.max(2.25,speed()*.115);
        trailAt=Math.max(trailAt,d+3);
        for(;trailAt<event.at-4;trailAt+=spacing){
          const remaining=event.at-trailAt;
          let paths=[lane];
          if(type==='gate'){
            if(remaining<(event.at-d)*.58)paths=[-1,1];
          }else{
            if(remaining<speed()*.65)continue;
            paths=[-1,0,1].filter(l=>!event.lanes.includes(l));
            if(!paths.length)paths=[lane];
          }
          for(const path of paths)coins.push({at:trailAt,x:path*2.2});
        }
      }
      function speed(){
        return Math.min(24,11+d*.025)+Math.min(18,d/640);
      }
      function move(i){
        if(paused)return;
        if(i===2){if(!jump){jump=.86;sound.jump();}}
        else {
          const nextLane=Math.max(-1,Math.min(1,lane+(i?1:-1)));
          if(lane!==nextLane)cue(190,90,.09);
          lane=nextLane;
        }
      }
      sound.bind(root.querySelector('.audio'));
      const pause=root.querySelector('[aria-label="Pause"]');
      function toggle(){
        paused=!paused;last=0;
        if(paused)sound.pause();else sound.start();
        pause.textContent=paused?'▶':'Ⅱ';
        pause.setAttribute('aria-label',paused?'Resume':'Pause');
        if(paused){
          const box=document.createElement('article');
          box.innerHTML='<h1>Paused</h1><button class="launch">Resume</button>'+
            (fallback?'':'<button class="basic">Switch to simple graphics</button>')+'<button class="quit">End run</button>';
          if(!fallback)box.querySelector('.basic').onclick=()=>{basic();toggle();};
          root.append(box);box.querySelector('.launch').onclick=toggle;
          box.querySelector('.quit').onclick=()=>finish('Thanks for practicing.');
        }else root.querySelector('article').remove();
      }
      pause.onclick=toggle;
      function key(e){
        if(paused || e.altKey || e.metaKey || e.ctrlKey)return;
        const action={ArrowLeft:0,KeyA:0,ArrowRight:1,KeyD:1,ArrowUp:2,KeyW:2,Space:2,' ':2,w:2,W:2}[e.code || e.key];
        if(typeof action!=='number')return;
        e.preventDefault();
        e.stopPropagation();
        if(!e.repeat){sound.unlock();move(action);}
      }
      function hide(){if(document.hidden&&!paused)toggle();}
      document.addEventListener('visibilitychange',hide);
      window.addEventListener('keydown',key,true);
      // One swipe makes one move, even when a finger travels across the screen.
      let touch;
      function gesture(e){
        if(!touch || e.pointerId!==touch.id || paused)return;
        const dx=e.clientX-touch.x,dy=touch.y-e.clientY;
        if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;
        touch=null;
        if(Math.abs(dx)>Math.abs(dy))move(dx>0?1:0);
        else if(dy>0)move(2);
      }
      root.onpointerdown=e=>{
        if(paused || !e.isPrimary || e.button!==0 || e.target.closest('button,article'))return;
        sound.unlock();
        touch={id:e.pointerId,x:e.clientX,y:e.clientY};
        root.setPointerCapture?.(e.pointerId);
      };
      root.onpointermove=gesture;
      root.onpointercancel=()=>{touch=null;};
      root.onpointerup=e=>{gesture(e);if(touch?.id===e.pointerId)touch=null;};
      stop=()=>{
        cancelAnimationFrame(frame);
        window.removeEventListener('keydown',key,true);
        document.removeEventListener('visibilitychange',hide);
        root.onpointercancel=root.onpointermove=root.oncancel=root.onpointerdown=root.onpointerup=null;
        try{world.dispose();}catch{}stop=null;
      };
      function reward(){return Math.min(3,Math.floor(collected/3));}
      function finish(message,review){
        stop();
        sound.end();
        const distance=Math.floor(d);
        const recent=[{at:new Date().toISOString(),distance,correct,hops,review,topics:[...gates]},...(data.recent||[])].slice(0,5);
        try{sessionStorage.removeItem(checkpointKey);}catch{}
        write({checkpoint:null,high:Math.max(data.high||0,score),best:Math.max(data.best||0,distance),earned:(data.earned||0)+reward(),
          correct:(data.correct||0)+correct,review,recent});
        menu({score,distance,correct,reward:reward(),message,hops,record:distance>(data.best||0)});
      }
      function tick(now){
        frame=requestAnimationFrame(tick);
        if(paused)return;
        const dt=last?Math.min(.06,(now-last)/1000):0;
        const prevD=d,prevX=x,prevY=y;
        last=now;d+=speed()*dt;
        x+=(lane*2.2-x)*Math.min(1,dt*14);
        jump=Math.max(0,jump-dt);
        y=9*jump*(.86-jump);
        if(event.type==='gate' && lane===0 && d>event.at-4){
          d=event.at-4;
          if(!event.waiting){event.waiting=true;cheer('Swipe left or right');}
        }
        sound.pace(speed(),y>.08 || (event.waiting && !lane));
        const stage=Math.floor(d/160);
        if(stage!==zone){
          zone=stage;
          const lap=lapIndex();
          // Visit all six environments, varying their order on every circuit.
          if(stage%districts.length===0 && lap){
            const last=districtOrder.at(-1);
            for(let i=districtOrder.length-1;i>0;i--){
              const j=Math.floor(Math.random()*(i+1));
              [districtOrder[i],districtOrder[j]]=[districtOrder[j],districtOrder[i]];
            }
            if(districtOrder[0]===last)[districtOrder[0],districtOrder[1]]=[districtOrder[1],last];
          }
          const district=districtOrder[stage%districts.length];
          const weather=district===0?'Day':conditions[(district+lap)%conditions.length];
          environment=[district,weather];
          try{world.zone(...environment);}catch{basic();}
          route.firstChild.textContent=districts[district]+' · '+weather+' · Lap '+(lap+1);
        }
        route.lastChild.value=d%160;
        const delta=d-event.at;
        while(coins.length && coins[0].at<d-7)coins.shift();
        for(const coin of coins){
          if(coin.at>d)break;
          if(coin.at<=prevD || coin.picked)continue;
          const t=(coin.at-prevD)/(d-prevD);
          const lateral=prevX+(x-prevX)*t-coin.x;
          const height=prevY+(y-prevY)*t;
          if(Math.abs(lateral)>.56 || height>1.02)continue;
          coin.picked=true;
          collected++;sound.coin();award(10);bonus=.36;
        }
        if(delta>=0){
          if(event.type==='jump'){
            const blocked=event.lanes.some(l=>Math.abs(x-l*2.2)<=1.1);
            if(event.object==='crates' && blocked)return finish('Those crates were tall! Next time, steer into an open lane.');
            if(y>=.8 && event.object!=='crates'){hops++;cue(470,760);award(25);}
            if(blocked && y<.8)return finish('Hit an obstacle? That happens. Take a breath and try again.');
          }else{
            gates.add(event.s.id);
            if(!lane){d=event.at-4;return;}
            if((lane>0?1:0)!==event.good)return finish('That was a tricky moment. Take a breath and try the full scenario again.',event.s.id);
            correct++;cue(575,1260,.3);award(100);
          }
          next();
        }
        meters.textContent=Math.floor(d).toLocaleString()+' m';
        combo.textContent=Math.floor(speed())+' m/s · '+score.toLocaleString()+' pts   /   ×'+multiplier()+'   /   '+correct+' in a row';
        stars.textContent='★ '+collected+' · '+reward()+'/3 credits';
        bonus=Math.max(0,bonus-dt);
        try{
          if(lost)basic();
          world.draw(d,x,y,event,bonus,lane);
        }catch{
          if(!fallback){basic();return;}
          toggle();
        }
      }
      if(r.resume){
        const c=r.resume;
        d=c.d||0;score=c.score||0;correct=c.correct||0;collected=c.collected||0;hops=c.hops||0;
        lane=c.lane||0;x=lane*2.2;hurdles=c.hurdles||0;
      }
      next();frame=requestAnimationFrame(tick);
    }
    menu();
  }
  return {open};
})();
