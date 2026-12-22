/* ---------- phrases tab: things native speakers say, grouped by situation ---------- */
const PH={s:'',f:'All'},isP=c=>!!c.group&&!!c.w;
const fresh_=c=>!st.cards[c.id]||!st.cards[c.id].n;
/* phrases only: everything due plus five new ones. Ratings count like in the normal session. */
function phraseRun(){const d=today(),l=W.filter(isP),due=l.filter(c=>!fresh_(c)&&st.cards[c.id].u<=d).slice(0,15),nw=l.filter(fresh_).sort((a,b)=>Core.hash(a.id)-Core.hash(b.id)).slice(0,5),q=[...due,...nw];
 if(!q.length)return toast('You have seen all phrases and none are due today.');P.cram=null;P.only=q;P.x=null;P.flip=false;P.hist=[];P.done=0;build();go('practice')}
/* leave a special session (tricky words or phrases only) */
function leave(){const back=P.only?'phrases':'practice';P.cram=P.only=null;P.x=null;P.flip=false;P.hist=[];P.done=0;build();go(back)}
const phraseDone=()=>`<div class="col"><div class="card fc end" style="display:grid;align-content:center"><span class="ring">${OK}</span><h2>Phrases done</h2><button class="btn" id="m6">5 more phrases</button><button class="gh" id="m7">All phrases</button></div></div>`;
function phrases(){const l=W.filter(isP),gs=[...new Set(l.map(c=>c.group))],n=l.filter(c=>!fresh_(c)).length;
 $('#phrases').innerHTML=`<div class="col stack"><div class="card"><div class="row sb nw"><div><h2>Sound more native</h2><p class="sm mu num">${n} of ${l.length} seen</p></div><button class="btn" id="pr">Practice</button></div><div class="pb" style="margin-top:12px"><i style="width:${100*n/l.length}%"></i></div></div>
 <input class="srch" id="ps" type="search" placeholder="Search English or German" aria-label="Search phrases" value="${esc(PH.s)}"><div class="chips hs">${['All',...gs].map(g=>`<button data-pf="${esc(g)}" aria-pressed="${PH.f===g}">${esc(g)}</button>`).join('')}</div><div id="pl" class="stack"></div></div>`;
 const list=()=>{const q=PH.s.toLowerCase().replace(/’/g,"'").trim();
  $('#pl').innerHTML=gs.filter(g=>PH.f==='All'||PH.f===g).map(g=>{const r=l.filter(c=>c.group===g&&(!q||(c.w+' '+c.de).toLowerCase().includes(q)));
   return r.length?`<div><p class="kind" style="padding:0 6px 6px"><b>${esc(g)}</b></p><div class="card list ph2">${r.map(c=>{const s=SN[Core.status(st.cards[c.id])];return`<button data-p="${c.id}"><b>${esc(c.w)}</b><span class="mu sm" lang="de">${esc(c.de)}</span><span class="st" title="${s[0]}"><i class="dot" style="background:var(${s[1]})"></i></span></button>`}).join('')}</div></div>`:''}).join('')||'<p class="mu">Nothing found.</p>';
  $$('[data-p]').forEach(b=>b.onclick=()=>showCard(byId[b.dataset.p]))};
 $('#pr').onclick=phraseRun;$('#ps').oninput=e=>{PH.s=e.target.value;list()};
 $$('[data-pf]').forEach(b=>b.onclick=()=>{PH.f=b.dataset.pf;$$('[data-pf]').forEach(x=>x.setAttribute('aria-pressed',x===b));list()});list()}
