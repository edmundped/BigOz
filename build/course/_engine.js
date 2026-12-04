/* ================= COURSE COURSE ENGINE =================
   The course's own learning modules (lectures, cases, practice), built from the course materials.
   Kept apart from the Managerial Economics warm-up: own data (CRS_MODULES), own progress
   (localStorage "bigoz-rimf-v1"), own views. Routes under #econprep/:
     mod/<id>            module player (one card at a time)
     flash/<id|w1|all>   flashcards          quiz/<id|w1>   quiz run
     practise · shelf · me                    the course's Practise, Shelf and Progress tabs
   Card kinds: idea plain eg ghana mcq calc sort match order truefalse explore fig reflect bridge
   ======================================================== */
const CRS_KEY="bigoz-rimf-v1";
function crsDefault(){ return {v:1,mods:{},m:{},flash:{},act:{},quiz:{},xsolved:{},opened:[]}; }
function crsLoad(){ try{ return Object.assign(crsDefault(),JSON.parse(localStorage.getItem(CRS_KEY)||"{}")); }catch(_){ return crsDefault(); } }
let CRS=crsLoad();
function crsSave(){ try{ localStorage.setItem(CRS_KEY,JSON.stringify(CRS)); }catch(_){} }
let CPLAY={id:null,pos:0};           /* module player position (also saved per module) */
let CQUIZ=null;                      /* current quiz run */
let CFLASH=null;                     /* current flashcard run */

const crsMods=w=>CRS_MODULES.filter(m=>!m.retired&&(!w||m.week===w)).sort((a,b)=>(a.week>b.week?1:a.week<b.week?-1:0)||a.order-b.order);
const crsMod=id=>CRS_MODULES.find(m=>m.id===id);
const crsMS=id=>CRS.mods[id]||(CRS.mods[id]={pos:0});
const CRS_KIND={lecture:"Lecture",case:"Case",practice:"Practice"};
function crsModState(m){ const s=CRS.mods[m.id]||{}; if(s.done) return "done"; if(s.pos>0) return "started"; return "new"; }
function crsWeekProgress(w){ const ms=crsMods(w); return {n:ms.filter(m=>crsModState(m)==="done").length,of:ms.length}; }
function crsNext(w){ const ms=crsMods(w); return ms.find(m=>crsModState(m)==="started")||ms.find(m=>crsModState(m)==="new")||null; }
function crsRecord(id,right){
  const r=CRS.m[id]||(CRS.m[id]={n:0,s:0}), first=r.n===0, missed=r.n>0&&r.s===0;
  r.n++; if(right) r.s++; r.at=Date.now(); crsSave();
  if(typeof momentumAnswer==="function"){ momentumAnswer("rimf",first,right,missed); if(typeof devBuzz==="function") devBuzz(right); }
}
const crsShuffle=(n,seed)=>{ const o=[...Array(n).keys()]; let s=seed||Date.now(); const rnd=()=>{ s=(s*9301+49297)%233280; return s/233280; }; for(let k=n-1;k>0;k--){ const j=Math.floor(rnd()*(k+1)); [o[k],o[j]]=[o[j],o[k]]; } return o; };
const cmd=s=>pmd(s||"").replace(/\n\n/g,"</p><p>");

/* ---------- module player ---------- */
function crsModView(id){
  const m=crsMod(id); if(!m) return crsHome();
  const ms=crsMS(id); if(CPLAY.id!==id){ CPLAY={id,pos:Math.min(ms.pos||0,m.cards.length)}; }
  const total=m.cards.length+1, pos=CPLAY.pos, card=m.cards[pos];
  const dots=`<span class="cprog" aria-hidden="true"><i style="width:${((pos+1)/total*100).toFixed(1)}%"></i></span>`;
  const body=card?crsCard(m,card,pos):crsModEnd(m);
  return `<div class="cplayer"><div class="pdeck-top"><a class="pback pexit" href="#econprep/week/${m.week}" aria-label="Close and go back to the weekend">✕</a>${dots}<span class="cpos">${Math.min(pos+1,total)}/${total}</span></div>
  <p class="pdeck-title">${esc(m.n)} · ${esc(m.t)}</p>
  <div class="ccard" id="ccard">${body}</div>
  ${card?`<p class="kbd-hint">Keys: ← → move · 1–4 answer · Esc close</p><div class="pdeck-nav"><button class="pprev" data-crs-nav="-1" type="button" ${pos===0?"disabled":""} aria-label="Previous card">‹</button><button class="pnext" data-crs-nav="1" type="button">${pos===m.cards.length-1?"Finish":"Next"} ›</button></div>`:""}</div>`;
}
function crsModEnd(m){
  const ms=crsMS(m.id); const fl=(m.flash||[]).length, qz=(m.quiz||[]).length;
  const nxt=crsMods(m.week).find(x=>x.id!==m.id&&crsModState(x)!=="done");
  return `<div class="cend"><p class="pc-kicker">Module complete</p><h2>${esc(m.t)}</h2>
  <p>Lock it in while it's fresh: ${fl} flashcards and a ${qz}-question quiz.</p>
  <div class="cend-acts"><a class="pbtn primary" href="#econprep/flash/${m.id}"><b>Flashcards</b><span>${fl} cards · about ${Math.ceil(fl/4)} min</span></a>
  <a class="pbtn primary" href="#econprep/quiz/${m.id}"><b>Quiz</b><span>${qz} questions${(CRS.quiz[m.id]||{}).best!==undefined?` · best ${CRS.quiz[m.id].best}/${qz}`:""}</span></a></div>
  ${nxt?`<a class="pbtn ghost" href="#econprep/mod/${nxt.id}"><b>Next: ${esc(nxt.n)} · ${esc(nxt.t)}</b></a>`:""}
  <button class="plink" data-crs-restart="${m.id}" type="button">Go through it again</button></div>`;
}
function crsCard(m,c,pos){
  const key=m.id+":"+pos, st=CRS.act[key]||{};
  const K=(t)=>`<p class="pc-kicker">${t}</p>`;
  switch(c.k){
    case "idea": return `${K("Key idea")}${c.h?`<h3>${pmd(c.h)}</h3>`:""}<div class="ctext"><p>${cmd(c.p)}</p></div>`;
    case "plain": return `${K("In plain terms")}<p class="cplain">${pmd(c.p)}</p>${c.formula?`<p class="pformula">${esc(c.formula)}</p>`:""}`;
    case "ghana": return `${K("In Ghana and Africa")}${c.h?`<h3>${pmd(c.h)}</h3>`:""}<div class="ctext"><p>${cmd(c.p)}</p></div>`;
    case "bridge": return `${K("Where this goes next")}<div class="ctext"><p>${cmd(c.p)}</p></div>`;
    case "reflect": return `${K("Think about it")}<h3>${pmd(c.q)}</h3>${c.hint?`<details class="chint"><summary>A nudge</summary><p>${pmd(c.hint)}</p></details>`:""}<p class="pfine">No answer to submit. Jot your thoughts, or raise it with your group.</p>`;
    case "fig": return `${K("Picture it")}<figure class="cfig">${c.svg||""}<figcaption>${pmd(c.caption||"")}</figcaption></figure>`;
    case "map": { const sel=st.sel||c.start||c.nodes[0].id, n=c.nodes.find(x=>x.id===sel)||c.nodes[0];
      const T={power:"Power",money:"Money",rules:"Rules",leak:"Losses",gold:"Gold",smuggle:"Smuggling"};
      const used=[...new Set(c.flows.map(f=>f.t))];
      return `${K("Map the case")}${c.h?`<h3>${pmd(c.h)}</h3>`:""}<div class="cmap"><svg viewBox="0 0 340 ${c.vh||300}" role="group" aria-label="${esc(c.label||"Case map")}">
      ${c.flows.map(f=>`<path class="cmf cmf-${f.t}" d="${f.d}"/>`).join("")}
      ${c.flows.filter(f=>f.lab).map(f=>`<text class="cml cml-${f.t}" x="${f.lx}" y="${f.ly}"${f.anchor?` text-anchor="${f.anchor}"`:""}>${esc(f.lab)}</text>`).join("")}
      ${c.nodes.map(x=>`<g class="cmn${x.id===sel?" on":""}" role="button" tabindex="0" aria-pressed="${x.id===sel}" aria-label="${esc(x.label)}" data-crs-map="${key}" data-n="${x.id}"><rect x="${x.x}" y="${x.y}" width="${x.w||100}" height="${x.h||44}" rx="10"/><text x="${x.x+(x.w||100)/2}" y="${x.y+(x.sub?19:27)}" text-anchor="middle" class="cmn-l">${esc(x.label)}</text>${x.sub?`<text x="${x.x+(x.w||100)/2}" y="${x.y+34}" text-anchor="middle" class="cmn-s">${esc(x.sub)}</text>`:""}</g>`).join("")}
      </svg><p class="cmap-key">${used.map(t=>`<span class="cmk cmk-${t}">${T[t]||t}</span>`).join("")}</p></div>
      <div class="cmap-facts" aria-live="polite"><b>${esc(n.label)}</b><ul>${(n.facts||[]).map(f=>`<li>${pmd(f)}</li>`).join("")}</ul></div>
      <p class="pfine">${pmd(c.note||"Tap each box. Facts from the case only: what they mean is for your group to decide.")}</p>`; }
    case "explore": return `${K("Explore it")}${typeof ECONX!=="undefined"&&ECONX[c.x]?econxOne(c.x,true):`<p class="pfine">Interactive coming soon.</p>`}`;
    case "eg": return `${K(c.h||"Worked example")}<p class="pprob">${pmd(c.problem)}</p><ol class="csteps">${(c.steps||[]).map((s,i)=>`<li class="${i<(st.shown||0)?"on":""}"><b>${pmd(s[0])}</b><span>${pmd(s[1])}</span></li>`).join("")}</ol>${(st.shown||0)<(c.steps||[]).length?`<button class="cbtn" data-crs-step="${key}" type="button">${st.shown?"Next step":"Show the first step"}</button>`:""}`;
    case "mcq": { const ord=st.ord||(st.ord=crsShuffle(c.a.length,pos*7+3)); CRS.act[key]=st;
      return `${K("Quick check")}<p class="pq-q">${pmd(c.q)}</p><div class="pq-a">${ord.map(a=>{ let cl=""; if(st.pick!==undefined){ if(a===c.c) cl="right"; else if(a===st.pick) cl="wrong"; } return `<button class="${cl}" data-crs-mcq="${key}" data-a="${a}" type="button" ${st.pick!==undefined?"disabled":""}>${pmd(c.a[a])}</button>`; }).join("")}</div>${st.pick!==undefined?`<div class="pverdict ${st.pick===c.c?"y":"n"}"><b>${st.pick===c.c?"Correct.":"Not quite."}</b> ${pmd(c.e||"")}</div>`:""}`; }
    case "calc": { const done=st.ans!==undefined, ok=done&&Math.abs(st.ans-c.ans)<=(c.tol||0.001)+1e-9;
      return `${K("Work it out")}<p class="pq-q">${pmd(c.q)}</p>
      <form class="ccalc" data-crs-calc="${key}"><label class="sr" for="cc-${key}">Your answer</label>${c.unit&&c.unit!=="%"?`<span class="cunit">${esc(c.unit)}</span>`:""}<input id="cc-${key}" inputmode="decimal" autocomplete="off" value="${done?esc(String(st.raw)):""}" ${done?"disabled":""} placeholder="Your answer">${c.unit==="%"?`<span class="cunit">%</span>`:""}<button class="cbtn" type="submit" ${done?"disabled":""}>Check</button></form>
      ${done?`<div class="pverdict ${ok?"y":"n"}"><b>${ok?"Correct.":"Not quite."}</b> The answer is ${c.unit&&c.unit!=="%"?esc(c.unit)+" ":""}${EX.n(c.ans,c.ans%1?2:0)}${c.unit==="%"?"%":""}. ${pmd(c.e||"")}</div><ol class="csteps all">${(c.steps||[]).map(s=>`<li class="on"><b>${pmd(s[0])}</b><span>${pmd(s[1])}</span></li>`).join("")}</ol>`:`<button class="plink" data-crs-reveal="${key}" type="button">Show me the working</button>`}`; }
    case "truefalse": { st.v=st.v||{}; CRS.act[key]=st;
      return `${K("True or false?")}<ul class="ctf">${c.items.map((it,i)=>{ const p=st.v[i]; return `<li class="${p===undefined?"":p===it.v?"ok":"no"}"><p>${pmd(it.s)}</p><div class="ctf-b"><button data-crs-tf="${key}" data-i="${i}" data-v="1" type="button" ${p!==undefined?"disabled":""} class="${p===true?"sel":""}">True</button><button data-crs-tf="${key}" data-i="${i}" data-v="0" type="button" ${p!==undefined?"disabled":""} class="${p===false?"sel":""}">False</button></div>${p!==undefined?`<p class="ctf-why"><b>${p===it.v?"Right.":"Not quite."}</b> ${it.v?"True":"False"}: ${pmd(it.why||"")}</p>`:""}</li>`; }).join("")}</ul>`; }
    case "sort": return `${K("Sort it")}${crsSortHTML(c,key,st)}`;
    case "match": return `${K("Match them")}${crsMatchHTML(c,key,st)}`;
    case "order": return `${K("Put in order")}${crsOrderHTML(c,key,st)}`;
    default: return `<div class="ctext"><p>${pmd(c.p||"")}</p></div>`;
  }
}

/* sort: drag chips into boxes (or tap a chip, then tap a box) */
function crsSortHTML(c,key,st){
  st.place=st.place||{}; const ord=st.ord||(st.ord=crsShuffle(c.items.length,c.items.length*13+key.length)); CRS.act[key]=st;
  const checked=!!st.checked;
  const chip=i=>{ const it=c.items[i], p=st.place[i], ok=checked&&p===it.bin; return `<button class="cchip${st.sel===i?" sel":""}${checked?(ok?" ok":" no"):""}" data-crs-chip="${key}" data-i="${i}" type="button" ${checked&&ok?"disabled":""} draggable="false">${esc(it.t)}</button>`; };
  const tray=ord.filter(i=>st.place[i]===undefined);
  return `<p class="pq-q">${pmd(c.prompt||"Sort each item into the right box.")}</p>
  <div class="ctray" data-crs-bin="${key}" data-bin="">${tray.map(chip).join("")||`<span class="pfine">All placed.</span>`}</div>
  <div class="cbins ${c.bins.length>2?"many":""}">${c.bins.map(([id,l])=>`<div class="cbin" data-crs-bin="${key}" data-bin="${esc(id)}"><p>${esc(l)}</p><div class="cbin-in">${ord.filter(i=>st.place[i]===id).map(chip).join("")}</div></div>`).join("")}</div>
  ${checked?`<div class="pverdict ${c.items.every((it,i)=>st.place[i]===it.bin)?"y":"n"}">${c.items.every((it,i)=>st.place[i]===it.bin)?`<b>All correct.</b>`:`<b>${c.items.filter((it,i)=>st.place[i]===it.bin).length} of ${c.items.length} right.</b> Tap a red item to move it, then check again.`}</div><ul class="cwhy">${c.items.map((it,i)=>`<li class="${st.place[i]===it.bin?"ok":"no"}"><b>${esc(it.t)}</b> → ${esc((c.bins.find(b=>b[0]===it.bin)||[])[1]||"")}${it.why?`: ${pmd(it.why)}`:""}</li>`).join("")}</ul>`:""}
  <button class="cbtn" data-crs-check="${key}" type="button" ${tray.length?"disabled":""}>${checked?"Check again":"Check"}</button>`;
}
/* match: tap an item on the left, then its partner on the right */
function crsMatchHTML(c,key,st){
  st.pair=st.pair||{}; const ord=st.ord||(st.ord=crsShuffle(c.pairs.length,c.pairs.length*17+key.length)); CRS.act[key]=st;
  const checked=!!st.checked, used=new Set(Object.values(st.pair).map(Number));
  return `<p class="pq-q">${pmd(c.prompt||"Match each item to its partner.")}</p>
  <div class="cmatch"><div>${c.pairs.map((p,i)=>{ const r=st.pair[i]; const ok=checked&&Number(r)===i; return `<button class="cml${st.selL===i?" sel":""}${r!==undefined?" paired":""}${checked?(ok?" ok":" no"):""}" data-crs-ml="${key}" data-i="${i}" type="button">${r!==undefined?`<span class="cmn">${Object.keys(st.pair).indexOf(String(i))+1}</span>`:""}${pmd(p[0])}</button>`; }).join("")}</div>
  <div>${ord.map(j=>{ const left=Object.keys(st.pair).find(k=>Number(st.pair[k])===j); const ok=checked&&left!==undefined&&Number(left)===j; return `<button class="cmr${left!==undefined?" paired":""}${checked&&left!==undefined?(ok?" ok":" no"):""}" data-crs-mr="${key}" data-j="${j}" type="button">${left!==undefined?`<span class="cmn">${Object.keys(st.pair).indexOf(left)+1}</span>`:""}${pmd(c.pairs[j][1])}</button>`; }).join("")}</div></div>
  ${checked?`<div class="pverdict ${c.pairs.every((p,i)=>Number(st.pair[i])===i)?"y":"n"}">${c.pairs.every((p,i)=>Number(st.pair[i])===i)?"<b>All matched.</b>":`<b>${c.pairs.filter((p,i)=>Number(st.pair[i])===i).length} of ${c.pairs.length} right.</b> Tap a red item to unpair it and try again.`}</div>`:""}
  <button class="cbtn" data-crs-check="${key}" type="button" ${Object.keys(st.pair).length<c.pairs.length?"disabled":""}>Check</button>`;
}
/* order: drag the handle or use the arrows */
function crsOrderHTML(c,key,st){
  const ord=st.list||(st.list=crsShuffle(c.items.length,c.items.length*11+key.length)); CRS.act[key]=st;
  if(ord.every((v,i)=>v===i)&&!st.checked){ ord.reverse(); }
  const checked=!!st.checked;
  return `<p class="pq-q">${pmd(c.prompt||"Put these in order.")}</p><ol class="corder" data-crs-olist="${key}">${ord.map((i,pos)=>`<li class="${checked?(i===pos?"ok":"no"):""}" data-i="${i}"><span class="cgrip" data-crs-grip="${key}" data-pos="${pos}" aria-hidden="true">⋮⋮</span><span class="ctxt">${pmd(c.items[i])}</span><span class="carr"><button data-crs-mv="${key}" data-pos="${pos}" data-d="-1" type="button" aria-label="Move up" ${pos===0?"disabled":""}>↑</button><button data-crs-mv="${key}" data-pos="${pos}" data-d="1" type="button" aria-label="Move down" ${pos===ord.length-1?"disabled":""}>↓</button></span></li>`).join("")}</ol>
  ${checked?`<div class="pverdict ${ord.every((v,i)=>v===i)?"y":"n"}">${ord.every((v,i)=>v===i)?"<b>Right order.</b> ":`<b>${ord.filter((v,i)=>v===i).length} of ${ord.length} in the right place.</b> Move the red ones and check again. `}${ord.every((v,i)=>v===i)?pmd(c.why||""):""}</div>`:""}
  <button class="cbtn" data-crs-check="${key}" type="button">${checked?"Check again":"Check"}</button>`;
}

/* ---------- flashcards (light Leitner: Again comes back soon, Got it moves a box up) ---------- */
function crsFlashPool(scope){ const ms=scope==="all"?crsMods():scope&&scope.startsWith("w")&&!crsMod(scope)?crsMods(scope):[crsMod(scope)].filter(Boolean);
  const out=[]; ms.forEach(m=>(m.flash||[]).forEach((f,i)=>out.push({id:m.id+":"+i,f:f.f,b:f.b,mod:m}))); return out; }
function crsFlashStart(scope){
  const pool=crsFlashPool(scope), now=Date.now();
  const due=pool.filter(c=>{ const s=CRS.flash[c.id]; return !s||s.due<=now; });
  const list=(due.length?due:pool).map(c=>c.id);
  const ord=crsShuffle(list.length,now%997); CFLASH={scope,ids:ord.map(i=>list[i]),pos:0,flip:false,got:0,again:0};
}
function crsFlashView(scope){
  if(!CFLASH||CFLASH.scope!==scope) crsFlashStart(scope);
  const F=CFLASH, pool=crsFlashPool(scope), back=crsMod(scope)?`#econprep/mod/${scope}`:"#econprep/practise";
  const mastered=pool.filter(c=>(CRS.flash[c.id]||{}).box>=3).length;
  const top=`<div class="pdeck-top"><a class="pback pexit" href="${back}" aria-label="Close flashcards">✕</a><span class="cprog" aria-hidden="true"><i style="width:${F.ids.length?(F.pos/F.ids.length*100).toFixed(0):100}%"></i></span><span class="cpos">${Math.min(F.pos+1,F.ids.length)}/${F.ids.length}</span></div><p class="pdeck-title">Flashcards · ${esc(crsMod(scope)?crsMod(scope).t:scope==="all"?"All of the course":(prepWeek(scope)||{}).n||"")}</p>`;
  if(F.pos>=F.ids.length) return `${top}<div class="ccard cend"><p class="pc-kicker">Round done</p><h2>${F.got} got it · ${F.again} to see again</h2><p>${mastered} of ${pool.length} cards mastered (three "got it"s in a row).</p><div class="cend-acts"><button class="pbtn primary" data-crs-flashagain="${scope}" type="button"><b>Another round</b><span>Cards marked "again" come first</span></button><a class="pbtn ghost" href="${back}"><b>Done</b></a></div></div>`;
  const c=pool.find(x=>x.id===F.ids[F.pos]);
  return `${top}<button class="cflash${F.flip?" flip":""}" data-crs-flip="1" type="button" aria-label="${F.flip?"Showing the answer":"Tap to show the answer"}"><span class="cf-in"><span class="cf-f"><small>${esc(c.mod.n)}</small><b>${pmd(c.f)}</b><em>Tap to turn over</em></span><span class="cf-b"><small>${esc(c.mod.n)}</small><span>${pmd(c.b)}</span></span></span></button>
  <div class="cflash-acts">${F.flip?`<button class="pbtn ghost" data-crs-fl="again" type="button"><b>Again</b><span>Show me soon</span></button><button class="pbtn primary" data-crs-fl="got" type="button"><b>Got it</b><span>Space it out</span></button>`:`<p class="kbd-hint" style="display:block;text-align:center">Tap the card, or press Space</p>`}</div>`;
}

/* ---------- quiz ---------- */
function crsQuizPool(scope){ const ms=crsMod(scope)?[crsMod(scope)]:crsMods(scope==="all"?null:scope); const out=[]; ms.forEach(m=>(m.quiz||[]).forEach(q=>out.push(Object.assign({mod:m},q)))); return out; }
function crsQuizStart(scope){
  let pool=crsQuizPool(scope); const n=crsMod(scope)?pool.length:Math.min(15,pool.length);
  pool.sort((a,b)=>{ const ra=CRS.m[a.i]||{n:0,s:0}, rb=CRS.m[b.i]||{n:0,s:0}; const ba=!ra.n?1:ra.s<ra.n?0:2, bb=!rb.n?1:rb.s<rb.n?0:2; return ba-bb||Math.random()-.5; });
  const ids=pool.slice(0,n).map(q=>q.i); const sh=crsShuffle(ids.length,Date.now()%991);
  CQUIZ={scope,ids:sh.map(i=>ids[i]),pos:0,picks:{},ord:{}};
}
function crsQuizView(scope){
  if(!CQUIZ||CQUIZ.scope!==scope) crsQuizStart(scope);
  const Q=CQUIZ, pool=crsQuizPool(scope), back=crsMod(scope)?`#econprep/mod/${scope}`:"#econprep/practise";
  const top=`<div class="pdeck-top"><a class="pback pexit" href="${back}" aria-label="Leave the quiz">✕</a><span class="cprog" aria-hidden="true"><i style="width:${(Q.pos/Math.max(1,Q.ids.length)*100).toFixed(0)}%"></i></span><span class="cpos">${Math.min(Q.pos+1,Q.ids.length)}/${Q.ids.length}</span></div><p class="pdeck-title">Quiz · ${esc(crsMod(scope)?crsMod(scope).t:(prepWeek(scope)||{}).n||"Resources & Incentives")}</p>`;
  if(Q.pos>=Q.ids.length){
    const right=Q.ids.filter(i=>Q.picks[i]===pool.find(q=>q.i===i).c).length;
    if(!Q.scored){ Q.scored=1; const r=CRS.quiz[scope]||(CRS.quiz[scope]={}); r.best=Math.max(r.best||0,right); r.last=right; r.of=Q.ids.length; r.at=Date.now(); crsSave(); if(right===Q.ids.length&&typeof momentumAward==="function") momentumAward("rimf","crs:quiz100:"+scope,25,"Perfect quiz"); }
    const wrong=Q.ids.filter(i=>Q.picks[i]!==pool.find(q=>q.i===i).c).map(i=>pool.find(q=>q.i===i));
    return `${top}<div class="ccard cend"><p class="pc-kicker">Quiz done</p><h2>${right} of ${Q.ids.length} correct</h2>${wrong.length?`<p>Worth another look:</p><ul class="cwhy">${wrong.map(q=>`<li class="no"><b>${pmd(q.q)}</b><br>${pmd(q.a[q.c])}. ${pmd(q.e||"")}</li>`).join("")}</ul>`:`<p>Clean sweep.</p>`}<div class="cend-acts"><button class="pbtn primary" data-crs-quizagain="${scope}" type="button"><b>Try again</b><span>Missed questions come first</span></button><a class="pbtn ghost" href="${back}"><b>Done</b></a></div></div>`;
  }
  const q=pool.find(x=>x.i===Q.ids[Q.pos]); const ord=Q.ord[q.i]||(Q.ord[q.i]=crsShuffle(q.a.length,Q.pos*31+7)); const pk=Q.picks[q.i];
  return `${top}<div class="ccard"><p class="pc-kicker">${esc(q.mod.n)}</p><p class="pq-q">${pmd(q.q)}</p><div class="pq-a">${ord.map(a=>{ let cl=""; if(pk!==undefined){ if(a===q.c) cl="right"; else if(a===pk) cl="wrong"; } return `<button class="${cl}" data-crs-q="${q.i}" data-a="${a}" type="button" ${pk!==undefined?"disabled":""}>${pmd(q.a[a])}</button>`; }).join("")}</div>${pk!==undefined?`<div class="pverdict ${pk===q.c?"y":"n"}"><b>${pk===q.c?"Correct.":"Not quite."}</b> ${pmd(q.e||"")}</div>`:""}</div>
  ${pk!==undefined?`<div class="pdeck-nav"><button class="pnext" data-crs-qnext="1" type="button">${Q.pos+1<Q.ids.length?"Next question":"See result"} ›</button></div>`:""}`;
}

/* ---------- course pages ---------- */
function crsNextDue(){ const today=momDay(); for(const w of PREP_WEEKS) for(const s of w.sessions) if(s.due&&s.due>=today) return {w,s}; return null; }
function crsCountdown(){
  const today=new Date(); today.setHours(0,0,0,0); const nd=crsNextDue(); if(!nd) return "";
  const days=Math.round((new Date(nd.s.due+"T00:00:00")-today)/864e5);
  const dueToday=nd.w.sessions.filter(s=>s.due===nd.s.due);
  return `<div class="res-count live"><b>${days===0?"Today":days===1?"Tomorrow":days}</b><span>${days>1?"days until<br>":""}${dueToday.map(s=>esc(s.t.split(/[:(]/)[0].trim())).join(" · ")}${days===0?" due":""}</span></div>`;
}
/* Big Oz: a module as a picture tile; the thumbnail is the module's first explorer, drawn live and inert */
function crsPoster(m){ const c=m.cards.find(c=>c.k==="explore"&&typeof ECONX!=="undefined"&&ECONX[c.x]); return c?c.x:null; }
function crsTile(m,big){ const s=crsModState(m), x=crsPoster(m), ms=crsMS(m.id), pct=Math.round(Math.min(ms.pos||0,m.cards.length)/m.cards.length*100);
  return `<a class="ctile${big?" big":""} s-${s}" href="#econprep/mod/${m.id}"><span class="ctile-thumb">${x?`<span class="ctile-x" aria-hidden="true" inert>${econxOne(x)}</span>`:`<span class="ctile-ph" aria-hidden="true">${esc(m.n)}</span>`}${s==="done"?`<span class="ctile-badge ok">Done</span>`:s==="started"?`<span class="ctile-badge">Continue</span>`:""}</span>
  <span class="ctile-k">${esc(CRS_KIND[m.kind]||m.kind)} · ${s==="started"?`${pct}%`:`${m.mins||20} min`}</span><b class="ctile-t">${esc(m.n)}: ${esc(m.t)}</b>${s==="started"?`<span class="pmeter" aria-hidden="true"><i style="width:${pct}%"></i></span>`:""}</a>`; }
function crsPlayTile(){ const D=(CRS.cartel||{}), n=Object.keys(D.files||{}).length;
  return `<a class="cplay" href="#econprep/play"><svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><circle cx="20" cy="24" r="12" fill="#D9B56A"/><circle cx="44" cy="24" r="12" fill="#93ABF0"/><circle cx="32" cy="44" r="12" fill="#F28F68"/></svg><span><small>Play · you against two computer firms · 5 min</small><b>Cartel</b><span>${n?`${n} of 6 case files found`:"Will your cartel survive a leniency policy?"}</span></span></a>`; }
function crsHome(nm){
  const cur=PREP_WEEKS.find(w=>prepWeekStatus(w)==="now")||PREP_WEEKS.find(w=>prepWeekStatus(w)==="next")||PREP_WEEKS[0];
  const nx=crsNext(cur.id);
  return `<header class="res-hero"><p class="eyebrow">${nm?`Akwaaba, ${esc(nm)} · `:""}${esc(PREP.course)} · Fall 2026</p><h1>${esc(PREP.title)}</h1>
  <p class="res-sub">Four weekends of microeconomics applied to Africa's resources and markets. Each weekend has its lectures and cases as short interactive modules, with flashcards and quizzes.</p></header>
  ${crsCountdown()}
  ${nx?`<a class="res-next" href="#econprep/mod/${nx.id}"><div><span class="eyebrow">${crsModState(nx)==="started"?"Continue":"Start"} · ${esc(cur.n)}</span><b>${esc(nx.n)}: ${esc(nx.t)}</b><small>${nx.mins||20} min · ${nx.cards.length} cards</small></div><span class="res-next-go" aria-hidden="true">→</span></a>`:""}
  ${crsMods(cur.id).length?`<h2 class="res-h2">${esc(cur.n)}</h2><div class="ctiles">${crsMods(cur.id).map(m=>crsTile(m)).join("")}</div>`:(()=>{ const last=[...PREP_WEEKS].reverse().find(w=>crsMods(w.id).length); return last?`<h2 class="res-h2">${esc(last.n)}</h2><div class="ctiles">${crsMods(last.id).map(m=>crsTile(m)).join("")}</div>`:""; })()}
  ${crsPlayTile()}
  <h2 class="res-h2">Weekends</h2>
  <div class="wgrid">${PREP_WEEKS.map(w=>{ const st=prepWeekStatus(w), p=crsWeekProgress(w.id); const due=w.sessions.filter(s=>s.due&&s.due>=momDay())[0];
    return `<a class="wcard st-${st}" href="#econprep/week/${w.id}"><span class="wtag">${PREP_WEEK_LABEL[st]}</span><span class="wn">${esc(w.n)} · ${prepWeekDates(w)}</span><b>${esc(w.t)}</b>${p.of?`<span class="wprog"><span class="pmeter" aria-hidden="true"><i style="width:${p.n/p.of*100}%"></i></span>${p.n} of ${p.of} modules done</span>`:`<span class="wprog">Materials added when shared</span>`}${due&&st!=="done"?`<small>Due ${new Date(due.due+"T12:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}: ${esc(due.t.split(/[:(]/)[0].trim())}</small>`:""}</a>`; }).join("")}</div>
  ${typeof momentumStrip==="function"?momentumStrip("rimf"):""}
  <a class="pres" href="#econprep/shelf"><span class="eyebrow">Readings and cases</span><b>The course shelf</b><small>Slides, cases and readings, filed by weekend</small></a>
  ${prepIntegrity()}`;
}
function crsWeekView(id){
  const w=prepWeek(id); if(!w) return crsHome();
  const ms=crsMods(id), p=crsWeekProgress(id), st=prepWeekStatus(w);
  const res=prepWeekRes(w).filter(r=>String(r.kind).startsWith("Course "));
  const days={Fri:"Friday",Sat:"Saturday",Sun:"Sunday"}; let cur="", rows="";
  w.sessions.forEach(s=>{ if(s.d!==cur){ cur=s.d; rows+=`<li class="wday">${days[s.d]||s.d}</li>`; }
    const mods=ms.filter(m=>(m.sessions||[]).includes(s.t)||(s.mod&&s.mod.includes(m.id)));
    rows+=`<li class="wsess${s.due?" due":""}"><p class="wst">${s.due?`<span class="wdue">Due</span>`:""}${esc(s.t)}</p>${(s.pts||[]).length?`<ul>${s.pts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}${(s.mod||[]).length?`<div class="wtopics">${s.mod.map(mid=>{const m=crsMod(mid);return m?`<a class="wres wmod" href="#econprep/mod/${mid}">${esc(m.n)}</a>`:"";}).join("")}</div>`:""}</li>`; });
  const card=m=>{ const s=crsModState(m), q=CRS.quiz[m.id]; return `<li><a class="cmod s-${s}" href="#econprep/mod/${m.id}"><span class="cmod-k">${esc(CRS_KIND[m.kind]||m.kind)}</span><b>${esc(m.n)}: ${esc(m.t)}</b><small>${m.mins||20} min · ${m.cards.length} cards${q?` · quiz best ${q.best}/${q.of}`:""}</small><span class="cmod-st">${s==="done"?"Done ✓":s==="started"?"Continue →":"Start →"}</span></a><span class="cmod-more"><a href="#econprep/flash/${m.id}">Flashcards</a><a href="#econprep/quiz/${m.id}">Quiz</a></span></li>`; };
  return `<div class="ptopbar"><a class="pback" href="#econprep" aria-label="Back to the course">‹</a><div><p class="eyebrow">${esc(w.n)} · ${prepWeekDates(w)}</p><b>${esc(w.t)}</b></div><span class="pchip">${PREP_WEEK_LABEL[st]}</span></div>
  ${ms.length?`<section class="wready"><div><b>${p.n} of ${p.of}</b> modules done</div><div class="pmeter" aria-hidden="true"><i style="width:${p.of?p.n/p.of*100:0}%"></i></div>
    <div class="prow"><a class="pbtn ghost" href="#econprep/flash/${id}"><b>All ${esc(w.n)} flashcards</b></a><a class="pbtn ghost" href="#econprep/quiz/${id}"><b>Mixed ${esc(w.n)} quiz</b></a></div></section>
  <h2 class="res-h2">Learn</h2><div class="ctiles">${ms.map(m=>crsTile(m)).join("")}</div>`:`<p class="res-note">Lectures and cases for ${esc(w.n)} will appear here as modules once they're shared.</p>`}
  <h2 class="res-h2">Sessions and deadlines</h2><ol class="wsessions">${rows}</ol>
  ${res.length?`<h2 class="res-h2">Readings and cases</h2><div class="pshelf">${res.map(x=>`<a class="pres" href="#econprep/res/${x.id}"><span class="eyebrow">${esc(x.kind)}</span><b>${esc(x.t)}</b><small>${esc(x.source||"")}${x.mins?` · ${x.mins} min`:""}</small></a>`).join("")}</div>`:""}
  <p class="pfine">Timetable from the syllabus, which may change. Check Canvas for updates. Modules explain the lecture and case materials in our own words; graded work must be your own.</p>`;
}
function crsPractise(){
  const ws=PREP_WEEKS.filter(w=>crsMods(w.id).length);
  return `${prepHead("Practise","Flashcards and quizzes","Short rounds across the weekends. Missed questions and cards you marked \"again\" come back first.")}
  <div class="pcards"><a class="pcard" href="#econprep/flash/all"><b>All flashcards</b><span>${crsFlashPool("all").length} cards · due ones first</span></a><a class="pcard" href="#econprep/quiz/all"><b>Mixed quiz</b><span>15 questions from every module</span></a></div>
  ${ws.map(w=>`<p class="eyebrow sec-label">${esc(w.n)}</p><ol class="ptlist">${crsMods(w.id).map(m=>{ const q=CRS.quiz[m.id]; const fl=crsFlashPool(m.id), ms=fl.filter(c=>(CRS.flash[c.id]||{}).box>=3).length; return `<li class="crow"><span class="ptname">${esc(m.n)}: ${esc(m.t)}<small>${ms}/${fl.length} cards mastered${q?` · quiz best ${q.best}/${q.of}`:""}</small></span><span class="crow-b"><a href="#econprep/flash/${m.id}">Cards</a><a href="#econprep/quiz/${m.id}">Quiz</a></span></li>`; }).join("")}</ol>`).join("")}`;
}
function crsMe(){
  const ms=crsMods(), done=ms.filter(m=>crsModState(m)==="done").length;
  const fl=crsFlashPool("all"), mast=fl.filter(c=>(CRS.flash[c.id]||{}).box>=3).length;
  const solved=Object.keys(CRS.xsolved||{}).length;
  return `${prepHead("Progress","How you're doing",`${done} of ${ms.length} modules done · ${mast} of ${fl.length} flashcards mastered · ${solved} challenges solved`)}
  ${typeof momentumStrip==="function"?momentumStrip("rimf"):""}
  ${typeof ctFiles==="function"?`<section class="pblock"><p class="eyebrow">Case files from Play</p>${ctFiles()}<a class="plink" href="#econprep/play">Play Cartel</a></section>`:""}
  <section class="pblock"><p class="eyebrow">Modules</p><ol class="ptlist">${ms.map(m=>{ const q=CRS.quiz[m.id]; const s=crsModState(m); return `<li><a class="ptrow" href="#econprep/mod/${m.id}"><span class="ptdot" aria-hidden="true" style="${s==="done"?"background:var(--ok);border-color:var(--ok)":s==="started"?"border-color:var(--pc)":""}"></span><span class="ptname">${esc(m.n)}: ${esc(m.t)}<small>${(prepWeek(m.week)||{}).n||""}${q?` · quiz best ${q.best}/${q.of}`:""}</small></span><span class="pchip">${s==="done"?"Done":s==="started"?"In progress":"To do"}</span></a></li>`; }).join("")}</ol></section>
  ${navigator.vibrate?`<button class="devtoggle" data-dev="buzz" type="button">Vibrate when I answer <b>${MOM.buzz?"On":"Off"}</b></button>`:""}
  <div class="pnote"><b>Saved on this device only.</b> Use <i>Save a backup file</i> in the ☰ menu to move your progress to another phone or laptop.</div>`;
}

/* ---------- events ---------- */
function crsRerender(keepScroll){ const y=window.scrollY; renderPrep(); if(keepScroll) window.scrollTo(0,y); }
function crsGo(d){ const m=crsMod(CPLAY.id); if(!m) return; CPLAY.pos=Math.max(0,Math.min(m.cards.length,CPLAY.pos+d)); const ms=crsMS(m.id); ms.pos=Math.max(ms.pos||0,CPLAY.pos);
  if(CPLAY.pos>=m.cards.length&&!ms.done){ ms.done=1; ms.at=Date.now(); if(typeof momentumAward==="function") momentumAward("rimf","crs:mod:"+m.id,30,m.n+" complete"); if(typeof momentumStudy==="function") momentumStudy("rimf",true); }
  crsSave(); renderPrep(); window.scrollTo({top:0}); }
function crsCard4(key){ const [id,pos]=key.split(":"); const m=crsMod(id); return m?m.cards[+pos]:null; }
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-crs-map],[data-crs-nav],[data-crs-step],[data-crs-mcq],[data-crs-reveal],[data-crs-tf],[data-crs-chip],[data-crs-bin],[data-crs-check],[data-crs-ml],[data-crs-mr],[data-crs-mv],[data-crs-flip],[data-crs-fl],[data-crs-flashagain],[data-crs-q],[data-crs-qnext],[data-crs-quizagain],[data-crs-restart]");
  if(!el||!el.closest("#econprepView")) return; const d=el.dataset;
  if(d.crsNav){ crsGo(+d.crsNav); return; }
  if(d.crsMap){ const st=CRS.act[d.crsMap]||(CRS.act[d.crsMap]={}); st.sel=d.n; crsSave(); crsRerender(true); return; }
  if(d.crsRestart){ const ms=crsMS(d.crsRestart); ms.pos=0; Object.keys(CRS.act).forEach(k=>{ if(k.startsWith(d.crsRestart+":")) delete CRS.act[k]; }); CPLAY={id:null,pos:0}; crsSave(); renderPrep(); window.scrollTo({top:0}); return; }
  if(d.crsStep){ const st=CRS.act[d.crsStep]||(CRS.act[d.crsStep]={}); st.shown=(st.shown||0)+1; crsSave(); crsRerender(true); return; }
  if(d.crsMcq){ const c=crsCard4(d.crsMcq), st=CRS.act[d.crsMcq]; if(st.pick!==undefined) return; st.pick=+d.a; crsRecord("c:"+d.crsMcq,st.pick===c.c); crsSave(); crsRerender(true); return; }
  if(d.crsReveal){ const c=crsCard4(d.crsReveal), st=CRS.act[d.crsReveal]||(CRS.act[d.crsReveal]={}); st.ans=NaN; st.raw="—"; crsSave(); crsRerender(true); return; }
  if(d.crsTf){ const c=crsCard4(d.crsTf), st=CRS.act[d.crsTf]; const i=+d.i; if(st.v[i]!==undefined) return; st.v[i]=d.v==="1"; crsRecord("tf:"+d.crsTf+":"+i,st.v[i]===c.items[i].v); crsSave(); crsRerender(true); return; }
  /* sort: tap chip, then tap a box (or the tray) */
  if(d.crsChip!==undefined&&!e.target.closest("[data-crs-bin]>.cbin-in>.cchip.ok")){ const st=CRS.act[d.crsChip]; const i=+d.i;
    /* a chip is already selected and you tap another chip inside a box (or the tray): drop the selected chip there */
    const hostBin=el.closest("[data-crs-bin]"); if(st.sel!==undefined&&st.sel!==i&&hostBin){ if(hostBin.dataset.bin) st.place[st.sel]=hostBin.dataset.bin; else delete st.place[st.sel]; st.sel=undefined; st.checked=false; crsSave(); crsRerender(true); return; }
    if(st.checked){ const c=crsCard4(d.crsChip); if(st.place[i]!==c.items[i].bin){ delete st.place[i]; st.checked=false; st.sel=i; crsSave(); crsRerender(true); return; } }
    st.sel=st.sel===i?undefined:i; crsSave(); crsRerender(true); return; }
  if(d.crsBin!==undefined){ const st=CRS.act[d.crsBin]; if(st&&st.sel!==undefined){ if(d.bin) st.place[st.sel]=d.bin; else delete st.place[st.sel]; st.sel=undefined; st.checked=false; crsSave(); crsRerender(true); } return; }
  if(d.crsCheck){ const c=crsCard4(d.crsCheck), st=CRS.act[d.crsCheck]; st.checked=true;
    let ok=false; if(c.k==="sort") ok=c.items.every((it,i)=>st.place[i]===it.bin); else if(c.k==="match") ok=c.pairs.every((p,i)=>Number(st.pair[i])===i); else if(c.k==="order") ok=st.list.every((v,i)=>v===i);
    if(!st.recorded){ st.recorded=1; crsRecord("x:"+d.crsCheck,ok); } crsSave(); crsRerender(true); return; }
  if(d.crsMl){ const st=CRS.act[d.crsMl], i=+d.i; if(st.pair[i]!==undefined){ delete st.pair[i]; st.checked=false; st.selL=undefined; } else st.selL=st.selL===i?undefined:i; crsSave(); crsRerender(true); return; }
  if(d.crsMr){ const st=CRS.act[d.crsMr], j=+d.j; const left=Object.keys(st.pair).find(k=>Number(st.pair[k])===j);
    if(left!==undefined){ delete st.pair[left]; st.checked=false; } else if(st.selL!==undefined){ st.pair[st.selL]=j; st.selL=undefined; st.checked=false; } crsSave(); crsRerender(true); return; }
  if(d.crsMv){ const st=CRS.act[d.crsMv], p=+d.pos, q=p+(+d.d); if(q<0||q>=st.list.length) return; [st.list[p],st.list[q]]=[st.list[q],st.list[p]]; st.checked=false; crsSave(); crsRerender(true); return; }
  if(d.crsFlip){ CFLASH.flip=!CFLASH.flip; renderPrep(); return; }
  if(d.crsFl){ const id=CFLASH.ids[CFLASH.pos], s=CRS.flash[id]||(CRS.flash[id]={box:0,due:0});
    if(d.crsFl==="got"){ s.box=Math.min(5,(s.box||0)+1); s.due=Date.now()+[0,1,2,4,7,14][s.box]*864e5; CFLASH.got++; if(s.box===3&&typeof momentumAward==="function") momentumAward("rimf","crs:fl:"+id,3,"Flashcard mastered"); }
    else { s.box=0; s.due=Date.now(); CFLASH.again++; CFLASH.ids.push(id); }
    CFLASH.pos++; CFLASH.flip=false; crsSave(); renderPrep(); return; }
  if(d.crsFlashagain){ CFLASH=null; renderPrep(); return; }
  if(d.crsQ){ const q=crsQuizPool(CQUIZ.scope).find(x=>x.i===d.crsQ); if(CQUIZ.picks[q.i]!==undefined) return; CQUIZ.picks[q.i]=+d.a; crsRecord(q.i,+d.a===q.c); renderPrep(); return; }
  if(d.crsQnext){ CQUIZ.pos++; renderPrep(); window.scrollTo({top:0}); return; }
  if(d.crsQuizagain){ CQUIZ=null; renderPrep(); return; }
});
document.addEventListener("submit",e=>{ const f=e.target.closest("[data-crs-calc]"); if(!f) return; e.preventDefault();
  const key=f.dataset.crsCalc, c=crsCard4(key), raw=f.querySelector("input").value.trim(); const v=parseFloat(raw.replace(/[, GH₵$%]/g,"").replace(/^−/,"-")); if(!isFinite(v)) return;
  const st=CRS.act[key]||(CRS.act[key]={}); st.ans=v; st.raw=raw; crsRecord("calc:"+key,Math.abs(v-c.ans)<=(c.tol||0.001)+1e-9); crsSave(); crsRerender(true); });
/* drag-and-drop for sort chips and order rows (pointer events; taps still work) */
(function(){
  let drag=null;
  document.addEventListener("pointerdown",e=>{
    const chip=e.target.closest(".cchip:not([disabled])"), grip=e.target.closest(".cgrip");
    if(!chip&&!grip) return; if(!e.target.closest("#econprepView")) return;
    const src=chip||grip.closest("li"); const r=src.getBoundingClientRect();
    drag={chip,grip,src,x0:e.clientX,y0:e.clientY,dx:e.clientX-r.left,dy:e.clientY-r.top,moved:false,ghost:null,id:e.pointerId};
  });
  document.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id) return;
    if(!drag.moved&&Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<8) return;
    if(!drag.moved){ drag.moved=true; const g=drag.src.cloneNode(true); g.classList.add("cghost"); g.style.width=drag.src.getBoundingClientRect().width+"px"; document.body.appendChild(g); drag.ghost=g; drag.src.classList.add("cdragging"); }
    e.preventDefault(); drag.ghost.style.transform=`translate(${e.clientX-drag.dx}px,${e.clientY-drag.dy}px)`;
    document.querySelectorAll(".cbin.over,.ctray.over").forEach(x=>x.classList.remove("over"));
    const under=document.elementFromPoint(e.clientX,e.clientY); const bin=under&&under.closest("[data-crs-bin]"); if(drag.chip&&bin) bin.classList.add("over");
  },{passive:false});
  document.addEventListener("pointerup",e=>{
    if(!drag||e.pointerId!==drag.id) return; const D=drag; drag=null;
    if(!D.moved) return; if(D.ghost) D.ghost.remove(); D.src.classList.remove("cdragging");
    document.querySelectorAll(".cbin.over,.ctray.over").forEach(x=>x.classList.remove("over"));
    const under=document.elementFromPoint(e.clientX,e.clientY);
    if(D.chip){ const bin=under&&under.closest("[data-crs-bin]"); const key=D.chip.dataset.crsChip, st=CRS.act[key];
      if(bin&&st){ const i=+D.chip.dataset.i; if(bin.dataset.bin) st.place[i]=bin.dataset.bin; else delete st.place[i]; st.sel=undefined; st.checked=false; crsSave(); crsRerender(true); } }
    else { const li=under&&under.closest(".corder li"); const ol=D.src.closest(".corder"); if(li&&ol&&li.parentNode===ol){ const key=ol.dataset.crsOlist, st=CRS.act[key]; const from=[...ol.children].indexOf(D.src), to=[...ol.children].indexOf(li); if(from>-1&&to>-1&&from!==to){ const [x]=st.list.splice(from,1); st.list.splice(to,0,x); st.checked=false; crsSave(); crsRerender(true); } } }
    const sup=ev=>{ ev.stopPropagation(); ev.preventDefault(); }; document.addEventListener("click",sup,{capture:true,once:true}); setTimeout(()=>document.removeEventListener("click",sup,{capture:true}),50);
  });
  document.addEventListener("pointercancel",()=>{ if(drag&&drag.ghost) drag.ghost.remove(); if(drag) drag.src.classList.remove("cdragging"); drag=null; });
})();
/* keyboard in the module player: arrows move, Space flips flashcards */
document.addEventListener("keydown",e=>{
  if(!document.querySelector(".cplayer,.cflash")) return; const t=e.target; if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
  if(e.key==="ArrowRight"&&document.querySelector(".cplayer")){ e.preventDefault(); crsGo(1); }
  else if(e.key==="ArrowLeft"&&document.querySelector(".cplayer")){ e.preventDefault(); crsGo(-1); }
  else if(e.key===" "&&document.querySelector(".cflash")&&!(CFLASH&&CFLASH.flip)){ e.preventDefault(); CFLASH.flip=true; renderPrep(); }
});

document.addEventListener("keydown",e=>{ const g=e.target.closest&&e.target.closest("[data-crs-map]"); if(!g||(e.key!=="Enter"&&e.key!==" ")) return; e.preventDefault(); e.stopPropagation(); g.dispatchEvent(new MouseEvent("click",{bubbles:true})); });
