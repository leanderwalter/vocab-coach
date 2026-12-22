/* ---------- phrases tab: things native speakers say, grouped by situation ---------- */
const PH={s:'',f:'All'},isP=c=>!!c.group&&!!c.w;
const fresh_=c=>!st.cards[c.id]||!st.cards[c.id].n;
/* one topic (or the phrases): what is due there plus today's new cards, five more once the daily goal is reached. Counts like the normal mix. */
const PHR='Native phrases',SHORT={[PHR]:'Phrases','Money & economy':'Money','Technology':'Tech','Everyday life':'Everyday','Entertainment & culture':'Culture','Society & politics':'Society','People & feelings':'People','Speaking & arguing':'Speaking','Idioms & phrasal verbs':'Idioms'},short=t=>SHORT[t]||t;
function start(only,t){P.cram=null;P.only=only;P.tp=t;P.x=null;P.flip=false;P.typed=null;P.hist=[];P.done=0;P.day=today();build();go('practice')}
const mixRun=()=>start(null,null);
function topicRun(t){const n=Math.max(0,st.set.goal+extra()-tsum('n'))||5,q=Core.plan(W.filter(c=>c.topic===t),st.cards,{day:today(),goal:n,cap:20,didNew:0,didRev:0}).q;
 if(!q.length)return toast(`You have seen all of ${short(t)} and nothing is due today.`);start(q,t)}
const topicBar=()=>`<div class="chips hs tb" role="group" aria-label="Choose a topic"><button data-tp="" aria-pressed="${!P.only}">Mix</button>${[PHR,...new Set(W.map(c=>c.topic).filter(t=>t!==PHR))].map(t=>`<button data-tp="${esc(t)}" aria-pressed="${!!P.only&&P.tp===t}">${esc(short(t))}</button>`).join('')}</div>`;
function bindTopics(){const b=$('.tb');if(!b)return;b.scrollLeft=P.sl||0;b.onscroll=()=>{if(b.offsetParent)P.sl=b.scrollLeft};$$('[data-tp]').forEach(x=>x.onclick=()=>x.dataset.tp?topicRun(x.dataset.tp):mixRun())}
function topicDone(){const l=W.filter(c=>c.topic===P.tp),n=l.filter(c=>!fresh_(c)).length,m=wplan().q.length;return`<div class="col">${topicBar()}<div class="card fc end" style="display:grid;align-content:center"><span class="ring">${OK}</span><h2>${esc(short(P.tp))} done</h2><div style="width:220px;max-width:100%;justify-self:center"><div class="pb"><i style="width:${100*n/l.length}%"></i></div><p class="sm mu num" style="margin-top:8px">${n} of ${l.length} seen</p></div><button class="btn" id="m6">Keep going</button>${m?`<button class="gh" id="m7">Back to the mix (${m} left)</button>`:''}</div></div>`}
function phrases(){const l=W.filter(isP),gs=[...new Set(l.map(c=>c.group))],n=l.filter(c=>!fresh_(c)).length;
 $('#phrases').innerHTML=`<div class="col stack"><div class="card"><div class="row sb nw"><div><h2>Sound more native</h2><p class="sm mu num">${n} of ${l.length} seen</p></div><button class="btn" id="pr">Practice</button></div><div class="pb" style="margin-top:12px"><i style="width:${100*n/l.length}%"></i></div></div>
 <input class="srch" id="ps" type="search" placeholder="Search English or German" aria-label="Search phrases" value="${esc(PH.s)}"><div class="chips hs">${['All',...gs].map(g=>`<button data-pf="${esc(g)}" aria-pressed="${PH.f===g}">${esc(g)}</button>`).join('')}</div><div id="pl" class="stack"></div></div>`;
 const list=()=>{const q=PH.s.toLowerCase().replace(/’/g,"'").trim();
  $('#pl').innerHTML=gs.filter(g=>PH.f==='All'||PH.f===g).map(g=>{const r=l.filter(c=>c.group===g&&(!q||(c.w+' '+c.de).toLowerCase().includes(q)));
   return r.length?`<div><p class="kind" style="padding:0 6px 6px"><b>${esc(g)}</b></p><div class="card list ph2">${r.map(c=>{const s=SN[Core.status(st.cards[c.id])];return`<button data-p="${c.id}"><b>${esc(c.w)}</b><span class="mu sm" lang="de">${esc(c.de)}</span><span class="st" title="${s[0]}"><i class="dot" style="background:var(${s[1]})"></i></span></button>`}).join('')}</div></div>`:''}).join('')||'<p class="mu">Nothing found.</p>';
  $$('[data-p]').forEach(b=>b.onclick=()=>showCard(byId[b.dataset.p]))};
 $('#pr').onclick=()=>topicRun(PHR);$('#ps').oninput=e=>{PH.s=e.target.value;list()};
 $$('[data-pf]').forEach(b=>b.onclick=()=>{PH.f=b.dataset.pf;$$('[data-pf]').forEach(x=>x.setAttribute('aria-pressed',x===b));list()});list()}
