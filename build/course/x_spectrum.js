/* @course crs */
/* ---- crs_spectrum: from monopoly to perfect competition (Lecture 1, Cournot slide) ----
   Running example from the slides: demand P = 100 − Q, constant MC = 20 (the slides give no currency; GH₵ is used here).
   Cournot with n identical firms: q = 80/(n + 1) each, Q = 80n/(n + 1), P = (100 + 20n)/(n + 1),
   Lerner L = (P − 20)/P, HHI = 10,000/n, DWL = ½ × (80 − Q) × (P − 20) = ½ × (80/(n + 1))².
   Slide table: n = 1: 40, 60, 0.67, 10,000, 800 · n = 2: 53.3, 46.7, 0.57, 5,000, 356 · n = 3: 60, 40, 0.50, 3,333, 200
   n = 4: 64, 36, 0.44, 2,500, 128 · n = 9: 72, 28, 0.29, 1,111, 32 · very many: 80, 20, 0, ≈0, 0.
   Bertrand (price competition, identical products): n = 1 is monopoly; any n ≥ 2 gives P = MC = 20. */
ECONX.crs_spectrum={
  prompt:"The lecture's market: demand P = 100 − Q and each unit costs 20. Add rival firms and watch price, mark-up and deadweight loss fall.",
  html(){ const P=EX.plot({x:44,y:22,w:240,h:150,xr:[0,100],yr:[0,100]});
    return `<div class="econx-wrap">
      ${EX.seg("smode",[["cournot","Compete on quantity (Cournot)"],["bertrand","Compete on price (Bertrand)"]],"cournot")}
      ${EX.svg(300,210,"Market demand with consumer surplus, industry profit and deadweight loss for the chosen number of firms",`
        ${EX.axes(P,{xt:[0,20,40,60,80,100],yt:[0,20,40,60,80],xl:"Total output Q",yl:"GH₵"})}
        <path class="xx-z-cs"/><path class="xx-z-profit"/><path class="xx-z-dwl"/>
        <line class="xx-mcl" x1="${P.sx(0)}" y1="${P.sy(20)}" x2="${P.sx(100)}" y2="${P.sy(20)}"/>
        <path class="xx-d" d="${EX.path(P,q=>100-q,0,100,2)}"/>
        <text class="xx-lab xx-c-d" x="${P.sx(9)}" y="${P.sy(96)}">Demand</text>
        <text class="xx-lab xx-c-mc" x="${P.sx(100)}" y="${P.sy(20)-5}" text-anchor="end">MC = 20</text>
        <line class="xx-guide gx"/><line class="xx-guide gy"/>
        <text class="xx-tick sp-plab"></text>
        <circle class="sp-ghost" r="4" cx="${P.sx(40)}" cy="${P.sy(60)}"/>
        <circle class="sp-pt" r="6"/>`)}
      ${EX.range({id:"sp-n",cls:"sp-n",label:"Firms n",min:1,max:11,step:1,value:1})}
      ${EX.read([["Price","sp-p"],["Total output","sp-q"],["Lerner index","sp-l"],["HHI","sp-h"],["Industry profit","sp-pi"],["Deadweight loss","sp-dwl"]])}
      <p class="econx-formula sp-f"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=EX.plot({x:44,y:22,w:240,h:150,xr:[0,100],yr:[0,100]}), $=s=>el.querySelector(s);
    const many=11; let n=1, mode="cournot";
    const r=$(".sp-n");
    const goals={
      cournot:{key:"crs-spectrum-cournot",text:"Find the fewest firms that cut the deadweight loss to 200 or less.",done:()=>mode==="cournot"&&n===3,
        why:"Three Cournot firms make 20 each: Q = 60 and P = 40. DWL = ½ × 20 × 20 = 200, a quarter of the monopoly's 800. Each extra rival adds output, because no firm holds back for the others.",answer:()=>setN(3)},
      bertrand:{key:"crs-spectrum-bertrand",text:"Find the fewest firms that remove the deadweight loss completely.",done:()=>mode==="bertrand"&&n===2,
        why:"With identical products, each firm can take the whole market by pricing just below its rival. Undercutting stops only at P = MC = 20. Two firms are enough, so structure alone does not decide the outcome: conduct matters too."  ,answer:()=>setN(2)}
    };
    let g=EX.goal(el,goals.cournot);
    function calc(){
      if(n===many) return {Q:80,p:20};
      if(mode==="bertrand") return n===1?{Q:40,p:60}:{Q:80,p:20};
      return {Q:80*n/(n+1),p:(100+20*n)/(n+1)};
    }
    function draw(){
      const o=calc(), Q=o.Q, p=o.p, pi=(p-20)*Q, dwl=.5*(80-Q)*(p-20), L=(p-20)/p, hhi=n===many?0:10000/n;
      const d1=v=>EX.n(v,Math.abs(v-Math.round(v))>1e-9?1:0);
      EX.at($(".xx-z-cs"),{d:EX.poly(P,[[0,100],[0,p],[Q,p]])});
      EX.at($(".xx-z-profit"),{d:p>20?EX.poly(P,[[0,20],[0,p],[Q,p],[Q,20]]):""});
      EX.at($(".xx-z-dwl"),{d:Q<80?EX.poly(P,[[Q,p],[80,20],[Q,20]]):""});
      EX.at($(".gx"),{x1:P.sx(Q),y1:P.sy(p),x2:P.sx(Q),y2:P.sy(0)});
      EX.at($(".gy"),{x1:P.sx(0),y1:P.sy(p),x2:P.sx(Q),y2:P.sy(p)});
      EX.at($(".sp-pt"),{cx:P.sx(Q),cy:P.sy(p)});
      EX.at($(".sp-ghost"),{style:n===1?"opacity:0":""});
      const pl=$(".sp-plab"); EX.at(pl,p===20?{x:P.sx(Q)-9,y:P.sy(p)+13,"text-anchor":"end"}:{x:P.sx(Q)+9,y:P.sy(p)-7,"text-anchor":"start"}); pl.textContent="P = "+d1(p);
      r.value=n; EX.txt(el,".sp-n-v",n===many?"many":n);
      EX.txt(el,".sp-p",EX.money(p,"GH₵",p%1?1:0)); EX.txt(el,".sp-q",d1(Q)); EX.txt(el,".sp-l",EX.n(L,2));
      EX.txt(el,".sp-h",n===many?"≈ 0":EX.n(hhi)); EX.txt(el,".sp-pi",EX.money(pi)); EX.txt(el,".sp-dwl",EX.money(dwl));
      const f=$(".sp-f");
      if(n===many) f.innerHTML=`Very many price takers: P = MC = <b>20</b>, Q = <b>80</b>, DWL = <b>0</b>`;
      else if(mode==="cournot") f.innerHTML=`P* = (100 + 20 × ${n}) / (${n} + 1) = <b>${d1(p)}</b> · each firm q = 80 / ${n+1} = <b>${d1(80/(n+1))}</b> · DWL = ½ × (80/${n+1})² = <b>${EX.n(dwl)}</b>`;
      else f.innerHTML=n===1?`One firm: MR = MC gives Q = <b>40</b>, P = <b>60</b>, DWL = <b>800</b>`:`Undercutting stops at P = MC = <b>20</b>, so Q = <b>80</b> and DWL = <b>0</b>`;
      if(n===1) EX.hint(el,"",`A monopoly: MR = MC at Q = 40, P = 60, three times marginal cost. HHI is 10,000 and two-thirds of the price is mark-up (L = 0.67).`);
      else if(n===many) EX.hint(el,"ok",`The efficiency benchmark: price equals marginal cost, all 3,200 of surplus goes to consumers, and no trade worth making is left undone.`);
      else if(mode==="bertrand") EX.hint(el,"ok",`Two or more firms selling the same product on price: whoever charges more sells nothing, so price is driven to cost.`);
      else EX.hint(el,dwl<=200?"ok":"",`${n} firms: L = ${EX.n(L,2)} and HHI = ${EX.n(hhi)}. On the slide, mark-up = HHI / |ε| (HHI on a 0 to 1 scale): here ${EX.n(hhi/10000,3)} / ${EX.n(p/Q,3)} = ${EX.n(L,3)}. More rivals, lower concentration, smaller mark-up.`);
    }
    function setN(v){ n=v; draw(); }
    r.addEventListener("input",()=>setN(+r.value));
    r.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"smode",v=>{ mode=v; g=EX.goal(el,goals[v]); draw(); });
    draw();
  }
};
