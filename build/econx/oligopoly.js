/* @topic pt_oligop @order 1 */
/* ---- pt_oligop: four ways two rivals can compete, then try cheating on the cartel ----
   Demand P = 1,600 − Q, MC = US$100 for both firms (Weekend 2 notes; topic worked example is in US$).
   Monopoly/cartel 750 @ 850 (562,500 total, 281,250 each if split 375/375). Cournot 500 + 500 @ 600 (250,000 each).
   Stackelberg 750 + 375 @ 475 (A 281,250, B 140,625). Competition 1,500 @ 100 (0).
   Cheat: B keeps its quota of 375. P = 1,225 − q_A, π_A = (P − 100)·q_A, best reply q_A = 562.5 (π_A 316,406; B 210,938). */
ECONX.oligopoly={
  prompt:"Two firms share demand P = 1,600 − Q, and each unit costs US$100. Compare four ways they can compete, then try cheating on a cartel.",
  html(){ const P=EX.plot({x:44,y:12,w:224,h:156,xr:[0,1600],yr:[0,1600]});
    return `<div class="econx-wrap">
      ${EX.seg("omode",[["cmp","Compare outcomes"],["cheat","Cheat on the cartel"]],"cmp")}
      ${EX.svg(300,204,"Market demand with firm A's and firm B's profit rectangles, consumer surplus and deadweight loss",`
        ${EX.axes(P,{xt:[0,400,800,1200,1600],yt:[0,400,800,1200],xl:"Total output Q",yl:"US$"})}
        <path class="xx-z-cs"/><path class="xx-z-profit oa"/><path class="olig-z-b ob"/><path class="xx-z-dwl"/>
        <line class="xx-mcl" x1="${P.sx(0)}" y1="${P.sy(100)}" x2="${P.sx(1600)}" y2="${P.sy(100)}"/>
        <path class="xx-d" d="${EX.path(P,q=>1600-q,0,1600,2)}"/>
        <text class="xx-lab xx-c-d" x="${P.sx(260)}" y="${P.sy(1480)}">D</text>
        <text class="xx-lab xx-c-mc" x="${P.sx(1600)+3}" y="${P.sy(100)+4}">MC</text>
        <circle class="olig-ghost" r="5" cx="${P.sx(750)}" cy="${P.sy(850)}"/>
        <line class="xx-guide gx"/><line class="xx-guide gy"/>
        <text class="xx-lab olig-la xx-c-ink" text-anchor="middle">A</text><text class="xx-lab olig-lb xx-c-ink" text-anchor="middle">B</text>
        <text class="xx-tick olig-plab"></text>
        <circle class="olig-pt" r="6"/>
        <g class="olig-h"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
      <div class="olig-cmp">${EX.seg("opre",[["mono","Monopoly / cartel"],["cournot","Cournot"],["stack","Stackelberg"],["comp","Competition"]],"cournot")}</div>
      <div class="olig-cheat" hidden>${EX.range({id:"olig-qa",cls:"olig-qa",label:"Your output, q<sub>A</sub>",min:0,max:1000,step:12.5,value:375})}<p class="olig-note">Firm B keeps the deal and makes 375. The dashed circle is the cartel deal.</p></div>
      ${EX.read([["Price","olig-p"],["Total output","olig-q"],["Firm A profit","olig-pa"],["Firm B profit","olig-pb"]])}
      <p class="econx-formula olig-f"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=EX.plot({x:44,y:12,w:224,h:156,xr:[0,1600],yr:[0,1600]}), $=s=>el.querySelector(s);
    const num=v=>EX.n(v,v%1?1:0), usd=v=>EX.money(v,"US$",v%1?1:0), pr=v=>EX.money(v,"US$");
    const PRE={mono:{a:375,b:375},cournot:{a:500,b:500},stack:{a:750,b:375},comp:{a:750,b:750}};
    let mode="cmp", pre="cournot", qa=375;
    const h=$(".olig-h"), r=$(".olig-qa");
    const goals={
      cmp:{key:"oligopoly-joint",text:"Find the set-up that earns the two firms the most profit in total.",done:()=>mode==="cmp"&&pre==="mono",
        why:"Acting together like one monopolist, they sell 750 at US$850 and share US$562,500: US$281,250 each. That beats Cournot's US$250,000 each. So why don't firms always do this? Tap “Cheat on the cartel”.",answer:()=>pickPre("mono")},
      cheat:{key:"oligopoly-cheat",text:"Find the output that pays you most while B keeps the deal.",done:()=>mode==="cheat"&&qa===562.5,
        why:"At 562.5 you earn US$316,406, up from US$281,250, and B falls to US$210,938. But B can do the same. That is why cartels crack, and why OPEC quotas need policing.",answer:()=>setQa(562.5)}
    };
    let g=EX.goal(el,goals.cmp);
    function draw(){
      const a=mode==="cheat"?qa:PRE[pre].a, b=mode==="cheat"?375:PRE[pre].b, Q=a+b, p=1600-Q, m=p-100, pa=m*a, pb=m*b;
      EX.at($(".xx-z-cs"),{d:EX.poly(P,[[0,1600],[0,p],[Q,p]])});
      EX.at($(".oa"),{d:a>0&&m>0?EX.poly(P,[[0,100],[0,p],[a,p],[a,100]]):""});
      EX.at($(".ob"),{d:b>0&&m>0?EX.poly(P,[[a,100],[a,p],[Q,p],[Q,100]]):""});
      EX.at($(".xx-z-dwl"),{d:Q===1500?"":Q<1500?EX.poly(P,[[Q,p],[1500,100],[Q,100]]):EX.poly(P,[[1500,100],[Q,100],[Q,p]])});
      EX.at($(".gx"),{x1:P.sx(Q),y1:P.sy(p),x2:P.sx(Q),y2:P.sy(0)});
      EX.at($(".gy"),{x1:P.sx(0),y1:P.sy(p),x2:P.sx(Q),y2:P.sy(p)});
      const ly=P.sy((p+100)/2)+4, tall=P.sy(100)-P.sy(p)>16;
      EX.at($(".olig-la"),{x:P.sx(a/2),y:ly}); EX.txt(el,".olig-la",tall&&a>=150?"A":"");
      EX.at($(".olig-lb"),{x:P.sx(a+b/2),y:ly}); EX.txt(el,".olig-lb",tall&&b>=150?"B":"");
      const pl=$(".olig-plab"); EX.at(pl,{x:P.sx(Q)+9,y:P.sy(p)-7}); pl.textContent="P = "+num(p);
      const cheat=mode==="cheat";
      EX.at($(".olig-pt"),{cx:P.sx(Q),cy:P.sy(p),style:cheat?"opacity:0":""});
      EX.at($(".olig-ghost"),{style:cheat&&qa!==375?"":"opacity:0"});
      h.style.display=cheat?"":"none"; h.setAttribute("transform",`translate(${P.sx(a)},${P.sy(p)})`);
      r.value=qa; EX.txt(el,".olig-qa-v",num(qa));
      EX.txt(el,".olig-p",usd(p)); EX.txt(el,".olig-q",num(Q)); EX.txt(el,".olig-pa",pr(pa)); EX.txt(el,".olig-pb",pr(pb));
      const f=$(".olig-f");
      if(cheat){
        f.innerHTML=`π<sub>A</sub> = (P − 100) × q<sub>A</sub> = (${num(p)} − 100) × ${num(a)} = <b>${EX.n(pa)}</b>`;
        const mp=1125-2*qa, d=pa-281250;
        if(qa===562.5) EX.hint(el,"ok",`One more unit would earn US$${num(m)} but cut the price on all your units by about the same amount. Your extra profit is zero: this is your best reply to B's 375.`);
        else if(qa<562.5) EX.hint(el,"",`${qa===375?"This is the cartel deal: each firm makes 375 and earns US$281,250. ":""}One more unit earns US$${num(m)}, but the price drop costs you about US$${num(qa)} on the units you already sell. Net gain: about US$${num(mp)}, so expand.`);
        else EX.hint(el,"bad",`Too far. One more unit earns US$${num(m)} but the price drop costs you about US$${num(qa)} on your other units. ${d>=0?"You still beat the deal, but":"You now earn less than the deal, and"} profit is falling.`);
      } else {
        f.innerHTML=m>0?`Profit = (P − MC) × Q = (${num(p)} − 100) × ${num(Q)} = <b>${EX.n(pa+pb)}</b>${pre==="mono"?" (split 375 / 375)":""}`:`P = MC = 100, so profit = <b>0</b>`;
        const T={mono:"Together they act like one monopolist: MR = MC at Q = 750, price US$850. Joint profit is the biggest possible, but buyers lose the red triangle.",
          cournot:"Each firm picks its best output given the other's: 500 each. Neither holds back for the other, so output rises to 1,000 and the price falls to US$600.",
          stack:"A moves first and commits to 750. B's best reply is then only 375. Total output 1,125 and price US$475: A earns twice what B does.",
          comp:"With price competition between identical products, or many firms, price falls to MC = US$100. Output is 1,500, no profit, and no deadweight loss."};
        EX.hint(el,pre==="comp"?"ok":"",T[pre]);
      }
    }
    function setQa(v){ qa=v; draw(); }
    function pickPre(v){ pre=v; el.querySelectorAll("[data-opre]").forEach(b=>{ const on=b.dataset.opre===v; b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); }); draw(); }
    EX.drag(el,h,P,{axis:"x",min:0,max:1000,step:12.5,label:"Your output",get:()=>qa,set:v=>{ if(mode!=="cheat") return; h.classList.add("moved"); setQa(v); },text:()=>`Your output ${num(qa)}, your profit US$${EX.n((1125-qa)*qa)}`,end:()=>{ if(mode==="cheat") g.settle(); }});
    r.addEventListener("input",()=>{ h.classList.add("moved"); setQa(+r.value); });
    r.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"opre",v=>{ pre=v; draw(); g.settle(); });
    EX.onSeg(el,"omode",v=>{ mode=v; $(".olig-cmp").hidden=v!=="cmp"; $(".olig-cheat").hidden=v!=="cheat"; if(v==="cheat") qa=375; g=EX.goal(el,goals[v]); draw(); });
    draw();
  }
};
