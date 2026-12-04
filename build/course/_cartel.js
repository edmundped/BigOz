/* ===================== Big Oz · CARTEL (you against two computer firms) =====================
   Six quarters in a fictional cement market. Each quarter every firm keeps the cartel price,
   undercuts it, or confesses to the competition authority. A dawn raid can come at any time;
   its risk rises each quarter. With leniency on, the first firm to confess pays no fine.
   Numbers are illustrative. The randomness (raids, the computer firms' coin flips, who reaches
   the authority first) comes from one seed, so a challenge code replays the same game.
   State: CRS.cartel = {files:{ending:1}, runs, best, codes:[{code,name,score,seed,len}], cur}  */
const CT_ROUNDS=6, CT_RISK=[0.08,0.12,0.17,0.22,0.28,0.34], CT_FINE=100, CT_AFTER=10;
const CT_FIRMS={you:{n:"You",ini:"Y",c:"#D9B56A"},k:{n:"Kente Cement",ini:"K",c:"#93ABF0",who:"Steady. Keeps its word, but punishes a cheat."},v:{n:"Volta Blocks",ini:"V",c:"#F28F68",who:"Sharp. Watches the raid risk and its own back."}};
const CT_MOVE={keep:"kept the price",cut:"undercut",conf:"confessed"};
const CT_END={
  quiet:{t:"The long quiet",l:"A cartel that is never tested can look stable.",sub:"Six quarters, no raid, no confession."},
  informer:{t:"The informer",l:"Leniency turns a stable cartel into a race to confess.",sub:"You reached the authority first."},
  bag:{t:"Left holding the bag",l:"Under leniency, the fear of being second is what breaks a cartel.",sub:"A rival confessed before you did."},
  raid:{t:"Caught napping",l:"Without a confession, detection rests on luck and the raid rate.",sub:"A dawn raid found the cartel."},
  war:{t:"Price war",l:"Collusion is fragile: one undercut invites punishment, and the price falls.",sub:"Undercutting two quarters running broke the cartel."},
  martyr:{t:"Fined anyway",l:"Without leniency, confessing only buys a fine, so a cartel can hold.",sub:"You confessed with leniency off."}
};
let CT=null;
function ctData(){ return CRS.cartel||(CRS.cartel={files:{},runs:0,best:null,codes:[],cur:null}); }
function ctRng(seed){ let a=seed>>>0; return ()=>{ a=(a+0x6D2B79F5)>>>0; let t=a; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; }
function ctDraws(seed){ const r=ctRng(seed), d=[]; for(let i=0;i<CT_ROUNDS;i++) d.push({raid:r(),k:r(),k2:r(),v:r(),v2:r(),first:r()}); return d; }
function ctWeekSeed(){ const d=new Date(); const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())); const day=t.getUTCDay()||7; t.setUTCDate(t.getUTCDate()+4-day); const y=t.getUTCFullYear(); const wk=Math.ceil(((t-Date.UTC(y,0,1))/864e5+1)/7); return (y*100+wk)*7919%2147483647; }
function ctNew(seed,len,from){ CT={seed:seed>>>0,len:!!len,from:from||null,draws:ctDraws(seed>>>0),round:0,hist:[],tot:{you:0,k:0,v:0},fines:{you:0,k:0,v:0},phase:"pick",pick:null,ending:null}; ctData().cur=CT; crsSave(); }
/* ---- challenge codes: BO-<seed36>-<L|N><score>-<check> ---- */
function ctCheck(s){ let h=7; for(const ch of s) h=(h*31+ch.charCodeAt(0))%1296; return h.toString(36).toUpperCase().padStart(2,"0"); }
function ctCode(seed,len,score){ const body=`${seed.toString(36).toUpperCase()}-${len?"L":"N"}${score<0?"M"+(-score):score}`; return `BO-${body}-${ctCheck(body)}`; }
function ctParse(code){ const m=String(code||"").trim().toUpperCase().match(/^BO-([0-9A-Z]{1,7})-([LN])(M?)(\d{1,4})-([0-9A-Z]{2})$/); if(!m) return null;
  const body=`${m[1]}-${m[2]}${m[3]}${m[4]}`; if(ctCheck(body)!==m[5]) return null;
  return {seed:parseInt(m[1],36),len:m[2]==="L",score:(m[3]?-1:1)*+m[4],code:`BO-${body}-${m[5]}`}; }
/* ---- the computer firms ---- */
function ctLast(){ return CT.hist[CT.hist.length-1]||null; }
function ctCheated(id){ return CT.hist.some(h=>h.m[id]==="cut"); }
function ctAI(id){
  const d=CT.draws[CT.round], r=CT_RISK[CT.round], last=ctLast(), late=CT.round>=2;
  const othersCut=last&&Object.keys(last.m).some(o=>o!==id&&last.m[o]==="cut");
  if(id==="k"){ /* Steady: tit for tat; confesses only late, when the risk is high or it has been cheated */
    if(CT.len&&late&&d.k2<(r>=0.28?0.45:0)+(ctCheated("you")||ctCheated("v")?0.2:0)) return "conf";
    if(othersCut) return d.k<0.8?"cut":"keep";
    return "keep";
  }
  /* Sharp: tempted to cheat early, races to confess as the risk climbs */
  if(CT.len&&CT.round>=1&&d.v2<r*1.5+(ctCheated("you")?0.15:0)) return "conf";
  if(othersCut) return d.v<0.6?"cut":"keep";
  return d.v<(CT.round===1?0.3:0.12)?"cut":"keep";
}
function ctProfits(m){ const ids=["you","k","v"], cut=ids.filter(i=>m[i]==="cut"); const p={};
  ids.forEach(i=>{ if(!cut.length) p[i]=40; else if(cut.length===1) p[i]=m[i]==="cut"?60:20; else p[i]=m[i]==="cut"?25:10; }); return p; }
function ctPlay(you){
  const m={you,k:ctAI("k"),v:ctAI("v")}, d=CT.draws[CT.round], p=ctProfits(m);
  Object.keys(p).forEach(i=>CT.tot[i]+=p[i]);
  const conf=["you","k","v"].filter(i=>m[i]==="conf");
  let ev=null, order=[];
  if(conf.length){ order=conf.slice(); if(order.length>1&&d.first<0.5) order.reverse(); ev="conf"; }
  else if(d.raid<CT_RISK[CT.round]) ev="raid";
  const last=ctLast(), war=!ev&&last&&Object.values(last.m).includes("cut")&&Object.values(m).includes("cut");
  const h={round:CT.round,m,p,ev:ev||(war?"war":null),order,fine:{you:0,k:0,v:0}};
  if(ev){ ["you","k","v"].forEach(i=>{ let f=CT_FINE; if(CT.len&&order[0]===i) f=0; else if(CT.len&&order[1]===i) f=CT_FINE/2; h.fine[i]=f; CT.fines[i]+=f; CT.tot[i]-=f; }); }
  CT.hist.push(h); CT.round++; CT.pick=null;
  const over=!!h.ev||CT.round>=CT_ROUNDS;
  if(over){ const left=CT_ROUNDS-CT.round; if(h.ev) ["you","k","v"].forEach(i=>CT.tot[i]+=left*CT_AFTER); h.after=h.ev?left:0;
    CT.ending=!h.ev?"quiet":h.ev==="war"?"war":h.ev==="raid"?"raid":order[0]==="you"?(CT.len?"informer":"martyr"):"bag";
    CT.phase="over"; ctFinish(); }
  else CT.phase="reveal";
  ctData().cur=CT.phase==="over"?null:CT; crsSave();
}
function ctFinish(){ const D=ctData(); const first=!D.files[CT.ending]; D.files[CT.ending]=1; D.runs++; D.best=D.best==null?CT.tot.you:Math.max(D.best,CT.tot.you);
  CT.code=ctCode(CT.seed,CT.len,CT.tot.you);
  if(CT.from&&!D.codes.some(c=>c.code===CT.from.code)) D.codes.push({code:CT.from.code,name:CT.from.name||"",score:CT.from.score,seed:CT.from.seed,len:CT.from.len});
  if(!D.codes.some(c=>c.code===CT.code)) D.codes.push({code:CT.code,name:"You",score:CT.tot.you,seed:CT.seed,len:CT.len,mine:1});
  if(typeof momentumAward==="function"){ momentumAward("rimf","cartel:first",20,"First Cartel game"); if(first) momentumAward("rimf","cartel:end:"+CT.ending,10,"New case file: "+CT_END[CT.ending].t); }
  if(typeof momentumStudy==="function") momentumStudy("rimf",true);
  crsSave(); }
/* ---- views ---- */
function ctAv(id,sz){ const f=CT_FIRMS[id]; return `<span class="ct-av" style="--c:${f.c};width:${sz||36}px;height:${sz||36}px" aria-hidden="true">${f.ini}</span>`; }
function ctRisk(){ const r=CT_RISK[Math.min(CT.round,CT_ROUNDS-1)]; return `<div class="ct-risk"><div><span>Chance of a dawn raid this quarter</span><b>${Math.round(r*100)}%</b></div><span class="ct-bar" aria-hidden="true"><i style="width:${r*100/0.4}%"></i></span></div>`; }
function ctFiles(){ const D=ctData(); return `<div class="ct-files">${Object.keys(CT_END).map(k=>D.files[k]?`<div class="ct-file on"><b>${esc(CT_END[k].t)}</b></div>`:`<div class="ct-file"><span aria-hidden="true">?</span><span class="sr">Ending not found yet</span></div>`).join("")}</div><p class="pfine">${Object.keys(D.files).length} of ${Object.keys(CT_END).length} endings found. Each new ending is a case file worth 10 points.</p>`; }
function ctWeekBoard(){ const D=ctData(), seed=ctWeekSeed(), rows=D.codes.filter(c=>c.seed===seed);
  if(!rows.length) return `<p class="pfine">No results for this week's game yet. Play it, then paste classmates' codes to compare.</p>`;
  const lo=Math.min(-100,...rows.map(r=>r.score)), hi=Math.max(240,...rows.map(r=>r.score)), X=v=>14+(v-lo)/(hi-lo)*292;
  return `<svg class="ct-board" viewBox="0 0 320 70" role="img" aria-label="This week's scores: ${rows.map(r=>`${esc(r.name||"Classmate")} ${r.score}`).join(", ")}"><path d="M14 40H306" stroke="currentColor" stroke-opacity=".25"/>${rows.map(r=>`<circle cx="${X(r.score).toFixed(1)}" cy="40" r="${r.mine?7:5}" fill="${r.mine?"var(--indigo)":"var(--ink-3)"}"/><text x="${X(r.score).toFixed(1)}" y="${r.mine?24:62}" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">${esc((r.name||"·").slice(0,10))} ${r.score}</text>`).join("")}</svg>`; }
function ctLobby(){
  const D=ctData(), cur=D.cur&&D.cur.phase!=="over"?D.cur:null;
  return `${prepHead("Play","Cartel","You run a cement firm in a fictional town. Two computer-run rivals have agreed to fix prices with you. Six quarters. Will the cartel last?")}
  <section class="ct-lobby">
    <div class="ct-rivals">${["k","v"].map(id=>`<div class="ct-rival">${ctAv(id,40)}<div><b>${CT_FIRMS[id].n}</b><small>${CT_FIRMS[id].who}</small></div></div>`).join("")}</div>
    ${cur?`<button class="pbtn primary" data-ct="resume" type="button"><b>Carry on: quarter ${cur.round+1} of ${CT_ROUNDS}</b><span>${cur.len?"Leniency on":"Leniency off"}</span></button>`:""}
    <div class="ct-len" role="group" aria-label="Leniency policy"><button type="button" data-ct-len="1" aria-pressed="${!(D.lenOff)}">Leniency on</button><button type="button" data-ct-len="0" aria-pressed="${!!D.lenOff}">Leniency off</button></div>
    <p class="pfine">${D.lenOff?"Off: every firm caught pays the full fine, even one that confesses.":"On: the first firm to confess pays no fine, the second pays half."}</p>
    <button class="pbtn primary" data-ct="new" type="button"><b>New game</b><span>About 5 minutes · numbers are illustrative</span></button>
    <button class="pbtn ghost" data-ct="week" type="button"><b>This week's cohort game</b><span>Everyone gets the same rivals and raids this week</span></button>
  </section>
  <section class="pblock"><p class="eyebrow">Have a classmate's code?</p>
    <form class="ct-codeform" data-ct-form="1"><label class="sr" for="ctCode">Challenge code</label><input id="ctCode" name="code" placeholder="BO-…" autocomplete="off" autocapitalize="characters" spellcheck="false"><label class="sr" for="ctName">Their first name (optional)</label><input id="ctName" name="who" placeholder="Their name (optional)" autocomplete="off"><button class="cbtn" type="submit">Play their game</button></form>
    <p class="ct-msg" role="status" aria-live="polite"></p></section>
  <section class="pblock"><p class="eyebrow">This week's cohort game</p>${ctWeekBoard()}</section>
  <section class="pblock"><p class="eyebrow">Case files</p>${ctFiles()}</section>`;
}
function ctTop(){ return `<div class="ct-top"><a class="pback" href="#econprep/play" aria-label="Leave the game">✕</a><p>Cartel · quarter ${Math.min(CT.round+1,CT_ROUNDS)} of ${CT_ROUNDS}</p><span class="ct-chip${CT.len?" on":""}">Leniency ${CT.len?"on":"off"}</span></div>`; }
function ctTotals(){ return `<div class="ct-tot">${["you","k","v"].map(id=>`<div>${ctAv(id,28)}<span>${CT_FIRMS[id].n}</span><b>${CT.tot[id]}</b></div>`).join("")}</div>`; }
function ctPickView(){
  const last=ctLast();
  const opt=(k,t,s)=>`<button class="ct-opt" type="button" data-ct-pick="${k}" aria-pressed="${CT.pick===k}"><span class="ct-dot" aria-hidden="true"></span><span><b>${t}</b><small>${s}</small></span></button>`;
  return `<div class="ct-stage">${ctTop()}
  <h1 class="ct-h">Your move</h1>
  <p class="ct-sub">${last?`Last quarter: ${["k","v"].map(id=>`${CT_FIRMS[id].n} ${CT_MOVE[last.m[id]]}`).join(", ")}.`:"Everyone shook hands on the cartel price. Profits are 40 each a quarter if it holds."}</p>
  ${ctRisk()}
  <div class="ct-opts">${opt("keep","Keep the cartel price","40 each if everyone keeps it")}${opt("cut","Undercut quietly","60 for you if only you cut; rivals may punish next quarter")}${opt("conf","Confess to the authority",CT.len?"The first to confess pays no fine. The game ends.":"Leniency is off: you will be fined like everyone else.")}</div>
  ${ctTotals()}
  <button class="ct-go" type="button" data-ct="lock" ${CT.pick?"":"disabled"}>${CT.pick?"Lock my move":"Choose a move"}</button></div>`;
}
function ctRevealView(){
  const h=ctLast(), ev=h.ev;
  const head=ev==="raid"?"Dawn raid at three cement makers":ev==="conf"?(h.order.length>1?"Two firms race to the authority's door":`${CT_FIRMS[h.order[0]].n==="You"?"Your firm":CT_FIRMS[h.order[0]].n} hands the cartel to the authority`):ev==="war"?"Cement prices tumble as the cartel splits":Object.values(h.m).includes("cut")?"Whispers of discounting on the building sites":"Another quiet quarter at the cement works";
  const row=id=>{ const f=h.fine[id]; return `<div class="ct-row${ev==="conf"&&h.order[0]===id&&CT.len?" first":""}">${ctAv(id,38)}<div><b>${id==="you"?"You":CT_FIRMS[id].n} ${CT_MOVE[h.m[id]]}</b><small>Profit ${h.p[id]}${ev&&ev!=="war"?` · ${f===0?(CT.len&&h.order[0]===id?"first to confess: no fine":"no fine"):`fined ${f}`}`:""}</small></div><b class="${h.p[id]-f<0?"neg":"pos"}">${h.p[id]-f>=0?"+":""}${h.p[id]-f}</b></div>`; };
  return `<div class="ct-stage">${ctTop()}
  <div class="ct-paper"><p>The Savanna Times · illustrative</p><h1>${head}</h1></div>
  <div class="ct-rows">${row("you")}${row("k")}${row("v")}</div>
  ${ctTotals()}
  ${CT.phase==="over"?`<p class="ct-sub">${ev?`The cartel is over. The remaining ${h.after} quarter${h.after===1?"":"s"} pay ${CT_AFTER} each at the competitive price.`:"Six quarters done."}</p><button class="ct-go" type="button" data-ct="debrief">See the debrief</button>`:`<button class="ct-go" type="button" data-ct="next">Next quarter</button>`}</div>`;
}
function ctDebrief(){
  const e=CT_END[CT.ending], h=ctLast(), D=ctData(), caught=h.ev==="raid"||h.ev==="conf";
  const theirs=CT.from?`<div class="ct-vs"><b>${esc(CT.from.name||"Your classmate")}: ${CT.from.score}</b><b>You: ${CT.tot.you}</b><small>Same rivals, same raids, ${CT.from.len===CT.len?"same leniency":"different leniency"}.</small></div>`:"";
  const ledger=[["Cement buyers",caught||h.ev==="war"?"Prices fall back to cost":"Paid the cartel price all year",caught||h.ev==="war"?"pos":"neg"],
    ["You",`${CT.tot.you} in total${CT.fines.you?`, after a fine of ${CT.fines.you}`:""}`,CT.tot.you>=CT.tot.k&&CT.tot.you>=CT.tot.v?"pos":"neg"],
    [CT_FIRMS.k.n,`${CT.tot.k}${CT.fines.k?` (fined ${CT.fines.k})`:""}`,""],[CT_FIRMS.v.n,`${CT.tot.v}${CT.fines.v?` (fined ${CT.fines.v})`:""}`,""],
    ["The authority",h.ev==="conf"?"Proof handed over, no long probe":h.ev==="raid"?"Caught them, at the cost of a raid":"Found nothing",h.ev==="conf"?"pos":""]];
  const full=CT_ROUNDS*40, traded=CT.ending==="quiet"?"Nothing this time, but the risk of a fine hung over every quarter.":`The cartel could have paid ${full} over the year. You finished on ${CT.tot.you}.`;
  return `<div class="ct-deb">
  <p class="eyebrow">Cartel · debrief</p><h1>${esc(e.t)}</h1><p class="ct-sub">${esc(e.sub)}</p>
  <div class="ct-lesson"><b>${esc(e.l)}</b><a href="#econprep/mod/w1l2">Revisit in Lecture 2: market power and cartels →</a></div>
  ${theirs}
  <section class="ct-ledger"><p class="eyebrow">Who gained, who paid</p><dl>${ledger.map(r=>`<dt>${esc(r[0])}</dt><dd class="${r[2]}">${esc(r[1])}</dd>`).join("")}</dl><p>${esc(traded)}</p></section>
  <section class="ct-codebox"><p class="eyebrow">Challenge your cohort</p><p>Classmates who enter this code play the same rivals and raids, and see their result next to yours.</p>
    <div class="ct-coderow"><output class="ct-code">${CT.code}</output><button class="cbtn" type="button" data-ct-copy="${CT.code}">Copy</button></div>
    <a class="plink" href="https://wa.me/?text=${encodeURIComponent(`Beat my Cartel score in Big Oz (${CT.tot.you}). Code: ${CT.code}`)}" target="_blank" rel="noopener">Share on WhatsApp</a>
    <p class="ct-msg" role="status" aria-live="polite"></p></section>
  <section class="pblock"><p class="eyebrow">Case files</p>${ctFiles()}</section>
  <div class="prow"><a class="pbtn ghost" href="#econprep/play"><b>Done</b></a><button class="pbtn primary" type="button" data-ct="flip"><b>Replay with leniency ${CT.len?"off":"on"}</b><span>Same rivals, same raids</span></button></div></div>`;
}
function cartelView(){
  const D=ctData(); if(!CT&&D.cur&&PR.id) CT=D.cur;
  if(PR.id==="game"&&CT) return CT.phase==="pick"?ctPickView():ctRevealView();
  if(PR.id==="debrief"&&CT&&CT.ending) return ctDebrief();
  return ctLobby();
}
function ctGo(sub){ location.hash="#econprep/play"+(sub?"/"+sub:""); }
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-ct],[data-ct-pick],[data-ct-len],[data-ct-copy]"); if(!el||!el.closest("#econprepView")) return; const d=el.dataset, D=ctData();
  if(d.ctLen!==undefined){ D.lenOff=d.ctLen==="0"; crsSave(); crsRerender(true); return; }
  if(d.ctPick){ CT.pick=d.ctPick; crsRerender(true); return; }
  if(d.ctCopy){ const msg=el.closest("section").querySelector(".ct-msg"); const done=()=>{ if(msg) msg.textContent="Copied."; };
    try{ navigator.clipboard.writeText(d.ctCopy).then(done,()=>{ if(msg) msg.textContent="Select the code and copy it."; }); }catch(_){ if(msg) msg.textContent="Select the code and copy it."; } return; }
  const a=d.ct;
  if(a==="new"){ ctNew(Math.floor(Math.random()*2e9),!D.lenOff); ctGo("game"); }
  else if(a==="week"){ ctNew(ctWeekSeed(),true); ctGo("game"); }
  else if(a==="resume"){ CT=D.cur; ctGo("game"); }
  else if(a==="lock"&&CT&&CT.pick){ ctPlay(CT.pick); crsRerender(); window.scrollTo({top:0}); }
  else if(a==="next"){ CT.phase="pick"; ctData().cur=CT; crsSave(); crsRerender(); window.scrollTo({top:0}); }
  else if(a==="debrief"){ ctGo("debrief"); }
  else if(a==="flip"&&CT){ const from=CT.from; ctNew(CT.seed,!CT.len,from); ctGo("game"); }
});
document.addEventListener("submit",e=>{
  const f=e.target.closest("[data-ct-form]"); if(!f) return; e.preventDefault();
  const c=ctParse(f.elements.code.value), msg=f.parentNode.querySelector(".ct-msg");
  if(!c){ msg.textContent="That code doesn't look right. It starts with BO- and has three parts."; return; }
  c.name=(f.elements.who.value||"").trim().slice(0,20); ctNew(c.seed,c.len,c); ctGo("game");
});
