/* Distance drives the course. All times are seconds of active play. */
const RushRules = (() => {
  const profiles={
    early:  {start:9,  spacing:2.95},
    upper:  {start:11, spacing:2.25},
    middle: {start:13, spacing:1.72},
    high:   {start:15, spacing:1.36},
    adult:  {start:15, spacing:1.36}
  };
  const pick=values=>values[Math.floor(Math.random()*values.length)];
  const range=(min,max)=>min+Math.random()*(max-min);
  const lanes=[-1,0,1];
  function create(level,recent=[]){
    // A short history softens the next start after several early crashes.
    const attempts=recent.slice(0,3);
    const clears=attempts.reduce((n,r)=>n+(r.clears||0),0);
    const crashes=attempts.reduce((n,r)=>n+(r.crashes||0),0);
    return {
      profile:profiles[level]||profiles.middle, clears:0, crashes:0,
      accuracy:(4+clears)/(5+clears+crashes), lastObject:null,
      burst:0, burstAt:range(100,260), gateAt:range(-25,80)
    };
  }
  function pace(state,d){
    const {profile,accuracy,burst}=state;
    const progress=d/(d+850);
    const skill=accuracy-.8;
    const speed=(profile.start+19*d/(d+690)+9*d/(d+8000))*(1+skill*.18);
    // Tighter physical gaps for older grades at the start, bounded reaction time at speed.
    const seconds=Math.max(1.02,profile.spacing*(1-.38*progress)-skill*.72);
    return {base:speed,speed:speed*(burst>0?1.22:1),seconds,progress};
  }
  function advance(state,d,dt){
    const {base,speed}=pace(state,d);
    const boosted=Math.min(dt,state.burst);
    state.burst-=boosted;
    return d+speed*boosted+base*(dt-boosted);
  }
  function challenge(state,d,lane,scenario){
    if(d>=state.burstAt && state.burst<=0){
      state.burst=10;
      state.burstAt=d+range(620,1040);
    }
    const {base,speed,seconds,progress}=pace(state,d);
    if(d>=state.gateAt){
      const strong=scenario.choices.find(c=>c.kind==='strong') || scenario.choices[0];
      const alternatives=scenario.choices.filter(c=>c.kind==='risky');
      const other=pick(alternatives.length?alternatives:scenario.choices.filter(c=>c!==strong));
      const good=pick([0,1]);
      const labels=good?[other.label,strong.label]:[strong.label,other.label];
      const words=labels.join(' ').trim().split(/\s+/).length;
      const reading=Math.max(2.75,Math.min(5.2,2.2+words*.095))+.6*(1-progress);
      // The center lane waits for an answer even when the approach is short.
      const at=d+Math.min(speed*reading,128-50*progress);
      // Vary the stretch of obstacles before each decision, independently of districts.
      state.gateAt=at+range(96,165)*(1-.82*progress);
      // Even at top speed, occasionally chain a second or third obstacle.
      if(Math.random()<progress*.32)state.gateAt+=base*range(1.2,2.4);
      return {type:'gate',at,good,labels};
    }
    const options=['hurdle','drums','cones','crates','gap','slide','moving'];
    if(Math.random()<progress*.75)options.splice(0,3);
    const object=pick(options.filter(o=>o!==state.lastObject));
    state.lastObject=object;
    const dodge=object==='crates'||object==='moving';
    const width=Math.random();
    const blocked=[lane];
    if(!dodge && width<.2+progress*.35)blocked.push(...lanes.filter(l=>l!==lane));
    else if(width<.55+progress*.32)blocked.push(pick(lanes.filter(l=>l!==lane)));
    const extra=dodge ? .32 : object==='slide' ? .15 : 0;
    const at=d+Math.max(speed*(1+extra),base*(seconds+extra+range(0,.42)));
    const event={type:'obstacle',object,at,lanes:blocked};
    if(object==='slide')event.start=d;
    if(object==='moving'){
      // Slide across the track and lock into the indicated lanes before impact.
      if(blocked.length===2){
        // Two carts travel as a pair rather than crossing through one another.
        if(!blocked.includes(0))blocked[1]=0;
        const shift=blocked.includes(-1)?1:-1;
        event.from=blocked.map(l=>l+shift);
      }else event.from=[lane===0?pick([-1,1]):-lane];
      event.start=d;
    }
    return event;
  }
  function barLift(event,d){
    // Lower the striped beam down its posts during the first half of the approach.
    return Math.max(0,1-2*(d-event.start)/(event.at-event.start));
  }
  function positions(event,d){
    if(!event.from)return event.lanes;
    const t=Math.min(1,Math.max(0,(d-event.start)/(event.at-event.start)/.68));
    const eased=t*t*(3-2*t);
    return event.lanes.map((l,i)=>event.from[i]+(l-event.from[i])*eased);
  }
  function resolve(state,event,x,y,sliding){
    const blocked=event.lanes.some(l=>Math.abs(x-l*2.2)<=1.1);
    const dodge=event.object==='crates'||event.object==='moving';
    const crash=blocked && (dodge || (event.object==='slide'?!sliding:y<.8));
    state.accuracy=state.accuracy*.84+(crash?0:.16);
    if(!crash){state.clears++;return 'clear';}
    return ++state.crashes===1?'shield':'end';
  }
  return {create,pace,advance,challenge,barLift,positions,resolve};
})();
if(typeof module!=='undefined')module.exports=RushRules;
