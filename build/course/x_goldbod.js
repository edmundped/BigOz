/* @course crs */
/* ---- crs_goldbod: a sole buyer, with and without a smuggling route (GoldBod case, Exhibit 5) ----
   Invented units from the case: supply to the official buyer P = 40 + 0.5Q, so Q = 2(p − 40);
   each unit is worth 100 to the buyer; marginal expenditure ME = 40 + Q. Margin = (100 − p) × Q.
   No outlet: competitive p 100, Q 120; monopsony p 70, Q 60, margin 1,800, DWL ½(120 − Q)(100 − p) = 900.
   Smuggling route at price s (default 95): official Q = 0 if p < s, else 2(p − 40). p 95 → Q 110,
   margin 550. p 102 → Q 124, margin −248 (the margin has become a subsidy). */
ECONX.crs_goldbod={
  prompt:"You are the only lawful buyer. Drag the dot up or down the supply curve to set the price you offer. Then switch on the smuggling route.",
  html(){ const P=this.P=EX.plot({x:40,y:26,w:246,h:150,xr:[0,140],yr:[0,120]});
    return `<div class="econx-wrap">
      ${EX.seg("gm",[["none","No other outlet"],["smug","Smugglers pay a price"]],"none")}
      ${EX.svg(300,212,"Monopsony diagram: supply to the official buyer, marginal expenditure, value to buyer and the smugglers' price",`
        ${EX.axes(P,{xt:[0,20,40,60,80,100,120,140],yt:[0,20,40,60,80,100,120],xl:"Quantity sold to the official buyer"})}
        <text class="xx-alab" x="6" y="12">Price per unit (invented units)</text>
        <path class="gb-z-m"/><path class="xx-z-dwl gb-z-dwl"/>
        <line class="gb-val" x1="${P.sx(0)}" y1="${P.sy(100)}" x2="${P.sx(140)}" y2="${P.sy(100)}"/>
        <text class="xx-tick gb-vall" x="${P.x+4}" y="${P.sy(100)-4}" text-anchor="start">value to buyer = 100</text>
        <path class="xx-mrl gb-me" d="${EX.path(P,q=>40+q,0,80)}"/>
        <text class="xx-lab gb-mel" x="${P.sx(62)}" y="${P.sy(112)}" text-anchor="end">ME = 40 + Q</text>
        <line class="gb-smug"/><text class="xx-tick gb-smugl" text-anchor="start"></text>
        <path class="xx-s" d="${EX.path(P,q=>40+q/2,0,140,2)}"/>
        <text class="xx-lab xx-c-s" x="${P.sx(64)}" y="${P.sy(72)+14}" text-anchor="start">Supply</text>
        <line class="xx-guide gx"/><line class="xx-guide gy"/>
        <text class="xx-tick gb-plab" text-anchor="start"></text>
        <g class="xx-mh"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
      ${EX.range({id:"gb-p",cls:"gb-p",label:"Price offered",min:40,max:110,step:1,value:85})}
      <div class="gb-srow" hidden>${EX.range({id:"gb-s",cls:"gb-s",label:"Smugglers' price",min:80,max:105,step:1,value:95})}</div>
      ${EX.read([["Official quantity","gb-q"],["Buyer's margin","gb-m"],["<i class='gb-l3'>Deadweight loss</i>","gb-x"],["<i class='gb-l4'>Value to buyer per unit</i>","gb-v"]])}
      <p class="econx-formula gb-f"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=this.P||EX.plot({x:40,y:26,w:246,h:150,xr:[0,140],yr:[0,120]}), $=s=>el.querySelector(s);
    let p=85, s=95, mode="none";
    const rp=$(".gb-p"), rs=$(".gb-s"), h=$(".xx-mh");
    const qs=v=>2*(v-40);
    const qo=()=>mode==="smug"&&p<s?0:qs(p);
    const goals={
      none:{key:"crs-goldbod-mono",text:"Sellers have no other outlet. Find the price that gives the buyer the biggest margin.",done:()=>p===70,
        why:"At Q = 60, marginal expenditure 40 + Q equals the value of 100. Buying one more unit means paying more for every unit already bought. So the sole buyer pays 70, buys 60 and leaves a deadweight loss of 900.",answer:()=>{p=70;draw();}},
      smug:{key:"crs-goldbod-smug",text:"Smugglers pay 95. Find the price that now gives the buyer the biggest margin.",done:()=>s===95&&p===95,
        why:"Below 95 the gold goes to the smugglers and official purchases are zero. At 95 the buyer gets all 110 units and a margin of 550.",answer:()=>{s=95;rs.value=95;p=95;draw();}}
    };
    let g=EX.goal(el,goals.none);
    function draw(){
      const sm=mode==="smug", q=qo(), lost=sm&&p<s, m=(100-p)*q;
      EX.at($(".gb-z-m"),{d:q>0&&p!==100?EX.poly(P,[[0,p],[0,100],[q,100],[q,p]]):"",class:p<100?"xx-z-profit gb-z-m":"xx-z-loss gb-z-m"});
      let dwl=0;
      if(!sm){ dwl=.5*Math.abs(120-q)*Math.abs(100-p);
        EX.at($(".gb-z-dwl"),{d:q===120?"":EX.poly(P,[[q,p],[120,100],[q,100]])}); }
      else EX.at($(".gb-z-dwl"),{d:""});
      EX.at($(".gb-smug"),sm?{x1:P.sx(0),y1:P.sy(s),x2:P.sx(140),y2:P.sy(s)}:{x1:0,y1:0,x2:0,y2:0});
      const sl=$(".gb-smugl"); EX.at(sl,{x:P.x+4,y:P.sy(s)+12}); sl.textContent=sm?"smugglers pay "+s:"";
      $(".gb-me").style.display=sm?"none":""; $(".gb-mel").style.display=sm?"none":"";
      const qd=qs(p);
      EX.at($(".gx"),{x1:P.sx(qd),y1:P.sy(p),x2:P.sx(qd),y2:P.sy(0)});
      EX.at($(".gy"),{x1:P.sx(0),y1:P.sy(p),x2:P.sx(qd),y2:P.sy(p)});
      const pl=$(".gb-plab"); EX.at(pl,{x:P.x+4,y:P.sy(p)+12}); pl.textContent=sm?"":"p = "+p;
      h.setAttribute("transform",`translate(${P.sx(qd)},${P.sy(p)})`); h.classList.toggle("gb-off",lost);
      rp.value=p; rs.value=s; EX.txt(el,".gb-p-v",p); EX.txt(el,".gb-s-v",s);
      EX.txt(el,".gb-q",EX.n(q)); EX.txt(el,".gb-m",(m<0?"−":"")+EX.n(Math.abs(m)));
      EX.txt(el,".gb-l3",sm?"Gold sold to smugglers":"Deadweight loss");
      EX.txt(el,".gb-x",sm?EX.n(lost?qs(s):0):EX.n(dwl));
      EX.txt(el,".gb-l4",sm?"Gap to smugglers' price":"Marginal expenditure");
      EX.txt(el,".gb-v",sm?(p>=s?"none":EX.n(s-p)):EX.n(40+q));
      $(".gb-f").innerHTML=`Margin = (100 − ${p}) × ${EX.n(q)} = <b>${(m<0?"−":"")+EX.n(Math.abs(m))}</b>`;
      if(lost) EX.hint(el,"bad",`You offer ${p} but smugglers pay ${s}. Every seller takes the better price, so the official window gets nothing.`);
      else if(p>100) EX.hint(el,"bad",`You pay more than the gold is worth to you. Each unit loses ${p-100}, so the margin of −${EX.n(Math.abs(m))} is a subsidy paid for volume.`);
      else if(sm&&p>s) EX.hint(el,"",`You already beat the smugglers by ${p-s}. Paying more draws in a little more gold, but the extra cost lands on every unit you buy.`);
      else if(sm) EX.hint(el,"ok",`You match the outside price exactly, so all ${EX.n(q)} units stay official. Any lower and they all leave.`);
      else if(p===70) EX.hint(el,"ok",`Marginal expenditure (40 + 60 = 100) equals the value of the last unit. The buyer pays well below 100, and 60 units that are worth more than they cost are never traded.`);
      else if(p<70) EX.hint(el,"",`The next unit is worth 100 but adds only ${EX.n(40+q)} to spending. Buying more would raise the margin.`);
      else EX.hint(el,"",`The next unit adds ${EX.n(40+q)} to spending, because the higher price must be paid on all ${EX.n(q)} units. That is more than its value of 100.`);
    }
    EX.drag(el,h,P,{axis:"y",min:40,max:110,step:1,label:"Price offered",get:()=>p,set:v=>{h.classList.add("moved");p=v;draw();},text:()=>`Price ${p}, official quantity ${qo()}`,end:()=>g.settle()});
    rp.addEventListener("input",()=>{h.classList.add("moved");p=+rp.value;draw();}); rp.addEventListener("change",()=>g.settle());
    rs.addEventListener("input",()=>{s=+rs.value;draw();}); rs.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"gm",v=>{ mode=v; $(".gb-srow").hidden=v!=="smug"; g=EX.goal(el,goals[v]); draw(); });
    draw();
  }
};
