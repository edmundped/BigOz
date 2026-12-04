/* @course crs */
/* ---- crs_psdrill: Problem Set 1 drill, a fresh illustrative problem on every tap ----
   Seeded generator (mulberry32) so each problem has a number you can return to.
   Monopoly: P = a − bQ, MC = c, chosen so Qm = k is whole: a = c + 2bk; Qc = 2k; Pm = c + bk; DWL = b·k²/2.
   Pollution: P = a − bQ, PMC = d + eQ, MEC = t = (b + e)·m: Q* whole, Qm = Q* + m; DWL = ½·m·t; tax = t.
   HHI: 4–7 firms, whole-number shares summing to 100; ΔHHI = 2·si·sj; Lecture 2 screen: post > 1,800 and Δ > 100. */
ECONX.crs_psdrill={
  prompt:"Tap New problem for a fresh illustrative question. Work it on paper, type your answer and check it. Wrong answers get a hint about the likely slip.",
  html(){
    return `<div class="econx-wrap pd">
      ${EX.seg("pdm",[["mono","Monopoly DWL"],["ext","Pollution DWL"],["hhi","HHI merger"]],"mono")}
      <div class="pd-card">
        <p class="pd-no"></p>
        <p class="pd-q"></p>
      </div>
      ${EX.svg(300,200,"Diagram of the current practice problem","<g class='pd-g'></g>")}
      <label class="pd-lab" for="pd-in">Your answer <span class="pd-unit"></span></label>
      <div class="ccalc pd-row">
        <input id="pd-in" class="pd-in" type="text" inputmode="decimal" autocomplete="off" placeholder="Type a number">
        <button type="button" class="cbtn pd-check">Check</button>
      </div>
      <div class="pd-tools">
        <button type="button" class="plink pd-show">Show solution</button>
        <button type="button" class="plink pd-new">New problem ↻</button>
      </div>
      ${EX.read([["Right in a row","pd-streak"],["Solved this session","pd-solved"]])}
      <div class="econx-hint"></div>
      <ol class="pd-sol" hidden></ol>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const $=s=>el.querySelector(s), N=EX.n;
    let mode="mono", seed=645, prob=null, streak=0, solved=0, tries=0, open=false, shown=false;
    const P=EX.plot({x:44,y:30,w:240,h:136,xr:[0,1],yr:[0,1]});
    function rng(sd){ let a=sd>>>0; return ()=>{ a=(a+0x6D2B79F5)>>>0; let t=a; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; }
    const pick=(r,arr)=>arr[Math.floor(r()*arr.length)];
    const lin=(a,b)=>"P = "+N(a)+" − "+(b===1?"":N(b))+"Q";
    const up=(d,e)=>N(d)+" + "+(e===1?"":N(e))+"Q";
    function ticks(max){ const raw=max/4, p=Math.pow(10,Math.floor(Math.log10(raw))), m=raw/p, st=(m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*p; const t=[]; for(let v=0;v<=max+1e-9;v+=st) t.push(Math.round(v*100)/100); return t; }

    /* ---------- generators ---------- */
    function genMono(r){
      const b=pick(r,[1,1,2,4]), c=pick(r,[10,20,30,40,50]); let k=pick(r,[10,12,15,20,25,30,40]); if(b%2===1&&k%2===1) k+=1;
      const a=c+2*b*k, Qc=2*k, Pm=c+b*k, dwl=b*k*k/2, mk=pick(r,["mobile data bundles","a toll road","cement in a landlocked region","an airline route","broadband in a small town","bank transfer services"]);
      const tg=r()<.6?"dwl":(r()<.5?"pm":"qm");
      const ask={dwl:"Find the deadweight loss of monopoly.",pm:"Find the monopoly price.",qm:"Find the monopoly output."}[tg];
      const ans={dwl,pm:Pm,qm:k}[tg];
      const traps=[];
      if(tg==="dwl"){ traps.push([2*dwl,"That is twice the answer: did you forget the ½ in the triangle?"]); traps.push([k*Pm/2,"It looks as if you used the price itself as the height. The height is Pm − MC."]); traps.push([Qc*(Pm-c)/2,"The base is the LOST output, Qc − Qm, not the whole competitive output."]); }
      if(tg==="pm"){ traps.push([c,"That is MR (= MC) at Qm. Read the price off the DEMAND curve at Qm."]); traps.push([a-b*Qc,"That is the competitive price (P = MC). The monopolist restricts output first."]); }
      if(tg==="qm"){ traps.push([Qc,"That is the competitive output (P = MC). A monopolist sets MR = MC, which gives half of it."]); }
      return {mode:"mono",a,b,c,k,Qc,Pm,dwl,tg,ans,unit:tg==="qm"?"units":"GH₵",traps,
        q:`Illustrative market for ${mk}: demand ${lin(a,b)}, constant marginal cost MC = ${c}. ${ask}`,
        steps:[["MR",`MR = ${a} − ${2*b}Q (same intercept, twice the slope).`],
               ["MR = MC",`${a} − ${2*b}Q = ${c}, so Qm = ${a-c} ÷ ${2*b} = ${k}.`],
               ["Price from demand",`Pm = ${a} − ${b===1?"":b+" × "}${k} = ${Pm}.`],
               ["Competitive output",`P = MC: ${a} − ${b===1?"":b}Q = ${c}, so Qc = ${Qc}.`],
               ["DWL",`½ × (${Qc} − ${k}) × (${Pm} − ${c}) = ${N(dwl,dwl%1?1:0)}.`]],
        final:{dwl:`DWL = GH₵ ${N(dwl,dwl%1?1:0)}`,pm:`Pm = GH₵ ${Pm}`,qm:`Qm = ${k}`}[tg]};
    }
    function genExt(r){
      const b=pick(r,[1,1,2]), e=pick(r,[1,1,2]), s=b+e; let m=pick(r,[4,5,6,8,10]); if((s*m*m)%2) m+=1;
      const Qs=pick(r,[10,15,20,25,30,40]), Qm=Qs+m, t=s*m, d=pick(r,[10,20,30,40]), a=d+s*Qm;
      const dwl=m*t/2, Pd=a-b*Qs, keep=Pd-t, rev=t*Qs, mk=pick(r,["a cement plant (dust)","a gold processor (mercury in rivers)","a cassava starch factory (waste water)","a sawmill (smoke)","a quarry (dust and noise)"]);
      const u=r(), tg=u<.35?"qs":(u<.75?"dwl":"rev");
      const ask={qs:"Find the efficient output Q*.",dwl:"Find the deadweight loss of the externality.",rev:"A Pigouvian tax is set. Find the tax revenue."}[tg];
      const ans={qs:Qs,dwl,rev}[tg];
      const traps=[];
      if(tg==="qs") traps.push([Qm,"That is the MARKET output (demand = private cost). Add the external cost first: demand = social cost."]);
      if(tg==="dwl"){ traps.push([2*dwl,"Twice the answer: did you forget the ½?"]); traps.push([m*m/2,"Height is the external cost per unit, not the output gap."]); }
      if(tg==="rev") traps.push([t*Qm,"You multiplied the tax by the OLD output. Once taxed, output falls to Q*."]);
      return {mode:"ext",a,b,d,e,t,Qs,Qm,dwl,Pd,keep,rev,tg,ans,unit:tg==="qs"?"units":"GH₵",traps,
        q:`Illustrative polluter, ${mk}: demand ${lin(a,b)}, private marginal cost PMC = ${up(d,e)}, external cost ${t} per unit. ${ask}`,
        steps:[["Market output",`${a} − ${b===1?"":b}Q = ${up(d,e)}, so Qm = ${a-d} ÷ ${b+e} = ${Qm}.`],
               ["Social cost",`MSC = PMC + MEC = ${up(d+t,e)}.`],
               ["Efficient output",`${a} − ${b===1?"":b}Q = ${up(d+t,e)}, so Q* = ${a-d-t} ÷ ${b+e} = ${Qs}.`],
               ["DWL",`½ × (${Qm} − ${Qs}) × ${t} = ${N(dwl)}.`],
               ["Pigouvian tax",`t = MEC = ${t}. Buyers pay ${Pd}; sellers keep ${keep}. Revenue = ${t} × ${Qs} = ${N(rev)}.`]],
        final:{qs:`Q* = ${Qs}`,dwl:`DWL = GH₵ ${N(dwl)}`,rev:`Revenue = GH₵ ${N(rev)}`}[tg]};
    }
    function genHHI(r){
      const n=4+Math.floor(r()*4); let w=[]; for(let i=0;i<n;i++) w.push(1+Math.floor(r()*10)+(i===0?Math.floor(r()*12):0));
      const tot=w.reduce((x,y)=>x+y,0); let sh=w.map(v=>Math.max(3,Math.round(v/tot*100))); sh.sort((x,y)=>y-x);
      sh[0]+=100-sh.reduce((x,y)=>x+y,0); sh.sort((x,y)=>y-x);
      let i=Math.floor(r()*n), j=Math.floor(r()*(n-1)); if(j>=i) j++; if(i>j){ const z=i; i=j; j=z; }
      const pre=sh.reduce((x,y)=>x+y*y,0), dl=2*sh[i]*sh[j], post=pre+dl, L="ABCDEFG";
      const mk=pick(r,["mobile data operators","retail banks","cement producers","general insurers","breweries","pay-TV providers"]);
      const u=r(), tg=u<.3?"pre":(u<.6?"dl":"post");
      const ask={pre:"Find the pre-merger HHI.",dl:`Firms ${L[i]} and ${L[j]} propose to merge. By how much does the HHI rise?`,post:`Firms ${L[i]} and ${L[j]} propose to merge. Find the post-merger HHI.`}[tg];
      const ans={pre,dl,post}[tg], traps=[];
      if(tg==="pre") traps.push([pre/10000,"That is the HHI on a 0 to 1 scale. Use shares in per cent (or multiply by 10,000)."]);
      if(tg==="dl"){ traps.push([(sh[i]+sh[j])**2,"That is the merged firm's own term, (a + b)². The CHANGE is (a + b)² − a² − b² = 2ab."]); traps.push([sh[i]*sh[j],"Close: ΔHHI = 2 × a × b. You left out the 2."]); }
      if(tg==="post"){ traps.push([pre,"That is the pre-merger HHI. Add ΔHHI = 2ab."]); traps.push([pre+sh[i]*sh[j],"Close: ΔHHI = 2ab, so add twice the product."]); }
      const scr=post>1800&&dl>100;
      return {mode:"hhi",sh,i,j,pre,dl,post,tg,ans,unit:"points",traps,
        q:`Illustrative market of ${n} ${mk}. Shares (%): ${sh.map((v,k)=>L[k]+" "+v).join(", ")}. ${ask}`,
        steps:[["Square and add",`${sh.map(v=>v+"²").join(" + ")} = ${sh.map(v=>N(v*v)).join(" + ")} = ${N(pre)}.`],
               ["Merger change",`ΔHHI = 2 × ${sh[i]} × ${sh[j]} = ${N(dl)}.`],
               ["Post-merger",`${N(pre)} + ${N(dl)} = ${N(post)}. Check: the merged firm has ${sh[i]+sh[j]}² = ${N((sh[i]+sh[j])**2)}.`],
               ["Lecture 2 screen",`Post-merger ${N(post)} ${post>1800?">":"≤"} 1,800 and ΔHHI ${N(dl)} ${dl>100?">":"≤"} 100: ${scr?"presumed to lessen competition.":"the presumption is NOT triggered."}`]],
        final:{pre:`HHI = ${N(pre)}`,dl:`ΔHHI = ${N(dl)}`,post:`Post-merger HHI = ${N(post)}`}[tg]};
    }

    /* ---------- drawing ---------- */
    function drawCurve(){
      const g=$(".pd-g"); let s="";
      if(prob.mode==="hhi"){
        const sh=prob.sh, bw=Math.min(36,220/sh.length), x0=50, ymax=Math.max(60,Math.ceil(sh[0]/10)*10+10), Pp=EX.plot({x:40,y:30,w:248,h:136,xr:[0,1],yr:[0,ymax]});
        s+=EX.axes(Pp,{yt:ticks(ymax)})+`<text class="xx-alab" x="6" y="${Pp.y-12}">Share %</text>`;
        sh.forEach((v,k)=>{ const x=x0+k*(bw+6), on=open&&(prob.tg!=="pre")&&(k===prob.i||k===prob.j), mark=(prob.tg!=="pre")&&(k===prob.i||k===prob.j);
          s+=`<rect class="pd-bar${mark?" m":""}" x="${x}" y="${Pp.sy(v)}" width="${bw}" height="${Pp.sy(0)-Pp.sy(v)}"/>`;
          s+=`<text class="xx-tick" x="${x+bw/2}" y="${Pp.sy(v)-3}" text-anchor="middle">${v}</text><text class="xx-lab xx-c-ink" x="${x+bw/2}" y="${Pp.sy(0)+13}" text-anchor="middle">${"ABCDEFG"[k]}</text>`;
          if(on&&open) s+=`<text class="xx-tick" x="${x+bw/2}" y="${Pp.sy(v)+12}" text-anchor="middle">${v*v}</text>`; });
        if(open) s+=`<text class="pd-big" x="286" y="34" text-anchor="end">${prob.tg==="pre"?"HHI "+N(prob.pre):N(prob.pre)+" → "+N(prob.post)}</text>`;
        g.innerHTML=s; return; }
      const a=prob.a, b=prob.b, xm=prob.mode==="mono"?a/b:Math.min(a/b,prob.Qm*1.7), ym=a;
      P.xr=[0,xm]; P.yr=[0,ym];
      s+=EX.axes(P,{xt:ticks(xm),yt:ticks(ym),xl:"Quantity"})+`<text class="xx-alab" x="${P.x-34}" y="${P.y-12}">GH₵</text>`;
      if(prob.mode==="mono"){
        const c=prob.c, k=prob.k, Qc=prob.Qc, Pm=prob.Pm;
        if(open) s+=`<path class="xx-z-dwl" d="${EX.poly(P,[[k,Pm],[Qc,c],[k,c]])}"/>`;
        s+=`<path class="xx-mrl" d="${EX.path(P,q=>a-2*b*q,0,a/(2*b))}"/><line class="xx-mcl" x1="${P.sx(0)}" y1="${P.sy(c)}" x2="${P.sx(xm)}" y2="${P.sy(c)}"/><path class="xx-d" d="${EX.path(P,q=>a-b*q,0,xm,2)}"/>`;
        s+=`<text class="xx-lab xx-c-d" x="${P.sx(xm*.06)+8}" y="${P.sy(a*.94)}">D</text><text class="xx-lab xx-c-d" x="${P.sx(a/(2*b))+4}" y="${P.sy(0)-4}">MR</text><text class="xx-lab xx-c-mc" x="${P.x+4}" y="${P.sy(c)-5}">MC = ${c}</text>`;
        if(open) s+=`<line class="xx-guide" x1="${P.sx(k)}" y1="${P.sy(Pm)}" x2="${P.sx(k)}" y2="${P.sy(0)}"/><line class="xx-guide" x1="${P.sx(0)}" y1="${P.sy(Pm)}" x2="${P.sx(k)}" y2="${P.sy(Pm)}"/><text class="xx-tick pd-pl" x="${P.x+4}" y="${P.sy(Pm)-4}">Pm = ${Pm}</text><circle class="pd-dot" cx="${P.sx(k)}" cy="${P.sy(Pm)}" r="4"/>`;
      } else {
        const d=prob.d, e=prob.e, t=prob.t, Qs=prob.Qs, Qm=prob.Qm;
        if(open) s+=`<path class="xx-z-dwl" d="${EX.poly(P,[[Qs,a-b*Qs],[Qm,d+t+e*Qm],[Qm,a-b*Qm]])}"/>`;
        s+=`<path class="xx-d" d="${EX.path(P,q=>a-b*q,0,xm,2)}"/><path class="xx-s" d="${EX.path(P,q=>d+e*q,0,xm,2)}"/><path class="xx-mcl pd-msc" d="${EX.path(P,q=>d+t+e*q,0,xm,2)}"/>`;
        const xa=Math.min(xm*.9,(ym*.9-d-t)/e), xb=Math.min(xm*.97,(ym*.9-d)/e);
        s+=`<text class="xx-lab xx-c-d" x="${P.sx(xm*.04)+10}" y="${P.sy(a*.94)+4}">D</text><text class="xx-lab xx-c-mc" x="${P.sx(xa)-4}" y="${P.cx(d+t+e*xa)-5}" text-anchor="end">MSC</text><text class="xx-lab xx-c-s" x="${P.sx(xb)}" y="${P.cx(d+e*xb)+14}" text-anchor="end">PMC</text>`;
        if(open) s+=`<line class="xx-guide" x1="${P.sx(Qs)}" y1="${P.sy(a-b*Qs)}" x2="${P.sx(Qs)}" y2="${P.sy(0)}"/><line class="xx-guide" x1="${P.sx(Qm)}" y1="${P.sy(a-b*Qm)}" x2="${P.sx(Qm)}" y2="${P.sy(0)}"/><text class="xx-tick pd-pl" x="${P.sx(Qs)-3}" y="${P.sy(0)-4}" text-anchor="end">Q* ${Qs}</text><text class="xx-tick pd-pl" x="${P.sx(Qm)+3}" y="${P.sy(0)-4}">Qm ${Qm}</text>`;
      }
      g.innerHTML=s;
    }
    function render(){
      EX.txt(el,".pd-no","Problem #"+seed+" · "+({mono:"monopoly",ext:"pollution",hhi:"concentration"})[prob.mode]);
      EX.txt(el,".pd-q",prob.q); EX.txt(el,".pd-unit","("+prob.unit+")");
      const sol=$(".pd-sol"); sol.hidden=!open;
      sol.innerHTML=prob.steps.map(s=>`<li><b>${s[0]}.</b> ${s[1]}</li>`).join("")+`<li class="pd-fin"><b>Answer:</b> ${prob.final}</li>`;
      EX.txt(el,".pd-streak",streak); EX.txt(el,".pd-solved",solved);
      $(".pd-show").disabled=open; drawCurve();
    }
    function fresh(){ const r=rng(seed*7919+({mono:1,ext:2,hhi:3})[mode]); prob=mode==="mono"?genMono(r):mode==="ext"?genExt(r):genHHI(r);
      tries=0; open=false; const inp=$(".pd-in"); inp.value=""; inp.classList.remove("ok","no");
      EX.hint(el,"","Work it out on paper first. Then type your number: commas are fine.");
      render(); }
    function check(){
      if(!prob) return; const inp=$(".pd-in"), raw=inp.value.replace(/[,\s]|GH₵|%/g,""), v=parseFloat(raw);
      if(raw===""||isNaN(v)){ EX.hint(el,"bad","Type a number first."); return; }
      if(open){ EX.hint(el,"","This one is solved. Tap New problem for another."); return; }
      const tol=Math.max(0.5,Math.abs(prob.ans)*0.005);
      if(Math.abs(v-prob.ans)<=tol){ streak++; solved++; open=true; inp.classList.add("ok"); inp.classList.remove("no");
        EX.hint(el,"ok",`Correct: ${prob.final}. ${streak>=3?"Three in a row!":"The full working is below. Compare it with yours."}`); render(); g.settle(); return; }
      tries++; streak=0; inp.classList.add("no");
      const tr=prob.traps.find(t=>Math.abs(v-t[0])<=Math.max(0.5,Math.abs(t[0])*0.005));
      if(tries>=2){ open=true; EX.hint(el,"bad",`Not quite. ${tr?tr[1]+" ":""}Here is the full working.`); render(); g.settle(); return; }
      EX.hint(el,"bad",tr?tr[1]+" Try again.":"Not quite. "+({mono:"Check each step: did you set MR = MC, read the price from demand, and use Pm − MC as the height?",ext:"Check each step: add the external cost to private cost, set demand = social cost, then ½ × (Qm − Q*) × MEC.",hhi:"Check each step: square every share in per cent, add them, and use 2ab for the merger."})[prob.mode]+" Try again.");
      render(); g.settle();
    }
    const g0={key:"crs-psdrill-streak3",text:"Get three problems right in a row.",done:()=>streak>=3||shown,
      why:"You can now run all three methods: MR = MC then price from demand; demand = social cost then ½ × base × height; square the shares and add 2ab for a merger. That is the core of Problem Set 1.",
      answer:()=>{ shown=true; if(prob&&!open){ open=true; $(".pd-in").value=String(prob.ans); render(); } }};
    let g=EX.goal(el,g0);
    $(".pd-check").addEventListener("click",check);
    $(".pd-in").addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); check(); } });
    $(".pd-new").addEventListener("click",()=>{ seed++; fresh(); });
    $(".pd-show").addEventListener("click",()=>{ if(open) return; open=true; streak=0; EX.hint(el,"","Here is the full working. Try the next one on your own."); render(); });
    EX.onSeg(el,"pdm",v=>{ mode=v; seed++; fresh(); });
    fresh();
  }
};
