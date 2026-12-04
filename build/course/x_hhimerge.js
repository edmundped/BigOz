/* @course crs */
/* ---- crs_hhimerge: merger screen with the HHI (Lecture 2 slides) ----
   HHI = Σ sᵢ² (shares in %). Merging shares a and b raises HHI by exactly 2ab.
   Screen on the slide (US Merger Guidelines 2023): presumed to lessen competition if the post-merger
   HHI is above 1,800 AND the increase is above 100 points. Otherwise the deal passes this first screen.
   Market 1 (slide): six banks 25/20/18/15/12/10 → 1,818. E + F → +240 → 2,058, presumed harmful.
   Market 2 (illustrative, not real data): eight insurers 20/15/15/12/10/10/10/8 → 1,358.
     20 + 10 → +400 → 1,758 passes; 15 + 15 → +450 → 1,808 fails. Same 30% firm, different verdict. */
ECONX.crs_hhimerge={
  prompt:"Tap two firms to propose a merger. The screen checks two things: is the market concentrated after the deal, and by how much did the deal raise the HHI?",
  html(){ const P=this.P=EX.plot({x:34,y:16,w:254,h:130,xr:[0,1],yr:[0,50]});
    return `<div class="econx-wrap">
      ${EX.seg("hmk",[["bank","Slide: six banks"],["ins","8 insurers (illustrative)"]],"bank")}
      ${EX.svg(300,232,"Bar chart of market shares; the proposed merger is shown as a stacked bar, with a meter for the post-merger HHI",`
        ${EX.axes(P,{yt:[0,10,20,30,40,50],fy:v=>v+"%"})}
        <g class="hh-bars"></g>
        <text class="xx-tick" x="34" y="176">Post-merger HHI</text>
        <rect class="hh-m-ok" x="34" y="184" width="${254*1800/3000}" height="10"/>
        <rect class="hh-m-hi" x="${34+254*1800/3000}" y="184" width="${254*1200/3000}" height="10"/>
        <line class="hh-th" x1="${34+254*.6}" y1="180" x2="${34+254*.6}" y2="198"/>
        <text class="xx-tick" x="34" y="208">0</text>
        <text class="xx-tick" x="${34+254*.6}" y="208" text-anchor="middle">1,800</text>
        <text class="xx-tick" x="288" y="208" text-anchor="end">3,000</text>
        <g class="hh-mk0"><line x1="0" y1="181" x2="0" y2="197"/></g>
        <g class="hh-mk"><line x1="0" y1="180" x2="0" y2="198"/><path d="M-4,176 L4,176 L0,182Z"/></g>
        <text class="xx-tick hh-mkl" y="224"></text>`)}
      <div class="hh-chips" role="group" aria-label="Firms: tap two to merge"></div>
      ${EX.read([["HHI before","hh-b"],["HHI after","hh-a"],["Increase ΔHHI","hh-d"],["Screen","hh-vd"]])}
      <p class="econx-formula hh-f"></p>
      <p class="hh-note">Screen from the slide (US Merger Guidelines, 2023): presumed harmful if the HHI after is above 1,800 and it rose by more than 100. Many African authorities also weigh public interest, such as jobs and local ownership.</p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=this.P||EX.plot({x:34,y:16,w:254,h:130,xr:[0,1],yr:[0,50]}), $=s=>el.querySelector(s);
    const MK={bank:{f:[25,20,18,15,12,10],nm:"Bank ",L:"ABCDEF"},ins:{f:[20,15,15,12,10,10,10,8],nm:"Insurer ",L:"12345678"}};
    let mk="bank", sel=[];
    const hhi=a=>a.reduce((t,s)=>t+s*s,0);
    const sx=v=>34+254*Math.min(v,3000)/3000;
    function res(){ const f=MK[mk].f, before=hhi(f);
      if(sel.length<2) return {before};
      const a=f[sel[0]], b=f[sel[1]], d=2*a*b, after=before+d;
      return {before,a,b,d,after,bad:after>1800&&d>100}; }
    const goals={
      bank:{key:"crs-hhimerge-biggest",text:"Find the merger between two banks that raises the HHI the most.",done:()=>mk==="bank"&&sel.length===2&&sel.includes(0)&&sel.includes(1),
        why:"A + B adds 2 × 25 × 20 = 1,000 points. ΔHHI = 2ab, so the two biggest firms add the most. Note that in this market every pair fails: the HHI is already 1,818, and even E + F adds 240.",answer:()=>{ sel=[0,1]; draw(); }},
      ins:{key:"crs-hhimerge-thirty",text:"Create a firm with a 30% share that still passes the screen.",done:()=>{ const r=res(); return mk==="ins"&&r.after!==undefined&&r.a+r.b===30&&!r.bad; },
        why:"Insurer 1 plus any 10% insurer (20 + 10) adds 2 × 20 × 10 = 400, so the HHI goes to 1,758: below 1,800, it passes. Insurers 2 + 3 (15 + 15) also make a 30% firm but add 450, to 1,808: presumed harmful.",answer:()=>{ sel=[0,4]; draw(); }}
    };
    let g=EX.goal(el,goals.bank);
    function pick(i){ const k=sel.indexOf(i);
      if(k>=0) sel.splice(k,1); else if(sel.length>=2) sel=[i]; else sel.push(i);
      sel.sort((x,y)=>x-y); draw(); if(sel.length===2) g.settle(); }
    function draw(){
      const M=MK[mk], f=M.f, n=f.length, slot=254/n, bw=slot*.62, r=res();
      let s="";
      f.forEach((v,i)=>{ const x=34+slot*i+(slot-bw)/2, isA=sel.length===2&&i===sel[0], isB=sel.length===2&&i===sel[1], on=sel.includes(i);
        const lab=M.L[i];
        if(isB){ s+=`<g class="hh-bar" data-hb="${i}"><rect class="hh-ghost" x="${x}" y="${P.sy(v)}" width="${bw}" height="${P.sy(0)-P.sy(v)}" rx="2"/><rect class="hh-tap" x="${34+slot*i}" y="${P.y}" width="${slot}" height="${P.h+16}"/><text class="xx-tick" x="${x+bw/2}" y="${P.sy(0)+12}" text-anchor="middle">${lab}</text></g>`; return; }
        const top=isA?v+f[sel[1]]:v;
        s+=`<g class="hh-bar${on?" on":""}" data-hb="${i}">`;
        s+=`<rect class="hh-r" x="${x}" y="${P.sy(v)}" width="${bw}" height="${P.sy(0)-P.sy(v)}" rx="2"/>`;
        if(isA) s+=`<rect class="hh-r2" x="${x}" y="${P.sy(top)}" width="${bw}" height="${P.sy(v)-P.sy(top)}" rx="2"/>`;
        s+=`<rect class="hh-tap" x="${34+slot*i}" y="${P.y}" width="${slot}" height="${P.h+16}"/>`;
        s+=`<text class="hh-v" x="${x+bw/2}" y="${P.sy(top)-4}" text-anchor="middle">${top}</text>`;
        s+=`<text class="xx-tick" x="${x+bw/2}" y="${P.sy(0)+12}" text-anchor="middle">${isA?lab+"+"+M.L[sel[1]]:lab}</text></g>`; });
      $(".hh-bars").innerHTML=s;
      $(".hh-chips").innerHTML=f.map((v,i)=>`<button type="button" class="hh-chip${sel.includes(i)?" on":""}" data-hc="${i}" aria-pressed="${sel.includes(i)}">${M.nm}${M.L[i]} <b>${v}%</b></button>`).join("");
      $(".hh-mk0").setAttribute("transform",`translate(${sx(r.before)},0)`);
      const cur=r.after!==undefined?r.after:r.before;
      $(".hh-mk").setAttribute("transform",`translate(${sx(cur)},0)`);
      const ml=$(".hh-mkl"); ml.textContent=r.after!==undefined?EX.n(r.before)+" → "+EX.n(r.after):EX.n(r.before)+" (no merger yet)";
      EX.at(ml,{x:Math.max(34,Math.min(288,sx(cur))),"text-anchor":sx(cur)>220?"end":sx(cur)<90?"start":"middle"});
      EX.txt(el,".hh-b",EX.n(r.before));
      EX.txt(el,".hh-a",r.after!==undefined?EX.n(r.after):"—");
      EX.txt(el,".hh-d",r.after!==undefined?"+"+EX.n(r.d):"—");
      const vb=$(".hh-vd"); vb.textContent=r.after===undefined?"—":r.bad?"Presumed harmful":"Passes"; vb.className="hh-vd"+(r.after===undefined?"":r.bad?" down":" up");
      const sq=f.map(v=>v*v);
      if(r.after===undefined) $(".hh-f").innerHTML=`HHI = ${f.map(v=>v+"²").join(" + ")} = <b>${EX.n(r.before)}</b>`;
      else $(".hh-f").innerHTML=`ΔHHI = 2 × ${r.a} × ${r.b} = <b>${EX.n(r.d)}</b><br>After = (${r.a} + ${r.b})² replaces ${r.a}² + ${r.b}²: ${EX.n(r.before)} + ${EX.n(r.d)} = <b>${EX.n(r.after)}</b>`;
      hint(r);
    }
    function hint(r){
      const f=MK[mk].f;
      if(sel.length===1) return EX.hint(el,"",`Now tap a second firm to merge with ${MK[mk].nm}${MK[mk].L[sel[0]]} (${f[sel[0]]}%).`);
      if(r.after===undefined) return EX.hint(el,"",mk==="bank"?"The slide's market: HHI is 1,818, already just above 1,800. Tap Bank E and Bank F to rerun the slide's merger.":"An illustrative market with HHI 1,358. Some mergers pass the screen and some do not. Two firms of 15% each, or 20% and 10%: does it matter?");
      const two=`(${r.a} + ${r.b})² is bigger than ${r.a}² + ${r.b}² by 2 × ${r.a} × ${r.b} = ${EX.n(r.d)}.`;
      if(r.bad) return EX.hint(el,"bad",`${two} The HHI after (${EX.n(r.after)}) is above 1,800 and it rose by more than 100, so the merger is presumed to lessen competition. The firms must now show entry, efficiencies or a failing firm.`);
      if(r.after<=1800) return EX.hint(el,"ok",`${two} The HHI after is ${EX.n(r.after)}, not above 1,800, so the deal passes this first screen. The authority may still look at it for other reasons.`);
      return EX.hint(el,"ok",`${two} The increase is not above 100, so the deal passes this first screen.`);
    }
    $(".hh-bars").addEventListener("click",e=>{ const b=e.target.closest("[data-hb]"); if(b) pick(+b.dataset.hb); });
    $(".hh-chips").addEventListener("click",e=>{ const b=e.target.closest("[data-hc]"); if(b) pick(+b.dataset.hc); });
    EX.onSeg(el,"hmk",v=>{ mk=v; sel=[]; g=EX.goal(el,goals[v]); draw(); });
    draw();
  }
};
