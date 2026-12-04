/* @topic pt_pricing @order 1 */
/* ---- pt_pricing: one price vs a fee plus a price (two-part tariff) ----
   Matches figure price_disc. Identical buyers, demand P = 100 − Q, MC = 20 (GH₵, illustrative).
   Unit price p: Q = 100 − p. Usage profit = (p − 20)(100 − p). CS = ½(100 − p)². DWL = ½(p − 20)².
   With an entry fee: fee = CS, profit = usage profit + CS. Best single price 60 (1,600); with fee, p = 20 (3,200). */
ECONX.pricing={
  prompt:"Drag the price along demand. Then switch on an entry fee and see where the best price per unit moves.",
  geo(){ return EX.plot({x:44,y:22,w:244,h:156,xr:[0,100],yr:[0,100]}); },
  html(){ const P=this.P=this.geo();
    return `<div class="econx-wrap">
      ${EX.seg("pmode",[["one","One price"],["fee","Entry fee + price"]],"one")}
      ${EX.svg(300,214,"Demand and marginal cost: drag the price to see profit, buyers' surplus or the fee, and deadweight loss",`
        <text class="xx-alab" x="6" y="11">GH₵ per unit</text>
        ${EX.axes(P,{xt:[0,20,40,60,80,100],yt:[0,20,40,60,80,100],xl:"Quantity Q"})}
        <path class="xx-z-cs pricing-cs"/><path class="xx-z-profit pricing-pi"/><path class="xx-z-dwl pricing-dwl"/>
        <path class="xx-mrl pricing-mr" d="${EX.path(P,q=>100-2*q,0,50)}"/>
        <line class="xx-mcl" x1="${P.sx(0)}" y1="${P.sy(20)}" x2="${P.sx(100)}" y2="${P.sy(20)}"/>
        <path class="xx-d" d="${EX.path(P,q=>100-q,0,100,2)}"/>
        <text class="xx-lab xx-c-d" x="${P.sx(12)+6}" y="${P.sy(92)}">D</text>
        <text class="xx-lab xx-c-d pricing-mrl" x="${P.sx(51)}" y="${P.sy(6)}">MR</text>
        <text class="xx-lab xx-c-mc" x="${P.sx(100)}" y="${P.sy(20)+13}" text-anchor="end">MC</text>
        <text class="xx-lab pricing-t-cs" text-anchor="middle"></text><text class="xx-lab pricing-t-pi" text-anchor="middle"></text><text class="xx-lab xx-c-loss pricing-t-dwl" text-anchor="middle"></text>
        <line class="xx-guide pricing-gx"/><line class="xx-guide pricing-gy"/>
        <g class="pricing-h"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
      ${EX.range({id:"pricing-p",cls:"pricing-p",label:"Price per unit",min:20,max:100,step:1,value:80})}
      ${EX.read([["Units sold","pricing-q"],["Entry fee","pricing-fee"],["Profit","pricing-pr"],["Deadweight loss","pricing-dl"]])}
      <p class="econx-formula pricing-f"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=this.P||this.geo(), $=s=>el.querySelector(s);
    let p=80, fee=false;
    const r=$(".pricing-p"), h=$(".pricing-h"), m=v=>EX.money(v);
    const goals={
      one:{key:"pricing-one",text:"With one price, find the price that makes the most profit.",done:()=>!fee&&p===60,
        why:"MR = MC at Q = 40, so the best single price is GH₵60 and profit is GH₵1,600. Buyers keep GH₵800 and GH₵800 of trades are lost.",answer:()=>set(60)},
      fee:{key:"pricing-fee",text:"Now, with an entry fee, find the best price per unit.",done:()=>fee&&p===20,
        why:"Price = MC = GH₵20, so all 80 units worth making are sold. The fee takes the whole surplus, GH₵3,200: profit doubles and the deadweight loss is zero.",answer:()=>set(20)}
    };
    let g=EX.goal(el,goals.one);
    function lab(s,x,y,t){ EX.at($(s),{x:P.sx(x),y:P.sy(y)+4}).textContent=t; }
    function draw(){
      const q=100-p, pi=(p-20)*q, cs=.5*q*q, dwl=.5*(p-20)*(p-20), tot=pi+(fee?cs:0);
      EX.at($(".pricing-cs"),{d:q>0?EX.poly(P,[[0,100],[0,p],[q,p]]):"",class:fee?"xx-z-profit pricing-cs pricing-feez":"xx-z-cs pricing-cs"});
      EX.at($(".pricing-pi"),{d:pi>0?EX.poly(P,[[0,20],[0,p],[q,p],[q,20]]):""});
      EX.at($(".pricing-dwl"),{d:dwl>0?EX.poly(P,[[q,p],[80,20],[q,20]]):""});
      $(".pricing-mr").setAttribute("visibility",fee?"hidden":"visible"); $(".pricing-mrl").setAttribute("visibility",fee?"hidden":"visible");
      /* zone labels, only where there is room */
      cs>=300?lab(".pricing-t-cs",q/2+1,p+(100-p)/4,fee?"fee":"CS"):$(".pricing-t-cs").textContent="";
      if(cs>=300) $(".pricing-t-cs").setAttribute("class","xx-lab pricing-t-cs "+(fee?"pricing-c-pi":"pricing-c-cs"));
      (p-20)>=8&&q>=14?lab(".pricing-t-pi",q/2,(p+20)/2,"profit"):$(".pricing-t-pi").textContent="";
      $(".pricing-t-pi").setAttribute("class","xx-lab pricing-t-pi pricing-c-pi");
      dwl>=250?lab(".pricing-t-dwl",q+(80-q)/3,20+(p-20)/3,"DWL"):$(".pricing-t-dwl").textContent="";
      EX.at($(".pricing-gx"),{x1:P.sx(q),y1:P.sy(p),x2:P.sx(q),y2:P.sy(0)});
      EX.at($(".pricing-gy"),{x1:P.sx(0),y1:P.sy(p),x2:P.sx(q),y2:P.sy(p)});
      h.setAttribute("transform",`translate(${P.sx(q)},${P.sy(p)})`);
      r.value=p; EX.txt(el,".pricing-p-v",m(p));
      EX.txt(el,".pricing-q",EX.n(q)); EX.txt(el,".pricing-fee",fee?m(cs):"none"); EX.txt(el,".pricing-pr",m(tot)); EX.txt(el,".pricing-dl",m(dwl));
      $(".pricing-f").innerHTML=fee
        ? `Profit = usage (${p} − 20) × ${q} + fee ½ × ${q} × ${100-p}<br>= ${EX.n(pi)} + ${EX.n(cs)} = <b>${EX.n(tot)}</b>`
        : `Profit = (${p} − 20) × ${q} = <b>${EX.n(pi)}</b> · DWL = ½ × (${p} − 20)² = <b>${EX.n(dwl)}</b>`;
      if(!fee){
        if(p===60) EX.hint(el,"ok",`MR = MC = GH₵20 at Q = 40. This is the best single price. But buyers who value it between GH₵20 and GH₵60 are priced out: DWL GH₵800.`);
        else if(p<60) EX.hint(el,"",`At Q = ${q}, the last unit adds only ${m(100-2*q)} of revenue (MR) but costs GH₵20. Raising the price would earn more.`);
        else EX.hint(el,"",`At Q = ${q}, one more unit adds ${m(100-2*q)} of revenue (MR) and costs only GH₵20. A lower price would earn more.`);
      } else {
        if(p===20) EX.hint(el,"ok",`Price = MC: every trade worth more than its cost happens. The fee captures all of it, GH₵3,200, double the single-price profit.`);
        else EX.hint(el,"",`Each GH₵1 cut in price adds more to the fee than it takes off usage profit. The DWL (${m(dwl)}) is value nobody gets, not even you.`);
      }
    }
    function set(v){ p=v; draw(); }
    EX.drag(el,h,P,{axis:"y",min:20,max:100,step:1,label:"Price per unit",get:()=>p,set:v=>{ h.classList.add("moved"); set(v); },text:()=>`Price GH₵${p}, ${100-p} units`,end:()=>g.settle()});
    r.addEventListener("input",()=>{ h.classList.add("moved"); set(+r.value); });
    r.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"pmode",v=>{ fee=v==="fee"; g=EX.goal(el,goals[v]); draw(); });
    draw();
  }
};
