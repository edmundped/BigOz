/* @topic pt_monop @order 1 */
/* ---- pt_monop: where does the deadweight triangle come from? ----
   Demand P = 100 − Q, MR = 100 − 2Q, MC = AC = 20 (GH₵, illustrative; matches the topic figure).
   Profit = (P − 20)Q · CS = ½Q² · DWL = ½(80 − Q)². CS + profit + DWL = 3,200 at every Q. */
ECONX.monop={
  prompt:"Drag the dot along demand to choose how much the firm sells. Watch who gains, and what nobody gets.",
  html(){ const P=this.P=EX.plot({x:44,y:24,w:244,h:150,xr:[0,100],yr:[0,100]});
    return `<div class="econx-wrap">
      ${EX.seg("mrole",[["mono","Be the monopolist"],["reg","Be the regulator"]],"mono")}
      ${EX.svg(300,212,"Monopoly diagram: drag the output point to see profit, consumer surplus and deadweight loss",`
        ${EX.axes(P,{xt:[0,20,40,60,80,100],yt:[0,20,40,60,80,100],xl:"Quantity Q",yl:"GH₵"})}
        <path class="xx-z-cs"/><path class="xx-z-profit"/><path class="xx-z-dwl"/>
        <path class="xx-mrl" d="${EX.path(P,q=>100-2*q,0,50)}"/>
        <line class="xx-mcl" x1="${P.sx(0)}" y1="${P.sy(20)}" x2="${P.sx(100)}" y2="${P.sy(20)}"/>
        <path class="xx-d" d="${EX.path(P,q=>100-q,0,100,2)}"/>
        <text class="xx-lab xx-c-d" x="${P.sx(8)+6}" y="${P.sy(95)}">D</text>
        <text class="xx-lab xx-c-d" x="${P.sx(51)}" y="${P.sy(6)}">MR</text>
        <text class="xx-lab xx-c-mc" x="${P.sx(100)}" y="${P.sy(20)-5}" text-anchor="end">MC = AC</text>
        <line class="xx-guide gx"/><line class="xx-guide gy"/>
        <text class="xx-tick xx-plab" text-anchor="end"></text>
        <g class="xx-mh"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
      ${EX.range({id:"mx-q",cls:"mx-q",label:"Output Q",min:0,max:100,step:1,value:20})}
      ${EX.read([["Price","mx-p"],["Profit","mx-pi"],["Consumer surplus","mx-cs"],["Deadweight loss","mx-dwl"]])}
      <p class="econx-formula mx-f"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=this.P||EX.plot({x:44,y:24,w:244,h:150,xr:[0,100],yr:[0,100]}), $=s=>el.querySelector(s);
    let q=20, role="mono";
    const r=$(".mx-q"), h=$(".xx-mh");
    const goals={
      mono:{key:"monop-max",text:"Find the output that makes the most profit.",done:()=>q===40,
        why:"MR = MC at Q = 40, so P = GH₵60 and profit is GH₵1,600. Sell more and the extra units bring in less than they cost. The red triangle (GH₵800) is value nobody gets: that's the deadweight loss.",answer:()=>set(40)},
      reg:{key:"monop-reg",text:"Make the deadweight loss disappear. What happens to profit?",done:()=>q===80,
        why:"At Q = 80, price equals marginal cost (GH₵20): no trades are blocked, so DWL = 0. But profit is 0 too. For a natural monopoly like ECG, P = MC means a loss, so regulators usually allow average-cost pricing instead.",answer:()=>set(80)}
    };
    let g=EX.goal(el,goals.mono);
    function draw(){
      const p=100-q, pi=(p-20)*q, cs=.5*q*q, dwl=.5*(80-q)*(80-q);
      EX.at($(".xx-z-cs"),{d:EX.poly(P,[[0,100],[0,p],[q,p]])});
      EX.at($(".xx-z-profit"),{d:q>0&&p!==20?EX.poly(P,[[0,20],[0,p],[q,p],[q,20]]):"",class:p>=20?"xx-z-profit":"xx-z-loss"});
      EX.at($(".xx-z-dwl"),{d:q===80?"":q<80?EX.poly(P,[[q,p],[80,20],[q,20]]):EX.poly(P,[[80,20],[q,20],[q,p]])});
      EX.at($(".gx"),{x1:P.sx(q),y1:P.sy(p),x2:P.sx(q),y2:P.sy(0)});
      EX.at($(".gy"),{x1:P.sx(0),y1:P.sy(p),x2:P.sx(q),y2:P.sy(p)});
      const pl=$(".xx-plab"); EX.at(pl,{x:P.x+4,y:P.sy(p)-5,"text-anchor":"start"}); pl.textContent="P = "+p;
      h.setAttribute("transform",`translate(${P.sx(q)},${P.sy(p)})`);
      r.value=q; EX.txt(el,".mx-q-v",q);
      EX.txt(el,".mx-p",EX.money(p)); EX.txt(el,".mx-pi",EX.money(pi)); EX.txt(el,".mx-cs",EX.money(cs)); EX.txt(el,".mx-dwl",EX.money(dwl));
      $(".mx-f").innerHTML=q<=80?`DWL = ½ × (80 − ${q}) × (${p} − 20) = <b>${EX.n(dwl)}</b>`:`Over-production: the last ${q-80} units cost more than buyers value them. DWL = <b>${EX.n(dwl)}</b>`;
      const mr=100-2*q;
      if(q===40) EX.hint(el,"ok",`MR = MC = GH₵20. This is the monopolist's choice: price GH₵60, well above the GH₵20 cost.`);
      else if(q===80) EX.hint(el,"ok",`Price = MC. Every trade worth more than it costs happens. Total surplus is the full GH₵3,200.`);
      else if(q<40) EX.hint(el,"",`The next unit adds ${EX.money(mr)} of revenue and costs GH₵20. ${role==="mono"?"A monopolist would sell more.":"Output is far too low: the red triangle is large."}`);
      else if(q<80) EX.hint(el,"",`${role==="mono"?`The next unit adds only ${EX.money(mr)} of revenue but costs GH₵20: profit is falling.`:"Closer to efficient: the triangle is shrinking."} Buyers still value unit ${q+1} at GH₵${99-q}, above its GH₵20 cost.`);
      else EX.hint(el,"bad",`Price GH₵${p} is below the GH₵20 cost. These extra units are worth less to buyers than they cost to make.`);
    }
    function set(v){ q=v; draw(); }
    EX.drag(el,h,P,{axis:"x",min:0,max:100,step:1,label:"Output",get:()=>q,set:v=>{ h.classList.add("moved"); set(v); },text:()=>`Output ${q}, price GH₵${100-q}`,end:()=>g.settle()});
    r.addEventListener("input",()=>{ h.classList.add("moved"); set(+r.value); });
    r.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"mrole",v=>{ role=v; g=EX.goal(el,goals[v]); draw(); });
    draw();
  }
};
