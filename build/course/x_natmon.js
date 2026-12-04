/* @course crs */
/* ---- crs_natmon: three ways to price a natural monopoly (Lecture 2 slides) ----
   Cost = 1,200 + 20Q, so MC = 20 and AC = 20 + 1,200/Q. Demand P = 100 − Q, MR = 100 − 2Q. Q in GWh.
   Money units as on the slide (no currency given).
   A Unregulated: MR = MC → Q 40, P 60, profit (60 − 20) × 40 − 1,200 = 400, DWL ½ × 40 × 40 = 800.
   B Average cost: P = AC → Q² − 80Q + 1,200 = 0 → Q 60 (or 20), P 40, profit 0, DWL ½ × 20 × 20 = 200.
   C Marginal cost: P = 20, Q 80, profit −1,200 (subsidy), DWL 0.
   Any price p: Q = 100 − p, profit = (p − 20)Q − 1,200, DWL = ½(80 − Q)(p − 20). Price slider 20–85 (AC ≤ 100 on the chart). */
ECONX.crs_natmon={
  prompt:"Pick a pricing rule, or drag the dot along demand to set the tariff yourself. Watch the firm's profit and the deadweight loss move against each other.",
  html(){ const P=this.P=EX.plot({x:40,y:34,w:248,h:160,xr:[0,100],yr:[0,100]});
    return `<div class="econx-wrap">
      ${EX.seg("nmr",[["A","A: Unregulated"],["B","B: Average cost"],["C","C: Marginal cost"]],"A")}
      ${EX.svg(300,232,"Natural monopoly diagram: demand, marginal revenue, average cost and marginal cost, with the chosen price, profit or loss, and deadweight loss",`
        ${EX.axes(P,{xt:[0,20,40,60,80,100],yt:[0,20,40,60,80],xl:"Quantity (GWh)",yl:"Price, cost"})}
        <path class="xx-z-profit nm-pz"/><path class="xx-z-dwl nm-dz"/>
        <path class="xx-mrl" d="${EX.path(P,q=>100-2*q,0,50)}"/>
        <line class="xx-mcl" x1="${P.sx(0)}" y1="${P.sy(20)}" x2="${P.sx(100)}" y2="${P.sy(20)}"/>
        <path class="xx-atc" d="${EX.path(P,q=>20+1200/q,15,100,60)}"/>
        <path class="xx-d" d="${EX.path(P,q=>100-q,0,100,2)}"/>
        <text class="xx-lab xx-c-d" x="${P.sx(10)+4}" y="${P.sy(93)}">D</text>
        <text class="xx-lab xx-c-d" x="${P.sx(51)+2}" y="${P.sy(0)-4}">MR</text>
        <text class="xx-lab xx-c-mc" x="${P.sx(1)}" y="${P.sy(20)-4}">MC = 20</text>
        <text class="xx-lab nm-acl" x="${P.sx(100)}" y="${P.sy(32)-6}" text-anchor="end">AC</text>
        <circle class="nm-mk" cx="${P.sx(40)}" cy="${P.sy(60)}" r="3"/><text class="nm-mt" x="${P.sx(40)+10}" y="${P.sy(60)-2}">A</text>
        <circle class="nm-mk" cx="${P.sx(60)}" cy="${P.sy(40)}" r="3"/><text class="nm-mt" x="${P.sx(60)+10}" y="${P.sy(40)-4}">B</text>
        <circle class="nm-mk" cx="${P.sx(80)}" cy="${P.sy(20)}" r="3"/><text class="nm-mt" x="${P.sx(80)+8}" y="${P.sy(20)-5}">C</text>
        <line class="xx-guide gx"/><line class="xx-guide gy"/>
        <text class="xx-tick nm-plab" text-anchor="start"></text>
        <g class="nm-h"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
      ${EX.range({id:"nm-p",cls:"nm-p",label:"Tariff (price per unit)",min:20,max:85,step:1,value:60})}
      ${EX.read([["Quantity","nm-q"],["Average cost","nm-ac"],["Firm's profit","nm-pi"],["Deadweight loss","nm-dwl"]])}
      <p class="econx-formula nm-f"></p>
      <p class="nm-note">Same numbers as the slide: cost = 1,200 + 20Q, demand P = 100 − Q. Money units as on the slide.</p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=this.P||EX.plot({x:40,y:34,w:248,h:160,xr:[0,100],yr:[0,100]}), $=s=>el.querySelector(s);
    let p=60;
    const r=$(".nm-p"), h=$(".nm-h");
    const sg=v=>(v<0?"−":"")+EX.n(Math.abs(v));
    const goal={key:"crs-natmon-breakeven",text:"Find the lowest tariff at which the firm just breaks even, with no subsidy.",done:()=>p===40,
      why:"Break-even means P = AC: 100 − Q = 20 + 1,200/Q, so Q² − 80Q + 1,200 = 0 and Q = 60 or 20. The lower price, 40, serves 60 GWh. A price of 80 also breaks even but serves only 20 GWh, with a deadweight loss of 1,800.",
      answer:()=>{ set(40); }};
    const g=EX.goal(el,goal);
    function segOn(v){ el.querySelectorAll("[data-nmr]").forEach(b=>{ const on=b.dataset.nmr===v; b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); }); }
    function draw(){
      const q=100-p, ac=20+1200/q, pi=(p-20)*q-1200, dwl=.5*(80-q)*(p-20);
      const z=$(".nm-pz");
      if(Math.abs(pi)<1e-9) EX.at(z,{d:""});
      else EX.at(z,{d:EX.poly(P,[[0,Math.min(ac,100)],[0,p],[q,p],[q,Math.min(ac,100)]]),class:pi>0?"xx-z-profit nm-pz":"xx-z-loss nm-pz"});
      EX.at($(".nm-dz"),{d:q<80?EX.poly(P,[[q,p],[80,20],[q,20]]):""});
      EX.at($(".gx"),{x1:P.sx(q),y1:P.sy(p),x2:P.sx(q),y2:P.sy(0)});
      EX.at($(".gy"),{x1:P.sx(0),y1:P.sy(p),x2:P.sx(q),y2:P.sy(p)});
      const pl=$(".nm-plab"); EX.at(pl,{x:P.x+4,y:p>=90?P.sy(p)+12:P.sy(p)-4}); pl.textContent=p===20?"":"P = "+p;
      h.setAttribute("transform",`translate(${P.sx(q)},${P.sy(p)})`);
      r.value=p; EX.txt(el,".nm-p-v",p);
      segOn(p===60?"A":p===40?"B":p===20?"C":"");
      EX.txt(el,".nm-q",EX.n(q)+" GWh"); EX.txt(el,".nm-ac",EX.n(ac,1));
      const pb=$(".nm-pi"); pb.textContent=pi<0?sg(pi)+" (subsidy)":sg(pi); pb.className="nm-pi"+(pi>0?" up":pi<0?" down":"");
      EX.txt(el,".nm-dwl",EX.n(dwl));
      $(".nm-f").innerHTML=`Profit = (${p} − 20) × ${q} − 1,200 = <b>${sg(pi)}</b><br>DWL = ½ × (80 − ${q}) × (${p} − 20) = <b>${EX.n(dwl)}</b>`;
      if(p===60) EX.hint(el,"",`A: the firm sets MR = MC (100 − 2Q = 20), so Q = 40 and P = 60. Profit is 400, but 800 of value is lost: buyers who would pay more than 20 are priced out.`);
      else if(p===40) EX.hint(el,"ok",`B: price equals average cost (1,200 ÷ 60 + 20 = 40). Customers pay the fixed cost through the tariff. The firm breaks even and the loss shrinks to 200. Regulators mostly aim here.`);
      else if(p===20) EX.hint(el,"",`C: price equals marginal cost, so every unit worth more than 20 to buyers is sold. No deadweight loss, but the 1,200 fixed cost is never covered. Taxpayers must pay it as a subsidy.`);
      else if(p===80) EX.hint(el,"",`P = 80 also covers average cost (1,200 ÷ 20 + 20 = 80), but only 20 GWh is sold. Break-even alone is not enough: the regulator wants the lower break-even price.`);
      else if(p>60) EX.hint(el,"bad",`Above the monopoly price, even the firm earns less (profit ${sg(pi)}). Nobody would choose this: output is tiny and the deadweight loss is ${EX.n(dwl)}.`);
      else if(p>40) EX.hint(el,"",`Between A and B: the firm still earns ${sg(pi)} above its costs, so customers pay a margin on top of the fixed cost. Lower the price and output rises.`);
      else EX.hint(el,"",`Between B and C: more people buy, but price is below average cost (${EX.n(ac,1)}). Someone must cover the loss of ${EX.n(-pi)}: a subsidy, or arrears that pile up.`);
    }
    function set(v){ p=v; draw(); }
    EX.drag(el,h,P,{axis:"y",min:20,max:85,step:1,label:"Tariff",get:()=>p,set:v=>{ h.classList.add("moved"); set(v); },text:()=>`Price ${p}, quantity ${100-p} GWh`,end:()=>g.settle()});
    r.addEventListener("input",()=>{ h.classList.add("moved"); set(+r.value); });
    r.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"nmr",v=>{ h.classList.add("moved"); set(v==="A"?60:v==="B"?40:20); g.settle(); });
    draw();
  }
};
