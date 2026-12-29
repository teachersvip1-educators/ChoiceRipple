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
  const items=['Nova Runner','Sunset Outfit','Glide Board'];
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
      draw(d,x,y,event,bonus,laneIndex,sliding){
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
        if(event.type==='obstacle')for(const lane of RushRules.positions(event,d)){
          const [a,b,k]=project(lane*2.2,event.at-d);
          if(event.object==='gap'){
            const [u,v,t]=project(lane*2.2,event.at-d-1.25);
            const [m,n,q]=project(lane*2.2,event.at-d+1.25);
            ctx.fillStyle='#110e29';ctx.beginPath();
            ctx.moveTo(u-t*1.1,v);ctx.lineTo(m-q*1.1,n);
            ctx.lineTo(m+q*1.1,n);ctx.lineTo(u+t*1.1,v);ctx.fill();
            rect(m-q*1.1,n,2.2*q,.1*q,'#ff5a35');
            for(let j=0;j<8;j++)rect(u-t*1.1+j*.275*t,v,.275*t,.14*t,j%2?'#ffc324':'#161636');
            continue;
          }
          if(event.object==='slide'){
            const lift=RushRules.barLift(event,d);
            for(const side of [-1,1])rect(a+side*k-.05*k,b-3*k,.1*k,3*k,'#161636');
            for(let j=0;j<8;j++)rect(a-k+j*.25*k,b-(2+lift)*k,.25*k,.85*k,j%2?'#ffc324':'#161636');
            rect(a-k,b-(1.18+lift)*k,2*k,.1*k,'#15efff');
            continue;
          }
          if(event.object==='moving'){
            for(const side of [-1,1])dot(a+side*.63*k,b-.25*k,.27*k,'#161636');
            rect(a-.92*k,b-2*k,1.84*k,1.58*k,'#672ba8');
            rect(a-k,b-2.15*k,2*k,.26*k,'#f1246f');
            ctx.fillStyle='white';ctx.textAlign='center';ctx.font='bold '+k+'px system-ui';
            ctx.fillText('↔',a,b-.93*k);
            continue;
          }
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
        if(sliding){
          rect(a-.32*k,feet-.23*k,.64*k,.23*k,'#18264c');
          rect(a-.41*k,feet-.53*k,.82*k,.38*k,gear[1]?'#ffbb38':'#18c6ba');
          dot(a,feet-.6*k,.34*k,'#292444');
          rect(a-.36*k,feet-.97*k,.72*k,.21*k,gear[0]?'#9158eb':'#ff5468');
          return;
        }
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
  function open(read,write,refresh,claim,shopOnly=false){
    if(document.querySelector('.runner')) return;
    const demo=!!read().demo;
    const root=document.createElement('dialog');
    root.className='runner';
    root.setAttribute('aria-label',demo?'Campus Rush Demo':'ChoiceLabs Runner');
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
    const icons=['🧢','👕','🛹'];
    function shop(back,focus){
      const {data,total}=read();
      const owned=items.map((_,i)=>!!data.paid?.['gear'+i]);
      const gear=owned.map((paid,i)=>paid && !!data.gear?.[i]);
      root.oncancel=e=>{e.preventDefault();back();};
      root.innerHTML=`<article class="rush-shop">
        <small>Campus Rush</small><h1>Shop</h1>
        <p>${total} ${demo?'sample ':''}credits available</p>
        <div class="stats">${items.map((name,i)=>`<button data-item="${i}" ${!owned[i] && total<prices[i]?'disabled':''} ${owned[i]?'aria-pressed="'+gear[i]+'"':''}><i aria-hidden="true">${icons[i]}</i>${name}<small>${owned[i]?(gear[i]?'✓ On':'Equip'):'Buy ★ '+prices[i]}</small></button>`).join('')}</div>
        <p>Earn 20 credits per new scenario and up to 3 per run.</p>
        <button class="launch">${shopOnly?'Back to Practice':'Back to '+(back===menu?'Campus Rush':'Results')}</button>
      </article>`;
      const returnButton=root.querySelector('.launch');
      returnButton.onclick=()=>back();
      (root.querySelector(`[data-item="${focus}"]`)||returnButton).focus({preventScroll:true});
      root.querySelectorAll('[data-item]').forEach(b=>b.onclick=()=>{
        const i=Number(b.dataset.item), current=read(), paid={...current.data.paid};
        if(!paid['gear'+i]){
          if(current.total<prices[i])return;
          paid['gear'+i]=prices[i];
        }
        gear[i]=!gear[i];
        write({gear,paid});
        shop(back,i);
      });
    }
    function results(result,data,total){
      const next=items.findIndex((_,i)=>!data.paid?.['gear'+i]);
      const needed=next<0?0:prices[next]-total;
      root.innerHTML=`<article class="rush-results">
        <button class="exit" aria-label="Close runner">×</button>
        <img src="/img/campus-rush.png" alt="">
        <header><small>Campus Rush</small>
          <h1>${result.record?'New <span>best!</span>':'Great <span>run!</span>'}</h1>
        </header>
        <div class="stats">
          <strong><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 23S3 15 3 10a9 9 0 1 1 18 0c0 5-9 13-9 13M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0"/></svg>${result.distance} m<small>Distance</small></strong>
          <strong><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M0 8l12-6 12 6v9h-2v-8l-10 5zM5 13l7 3 7-3v5q-7 6-14 0z"/></svg>${result.reward}<small>Credits Earned</small></strong>
          <strong><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"/><path d="M6 12l4 4 8-8" fill="none" stroke="#171633" stroke-width="3"/></svg>${result.correct}<small>Better Choices</small></strong>
        </div>
        ${next<0?'<p>All gear unlocked!</p>':`<div class="rush-unlock">
          <i aria-hidden="true">${icons[next]}</i>
          <div><small>Next unlock</small><b>${items[next]}</b>
            ${needed>0?needed+' credit'+(needed===1?'':'s')+' to go':'Ready in the Shop!'}
            <progress aria-label="${items[next]} credits" value="${Math.min(total,prices[next])}" max="${prices[next]}"></progress>
          </div>
        </div>`}
        <button class="launch">${demo?"Back to demos":"Back to Practice"} <span aria-hidden="true">→</span></button>
        <button class="visit-shop">Visit Shop</button>
      </article>`;
      root.querySelector('.exit').onclick=root.querySelector('.launch').onclick=close;
      root.querySelector('.visit-shop').onclick=()=>shop(()=>menu(result));
      root.querySelector('.launch').focus({preventScroll:true});
    }
    function menu(result){
      root.oncancel=null;
      const {data,left,reason,total,resume}=read();
      if(result)return results(result,data,total);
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
        <small>${demo?'ChoiceLabs · Playing as Alex':'ChoiceLabs &nbsp; / &nbsp; Endless runner'}</small><h1>Campus Rush${demo?' Demo':''}</h1>
        <p>Jump gaps, slide under bars and dodge crates. Pick a side at each gate. Stay in the middle for more reading time.</p>
        <div class="rush-score">${resume?.state?.crashes?'Shield used. The next crash ends this run.':'One shield saves you from your first crash.'}</div>
        <div class="stats"><strong>← →<small>Move</small></strong><strong>↑<small>Jump</small></strong><strong>↓<small>Slide</small></strong></div>
        <p>${demo?'Alex has completed a sample reflection. Demo credits are for preview only.':`Best run · ${data.best||0} m &nbsp; / &nbsp; ${left} run${left===1?"":"s"} left`}</p>
        <div class="rush-audio"><button class="sound-switch"></button><button class="sound-test">Test sound</button></div>
        <button class="launch">${left?(data.checkpoint?'Resume run':'Start run'):data.review?'Review this scenario':'Back to practice'}</button>
        <p>${reason || 'Swipe or use the arrow keys. Space also jumps. Best score · '+Number(data.high||0).toLocaleString()}</p>
        <button class="visit-shop">Visit Shop</button>
        </article>`;
      sound.bind(root.querySelector('.sound-switch'),root.querySelector('.sound-test'));
      root.querySelector('.exit').onclick=close;
      root.querySelector('.launch').onclick=left?start:close;
      if(left)root.querySelector('.launch').focus({preventScroll:true});
      root.querySelector('.visit-shop').onclick=()=>shop(menu);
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
          import('./course.mjs?v=rush-distance1').then(m=>m.course).catch(()=>canvasCourse),
          new Promise(resolve=>setTimeout(()=>resolve(canvasCourse),4500))
        ]);
        if(!root.open)return;
        const r=read();
        if(!r.left){sound.pause();return menu();}
        root.innerHTML=`<div class="hud"><b id="meters"></b><b id="stars"></b><button class="audio"></button><button aria-label="Pause">Ⅱ</button></div>
          <div class="prompt"></div><div class="route"><small></small><progress max="160" value="0"></progress></div><div class="combo"></div><output class="flash"></output>`;
        const gear=items.map((_,i)=>r.data.paid?.['gear'+i] && r.data.gear?.[i]);
        // Exercise the actual renderer before consuming a reflection.
        const probe={type:'obstacle',object:'hurdle',lanes:[],coins:[]};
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
        const id=r.scenario.id;
        const token=r.resume?r.data.checkpoint.token:crypto.getRandomValues(new Uint32Array(4)).join('-');
        if(!demo && !r.resume)try{sessionStorage.setItem('rush:'+token,'{}');}catch{}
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
      const {data,pool,scenario,level}=r;
      const checkpointKey='rush:'+token;
      if(!r.resume)write({pass:null,checkpoint:{id:scenario.id,token},count:(data.count||0)+1});
      const meters=root.querySelector('#meters'),stars=root.querySelector('#stars'),prompt=root.querySelector('.prompt');
      let d=0,lane=0,x=0,y=0,jump=0,correct=0,collected=0,last=0,paused=false,slide=0;
      let score=0,quotes=[],lastQuote;
      const state=r.resume?.state || RushRules.create(r.level,data.recent);
      const reached=new Set(r.resume?.reached||[]);
      if(!state.deck){
        const previous=data.recent?.find(run=>run.deck?.topic===scenario.topic);
        if(previous)state.deck={...previous.deck,used:previous.deck.used.slice(),recent:previous.deck.recent.slice()};
      }
      root.oncancel=e=>{e.preventDefault();if(!paused)toggle();};
      const combo=root.querySelector('.combo');
      const districts=['School Hall','Rainbow Playground','Maple Street','Stadium Track','Pine Forest','Jungle Trail'];
      const conditions=['Day','Day','Rain','Night'];
      let district=-1;
      const coins=[];
      let trailAt=7;
      const multiplier=()=>Math.min(5,1+Math.floor(correct/3));
      function award(n){score+=n*multiplier();}
      const route=root.querySelector('.route'), flash=root.querySelector('.flash');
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
      function next(saved){
        event=saved || RushRules.challenge(state,d,lane,pool,level);
        if(event.type==='gate'){
          // A lane chosen to dodge an obstacle must never answer a new question.
          lane=0;
          if(saved){
            // Old saves lack a card. Rebuild from the current grade's wording.
            if(!pool.some(s=>s.id===event.card?.id)){
              const original=pool.find(s=>s.id===scenario.id)||pool[0];
              event.card={id:original.id,form:'choose'};
            }
            Object.assign(event,RushRules.gateContent(pool,event.card,level,event.good));
          }
          reached.add(event.card.id);
        }
        // A refresh replays this approach, with the same lanes, shield and burst timer.
        if(!demo)try{sessionStorage.setItem(checkpointKey,JSON.stringify({d,score,correct,collected,hops,lane,state,event,reached:[...reached]}));}catch{}
        event.coins=coins;
        const {type,object}=event;
        prompt.classList.remove('act-now');
        prompt.classList.toggle('gate-question',type==='gate');
        if(type==='gate'){
          if(correct%2===1 && state.burst<=0)inspire();
          cue(340,580,.18);
          const brief=RushRules.quickGate(event,pool.find(s=>s.id===event.card.id),level);
          // The road signs and the prompt must use the same answers.
          event.labels=brief.labels;
          prompt.innerHTML='<button class="story" aria-label="Pause and read full story">Story</button><span></span><em></em><strong></strong><div><b></b><b></b></div>';
          prompt.querySelector('.story').onclick=toggle;
          prompt.querySelector('span').textContent=brief.title;
          prompt.querySelector('em').textContent=brief.idea;
          prompt.querySelector('strong').textContent=brief.question;
          prompt.querySelectorAll('b').forEach((el,i)=>{
            el.textContent=(i?'':'← ')+event.labels[i]+(i?' →':'');
            el.className=event.good===i?'helpful':'rough';
          });
        }else{
          const safe=[-1,0,1].filter(l=>!event.lanes.includes(l)).map(l=>['left','middle','right'][l+1]);
          const action=object==='slide'?'↓ Slide under the bar':object==='gap'?'↑ Jump the gap':'↑ Jump';
          if(object==='crates'||object==='moving'){
            prompt.textContent=(object==='moving'?'Moving carts! ':'Tall crates! ')+'Move '+safe.join(' or ');
          }else prompt.textContent=action+(safe.length?' or switch lanes':'!');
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
        return RushRules.pace(state,d).speed;
      }
      function move(i){
        if(paused)return;
        if(i===2){if(!jump){slide=0;jump=.86;sound.jump();}}
        else if(i===3){jump=0;slide=.78;cue(360,105,.14);}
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
          if(event.type==='gate'){
            const story=document.createElement('p');
            story.textContent=[event.situation,event.idea,event.question].filter(Boolean).join(' ');
            box.querySelector('h1').after(story);
          }
          if(!fallback)box.querySelector('.basic').onclick=()=>{basic();toggle();};
          root.append(box);box.querySelector('.launch').onclick=toggle;
          box.querySelector('.quit').onclick=()=>finish();
        }else root.querySelector('article').remove();
      }
      pause.onclick=toggle;
      function key(e){
        if(paused || e.altKey || e.metaKey || e.ctrlKey)return;
        const action={ArrowLeft:0,KeyA:0,ArrowRight:1,KeyD:1,ArrowUp:2,KeyW:2,ArrowDown:3,KeyS:3,s:3,S:3,Space:2,' ':2,w:2,W:2}[e.code || e.key];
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
        else move(dy>0?2:3);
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
      function finish(review){
        stop();
        sound.end();
        const distance=Math.floor(d);
        const recent=[{at:new Date().toISOString(),distance,correct,hops,clears:state.clears,crashes:state.crashes,review,topics:[...reached],deck:state.deck},...(data.recent||[])].slice(0,5);
        if(!demo)try{sessionStorage.removeItem(checkpointKey);}catch{}
        write({checkpoint:null,high:Math.max(data.high||0,score),best:Math.max(data.best||0,distance),earned:(data.earned||0)+reward(),
          correct:(data.correct||0)+correct,review,recent});
        menu({distance,correct,reward:reward(),record:distance>(data.best||0)});
      }
      function tick(now){
        frame=requestAnimationFrame(tick);
        if(paused)return;
        const dt=last?Math.min(.06,(now-last)/1000):0;
        const prevD=d,prevX=x,prevY=y,prevSlide=slide;
        last=now;
        if(!(event.waiting && lane===0))d=RushRules.advance(state,d,dt);
        x+=(lane*2.2-x)*Math.min(1,dt*14);
        slide=Math.max(0,slide-dt);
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
          // Each new stretch rolls its own scene, without repeating the last one.
          const choices=districts.map((_,i)=>i).filter(i=>i!==district);
          district=choices[Math.floor(Math.random()*choices.length)];
          const weather=district===0?'Day':conditions[Math.floor(Math.random()*conditions.length)];
          environment=[district,weather];
          try{world.zone(...environment);}catch{basic();}
          route.firstChild.textContent=districts[district]+' · '+weather;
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
          let rescued=false;
          if(event.type==='obstacle'){
            // Sample the crossing, even on a slower phone that advances several metres per frame.
            const t=(event.at-prevD)/(d-prevD);
            const height=prevY+(y-prevY)*t;
            const outcome=RushRules.resolve(state,event,prevX+(x-prevX)*t,height,prevSlide>dt*t);
            if(outcome==='end')return finish();
            rescued=outcome==='shield';
            if(!rescued){
              if(height>=.8)hops++;
              cue(470,760);award(25);
            }
          }else{
            if(!lane){d=event.at-4;return;}
            if((lane>0?1:0)!==event.good)return finish(event.card.id);
            correct++;cue(575,1260,.3);award(100);
          }
          next();
          if(rescued){cue(650,120,.4);cheer('Shield used! Next crash ends the run',1750);}
        }
        // Mark the input window only if the runner still needs to jump or slide.
        if(event.type==='obstacle' && event.object!=='moving' && event.object!=='crates'){
          const slideBar=event.object==='slide';
          const remaining=(event.at-d)/speed();
          const act=remaining<.68 && event.lanes.includes(lane) && !(slideBar?slide:jump);
          prompt.classList.toggle('act-now',act);
          if(remaining<.68)prompt.textContent=act?(slideBar?'↓ Slide now!':'↑ Jump now!')
            :event.lanes.includes(lane)?(slideBar?'↓ Slide':'↑ Jump'):'Stay in this lane';
        }
        meters.textContent=Math.floor(d).toLocaleString()+' m';
        const boost=state.burst>0?'⚡ '+Math.ceil(state.burst)+'s · ':'';
        combo.classList.toggle('boost',state.burst>0);
        combo.textContent=(state.crashes?'No shield':'🛡 Shield')+' · '+boost+Math.floor(speed())+' m/s · '+score.toLocaleString()+' pts ×'+multiplier();
        stars.textContent='★ '+collected+' · '+reward()+'/3 credits';
        bonus=Math.max(0,bonus-dt);
        try{
          if(lost)basic();
          world.draw(d,x,y,event,bonus,lane,slide>0);
        }catch{
          if(!fallback){basic();return;}
          toggle();
        }
      }
      if(r.resume){
        const c=r.resume;
        d=c.d||0;score=c.score||0;correct=c.correct||0;collected=c.collected||0;hops=c.hops||0;
        lane=c.lane||0;x=lane*2.2;
      }
      next(r.resume?.event);frame=requestAnimationFrame(tick);
    }
    if(shopOnly)return shop(close);
    menu();
  }
  return {open};
})();
