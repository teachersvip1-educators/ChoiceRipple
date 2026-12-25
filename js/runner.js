window.CRRunner = (() => {
  // Short, grade-neutral prompts keep both directions readable at speed.
  const prompts = {
    bullying:['Someone is being teased','Speak up','Join in'],
    conflict:['You’re feeling heated','Take a breath','Shove back'],
    friendship:['Friends dare you to be mean','Say no','Go along'],
    digital:['The group chat gets mean','Get help','Pile on'],
    honesty:['You found a phone','Turn it in','Keep it'],
    emotions:['You feel ready to yell','Pause','Lash out'],
    communication:['Someone disagrees','Listen first','Talk over them'],
    safety:['You feel unsafe','Tell an adult','Stay silent'],
    family:['A sibling needs help','Help out','Make fun'],
    responsibility:['You spilled your drink','Clean it up','Leave it'],
    schoolwork:['A test feels hard','Try my best','Copy answers'],
    teamwork:['A teammate is left out','Invite them','Ignore them'],
    sports:['Your team lost','Shake hands','Blame others'],
    kindness:['A friend dropped their books','Help out','Laugh at them'],
    belonging:['A new kid sits alone','Say hello','Exclude them'],
    mistakes:['You broke a pencil','Make it right','Blame a friend'],
    worry:['You’re nervous about a test','Ask for help','Skip class'],
    change:['Your class has a new routine','Give it a try','Disrupt class'],
    confidence:['You missed a question','Try again','Call myself dumb'],
    grit:['A puzzle is tough','Try a new way','Rip it up'],
    boundaries:['A friend says stop','Step back','Keep going'],
    money:['You borrowed lunch money','Pay it back','Deny it'],
    health:['You feel ill at school','Tell the nurse','Hide it'],
    screens:['It’s time to log off','Save and stop','Sneak a game'],
    fairness:['Everyone wants a turn','Take turns','Cut in line'],
    gratitude:['A friend shares supplies','Thank them','Demand more'],
    speakup:['Someone needs help','Get an adult','Look away'],
    community:['There’s litter by the bin','Bin it','Kick it away'],
    loss:['A friend misses a pet','Listen','Mock them'],
    rumors:['Someone shares gossip','Stop it here','Spread it'],
    adults:['A teacher gives feedback','Hear them out','Insult them'],
    time:['Your project is due soon','Make a plan','Put it off'],
    sharing:['There’s one marker left','Share it','Grab it'],
    risky:['Friends dare you to do a stunt','Walk away','Take the risk']
  };
  const items=['Nova runner','Sunset outfit','Glide board'];
  const prices=[20,45,80];
  function open(read,write,refresh){
    if(document.querySelector('.runner')) return;
    const root=document.createElement('dialog');
    root.className='runner';
    root.setAttribute('aria-label','ChoiceLabs Runner');
    document.body.append(root);
    root.showModal();
    let frame,world,stop,starting=false;
    const close=()=>{root.close();};
    root.onclose=()=>{
      stop?.(); root.remove(); window.removeEventListener('hashchange',close); refresh();
    };
    window.addEventListener('hashchange',close);
    function menu(result){
      const {data,left,reason,total}=read();
      const gear=data.gear||[];
      const next=prices.find(p=>p>total);
      root.innerHTML=`<article><button class="exit" aria-label="Close runner">×</button>
        <b>Choice<span>Labs</span></b><h1>${result?(result.distance===1200?'Finish line!':result.record?'New best!':'Good practice.'):'School Run'}</h1>
        <p>${result?.message || 'Run 1,200 m across campus. Jump hurdles and tap or steer toward the better choice.'}</p>
        <div class="stats">${result?`<strong>${result.distance} m<small>Distance</small></strong><strong>★ ${result.reward}<small>Credits</small></strong><strong>${result.correct}<small>Better choices</small></strong>`:
        '<strong>← →<small>Move</small></strong><strong>↑<small>Jump</small></strong><strong>★<small>Collect</small></strong>'}</div>
        <p>${result?result.hops+(result.hops===1?' jump · ':' jumps · '):''}Best run · ${data.best||0} m &nbsp; / &nbsp; ${left} run${left===1?"":"s"} left</p>
        <button class="launch">${left?(result?'Play again':'Start run'):'Back to practice'}</button>
        <p>${reason || 'Swipe or use the buttons or arrow keys.'}</p>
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
      starting=true;
      try{
        const {course}=await import('./course.mjs');
        if(!root.open)return;
        const r=read();
        if(!r.left)return menu();
        root.innerHTML=`<div class="hud"><b id="meters"></b><b id="stars"></b><button aria-label="Pause">Ⅱ</button></div>
          <div class="prompt"></div><div class="route"><small></small><progress max="1200" value="0"></progress></div><output class="flash"></output><div class="pad"><button aria-label="Left">‹</button><button aria-label="Right">›</button><button aria-label="Jump">↑<small>Jump</small></button></div>`;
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
      let index=Math.floor(Math.random()*pool.length);
      const gates=[], seen={}, route=root.querySelector('.route'), flash=root.querySelector('.flash');
      let event,zone=-1,bonus=0,hops=0;
      function cheer(text){
        flash.textContent=text;
        flash.getAnimations().forEach(a=>a.cancel());
        flash.animate([{opacity:1},{opacity:1,offset:.65},{opacity:0}],{duration:1050});
      }
      function next(){
        const type=['coins','gate','coins','jump'][step++%4];
        const s=pool[index%pool.length];
        event={type,at:d+(type==='gate'?speed()*5:type==='coins'?16:speed()*2.6),
          lane:type==='jump'?lane:step===1?0:Math.floor(Math.random()*3)-1,taken:0,good:Math.random()<.5?0:1,s};
        if(type==='gate'){
          index++;
          const strong=s.choices.find(c=>c.kind==='strong'), risky=s.choices.find(c=>c.kind==='risky');
          const replay=seen[s.topic] && strong && risky;
          seen[s.topic]=!seen[s.topic];
          const [title,a,b]=replay?[s.title,strong.label,risky.label]:prompts[s.topic] || ['A classmate needs support','Offer help','Mock them'];
          event.labels=event.good?[b,a]:[a,b];
          if(replay)event.at=d+speed()*10;
          prompt.innerHTML='<span></span><div><b></b><b></b></div>';
          prompt.firstChild.textContent=title;
          prompt.querySelectorAll('b').forEach((el,i)=>{
            el.textContent=(i?'':'← ')+event.labels[i]+(i?' →':'');
            el.onclick=()=>{if(!paused)lane=i?1:-1;};
          });
        }else prompt.textContent=type==='jump'?'Jump or switch lanes':collected>=9?'Credit goal reached · Keep going!':'Collect stars · 3 stars earn 1 credit';
      }
      function speed(){return Math.min(19,9+d*.017);}
      function move(i){
        if(paused)return;
        if(i===2){if(!jump)jump=.86;}
        else lane=Math.max(-1,Math.min(1,lane+(i?1:-1)));
      }
      const pause=root.querySelector('.hud button');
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
      let origin;
      root.onpointerdown=e=>{origin=e.target.tagName==='CANVAS'?e:null;};
      root.onpointerup=e=>{
        if(!origin)return;
        const dx=e.clientX-origin.clientX,dy=origin.clientY-e.clientY;
        if(Math.max(Math.abs(dx),dy)>22)move(dy>Math.abs(dx)?2:dx>0?1:0);
        origin=null;
      };
      stop=()=>{
        cancelAnimationFrame(frame);
        window.removeEventListener('keydown',key);
        document.removeEventListener('visibilitychange',hide);
        root.onpointerdown=root.onpointerup=null;
        world.dispose();stop=null;
      };
      function reward(){return Math.min(3,Math.floor(collected/3));}
      function finish(message,review){
        stop();
        const distance=Math.min(1200,Math.floor(d));
        const recent=[{at:new Date().toISOString(),distance,correct,hops,review,topics:[...new Set(gates)]},...(data.recent||[])].slice(0,5);
        write({best:Math.max(data.best||0,distance),earned:(data.earned||0)+reward(),
          correct:(data.correct||0)+correct,review,recent});
        menu({distance,correct,reward:reward(),message,hops,record:distance>(data.best||0)});
      }
      function tick(now){
        frame=requestAnimationFrame(tick);
        if(paused)return;
        const dt=last?Math.min(.06,(now-last)/1000):0;
        last=now;d+=speed()*dt;
        x+=(lane*2.2-x)*Math.min(1,dt*14);
        jump=Math.max(0,jump-dt);
        y=9*jump*(.86-jump);
        if(d>=1200)return finish('You made it across campus. Which choice helped you most?');
        const stage=Math.floor(d/400);
        if(stage!==zone){
          zone=stage;
          world.zone(zone);
          route.firstChild.textContent=['01   Maple Street','02   Campus Park','03   Sunset Track'][zone];
        }
        route.lastChild.value=d;
        const delta=d-event.at;
        if(event.type==='coins'){
          while(event.taken<6 && delta>=2*event.taken){
            if(Math.abs(x-event.lane*2.2)<1.05 && y<1.25){collected++;bonus=.36;if(collected%3===0 && collected<=9)cheer('+1 Courage Credit');}
            event.taken++;
          }
          if(event.taken===6)next();
        }else if(delta>=0){
          if(event.type==='jump'){
            if(y>=.8){hops++;cheer('Nice hop!');}
            if(Math.abs(x-event.lane*2.2)<1.1 && y<.8)return finish('Tripped on a hurdle? That happens. Take a breath and try again.');
          }else{
            gates.push(event.s.id);
            if(Math.abs(x)<.55)return finish('Pick a side next time. Left or right will take you through a gate.');
            if((x>0?1:0)!==event.good)return finish('Let’s try that topic together. Your next practice is ready.',event.s.id);
            correct++;cheer('✓ Better choice');
          }
          next();
        }
        meters.textContent=Math.floor(d)+' m';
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
