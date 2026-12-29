'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const rules=require('../js/rush-rules');
const scenario={choices:[{kind:'strong',label:'Help'},{kind:'risky',label:'Laugh'}]};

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
        assert.equal(gate.labels[gate.good],'Help');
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
