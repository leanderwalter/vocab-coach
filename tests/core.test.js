/* node --test tests/ */
const t=require('node:test'),A=require('node:assert/strict'),C=require('../src/core.js');
const D=20000;
t('day numbers follow the local calendar',()=>{A.equal(C.dayOf(new Date(2027,2,28,23,59))+1,C.dayOf(new Date(2027,2,29,0,1)));A.equal(C.dateOf(C.dayOf(new Date(2027,9,31,1))).getDate(),31)});
t('new card: again today, then growing gaps',()=>{const g=C.gaps('x',null,D);A.ok(g[1]<=g[2]&&g[2]<g[3]);A.equal(C.rate('x',null,1,D,1).u,D);A.ok(C.rate('x',null,3,D,1).u>D)});
t('good every time: gaps grow to months',()=>{let c=null,d=D,g=[];for(let i=0;i<7;i++){const n=C.rate('x',c,3,d,i+1);g.push(n.u-d);d=n.u;c=n}for(let i=1;i<g.length;i++)A.ok(g[i]>=g[i-1]*.9,g.join());A.ok(g[3]>=20,g.join());A.ok(g.at(-1)<=180)});
t('at most twice more on the same day',()=>{let c=C.rate('x',null,1,D,1);A.equal(c.u,D);c=C.rate('x',c,1,D,2);A.equal(c.u,D);c=C.rate('x',c,1,D,3);A.equal(c.u,D+1)});
t('forgetting shortens the gap and counts a lapse',()=>{let c={s:40,d:5,l:D-40,u:D,n:6,x:0,a:0,m:1};const n=C.rate('x',c,1,D,2);A.equal(n.x,1);A.ok(n.s<8);A.equal(C.stage(n),'r')});
t('plan respects goal, limit and topics',()=>{const it=Array.from({length:100},(_,i)=>({id:'c'+i,t:i%2})),cards={};for(let i=0;i<50;i++)cards['c'+i]={s:5,d:5,l:D-9,u:D-(i%5),n:3,x:0,m:1};
 const p=C.plan(it,cards,{day:D,goal:10,cap:30,didNew:4,didRev:10,on:x=>x.t===1});A.equal(p.due,20);A.equal(p.fresh,6);A.equal(p.waiting,30);A.equal(p.q.length,26);A.equal(new Set(p.q).size,26);A.ok(p.q.filter(x=>!cards[x.id]).every(x=>x.t===1));A.ok(p.q.slice(0,13).some(x=>!cards[x.id]),'new words are mixed in')});
t('plan is the same on both devices',()=>{const it=Array.from({length:60},(_,i)=>({id:'w'+i})),o={day:D,goal:8,cap:60,didNew:0,didRev:0};A.deepEqual(C.plan(it,{},o).q,C.plan([...it].reverse(),{},o).q)});
t('streak',()=>{const f={a:{f:1}};A.equal(C.streak({[D-1]:f,[D-2]:f,[D-4]:f},D),2);A.equal(C.streak({[D]:f,[D-1]:f},D),2);A.equal(C.streak({[D-2]:f},D),0);A.equal(C.best({1:f,2:f,3:f,7:f}),3)});
t('merge: nothing is lost, order does not matter',()=>{const a={cards:{x:{m:5,s:1},y:{m:1,s:1}},log:{1:{A:{n:3,m:9}}},set:{at:1,goal:5}},b={cards:{x:{m:4,s:2},y:{m:2,s:2},z:{m:1,s:3}},log:{1:{B:{n:4,m:2},A:{n:1,m:3}},2:{B:{n:1,m:1}}},set:{at:2,goal:9}};
 const p=C.merge(a,b),q=C.merge(b,a);A.deepEqual(p.cards,{x:{m:5,s:1},y:{m:2,s:2},z:{m:1,s:3}});A.equal(C.sum(p.log[1],'n'),7);A.equal(p.set.goal,9);A.deepEqual(q.cards,p.cards);A.deepEqual(q.log[1],p.log[1]);A.deepEqual(C.merge(p,b),p)});
t('about three in ten new cards are phrases',()=>{const it=Array.from({length:100},(_,i)=>({id:'a'+i,g:i<20})),o={day:D,cap:60,didNew:0,didRev:0,mix:x=>x.g},n=g=>C.plan(it,{},{...o,goal:g}).q.filter(x=>x.g).length;A.equal(n(10),3);A.equal(n(20),6);A.ok(n(5)>=1&&n(5)<=2);A.equal(C.plan(it.filter(x=>x.g),{},{...o,goal:10}).q.length,10)});
