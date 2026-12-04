/* @topic pt_costs @order 1 */
/* ---- pt_costs: should the firm open today? (shutdown vs break-even) ----
   Matches figure cost_curves (GH₵ per unit, illustrative). FC = 60.
   AVC = 30 − 6Q + 0.5Q², MC = 30 − 12Q + 1.5Q², ATC = 60/Q + AVC.
   Price taker picks Q on rising MC where P = MC: Q* = 4 + √(6P − 36)/3 (P ≥ 6).
   Profit if open = P·Q* − TC(Q*); if closed = −60. Shutdown at min AVC = 12 (Q = 6); break-even at min ATC ≈ 21.05 (Q ≈ 7.17). */
ECONX.costs={
  prompt:"Drag the price line up and down. Should the firm open today, or close and just pay its fixed rent of GH₵60?",
  geo(){ return EX.plot({x:44,y:22,w:244,h:160,xr:[0,10],yr:[0,40]}); },
  html(){ const P=this.P=this.geo();
    const avc=q=>30-6*q+.5*q*q, mc=q=>30-12*q+1.5*q*q, atc=q=>60/q+avc(q);
    return `<div class="econx-wrap">
      ${EX.seg("cgoal",[["shut","Lowest price to open"],["be","Break-even price"]],"shut")}
      ${EX.svg(300,222,"Cost curves with a draggable market price: profit or loss, and whether to open",`
        ${EX.axes(P,{xt:[0,2,4,6,8,10],yt:[0,10,20,30,40],xl:"Output per day"})}<text class="xx-alab" x="6" y="11">GH₵ per unit</text>
        <path class="costs-band"/><path class="xx-z-profit costs-pl"/>
        <path class="xx-avc" d="${EX.path(P,avc,0,10)}"/>
        <path class="xx-atc" d="${EX.path(P,atc,2.72,10)}"/>
        <path class="xx-mcl" d="${EX.path(P,mc,.3,8.75)}"/>
        <text class="xx-lab xx-c-mc" x="${P.sx(8.75)-6}" y="${P.sy(39)+4}" text-anchor="end">MC</text>
        <text class="xx-lab costs-c-atc" x="${P.x+P.w}" y="${P.sy(26)-5}" text-anchor="end">ATC</text>
        <text class="xx-lab costs-c-atc" x="${P.sx(9.1)}" y="${P.sy(avc(9.1))+6}">AVC</text>
        <text class="xx-tick costs-blab" text-anchor="middle"></text>
        <line class="costs-pline"/><line class="xx-guide costs-gx"/>
        <rect class="costs-pbg" width="34" height="15" rx="3"/><text class="xx-lab costs-ptxt" text-anchor="end"></text>
        <text class="xx-lab costs-spot" text-anchor="middle"></text>
        <g class="costs-h"><circle class="xx-ring" r="7"/><circle class="xx-pt costs-dot" r="7"/></g>`)}
      ${EX.range({id:"costs-p",cls:"costs-p",label:"Market price",min:5,max:40,step:.5,value:18})}
      ${EX.read([["Output","costs-q"],["AVC","costs-avc"],["ATC","costs-atc"],["Profit if open","costs-po"],["Profit if closed","costs-pc"],["Verdict","costs-v"]])}
      <p class="econx-formula costs-f"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=this.P||this.geo(), $=s=>el.querySelector(s);
    const avc=q=>30-6*q+.5*q*q, atc=q=>60/q+avc(q), tc=q=>60+30*q-6*q*q+.5*q*q*q;
    const qs=p=>p<6?0:4+Math.sqrt(6*p-36)/3;
    let p=18;
    const r=$(".costs-p"), h=$(".costs-h"), m=v=>EX.money(v,"GH₵",2);
    const goals={
      shut:{key:"costs-shut",text:"Find the lowest price at which the firm should still open.",done:()=>p===12,
        why:"At GH₵12, price equals the lowest AVC (Q = 6), where MC cuts AVC. Open or closed, the firm loses GH₵60. Any lower and each unit loses money, so closing is better.",answer:()=>set(12)},
      be:{key:"costs-be",text:"Find the break-even price, where profit is zero.",done:()=>p>=21&&p<=21.5,
        why:"Break-even is the lowest ATC, about GH₵21.05 at Q ≈ 7.2, where MC cuts ATC. Between GH₵12 and GH₵21 the firm loses money but should still open.",answer:()=>set(21)}
    };
    let g=EX.goal(el,goals.shut);
    function draw(){
      const q=qs(p), on=q>0, a=on?avc(q):0, t=on?atc(q):0, po=on?p*q-tc(q):-60, open=po>-60+1e-9, tie=on&&Math.abs(po+60)<1e-9, pf=EX.n(p,p%1?1:0);
      /* price line, handle, highlighted price on the axis */
      EX.at($(".costs-pline"),{x1:P.x,x2:P.x+P.w,y1:P.sy(p),y2:P.sy(p)});
      EX.at($(".costs-pbg"),{x:P.x-37,y:P.sy(p)-8});
      EX.at($(".costs-ptxt"),{x:P.x-5,y:P.sy(p)+4}).textContent=EX.n(p,p%1?1:0);
      const hx=on?q:0; h.setAttribute("transform",`translate(${P.sx(hx)},${P.sy(p)})`);
      EX.at($(".costs-gx"),{x1:P.sx(q),x2:P.sx(q),y1:P.sy(p),y2:P.sy(0),visibility:on?"visible":"hidden"});
      /* zones: amber band AVC → min(P, ATC); profit/loss between P and ATC */
      const top=Math.min(p,t);
      EX.at($(".costs-band"),{d:on&&p>a?EX.poly(P,[[0,a],[0,top],[q,top],[q,a]]):""});
      EX.at($(".costs-pl"),{d:on&&Math.abs(p-t)>1e-9?EX.poly(P,[[0,t],[0,p],[q,p],[q,t]]):"",class:p>=t?"xx-z-profit costs-pl":"xx-z-loss costs-pl"});
      const bl=$(".costs-blab");
      if(on&&p>a&&(top-a)>=3.2){ EX.at(bl,{x:P.sx(q/2),y:P.sy((a+top)/2)+3.5}); bl.textContent=p>=t?"pays all the rent":"covers part of rent"; } else bl.textContent="";
      const sp=$(".costs-spot");
      if(p===12){ EX.at(sp,{x:P.sx(6)+6,y:P.sy(12)+17,"text-anchor":"start"}); sp.textContent="shutdown point"; }
      else if(p>=21&&p<=21.5){ EX.at(sp,{x:P.sx(7.2)-8,y:P.sy(p)-9,"text-anchor":"end"}); sp.textContent="break-even point"; }
      else sp.textContent="";
      r.value=p; EX.txt(el,".costs-p-v",m(p));
      EX.txt(el,".costs-q",on?EX.n(q,2):"0");
      EX.txt(el,".costs-avc",on?m(a):"—"); EX.txt(el,".costs-atc",on?m(t):"—");
      EX.txt(el,".costs-po",on?m(po):"—"); EX.txt(el,".costs-pc",m(-60));
      $(".costs-po").className="costs-po "+(po>=0?"up":"down");
      const v=$(".costs-v"); v.textContent=tie?"Either":open?"OPEN":"CLOSE"; v.className="costs-v "+(tie?"":open?"up":"down");
      $(".costs-f").innerHTML=on
        ? `Profit if open = (P − ATC) × Q = (${EX.n(p,2)} − ${EX.n(t,2)}) × ${EX.n(q,2)} = <b>${m(po)}</b><br>Each unit earns P − AVC = ${m(p-a)}, so ${p>=t?`sales cover the GH₵60 rent with ${m(po)} to spare`:p>=a?`sales cover ${m((p-a)*q)} of the GH₵60 rent`:`sales lose ${m((a-p)*q)} before any rent`}`
        : `Price GH₵${pf} is below MC at every output (lowest MC is GH₵6). Nothing is worth making.`;
      if(!on) EX.hint(el,"bad",`Even the cheapest unit costs GH₵6 to make. Close: the firm then loses only its GH₵60 rent.`);
      else if(p<12) EX.hint(el,"bad",`At GH₵${pf}, price is below AVC (${m(a)}), so each unit loses money before rent. Opening loses ${m(-po)}, more than the GH₵60 from closing.`);
      else if(p===12) EX.hint(el,"ok",`Shutdown point: price equals the lowest AVC, where MC cuts AVC. Open or closed, the loss is the same GH₵60.`);
      else if(p<21) EX.hint(el,"",`A loss, but stay open. Each unit earns ${m(p-a)} above its variable cost, which pays ${m((p-a)*q)} of the rent. Closing would lose all GH₵60.`);
      else if(p<=21.5) EX.hint(el,"ok",`Close to break-even: price is near the lowest ATC (about GH₵21.05), where MC cuts ATC. Profit is almost zero.`);
      else EX.hint(el,"ok",`Profit: price is above ATC, so every cost is covered, rent included, with ${m(po)} left over.`);
    }
    function set(v){ p=v; draw(); }
    EX.drag(el,h,P,{axis:"y",min:5,max:40,step:.5,label:"Market price",get:()=>p,set:v=>{ h.classList.add("moved"); set(v); },text:()=>`Price GH₵${p}`,end:()=>g.settle()});
    r.addEventListener("input",()=>{ h.classList.add("moved"); set(+r.value); });
    r.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"cgoal",v=>{ g=EX.goal(el,goals[v]); draw(); });
    draw();
  }
};
