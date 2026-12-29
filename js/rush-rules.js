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
  function topicPool(library,source,level,hasLevel){
    return library.filter(s=>s.topic===source.topic &&
      (hasLevel(s.id,level) || level==='high' || level==='adult') &&
      s.text && s.ask && ['strong','risky'].every(k=>s.choices.some(c=>c.kind===k && c.label)));
  }

  // Each row pairs a question with the judgments for a helpful and a risky action.
  const judgments={
    early:[
      ['Would this help?', 'Yes', 'No'],
      ['Is this a good plan?', 'Keep it', 'Try a new plan'],
      ['What would you tell a friend?', 'Try it', 'Pick another way'],
      ['What might happen?', 'Things get better', 'Things get worse']
    ],
    upper:[
      ['How could this turn out?', 'It could help', 'It could make things worse'],
      ['Would you tell a friend to try this?', 'Yes, try it', 'No, try another way'],
      ['Is this a good next step?', 'Go ahead', 'Stop and rethink'],
      ['What would you do with this plan?', 'Keep it', 'Change it']
    ],
    middle:[
      ['How might this affect the situation?', 'It could help', 'It could make things harder'],
      ['Would you recommend this to a friend?', 'Yes, try it', 'No, find another way'],
      ['Is this a good next step?', 'Go ahead', 'Pause and rethink'],
      ['What feedback would you give?', 'That could work', 'That could backfire']
    ],
    high:[
      ['What impact would this response likely have?', 'It would help', 'It could make things worse'],
      ['Would you recommend this approach to a peer?', 'Recommend it', 'Suggest an alternative'],
      ['How would you assess this decision?', 'Constructive', 'Likely to backfire'],
      ['Would you follow through with this plan?', 'Proceed', 'Reconsider']
    ],
    adult:[
      ['How would you assess this response?', 'Constructive', 'Likely to make things worse'],
      ['What advice would you give someone considering this?', 'Follow through', 'Consider another approach'],
      ['Is this an effective way forward?', 'Yes, proceed', 'No, reconsider'],
      ['What outcome would you anticipate?', 'A step toward resolution', 'Further difficulties']
    ]
  };

  // Deal every situation once before starting another round. Keep recent cards
  // out of the first part of the next round, even across two short runs.
  function drawGate(state,pool){
    const topic=pool[0].topic;
    if(!state.deck || state.deck.topic!==topic)state.deck={topic,used:[],recent:[]};
    const {used,recent}=state.deck;
    const count=s=>used.filter(card=>card.id===s.id).length;
    let round=Math.min(...pool.map(count));
    if(round>=3){used.length=0;round=0;}
    const candidates=pool.filter(s=>count(s)===round);
    const fresh=candidates.filter(s=>!recent.includes(s.id));
    const cards=(fresh.length?fresh:candidates).flatMap(({id})=>
      ['choose','strong','risky'].filter(form=>!used.some(c=>c.id===id && c.form===form))
        .map(form=>({id,form})));
    // Mix full choices with judging a proposed response, in either direction.
    const last=used.at(-1);
    const alternate=cards.filter(c=>last?.form==='choose' ? c.form!=='choose' : c.form==='choose');
    const card=pick(last && alternate.length?alternate:cards);
    if(card.form!=='choose'){
      const recentQuestions=used.filter(c=>c.variant!=null).slice(-2);
      card.variant=pick(judgments.middle.map((_,i)=>i).filter(i=>!recentQuestions.some(c=>c.variant===i)));
    }
    used.push(card);
    recent.unshift(card.id);
    recent.length=Math.min(recent.length,Math.floor(pool.length/2));
    return card;
  }

  // Each return to a situation poses a different task, using only the
  // student's version of the story and the responses written for it.
  function gateContent(pool,card,level,good){
    const s=pool.find(s=>s.id===card.id);
    const response=kind=>s.choices.find(c=>c.kind===kind).label;
    let question=s.ask,labels=[response('strong'),response('risky')],idea='';
    if(card.form!=='choose'){
      idea=response(card.form);
      const [ask,yes,no]=(judgments[level]||judgments.middle)[card.variant??0];
      question=ask;
      labels=card.form==='strong'?[yes,no]:[no,yes];
    }
    if(good===1)labels.reverse();
    return {situation:s.text,question,idea,labels};
  }

  // Short action cues for the conflict course. Full practice wording stays
  // available from the story button, including on a resumed gate.
  const quickConflict={
    heated:['Dev bumps you and laughs.', 'Breathe and walk away', 'Yell back at Dev'],
    blamed:['Kenji blames you for losing.', 'Talk after cooling down', 'Blame him back'],
    takeover:['Zoe takes over the project.', 'Share the work', 'Argue about who’s boss'],
    missingpart:['Andre hasn’t finished his part.', 'Ask what’s wrong', 'Blame him for failing'],
    'conflict-afterschool':['Marcus wants to fight after school.', 'Tell a teacher now', 'Meet him to fight'],
    'conflict-backup':['Theo wants you to join a fight.', 'Get help with Theo', 'Join the fight']
  };
  function quickGate(event,scenario,level){
    const brief=quickConflict[scenario.id];
    if(!brief)return {title:scenario.title,question:event.question,idea:event.idea,labels:event.labels};
    const [title,help,risk]=brief;
    if(event.card.form==='choose'){
      return {title,question:level==='early'?'What do you do?':'What’s your move?',idea:'',
        labels:event.good?[risk,help]:[help,risk]};
    }
    return {title,question:event.question,idea:event.card.form==='strong'?help:risk,labels:event.labels};
  }

  function challenge(state,d,lane,pool,level){
    if(d>=state.burstAt && state.burst<=0){
      state.burst=10;
      state.burstAt=d+range(620,1040);
    }
    const {base,speed,seconds,progress}=pace(state,d);
    if(d>=state.gateAt){
      const card=drawGate(state,pool);
      const good=pick([0,1]);
      const content=gateContent(pool,card,level,good);
      const words=content.labels.join(' ').trim().split(/\s+/).length;
      const reading=Math.max(2.75,Math.min(5.2,2.2+words*.095))+.6*(1-progress);
      // The center lane waits for an answer even when the approach is short.
      const at=d+Math.min(speed*reading,128-50*progress);
      // Vary the stretch of obstacles before each decision, independently of districts.
      state.gateAt=at+range(96,165)*(1-.82*progress);
      // Even at top speed, occasionally chain a second or third obstacle.
      if(Math.random()<progress*.32)state.gateAt+=base*range(1.2,2.4);
      return {type:'gate',at,good,card,...content};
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
  return {create,pace,advance,topicPool,gateContent,quickGate,challenge,barLift,positions,resolve};
})();
if(typeof module!=='undefined')module.exports=RushRules;
