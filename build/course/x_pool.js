/* @course crs */
/* ---- crs_pool: the insurance 'death spiral', round by round (Lecture 3, adverse selection in insurance) ----
   Slide numbers (illustrative, no currency on the slide): 800 low-risk members (expected claim 200) and
   200 high-risk (expected claim 1,200). One premium for all = average claim = (200L + 1,200H)/(L + H).
   Low-risk members value cover at 300. If what they pay is above 300, 400 of them leave each round
   (the slide's path: 800 → 400 → 0, premiums 400 → 533 → 1,200). High-risk members always stay.
   Subsidy s per member: members pay premium − s. s = 100 → 300 ≤ 300, nobody leaves (bill 100 × 1,000 = 100,000).
   Mandate: nobody may leave, premium stays 400. */
ECONX.crs_pool={
  prompt:"One premium for everyone, set to the average claim. Tap Next round and watch who leaves. Then try a subsidy or a mandate.",
  geo(){ return {T:EX.plot({x:44,y:40,w:240,h:76,xr:[.4,9.4],yr:[0,1200]}), B:EX.plot({x:44,y:160,w:240,h:92,xr:[.4,9.4],yr:[0,1400]})}; },
  html(){ const G=this.G=this.geo(), T=G.T, B=G.B, rt=[1,2,3,4,5,6,7,8,9];
    return `<div class="econx-wrap">
      ${EX.seg("pmode",[["vol","Voluntary scheme"],["man","Mandate: all must join"]],"vol")}
      ${EX.svg(300,282,"Insurance pool: members by round and the break-even premium by round",`
        <text class="xx-tick" x="284" y="11" text-anchor="end"><tspan class="xp-k-l">■</tspan> low-risk  <tspan class="xp-k-h">■</tspan> high-risk</text>
        ${EX.axes(T,{xt:rt,yt:[0,500,1000]})}<text class="xx-alab" x="6" y="30">Members</text>
        <g class="xp-bars"></g>
        ${EX.axes(B,{xt:rt,yt:[0,300,600,900,1200],xl:"Round"})}<text class="xx-alab" x="6" y="150">Premium per member</text>
        <line class="xx-mcl xp-wtp" x1="${B.sx(.4)}" y1="${B.sy(300)}" x2="${B.sx(9.4)}" y2="${B.sy(300)}"/>
        <text class="xx-tick xx-c-mc" x="${B.sx(9.4)}" y="${B.sy(300)+11}" text-anchor="end">low-risk value of cover = 300</text>
        <path class="xp-pay"/><path class="xp-path"/><g class="xp-dots"></g>`)}
      <div class="xp-btns"><button type="button" class="cbtn xp-next">Next round ▸</button> <button type="button" class="plink xp-reset">Start again</button></div>
      ${EX.range({id:"xp-s",cls:"xp-s",label:"Subsidy per member",min:0,max:400,step:25,value:0})}
      ${EX.read([["In the pool (low + high)","xp-pool"],["Break-even premium","xp-prem"],["Members pay","xp-pay-v"],["Subsidy bill","xp-bill"]])}
      <p class="econx-formula xp-f"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const G=this.G||this.geo(), T=G.T, B=G.B, $=s=>el.querySelector(s), n=EX.n;
    const WTP=300, LEAVE=400;
    let man=false, sub=0, hist=[{L:800,H:200}];
    const prem=s=>(200*s.L+1200*s.H)/(s.L+s.H), cur=()=>hist[hist.length-1];
    const pays=s=>Math.max(0,prem(s)-sub);
    const settled=()=>{ const s=cur(); return man||pays(s)<=WTP+1e-9||s.L===0||hist.length>=9; };
    const r=$(".xp-s"), nx=$(".xp-next");
    const g=EX.goal(el,{key:"crs-pool-subsidy",text:"In the voluntary scheme, find the smallest subsidy per member that stops anyone leaving.",
      done:()=>!man&&sub===100,
      why:"The premium is 400 but low-risk members value cover at 300. A subsidy of 100 brings their price down to 300, so they stay and the pool holds. It costs 100 × 1,000 = 100,000 every year: the 'permanent subsidy' on the slide.",
      answer:()=>{ setS(100); }});
    function step(){ if(settled()) return; const s=cur(); hist.push({L:Math.max(0,s.L-LEAVE),H:s.H}); }
    function setS(v){ sub=v; hist=[{L:800,H:200}]; draw(); }
    function draw(){
      const s=cur(), p=prem(s), py=pays(s), k=hist.length, bw=T.w/9*.62;
      let bars="";
      hist.forEach((h,i)=>{ const x=T.sx(i+1)-bw/2;
        bars+=`<rect class="xp-h" x="${x}" y="${T.sy(h.H)}" width="${bw}" height="${T.sy(0)-T.sy(h.H)}"/>`;
        if(h.L>0) bars+=`<rect class="xp-l" x="${x}" y="${T.sy(h.H+h.L)}" width="${bw}" height="${T.sy(h.H)-T.sy(h.H+h.L)}"/>`;
        bars+=`<text class="xx-tick" x="${T.sx(i+1)}" y="${T.sy(h.H+h.L)-3}" text-anchor="middle">${n(h.H+h.L)}</text>`; });
      $(".xp-bars").innerHTML=bars;
      const pts=hist.map((h,i)=>[i+1,prem(h)]);
      $(".xp-path").setAttribute("d","M"+pts.map(q=>B.sx(q[0]).toFixed(1)+","+B.sy(q[1]).toFixed(1)).join("L"));
      $(".xp-pay").setAttribute("d",sub>0?"M"+hist.map((h,i)=>B.sx(i+1).toFixed(1)+","+B.sy(pays(h)).toFixed(1)).join("L")+(k===1?"m-6,0h12":""):"");
      $(".xp-dots").innerHTML=pts.map((q,i)=>`<circle class="xp-dot${i===k-1?" now":""}" cx="${B.sx(q[0])}" cy="${B.sy(q[1])}" r="4"/><text class="xx-tick" x="${B.sx(q[0])-(i?6:0)}" y="${B.sy(q[1])-(i?6:8)}" text-anchor="${i?"end":"middle"}">${n(q[1])}</text>`).join("");
      r.value=sub; EX.txt(el,".xp-s-v",sub);
      nx.disabled=settled(); nx.textContent=settled()?"Settled":"Next round ▸";
      EX.txt(el,".xp-pool",`${n(s.L)} + ${n(s.H)}`);
      EX.txt(el,".xp-prem",n(p));
      EX.txt(el,".xp-pay-v",n(py));
      EX.txt(el,".xp-bill",n(sub*(s.L+s.H)));
      $(".xp-f").innerHTML=`Round ${k}: (${n(s.L)} × 200 + ${n(s.H)} × 1,200) ÷ ${n(s.L+s.H)} = <b>${n(p)}</b>${sub?` − subsidy ${sub} = <b>${n(py)}</b>`:""}`;
      if(man) EX.hint(el,"ok",`Everyone must stay, so the pool keeps its 800 low-risk members. They pay ${n(py)} for cover worth 300 to them: the mandate works because the healthy cross-subsidise the sick.`);
      else if(s.L===0) EX.hint(el,"bad",`Only the 200 high-risk members are left. The premium of 1,200 just equals their own claims, so the pool no longer shares any risk. Bad risks have driven out good ones.`);
      else if(py<=WTP) EX.hint(el,"ok",`Members pay ${n(py)}, no more than the 300 low-risk people think cover is worth. They stay and the pool is stable${sub?`, but taxpayers pay ${n(sub*(s.L+s.H))} a year`:""}.`);
      else if(k===1) EX.hint(el,"",`Low-risk members expect claims of only 200 and value cover at 300. A price of ${n(py)} is more than cover is worth to them, so many will not renew.`);
      else EX.hint(el,"",`Each low-risk member who leaves raises the average claim of those who stay. The premium climbs to ${n(p)}, which pushes even more low-risk people out.`);
    }
    nx.addEventListener("click",()=>{ step(); draw(); });
    $(".xp-reset").addEventListener("click",()=>{ hist=[{L:800,H:200}]; draw(); });
    r.addEventListener("input",()=>setS(+r.value));
    r.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"pmode",v=>{ man=v==="man"; hist=[{L:800,H:200}]; draw(); g.settle(); });
    draw();
  }
};
