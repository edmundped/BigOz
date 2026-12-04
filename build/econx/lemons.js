/* @topic pt_info @order 1 */
/* ---- pt_info: the lemons unravelling, round by round ----
   Seller values uniform on [8, 14] (US$ thousand), 30 cars. Buyers value each car b above its seller.
   At price p, cars worth ≤ p are offered, average (8 + p)/2, so buyers pay at most (8 + p)/2 + b.
   Next round: p' = min(14, (8 + p)/2 + b). Fixed point p* = min(14, 8 + 2b). Share traded = (p* − 8)/6.
   Inspection (screening): every car trades at its own value + ½b, 100% traded. */
ECONX.lemons={
  prompt:"Buyers can't see which cars are good, so they pay for the average car. Tap Next round and watch the good cars leave.",
  geo(){ return {T:EX.plot({x:40,y:20,w:246,h:50,xr:[8,14],yr:[0,1]}), R:EX.plot({x:40,y:146,w:246,h:90,xr:[0,6],yr:[8,14]})}; },
  html(){ const G=this.G=this.geo(), T=G.T, R=G.R;
    const car=`<path d="M-6,2 L-6,-1 L-4,-1.5 L-2.4,-4.5 L2.6,-4.5 L4.2,-1.5 L6,-1 L6,2 Z"/><circle cx="-3.4" cy="2.4" r="1.6"/><circle cx="3.4" cy="2.4" r="1.6"/>`;
    let cars=""; for(let i=0;i<30;i++){ const v=8+(i+.5)*.2; cars+=`<g class="lemons-car" data-v="${v}" transform="translate(${T.sx(v).toFixed(1)},${i%2?60:44})">${car}</g>`; }
    let xt=""; for(let v=8;v<=14;v++) xt+=`<line class="xx-axis" x1="${T.sx(v)}" y1="70" x2="${T.sx(v)}" y2="73"/><text class="xx-tick" x="${T.sx(v)}" y="83" text-anchor="middle">${v}</text>`;
    return `<div class="econx-wrap">
      ${EX.seg("lmode",[["blind","Buyers can't check"],["mech","Add a mechanic's inspection"]],"blind")}
      ${EX.svg(300,266,"Used-car market: cars offered at the current price, and the price round by round",`
        <text class="xx-tick" x="40" y="11"><tspan class="lemons-k-on">■</tspan> offered <tspan class="lemons-k-off">■</tspan> withdrawn</text>
        <text class="xx-alab" x="286" y="11" text-anchor="end">Seller's value, US$k</text>
        <line class="lemons-pline" y1="28" y2="74"/>
        <text class="xx-lab lemons-plab" y="25" text-anchor="middle"></text>
        ${cars}
        <line class="xx-axis" x1="${T.x}" y1="70" x2="${T.x+T.w}" y2="70"/>${xt}
        <path class="lemons-tri lemons-avg-m"/><path class="lemons-tri lemons-pay-m"/>
        <text class="xx-tick lemons-avg-t" y="103" text-anchor="middle"></text>
        <text class="xx-lab xx-c-d lemons-pay-t" y="116" text-anchor="middle"></text>
        ${EX.axes(R,{xt:[0,1,2,3,4,5,6],yt:[8,10,12,14],xl:"Round"})}<text class="xx-alab" x="6" y="134">Price each round, US$k</text>
        <line class="xx-guide lemons-star"/><text class="xx-tick lemons-star-t" text-anchor="end"></text>
        <path class="lemons-path"/><g class="lemons-dots"></g>
        <text class="xx-alab lemons-mech-t" x="${R.x+R.w/2}" y="${R.y+R.h/2+4}" text-anchor="middle"></text>`)}
      <div class="econx-seg"><button type="button" class="lemons-next">Next round ▸</button><button type="button" class="lemons-reset">Start again</button></div>
      ${EX.range({id:"lemons-b",cls:"lemons-b",label:"Buyer premium b",min:0,max:3,step:.25,value:1})}
      ${EX.read([["Price","lemons-p"],["Cars still traded","lemons-sh"],["Good cars lost","lemons-lost"],["Gains from trade lost","lemons-gl"]])}
      <p class="econx-formula lemons-f"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const G=this.G||this.geo(), T=G.T, R=G.R, $=s=>el.querySelector(s);
    const k=v=>String(+v.toFixed(2)), usd=v=>EX.money(v*1000,"US$");
    let b=1, mech=false, hist=[14];
    const pstar=()=>Math.min(14,8+2*b), cur=()=>hist[hist.length-1];
    const settled=()=>Math.abs(cur()-pstar())<1e-9;
    const r=$(".lemons-b"), nx=$(".lemons-next");
    const g=EX.goal(el,{key:"lemons-half",text:"Set the buyer premium so at least half the cars still sell.",
      done:()=>!mech&&b>=1.5,
      why:"The price settles at p* = 8 + 2b. With b = 1.5 that is US$11,000, so cars worth 8 to 11 trade: half the market. A bigger premium means buyers accept the average car at a higher price.",
      answer:()=>{ setB(1.5); while(!settled()) step(); draw(); }});
    function step(){ if(settled()) return; let p=Math.min(14,(8+cur())/2+b); if(hist.length>=6) p=pstar(); hist.push(p); }
    function setB(v){ b=v; hist=[14]; draw(); }
    function tri(x,y){ return `M${x},${y} l-4.5,7 h9 Z`; }
    function draw(){
      const p=cur(), avg=(8+p)/2, pay=Math.min(14,avg+b), ps=pstar(), done=settled();
      el.querySelectorAll(".lemons-car").forEach(c=>{ const v=+c.dataset.v; c.setAttribute("class","lemons-car "+(mech?"mech":v<=p+1e-9?"on":"off")); });
      const vis=x=>x?"visible":"hidden";
      [".lemons-pline",".lemons-plab",".lemons-avg-m",".lemons-pay-m",".lemons-avg-t",".lemons-pay-t",".lemons-path",".lemons-dots",".lemons-star",".lemons-star-t"].forEach(s=>$(s).setAttribute("visibility",vis(!mech)));
      const cl=x=>Math.max(T.x+22,Math.min(T.x+T.w-22,x));
      EX.at($(".lemons-pline"),{x1:T.sx(p),x2:T.sx(p)});
      EX.at($(".lemons-plab"),{x:cl(T.sx(p))}).textContent="price "+k(p);
      EX.at($(".lemons-avg-m"),{d:tri(T.sx(avg),88)}); EX.at($(".lemons-pay-m"),{d:tri(T.sx(pay),88)});
      EX.at($(".lemons-avg-t"),{x:Math.max(T.x+36,Math.min(T.x+T.w-36,T.sx(avg)))}).textContent="avg car offered "+k(avg);
      EX.at($(".lemons-pay-t"),{x:Math.max(T.x+44,Math.min(T.x+T.w-44,T.sx(pay)))}).textContent="buyers pay ≤ "+k(pay);
      /* price by round */
      EX.at($(".lemons-star"),{x1:R.x,x2:R.x+R.w,y1:R.sy(ps),y2:R.sy(ps)});
      EX.at($(".lemons-star-t"),{x:R.x+R.w,y:ps>13?R.sy(ps)+12:R.sy(ps)-4}).textContent="settles at "+k(ps);
      $(".lemons-path").setAttribute("d",hist.length>1?"M"+hist.map((v,i)=>R.sx(i).toFixed(1)+","+R.sy(v).toFixed(1)).join("L"):"");
      $(".lemons-dots").innerHTML=hist.map((v,i)=>`<circle class="lemons-dot${i===hist.length-1?" now":""}" cx="${R.sx(i)}" cy="${R.sy(v)}" r="${i===hist.length-1?5:3.5}"/>`).join("")
        +(hist.length>1?`<text class="xx-tick lemons-dlab" x="${R.sx(hist.length-1)+(hist.length>5?-7:7)}" y="${R.sy(p)+(p>13.4?13:-6)}" text-anchor="${hist.length>5?"end":"start"}">${k(p)}</text>`:"");
      $(".lemons-mech-t").textContent=mech?"No rounds: each car is priced on its quality.":"";
      r.value=b; EX.txt(el,".lemons-b-v",usd(b));
      nx.disabled=mech||done; nx.textContent=mech?"No unravelling":done?"Settled ✓":"Next round ▸";
      const sh=mech?1:(p-8)/6, lost=mech?0:el.querySelectorAll(".lemons-car.off").length;
      EX.txt(el,".lemons-p",mech?"value + "+usd(b/2):usd(p));
      EX.txt(el,".lemons-sh",EX.n(sh*100)+"%");
      EX.txt(el,".lemons-lost",lost+" of 30");
      EX.txt(el,".lemons-gl",b===0?"none to lose":EX.n((1-sh)*100)+"%");
      $(".lemons-sh").className="lemons-sh "+(sh>=.5?"up":"down");
      $(".lemons-f").innerHTML=mech
        ? `Each car sells for its own value + ½b = value + ${k(b/2)}. All 30 cars trade.`
        : `Offered: cars worth 8 to ${k(p)}, average ${k(avg)}. Buyers pay ≤ ${k(avg)} + ${k(b)} = <b>${k(pay)}</b><br>Settles where p = (8 + p) ÷ 2 + b, so p* = 8 + 2 × ${k(b)} = <b>${k(ps)}</b>${8+2*b>14?" (capped at 14)":""}`;
      const rd=hist.length-1;
      if(mech) EX.hint(el,"ok",`The inspection shows each car's quality, so buyers pay value + ${k(b/2)} for each one. Every owner gains by selling, so no good car leaves.`);
      else if(done&&b===0) EX.hint(el,"bad",`The market has collapsed. Buyers value a car no more than its owner, so each round the best cars leave. Only the worst car is left.`);
      else if(done&&ps>=14) EX.hint(el,"ok",`Stable at 14: the average car (11) plus a premium of ${k(b)} is enough for even the best owner. A big premium stops the unravelling.`);
      else if(done) EX.hint(el,"bad",`Stable: cars offered average ${k(avg)}, and buyers pay ${k(avg)} + ${k(b)} = ${k(p)}. Cars worth more than ${k(p)} never sell, though buyers value them more than their owners.`);
      else if(rd===0) EX.hint(el,"",`Round 0: at US$14,000 every car is offered. Buyers can't tell good from bad, so they pay for the average car: ${k(avg)} + ${k(b)} = ${k(pay)}. Tap Next round.`);
      else EX.hint(el,"",`Round ${rd}: at ${k(p)}, owners of cars worth more than ${k(p)} pull out. The average car left is worth only ${k(avg)}, so buyers now pay at most ${k(pay)}. The price falls again.`);
    }
    nx.addEventListener("click",()=>{ step(); draw(); });
    $(".lemons-reset").addEventListener("click",()=>{ hist=[14]; draw(); });
    r.addEventListener("input",()=>setB(+r.value));
    r.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"lmode",v=>{ mech=v==="mech"; draw(); });
    draw();
  }
};
