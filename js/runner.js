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
    return {cue,bind,start,pause,pace,end,unlock,close(){
      closed=true;pause();ctx?.close().catch(()=>{});
    }};
  }
  const items=['Nova runner','Sunset outfit','Glide board'];
  const prices=[20,45,80];
  // Keep the same movement, collision, scoring and review logic without WebGL.
  function canvasCourse(root,gear){
    const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
    root.prepend(canvas);
    let w,h,zone=0,coins;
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
      zone(i){zone=i;},
      dispose(){window.removeEventListener('resize',resize);},
      draw(d,x,y,event){
        const horizon=.31*h,unit=Math.min(w/7.4,h/9);
        function project(lane,z){
          const k=7/(7+z);
          return [w/2+lane*k*unit,horizon+h*.38*k,k*unit];
        }
        rect(0,0,w,h,['#8fdcff','#94e0e0','#c9caff','#ffbaa3'][zone]);
        dot(w*.72,h*.24,unit*.84,'#fff0aa');
        rect(0,horizon,w,h,'#78c879');
        ctx.fillStyle=zone===3?'#9d535a':'#43506c';
        ctx.beginPath();ctx.moveTo(w/2,horizon);ctx.lineTo(w/2+unit*6.5,h);ctx.lineTo(w/2-unit*6.5,h);ctx.fill();
        for(let i=17;i>=0;i--){
          const z=i*4-d%4;
          for(const side of [-1,1]){
            const [a,b,k]=project(side*1.1,z);
            rect(a,b,.08*k,.55*k,'#fff');
            const [u,v]=project(side*4.6,z);
            rect(u,v-k*2,k*.2,k*2,'#794938');
            dot(u,v-k*2,k,zone===1?'#f59bc1':'#248057');
          }
        }
        if(event.type==='coins')coins=event;
        if(coins)for(let i=5;i>=0;i--){
          const z=coins.at+i*2-d;
          if(z< -3 || coins.picked&(1<<i))continue;
          const [a,b,k]=project(coins.lane*2.2,z);
          dot(a,b-.9*k,.35*k,'#ed9b18');dot(a,b-.94*k,.27*k,'#ffde4f');
        }
        if(event.type==='jump')for(const lane of event.lanes){
          const [a,b,k]=project(lane*2.2,event.at-d);
          rect(a-k,b-k,k*2,k,'#e0573a');
          for(let i=-2;i<3;i++)rect(a+i*.4*k,b-k,.19*k,.45*k,'white');
        }
        if(event.type==='gate')for(let i=0;i<2;i++){
          const [a,b,k]=project(i?1.65:-1.65,Math.min(38,event.at-d));
          const color=i===event.good?'#00896e':'#cc3048';
          for(const side of [-1,1])rect(a+side*k*1.5,b-k*3,k*.13,k*3,color);
          rect(a-1.5*k,b-3*k,k*3,.6*k,color);
        }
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
  function open(read,write,refresh){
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
      const {data,left,reason,total}=read();
      const gear=data.gear||[];
      const next=prices.find(p=>p>total);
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
        <p>${result?.message || 'Run as far as you can. Jump hurdles and steer toward the better choice.'}</p>
        <div class="rush-score">${result?result.score.toLocaleString()+' points · '+result.correct+' in a row':'Every 3 better choices boosts your score multiplier'}</div>
        <div class="stats">${result?`<strong>${result.distance} m<small>Distance</small></strong><strong>★ ${result.reward}<small>Credits</small></strong><strong>${result.correct}<small>Better choices</small></strong>`:
        '<strong>← →<small>Move</small></strong><strong>↑<small>Jump</small></strong><strong>★<small>Collect</small></strong>'}</div>
        <p>${result?result.hops+(result.hops===1?' jump · ':' jumps · '):''}Best run · ${data.best||0} m &nbsp; / &nbsp; ${left} run${left===1?"":"s"} left</p>
        <div class="rush-audio"><button class="sound-switch"></button><button class="sound-test">Test sound</button></div>
        <button class="launch">${left?(result?'Play again':'Start run'):'Back to practice'}</button>
        <p>${reason || 'Swipe left or right to change lanes. Swipe up to jump. Best score · '+Number(data.high||0).toLocaleString()}</p>
        <small>★ ${total} Courage Credits · ${next?(next-total)+' to next unlock':'All unlocked'}</small>
        <progress value="${total}" max="${next||80}"></progress>
        <div class="stats">${items.map((name,i)=>`<button data-item="${i}" ${total<prices[i]?'disabled':''} aria-pressed="${!!gear[i]}">${['🧢','👕','🛹'][i]}<br>${name}<small>${total<prices[i]?'★ '+prices[i]:gear[i]?'✓ On':'Equip'}</small></button>`).join('')}</div>
        </article>`;
      sound.bind(root.querySelector('.sound-switch'),root.querySelector('.sound-test'));
      root.querySelector('.exit').onclick=close;
      root.querySelector('.launch').onclick=left?start:close;
      root.querySelectorAll('[data-item]').forEach(b=>b.onclick=()=>{
        const g=gear.slice(), i=Number(b.dataset.item);
        g[i]=!g[i];write({gear:g});menu(result);
      });
    }
    async function start(){
      if(starting)return;
      starting=true;sound.start();
      try{
        const startButton=root.querySelector('.launch');
        startButton.disabled=true;
        startButton.textContent='Loading course…';
        const course=await Promise.race([
          import('./course.mjs?v=coin-pass').then(m=>m.course).catch(()=>canvasCourse),
          new Promise(resolve=>setTimeout(()=>resolve(canvasCourse),4500))
        ]);
        if(!root.open)return;
        const r=read();
        if(!r.left){sound.pause();return menu();}
        root.innerHTML=`<div class="hud"><b id="meters"></b><b id="stars"></b><button class="audio"></button><button aria-label="Pause">Ⅱ</button></div>
          <div class="prompt"></div><div class="route"><small></small><progress max="400" value="0"></progress></div><div class="combo"></div><output class="flash"></output>`;
        try{world=course(root,r.data.gear||[]);}
        catch{
          root.querySelector('canvas')?.remove();
          world=canvasCourse(root,r.data.gear||[]);
        }
        play(r);
      }catch(error){
        console.error(error);sound.pause();world?.dispose();menu();
        root.querySelector('p').textContent='Could not start the course. Tap Start run to retry.';
      }finally{starting=false;}
    }
    function play(r){
      const {data,pool}=r;
      write({day:r.day,used:r.used+1,count:(data.count||0)+1});
      const meters=root.querySelector('#meters'),stars=root.querySelector('#stars'),prompt=root.querySelector('.prompt');
      let d=0,lane=0,x=0,y=0,jump=0,correct=0,collected=0,last=0,paused=false,step=0;
      let deck=[],score=0;
      root.oncancel=e=>{e.preventDefault();if(!paused)toggle();};
      const combo=root.querySelector('.combo');
      const districts=['Maple Street','Willow Park','School Square','Sunset Stadium'];
      const multiplier=()=>Math.min(5,1+Math.floor(correct/3));
      function award(n){score+=n*multiplier();}
      const gates=new Set(), route=root.querySelector('.route'), flash=root.querySelector('.flash');
      let event,zone=-1,bonus=0,hops=0;
      function cheer(text){
        flash.textContent=text;
        flash.getAnimations().forEach(a=>a.cancel());
        flash.animate([{opacity:1},{opacity:1,offset:.65},{opacity:0}],{duration:1050});
      }
      function next(){
        const cycle=d<190?['coins','gate','coins','jump']:['coins','gate','jump','coins','jump','gate','coins','jump'];
        const type=cycle[step++%cycle.length];
        if(!deck.length)deck=pool.slice();
        const s=deck[Math.floor(Math.random()*deck.length)];
        event={type,at:d+(type==='gate'?speed()*5:type==='coins'?16:speed()*Math.max(1.25,2.35-d/720)),
          lane:type==='jump'?lane:step===1?0:Math.floor(Math.random()*3)-1,passed:0,picked:0,good:Math.random()<.5?0:1,s};
        if(type==='jump'){
          event.lanes=[lane];
          if(d>190 && Math.random()<.65)event.lanes.push(lane===0?(Math.random()<.5?-1:1):0);
          if(d>460 && Math.random()<.35)event.lanes=[-1,0,1];
        }
        if(type==='gate'){
          deck.splice(deck.indexOf(s),1);
          const strong=s.choices.find(c=>c.kind==='strong');
          const risky=s.choices.find(c=>c.kind==='risky') || s.choices.find(c=>c.kind==='mixed');
          const title=s.title;
          event.labels=event.good?[risky.label,strong.label]:[strong.label,risky.label];
          // Keep reading time independent of the increasing road speed.
          const seconds=Math.max(5,Math.min(11,2+event.labels.join(' ').split(/ +/).length*.36));
          event.at=d+speed()*seconds;
          cue(340,580,.18);
          prompt.innerHTML='<span></span><div><b></b><b></b></div>';
          prompt.firstChild.textContent=title;
          prompt.querySelectorAll('b').forEach((el,i)=>{
            el.textContent=(i?'':'← ')+event.labels[i]+(i?' →':'');
            el.className=event.good===i?'helpful':'rough';

          });
        }else prompt.textContent=type==='jump'?(event.lanes.length===3?'Jump the full barrier!':'Jump or switch lanes'):collected>=9?'Credit goal reached · Keep going!':'Collect stars · 3 stars earn 1 credit';
      }
      function speed(){return Math.min(29,11+d*.034);}
      function move(i){
        if(paused)return;
        if(i===2){if(!jump){jump=.86;cue(240,880,.28);}}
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
          box.innerHTML='<h1>Paused</h1><button class="launch">Resume</button><button class="quit">End run</button>';
          root.append(box);box.querySelector('.launch').onclick=toggle;
          box.querySelector('.quit').onclick=()=>finish('Thanks for practicing.');
        }else root.querySelector('article').remove();
      }
      pause.onclick=toggle;
      function key(e){
        const i=['ArrowLeft','ArrowRight','ArrowUp',' '].indexOf(e.key);
        if(i>=0&&!paused){e.preventDefault();if(!e.repeat)move(Math.min(i,2));}
      }
      function hide(){if(document.hidden&&!paused)toggle();}
      document.addEventListener('visibilitychange',hide);
      window.addEventListener('keydown',key);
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
        window.removeEventListener('keydown',key);
        document.removeEventListener('visibilitychange',hide);
        root.onpointercancel=root.onpointermove=root.oncancel=root.onpointerdown=root.onpointerup=null;
        world.dispose();stop=null;
      };
      function reward(){return Math.min(3,Math.floor(collected/3));}
      function finish(message,review){
        stop();
        sound.end();
        const distance=Math.floor(d);
        const recent=[{at:new Date().toISOString(),distance,correct,hops,review,topics:[...gates]},...(data.recent||[])].slice(0,5);
        write({high:Math.max(data.high||0,score),best:Math.max(data.best||0,distance),earned:(data.earned||0)+reward(),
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
        const stage=Math.floor(d/400);
        if(stage!==zone){
          zone=stage;
          world.zone(stage%districts.length);
          route.firstChild.textContent=districts[stage%districts.length]+'   /   Lap '+(1+Math.floor(stage/districts.length));
        }
        route.lastChild.value=d%400;
        const delta=d-event.at;
        if(event.type==='coins'){
          // Test at the instant the runner crosses each coin, even on slow frames.
          while(event.passed<6 && delta>=2*event.passed){
            const i=event.passed++;
            const t=(event.at+2*i-prevD)/(d-prevD);
            const lateral=prevX+(x-prevX)*t-event.lane*2.2;
            const height=prevY+(y-prevY)*t;
            if(Math.abs(lateral)>.56 || height>1.02)continue;
            event.picked|=1<<i;
            collected++;cue(840+i*70,1550,.11);award(10);bonus=.36;
            if(collected%3===0 && collected<=9)cheer('+1 Courage Credit');
          }
          if(event.passed===6)next();
        }else if(delta>=0){
          if(event.type==='jump'){
            if(y>=.8){hops++;cue(470,760);award(25);cheer('Nice hop!');}
            if(event.lanes.some(l=>Math.abs(x-l*2.2)<=1.1) && y<.8)return finish('Tripped on a hurdle? That happens. Take a breath and try again.');
          }else{
            gates.add(event.s.id);
            if(!lane){d=event.at-4;return;}
            if((lane>0?1:0)!==event.good)return finish('Let’s try that topic together. Your next practice is ready.',event.s.id);
            correct++;cue(575,1260,.3);award(100);
            cheer(correct%3===0?correct+' in a row · ×'+multiplier():'✓ Better choice');
          }
          next();
        }
        meters.textContent=Math.floor(d).toLocaleString()+' m';
        combo.textContent=Math.floor(speed())+' m/s · '+score.toLocaleString()+' pts   /   ×'+multiplier()+'   /   '+correct+' in a row';
        stars.textContent='★ '+collected+' · '+reward()+'/3 credits';
        bonus=Math.max(0,bonus-dt);
        world.draw(d,x,y,event,bonus,lane);
      }
      next();frame=requestAnimationFrame(tick);
    }
    menu();
  }
  return {open};
})();
