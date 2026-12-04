/* @topic pt_oligop @order 2 */
/* ---- pt_oligop add-on: HHI, merge firms and watch concentration (Problem Set 1) ----
   HHI = Σ sᵢ² with shares in %. Each firm is drawn as a square of area sᵢ², inside a dashed square of
   area 10,000 (one firm with 100%), so the filled area is the HHI. Merging firms with shares a and b
   raises HHI by exactly 2ab. Bands in the notes (also used in US merger guidelines): below 1,000 low,
   1,000–1,800 moderate, above 1,800 high (1,800 itself is moderate). CR4 = sum of the top 4 shares.
   Challenge market 20/15/15/10/10/10/10/10 → 1,350; only 20 + 15 → 1,950 tips it above 1,800. */
ECONX.hhi={
  prompt:"Each square's area is a firm's share squared. Together they fill part of the dashed square, and that filled part is the HHI. Tap two firms to merge them.",
  html(){
    return `<div class="econx-wrap">
      ${EX.seg("hpre",[["mob","Mobile data (illustr.) 70/20/10"],["four","4 firms 40/30/20/10"],["ten","10 equal firms"],["ch","Challenge market"]],"four")}
      ${EX.svg(300,222,"Market shares drawn as squares whose areas add up to the HHI, with a concentration meter below",`
        <rect class="hhi-frame" x="12" y="18" width="150" height="150"/>
        <text class="xx-tick" x="12" y="13">one firm with 100% = 10,000</text>
        <g class="hhi-sq"></g>
        <text class="hhi-leg" x="176" y="40">Filled area</text><text class="hhi-leg" x="176" y="53">= HHI</text>
        <text class="hhi-big" x="176" y="80"></text>
        <text class="hhi-leg hhi-bandt" x="176" y="98"></text><text class="hhi-leg" x="176" y="111">concentration</text>
        <text class="hhi-leg hhi-sel" x="176" y="150"></text><text class="hhi-leg hhi-sel2" x="176" y="163"></text>
        <rect class="hhi-b-low" x="12" y="188" width="${276*.1}" height="10"/>
        <rect class="hhi-b-mid" x="${12+276*.1}" y="188" width="${276*.08}" height="10"/>
        <rect class="hhi-b-high" x="${12+276*.18}" y="188" width="${276*.82}" height="10"/>
        <text class="xx-tick" x="12" y="210" text-anchor="start">0</text>
        <text class="xx-tick" x="${12+276*.1}" y="183" text-anchor="middle">1,000</text>
        <text class="xx-tick" x="${12+276*.18}" y="210" text-anchor="middle">1,800</text>
        <text class="xx-tick" x="288" y="210" text-anchor="end">10,000</text>
        <g class="hhi-mk"><line x1="0" y1="184" x2="0" y2="202"/><path d="M-4,180 L4,180 L0,186Z"/></g>`)}
      <div class="hhi-chips" role="group" aria-label="Firms: tap two to merge"></div>
      <div class="hhi-tools"><button type="button" class="hhi-undo" disabled>Undo merger</button></div>
      ${EX.read([["HHI","hhi-v"],["Concentration","hhi-band"],["Top 4 firms (CR4)","hhi-cr4"],["Firms","hhi-n"]])}
      <p class="econx-formula hhi-f"></p>
      <p class="econx-formula hhi-d" hidden></p>
      <p class="hhi-note">Bands in the notes (also used in US merger guidelines): below 1,000 low, 1,000–1,800 moderate, above 1,800 high. Other competition agencies use other cut-offs.</p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
      <details class="hhi-own"><summary>Try your own market shares (Problem Set 1)</summary>
        <p class="hhi-ownp">Type up to 8 shares in %. The squares and the sum update as you type.</p>
        <div class="hhi-in">${[1,2,3,4,5,6,7,8].map(k=>`<label><span>Firm ${k}</span><input type="number" inputmode="decimal" min="0" max="100" step="any" data-hin="${k}"></label>`).join("")}</div>
        <p class="hhi-sum"></p>
      </details>
    </div>`; },
  init(el){
    const $=s=>el.querySelector(s), NS="http://www.w3.org/2000/svg";
    const L="ABCDEFGHIJ".split("");
    const PRE={mob:[70,20,10],four:[40,30,20,10],ten:[10,10,10,10,10,10,10,10,10,10],ch:[20,15,15,10,10,10,10,10]};
    let pre="four", firms=[], hist=[], sel=null, last=null, uid=0;
    const sq=$(".hhi-sq"), rects=new Map();
    const fmt=v=>EX.n(v,Math.abs(v-Math.round(v))<1e-9?0:(Math.abs(v*10-Math.round(v*10))<1e-9?1:2));
    const hhiOf=fs=>fs.reduce((t,f)=>t+f.s*f.s,0);
    const band=h=>h<1000?["Low","low"]:h<=1800?["Moderate","mid"]:["High","high"];
    function load(shares,p){ pre=p; uid=0; firms=shares.map((s,i)=>({id:++uid,name:L[i]||("F"+(i+1)),s})); hist=[]; sel=null; last=null; rects.forEach(r=>r.remove()); rects.clear(); draw(); }
    function merge(i,j){ const a=firms[i], b=firms[j]; hist.push({firms:firms.map(f=>({...f})),last});
      const before=hhiOf(firms); const m={id:a.id,name:a.name+"+"+b.name,s:a.s+b.s};
      firms=firms.filter((f,k)=>k!==j).map(f=>f.id===a.id?m:f); last={a:a.s,b:b.s,an:a.name,bn:b.name,before,after:hhiOf(firms)}; sel=null; draw(); }
    function pick(id){ const i=firms.findIndex(f=>f.id===id); if(i<0) return;
      if(sel===null){ sel=id; draw(); return; }
      if(sel===id){ sel=null; draw(); return; }
      merge(firms.findIndex(f=>f.id===sel),i); g.settle(); }
    /* the arithmetic, grouping equal shares: 20² + 2 × 15² + 5 × 10² = 400 + 450 + 500 = 1,350 */
    function sumLine(){ const grp=[]; firms.forEach(f=>{ const x=grp.find(q=>Math.abs(q.s-f.s)<1e-9); x?x.k++:grp.push({s:f.s,k:1}); });
      const a=grp.map(q=>(q.k>1?q.k+" × ":"")+fmt(q.s)+"²").join(" + "), b=grp.length===1&&grp[0].k>1?grp[0].k+" × "+fmt(grp[0].s*grp[0].s):grp.map(q=>fmt(q.k*q.s*q.s)).join(" + "), h=hhiOf(firms);
      return `HHI = ${a}${grp.length>1||grp[0].k>1?" = "+b:""} = <b>${fmt(h)}</b>`; }
    function draw(){
      const tot=firms.reduce((t,f)=>t+f.s,0), k=tot>100?100/tot:1, h=hhiOf(firms), [bn,bc]=band(h);
      let x=12; const seen=new Set();
      firms.forEach(f=>{ seen.add(f.id); const side=1.5*f.s*k;
        let gr=rects.get(f.id); if(!gr){ gr=document.createElementNS(NS,"g"); gr.innerHTML=`<rect class="hhi-r"/><text class="hhi-t1" text-anchor="middle"></text><text class="hhi-t2" text-anchor="middle"></text>`; gr.addEventListener("click",()=>pick(+gr.dataset.id)); sq.appendChild(gr); rects.set(f.id,gr); EX.at(gr.firstChild,{x:x,y:168,width:0,height:0}); }
        gr.dataset.id=f.id; gr.classList.toggle("on",sel===f.id);
        const r=gr.querySelector("rect"); r.getBoundingClientRect(); EX.at(r,{x:x.toFixed(1),y:(168-side).toFixed(1),width:side.toFixed(1),height:side.toFixed(1)});
        const t1=gr.querySelector(".hhi-t1"), t2=gr.querySelector(".hhi-t2"), cx=(x+side/2).toFixed(1);
        if(side>=40){ EX.at(t1,{x:cx,y:(168-side/2-2).toFixed(1),class:"hhi-t1 in"}); const lab=f.name+" "+fmt(f.s)+"%"; t1.textContent=side>=lab.length*6.6+6?lab:fmt(f.s)+"%"; EX.at(t2,{x:cx,y:(168-side/2+11).toFixed(1)}); t2.textContent=fmt(f.s*f.s); }
        else if(side>=20){ EX.at(t1,{x:cx,y:(168-side/2+3.5).toFixed(1),class:"hhi-t1 in"}); t1.textContent=fmt(f.s); t2.textContent=""; }
        else { EX.at(t1,{x:cx,y:(168-side-3).toFixed(1),class:"hhi-t1"}); t1.textContent=side>=11?fmt(f.s):""; t2.textContent=""; }
        x+=side; });
      rects.forEach((gr,id)=>{ if(!seen.has(id)){ gr.remove(); rects.delete(id); } });
      EX.txt(el,".hhi-big",fmt(h)); const bt=$(".hhi-bandt"); bt.textContent=bn; bt.setAttribute("class","hhi-leg hhi-bandt hhi-c-"+bc);
      const sf=firms.find(f=>f.id===sel); EX.txt(el,".hhi-sel",sf?"Selected: "+sf.name:""); EX.txt(el,".hhi-sel2",sf?"tap another firm":"");
      $(".hhi-mk").setAttribute("transform",`translate(${(12+276*Math.min(h,10000)/10000).toFixed(1)},0)`);
      const top4=firms.map(f=>f.s).sort((a,b)=>b-a).slice(0,4).reduce((t,v)=>t+v,0);
      EX.txt(el,".hhi-v",fmt(h)); const bb=$(".hhi-band"); bb.textContent=bn; bb.className="hhi-band hhi-c-"+bc; EX.txt(el,".hhi-cr4",fmt(top4)+"%"); EX.txt(el,".hhi-n",firms.length);
      $(".hhi-f").innerHTML=sumLine();
      const d=$(".hhi-d"); d.hidden=!last;
      if(last) d.innerHTML=`Merger ${last.an} + ${last.bn}: ΔHHI = 2 × ${fmt(last.a)} × ${fmt(last.b)} = <b>${fmt(2*last.a*last.b)}</b> (${fmt(last.before)} → ${fmt(last.after)})`;
      $(".hhi-undo").disabled=!hist.length;
      $(".hhi-chips").innerHTML=firms.map(f=>`<button type="button" class="hhi-chip${sel===f.id?" on":""}" data-hid="${f.id}" aria-pressed="${sel===f.id}">${f.name} <b>${fmt(f.s)}%</b></button>`).join("");
      hint(h);
    }
    function hint(h){
      const sf=firms.find(f=>f.id===sel);
      if(sf) return EX.hint(el,"",`Now tap a second firm to merge with ${sf.name} (${fmt(sf.s)}%). The new firm's square is (a + b)², which is bigger than a² + b² by 2ab.`);
      if(pre==="ch"&&last){
        if(hist.length>1) return EX.hint(el,"",`That is ${hist.length} mergers. The challenge asks for one: tap Undo until one is left.`);
        if(last.after>1800) return EX.hint(el,"ok",`2 × ${fmt(last.a)} × ${fmt(last.b)} = ${fmt(2*last.a*last.b)}, which is more than the 450 needed to pass 1,800. Merging the two biggest firms adds the most.`);
        if(Math.abs(last.after-1800)<1e-9) return EX.hint(el,"",`Exactly 1,800: on the line, not above it, so still moderate. You need a rise of more than 450. Undo and try a bigger pair.`);
        return EX.hint(el,"",`This merger adds only 2 × ${fmt(last.a)} × ${fmt(last.b)} = ${fmt(2*last.a*last.b)}. To pass 1,800 from 1,350 you need more than 450. Undo and try a bigger pair.`);
      }
      if(last) return EX.hint(el,"",`The merged square (${fmt(last.a+last.b)}²) is bigger than the two old ones (${fmt(last.a)}² + ${fmt(last.b)}²) by 2 × ${fmt(last.a)} × ${fmt(last.b)}. Squaring is why big firms count so much.`);
      if(pre==="mob") return EX.hint(el,"","One firm with 70% gives 4,900 on its own. Squaring makes the big firm dominate the index.");
      if(pre==="ten") return EX.hint(el,"","Ten equal firms: 10 × 10² = 1,000. That is exactly where the moderate band starts.");
      if(pre==="ch") return EX.hint(el,"","HHI is 1,350, moderate. Which single merger adds more than 450? Tap two firms.");
      if(pre==="own") return EX.hint(el,"","Your own data. Check that the shares add to about 100%, then read the band.");
      return EX.hint(el,"","Same four firms as the quiz: 1,600 + 900 + 400 + 100. The 40% firm alone gives more than half the index.");
    }
    const goal={key:"hhi-tip",text:"In the challenge market, find the one merger that tips it above 1,800.",done:()=>pre==="ch"&&hist.length===1&&last&&last.after>1800,
      why:"Merging 20% and 15% adds 2 × 20 × 15 = 600, so HHI goes from 1,350 to 1,950: highly concentrated. 15 + 15 adds only 450 and lands exactly on 1,800, still moderate.",
      answer:()=>{ setSeg("ch"); load(PRE.ch,"ch"); merge(0,1); }};
    let g=EX.goal(el,goal);
    function setSeg(v){ el.querySelectorAll("[data-hpre]").forEach(b=>{ const on=b.dataset.hpre===v; b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); }); }
    EX.onSeg(el,"hpre",v=>{ load(PRE[v],v); });
    $(".hhi-chips").addEventListener("click",e=>{ const b=e.target.closest("[data-hid]"); if(b) pick(+b.dataset.hid); });
    $(".hhi-undo").addEventListener("click",()=>{ const s=hist.pop(); if(!s) return; firms=s.firms; last=s.last; sel=null; draw(); g.settle(); });
    el.querySelectorAll("[data-hin]").forEach(inp=>inp.addEventListener("input",()=>{
      const v=[...el.querySelectorAll("[data-hin]")].map(i=>parseFloat(i.value)).filter(x=>x>0&&x<=100);
      const sum=v.reduce((t,x)=>t+x,0), sp=$(".hhi-sum");
      if(!v.length){ sp.textContent=""; return; }
      sp.textContent=`Shares add to ${fmt(sum)}%.`+(sum>100.5?" That is more than 100%: check your data.":sum<99.5?" The rest is firms you left out; their squares are small, so HHI is a little too low.":"");
      setSeg(""); load(v,"own"); }));
    load(PRE.four,"four");
  }
};
