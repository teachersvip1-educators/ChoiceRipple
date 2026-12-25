window.CRRunner = (() => {
  // Unlock audio inside the start gesture, before loading the 3D module on iOS.
  function effects(){
    let ctx,enabled=true;
    const key='choiceLab.gameSound';
    try{enabled=localStorage.getItem(key)!=='off';}catch{}
    function cue(from,to,duration=.12,volume=.045){
      if(!enabled)return;
      try{
        ctx ||= new (window.AudioContext||window.webkitAudioContext)();
        if(ctx.state!=='running')ctx.resume().catch(()=>{});
        const t=ctx.currentTime, tone=ctx.createOscillator(), gain=ctx.createGain();
        tone.type='triangle';
        tone.frequency.setValueAtTime(from,t);
        tone.frequency.exponentialRampToValueAtTime(to,t+duration);
        gain.gain.setValueAtTime(0,t);
        gain.gain.linearRampToValueAtTime(volume,t+.008);
        gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
        tone.connect(gain).connect(ctx.destination);
        tone.start(t);tone.stop(t+duration);
      }catch{} // Continue silently on devices without Web Audio.
    }
    function bind(button){
      function label(){
        button.textContent=enabled?'🔊':'🔇';
        button.setAttribute('aria-label',enabled?'Mute sound':'Enable sound');
      }
      label();
      button.onclick=()=>{
        enabled=!enabled;
        try{localStorage.setItem(key,enabled?'on':'off');}catch{}
        label();cue(460,830);
      };
    }
    return {cue,bind,close:()=>ctx?.close()};
  }
  const items=['Nova runner','Sunset outfit','Glide board'];
  const prices=[20,45,80];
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
      const control=e.target.closest('button,.prompt b');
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
        <p>${result?.message || 'Run as far as you can. Jump hurdles and tap or steer toward the better choice.'}</p>
        <div class="rush-score">${result?result.score.toLocaleString()+' points · '+result.correct+' in a row':'Every 3 better choices boosts your score multiplier'}</div>
        <div class="stats">${result?`<strong>${result.distance} m<small>Distance</small></strong><strong>★ ${result.reward}<small>Credits</small></strong><strong>${result.correct}<small>Better choices</small></strong>`:
        '<strong>← →<small>Move</small></strong><strong>↑<small>Jump</small></strong><strong>★<small>Collect</small></strong>'}</div>
        <p>${result?result.hops+(result.hops===1?' jump · ':' jumps · '):''}Best run · ${data.best||0} m &nbsp; / &nbsp; ${left} run${left===1?"":"s"} left</p>
        <button class="launch">${left?(result?'Play again':'Start run'):'Back to practice'}</button>
        <p>${reason || 'Swipe up or tap the middle to jump. Swipe sideways or tap either side to move. Best score · '+Number(data.high||0).toLocaleString()}</p>
        <small>★ ${total} Courage Credits · ${next?(next-total)+' to next unlock':'All unlocked'}</small>
        <progress value="${total}" max="${next||80}"></progress>
        <div class="stats">${items.map((name,i)=>`<button data-item="${i}" ${total<prices[i]?'disabled':''} aria-pressed="${!!gear[i]}">${['🧢','👕','🛹'][i]}<br>${name}<small>${total<prices[i]?'★ '+prices[i]:gear[i]?'✓ On':'Equip'}</small></button>`).join('')}</div>
        </article>`;
      root.querySelector('.exit').onclick=close;
      root.querySelector('.launch').onclick=left?start:close;
      root.querySelectorAll('[data-item]').forEach(b=>b.onclick=()=>{
        const g=gear.slice(), i=Number(b.dataset.item);
        g[i]=!g[i];write({gear:g});menu(result);
      });
    }
    async function start(){
      if(starting)return;
      starting=true;cue(270,720,.25);
      try{
        const {course}=await import('./course.mjs');
        if(!root.open)return;
        const r=read();
        if(!r.left)return menu();
        root.innerHTML=`<div class="hud"><b id="meters"></b><b id="stars"></b><button class="audio"></button><button aria-label="Pause">Ⅱ</button></div>
          <div class="prompt"></div><div class="route"><small></small><progress max="400" value="0"></progress></div><div class="combo"></div><output class="flash"></output><div class="pad"><button aria-label="Left">‹</button><button aria-label="Right">›</button><button aria-label="Jump">↑<small>Jump</small></button></div>`;
        world=course(root,r.data.gear||[]);
        play(r);
      }catch(error){
        console.error(error);world?.dispose();menu();
        root.querySelector('p').textContent='Could not start 3D. Check WebGL and reload the app.';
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
          lane:type==='jump'?lane:step===1?0:Math.floor(Math.random()*3)-1,taken:0,good:Math.random()<.5?0:1,s};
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
            el.onclick=()=>{if(!paused){lane=i?1:-1;cue(190,90,.09);}};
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
      root.querySelectorAll('.pad button').forEach((b,i)=>b.onclick=()=>move(i));
      // One gesture can cross both lanes. Handle the first movement before release.
      let touch, suppressClick=false;
      function gesture(e){
        if(!touch || e.pointerId!==touch.id || paused)return;
        const dx=e.clientX-touch.x,dy=touch.y-e.clientY;
        if(dy>18 && dy>Math.abs(dx)){
          move(2);touch.used=true;touch.y=e.clientY;touch.x=e.clientX;
        }else if(Math.abs(dx)>(touch.used?54:18) && Math.abs(dx)>Math.abs(dy)){
          move(dx>0?1:0);touch.used=true;touch.x=e.clientX;touch.y=e.clientY;
        }else if(dy< -18)touch.used=true;
      }
      root.onpointerdown=e=>{
        suppressClick=false;
        if(paused || !e.isPrimary || e.button!==0 || e.target.closest('.hud,article'))return;
        touch={id:e.pointerId,x:e.clientX,y:e.clientY,used:false};
        e.target.setPointerCapture?.(e.pointerId);
      };
      root.onpointermove=gesture;
      root.onpointercancel=()=>{touch=null;};
      root.onpointerup=e=>{
        if(!touch || e.pointerId!==touch.id)return;
        gesture(e);
        suppressClick=touch.used;
        if(!touch.used && !e.target.closest('button,.prompt b')){
          const rect=root.getBoundingClientRect(), u=(e.clientX-rect.left)/rect.width;
          move(u<.35?0:u>.65?1:2);
        }
        touch=null;
      };
      function blockSwipeClick(e){
        if(suppressClick && e.detail){e.stopPropagation();e.preventDefault();}
        suppressClick=false;
      }
      root.addEventListener('click',blockSwipeClick,true);
      stop=()=>{
        cancelAnimationFrame(frame);
        window.removeEventListener('keydown',key);
        document.removeEventListener('visibilitychange',hide);
        root.removeEventListener('click',blockSwipeClick,true);
        root.onpointercancel=root.onpointermove=root.oncancel=root.onpointerdown=root.onpointerup=null;
        world.dispose();stop=null;
      };
      function reward(){return Math.min(3,Math.floor(collected/3));}
      function finish(message,review){
        stop();
        cue(350,105,.45);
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
        last=now;d+=speed()*dt;
        x+=(lane*2.2-x)*Math.min(1,dt*14);
        jump=Math.max(0,jump-dt);
        y=9*jump*(.86-jump);
        if(event.type==='gate' && lane===0 && d>event.at-4){
          d=event.at-4;
          if(!event.waiting){event.waiting=true;cheer('Choose left or right');}
        }
        const stage=Math.floor(d/400);
        if(stage!==zone){
          zone=stage;
          world.zone(stage%districts.length);
          route.firstChild.textContent=districts[stage%districts.length]+'   /   Lap '+(1+Math.floor(stage/districts.length));
        }
        route.lastChild.value=d%400;
        const delta=d-event.at;
        if(event.type==='coins'){
          while(event.taken<6 && delta>=2*event.taken){
            if(Math.abs(x-event.lane*2.2)<1.05 && y<1.25){collected++;cue(840+event.taken*70,1550,.11);award(10);bonus=.36;if(collected%3===0 && collected<=9)cheer('+1 Courage Credit');}
            event.taken++;
          }
          if(event.taken===6)next();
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
