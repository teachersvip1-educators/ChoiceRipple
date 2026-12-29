'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const rules=require('../js/rush-rules');
const scenario=[{id:'sample',topic:'kindness',text:'A classmate falls.',ask:'What do you do?',choices:[{kind:'strong',label:'Help'},{kind:'risky',label:'Laugh'}]}];

test('Grade bands control initial pace and spacing, then distance increases pressure',()=>{
  let speed=0,spacing=Infinity;
  for(const level of ['early','upper','middle','high']){
    const s=rules.create(level);
    const start=rules.pace(s,0),later=rules.pace(s,500);
    assert.ok(start.speed>speed && start.speed*start.seconds<spacing);
    assert.ok(later.speed>start.speed && later.seconds<start.seconds);
    speed=start.speed;spacing=start.speed*start.seconds;
  }
});

test('A burst lasts ten active seconds, including across a saved checkpoint',()=>{
  const s=rules.create('middle');
  s.burstAt=100;
  rules.challenge(s,100,0,scenario);
  assert.equal(s.burst,10);
  const boost=rules.pace(s,100);
  assert.ok(boost.speed>boost.base);
  const d=rules.advance(s,100,7.5);
  const resumed=JSON.parse(JSON.stringify(s));
  assert.equal(resumed.burst,2.5);
  const {base,speed}=rules.pace(resumed,d);
  const end=rules.advance(resumed,d,3);
  assert.ok(Math.abs(end-d-2.5*speed-.5*base)<1e-8);
  assert.equal(resumed.burst,0);
  assert.ok(resumed.burstAt>end);
});

test('Clears raise difficulty, a shield hit eases it, the next crash ends the run',()=>{
  const s=rules.create('middle');
  const gap={object:'gap',lanes:[0]},bar={object:'slide',lanes:[0]};
  const initial=rules.pace(s,200);
  assert.equal(rules.resolve(s,gap,0,1,false),'clear');
  assert.equal(rules.resolve(s,bar,0,0,true),'clear');
  assert.equal(rules.resolve(s,{object:'moving',lanes:[1]},0,0,false),'clear');
  const harder=rules.pace(s,200);
  assert.ok(harder.speed>initial.speed && harder.seconds<initial.seconds);
  assert.equal(rules.resolve(s,bar,0,1,false),'shield');
  const resumed=JSON.parse(JSON.stringify(s));
  const easier=rules.pace(resumed,200);
  assert.ok(easier.speed<harder.speed && easier.seconds>harder.seconds);
  assert.equal(rules.resolve(resumed,gap,0,0,true),'end');
  assert.equal(resumed.crashes,2);
  const fresh=rules.create('middle',[{clears:3,crashes:2}]);
  assert.equal(fresh.crashes,0);
  assert.ok(rules.pace(fresh,200).speed<initial.speed);
  assert.equal(rules.resolve(fresh,{object:'moving',lanes:[0]},0,1.65,false),'shield');
});

test('Random courses stay passable and gates get closer over long distances',()=>{
  const random=Math.random;
  let seed=456;
  Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  try{
    const seen=new Set(),intervals=[[],[]];
    for(const [i,start] of [0,6500].entries()){
      for(let sample=0;sample<200;sample++){
        const s=rules.create('middle');
        let d=start;
        s.gateAt=d;
        const gate=rules.challenge(s,d,0,scenario);
        if(gate.card.form==='choose')assert.equal(gate.labels[gate.good],'Help');
        else assert.equal(gate.idea,gate.card.form==='strong'?'Help':'Laugh');
        d=gate.at;
        let last;
        while(d<s.gateAt){
          const lane=sample%3-1;
          const e=rules.challenge(s,d,lane,scenario);
          assert.notEqual(e.object,last);
          assert.ok(e.lanes.includes(lane));
          assert.ok(e.at-d>=rules.pace(s,d).speed-1e-7);
          if(['crates','moving'].includes(e.object))assert.ok(e.lanes.length<3);
          if(e.object==='moving'){
            assert.notDeepEqual(rules.positions(e,d),e.lanes);
            assert.deepEqual(rules.positions(e,e.at),e.lanes);
          }
          if(e.object==='slide'){
            assert.equal(rules.barLift(e,d),1);
            assert.equal(rules.barLift(e,e.at),0);
          }
          seen.add(e.object);last=e.object;d=e.at;
        }
        const next=rules.challenge(s,d,0,scenario);
        assert.equal(next.type,'gate');
        intervals[i].push(next.at-gate.at);
      }
    }
    assert.equal(seen.size,7);
    const mean=a=>a.reduce((sum,x)=>sum+x,0)/a.length;
    assert.ok(mean(intervals[1])<mean(intervals[0]));
  }finally{Math.random=random;}
});

test('Every topic uses the student’s wording and rotates through all three tasks without repeats',()=>{
  const vm=require('node:vm'), fs=require('node:fs');
  const rows=require('./content').readFiles();
  const ctx={window:{}};
  vm.runInNewContext(fs.readFileSync(require.resolve('../js/data.js'),'utf8'),ctx);
  const D=ctx.window.CRData;
  D.load(rows.map(r=>r.data),Object.fromEntries(rows.map(r=>[r.id,r.wording])));
  const lookup=new Map(rows.map(r=>[r.id,r]));
  for(const level of ['early','upper','middle','high','adult']){
    // The library may be displaying a different grade when the run is resumed.
    D.setLevel(level==='early'?'middle':'early');
    const library=D.scenariosForLevel(level);
    for(const topic of new Set(rows.map(r=>r.topic))){
      const group=library.filter(s=>s.topic===topic);
      const pool=rules.topicPool(library,group[0],level,D.hasLevel);
      assert.equal(pool.length,group.length);
      assert.ok(pool.length>1);
      let state=rules.create(level);
      const tasks=new Set(),situations=new Set();
      let previous;
      for(let i=0;i<=pool.length*3;i++){
        if(i%pool.length===0)situations.clear();
        state.gateAt=0;
        const e=rules.challenge(state,0,0,pool,level);
        const {id,form}=e.card, row=lookup.get(id);
        assert.equal(row.topic,topic);
        assert.notEqual(id,previous);
        previous=id;
        assert(!situations.has(id));situations.add(id);
        if(i<pool.length*3){
          assert(!tasks.has(id+':'+form));
          tasks.add(id+':'+form);
        }
        const w=row.wording[level];
        if(level==='early'||level==='upper')assert(w);
        assert.equal(e.situation,w?.text||row.data.text);
        const label=kind=>{
          const c=row.data.choices.find(c=>c.kind===kind);
          return w?w.choices[c.id].label:c.label;
        };
        if(form==='choose'){
          assert.equal(e.question,w?.ask||row.data.ask);
          assert.equal(e.labels[e.good],label('strong'));
          assert.equal(e.labels[1-e.good],label('risky'));
        }else{
          assert.equal(e.idea,label(form));
          const opposite=rules.gateContent(pool,{...e.card,form:form==='strong'?'risky':'strong'},level,e.good);
          assert.equal(e.labels[e.good],opposite.labels[1-e.good]);
        }
        assert(e.question && e.labels.every(Boolean));
        assert.notEqual(e.labels[0],e.labels[1]);
        const saved=JSON.parse(JSON.stringify({state,e}));
        state=saved.state;
        const resumed=rules.gateContent(pool,saved.e.card,level,e.good);
        assert.deepEqual(resumed,{question:e.question,idea:e.idea,situation:e.situation,labels:e.labels});
      }
    }
  }
});

test('Keep younger readers out of missing grade variants and ignore unrelated topics',()=>{
  const other={...scenario[0],id:'different',topic:'other'};
  const missing={...scenario[0],id:'missing'};
  const library=[...scenario,missing,other];
  assert.deepEqual(rules.topicPool(library,scenario[0],'early',id=>id!=='missing'),scenario);
  for(const level of ['early','upper','middle','high','adult']){
    const card={id:'sample',form:'risky',variant:0};
    const gate=rules.gateContent(scenario,card,level,1);
    assert.equal(gate.idea,'Laugh');
    assert.equal(gate.labels[1],{early:'No',upper:'It could make things worse',middle:'It could make things harder',
      high:'It could make things worse',adult:'Likely to make things worse'}[level]);
  }
});
