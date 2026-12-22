/* Scheduler (FSRS-6), day plan, streak and sync merge. No DOM in here, so it can be tested in node. */
const Core=(()=>{
const W=[0.212,1.2931,2.3065,8.2956,6.4133,0.8334,3.0194,0.001,1.8722,0.1666,0.796,1.4835,0.0614,0.2629,1.6483,0.6014,1.8729,0.5425,0.0912,0.0658,0.1542];
const DEC=-W[20],FAC=Math.pow(0.9,1/DEC)-1,KEEP=0.9,MAXI=180;
const cl=(x,a,b)=>Math.min(b,Math.max(a,x));
const retr=(t,s)=>Math.pow(1+FAC*t/s,DEC);
const d0=g=>W[4]-Math.exp(W[5]*(g-1))+1;
/* {s,d} after rating g (1 again, 2 hard, 3 good, 4 easy), t = days since the last review */
function next(c,g,t){
 if(!c||!c.s)return{s:Math.max(W[g-1],.1),d:cl(d0(g),1,10)};
 const{s,d}=c;let n;
 if(t<1){let k=Math.exp(W[17]*(g-3+W[18]))*Math.pow(s,-W[19]);if(g>=3)k=Math.max(1,k);n=s*k}
 else{const r=retr(t,s);
  if(g===1)n=Math.min(W[11]*Math.pow(d,-W[12])*(Math.pow(s+1,W[13])-1)*Math.exp(W[14]*(1-r)),s/Math.exp(W[17]*W[18]));
  else n=s*(1+Math.exp(W[8])*(11-d)*Math.pow(s,-W[9])*(Math.exp(W[10]*(1-r))-1)*(g===2?W[15]:1)*(g===4?W[16]:1))}
 const dd=d-W[6]*(g-3)*(10-d)/9;
 return{s:cl(n,.001,36500),d:cl(W[7]*d0(4)+(1-W[7])*dd,1,10)}}
const ivl=s=>cl(Math.round(s/FAC*(Math.pow(KEEP,1/DEC)-1)),1,MAXI);
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,0x5bd1e995);return(h^h>>>15)>>>0};
/* days until the card returns for each rating; small fixed spread so cards learned together do not all return together */
function gaps(id,c,day){const t=c&&c.s?Math.max(0,day-c.l):0;
 const v=[1,2,3,4].map(g=>{const i=ivl(next(c,g,t).s);if(i<4)return i;const f=((hash(id+(c?c.n:0))%2001)/1000-1)*.06;return cl(Math.round(i*(1+f)),2,MAXI)});
 v[2]=Math.max(v[2],v[1]);v[3]=Math.max(v[3],v[2]+1);return v}
/* card: s stability, d difficulty, l last day, u due day, n reviews, x lapses, a "again" today, m changed at (ms) */
function rate(id,c,g,day,now){const o=c&&c.n?c:null,t=o?Math.max(0,day-o.l):0,k=next(o,g,t),again=o&&o.l===day?o.a||0:0;
 const r={s:+k.s.toFixed(4),d:+k.d.toFixed(3),l:day,n:(o?o.n:0)+1,x:(o?o.x:0)+(g===1&&o&&t>0?1:0),a:g===1?again+1:again,m:now};
 r.u=g===1?(r.a>=3?day+1:day):day+(t<1&&o?Math.max(1,ivl(k.s)):gaps(id,o,day)[g-1]);return r}
const known=(day,now)=>({s:21,d:5,l:day,u:day+21,n:1,x:0,a:0,m:now,k:1});
const stage=c=>c&&c.n>=2&&c.s>=7?'p':'r';
const status=c=>!c||!c.n?'new':c.s<7?'learning':c.s<30?'known':'mastered';
const sum=(L,k)=>Object.values(L||{}).reduce((a,e)=>a+(e[k]||0),0);
const isDone=L=>Object.values(L||{}).some(e=>e.f);
/* today's list. mix(item) marks phrases: about three in ten new cards are phrases */
function plan(items,cards,o){const{day,goal,cap,didNew,didRev,on}=o,due=[],again=[],fresh=[];
 for(const it of items){const c=cards[it.id];
  if(c&&c.n){if(c.u<=day)(c.l===day?again:due).push(it)}else if(!on||on(it))fresh.push(it)}
 due.sort((a,b)=>cards[a.id].u-cards[b.id].u||hash(a.id)-hash(b.id));fresh.sort((a,b)=>hash(a.id)-hash(b.id));
 if(o.mix){const k=new Map();let w=0,p=0;for(const it of fresh)k.set(it,o.mix(it)?(p+++.5)/.3:(w+++.5)/.7);fresh.sort((a,b)=>k.get(a)-k.get(b))}
 const D=due.slice(0,Math.max(0,cap-didRev)),N=fresh.slice(0,Math.max(0,goal-didNew)),q=[],T=D.length+N.length;
 for(let i=0,d=0,n=0;i<T;i++)q.push(n<N.length&&(d>=D.length||(n+.5)/N.length<=(i+.5)/T)?N[n++]:D[d++]);
 return{q:q.concat(again),due:D.length,fresh:N.length,again:again.length,waiting:due.length-D.length,left:fresh.length}}
function streak(log,day){let s=0,i=day;if(!isDone(log[day]))i--;while(isDone(log[i])){s++;i--}return s}
function best(log){let b=0,c=0,p=null;for(const d of Object.keys(log).map(Number).sort((a,b)=>a-b)){if(!isDone(log[d]))continue;c=p===d-1?c+1:1;p=d;b=Math.max(b,c)}return b}
/* sync: newest change wins per card, per device-day and for the settings */
function merge(a,b){const o={app:'vocab-coach',v:1,cards:{...a.cards},log:{},set:(b.set&&(b.set.at||0)>(a.set.at||0))?b.set:a.set};
 for(const i in b.cards||{}){const x=b.cards[i],y=o.cards[i];if(!y||(x.m||0)>(y.m||0))o.cards[i]=x}
 for(const d of new Set([...Object.keys(a.log),...Object.keys(b.log||{})])){const x=a.log[d]||{},y=(b.log||{})[d]||{};o.log[d]={...x};for(const k in y)if(!x[k]||(y[k].m||0)>(x[k].m||0))o.log[d][k]=y[k]}
 return o}
const dayOf=t=>{const d=new Date(t);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const dateOf=n=>{const d=new Date(n*864e5);return new Date(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())};
return{W,next,retr,ivl,gaps,rate,known,stage,status,plan,streak,best,merge,sum,isDone,dayOf,dateOf,hash}})();
if(typeof module!=='undefined')module.exports=Core;
