/* @topic pt_costs @order 2 */
/* ---- pt_costs level 2: how many plants? (worked example, US$, Weekend 2 notes) ----
   Demand P = 940 − 0.02Q. Each plant: TC = 250,000 + 40q + 0.01q², output split equally (q = Q/n).
   MR = 940 − 0.04Q = MC = 40 + 0.02Q/n  →  Q = 900 / (0.04 + 0.02/n).
   Profit = P·Q − n·250,000 − 40Q − 0.01Q²/n. Best: n = 4, Q = 20,000, P = 540, profit 8.0m; each plant at q = 5,000 (min AC = MC = 140). */
ECONX.plants={
  prompt:"Choose how many plants share the output. Each plant has its own fixed cost. Which number earns the most?",
  geo(){ return {A:EX.plot({x:48,y:22,w:238,h:78,xr:[0,16000],yr:[0,350]}), B:EX.plot({x:48,y:148,w:238,h:84,xr:[.5,6.5],yr:[0,9]})}; },
  html(){ const G=this.G=this.geo(), A=G.A, B=G.B;
    const ac=q=>250000/q+40+.01*q, mc=q=>40+.02*q;
    let bars=""; for(let n=1;n<=6;n++) bars+=`<g class="plants-bar" data-plants-n="${n}"><rect x="${B.sx(n)-15}" width="30"/><text class="xx-tick plants-bv" x="${B.sx(n)}" text-anchor="middle"></text></g>`;
    return `<div class="econx-wrap">
      ${EX.svg(300,270,"One plant's cost curves, and total profit for each number of plants",`
        <text class="xx-alab" x="6" y="11">One plant: cost per unit, US$</text>
        ${EX.axes(A,{xt:[0,5000,10000,15000],yt:[0,140,300],fx:v=>v?EX.n(v/1000)+"k":"0"})}
        <path class="xx-atc" d="${EX.path(A,ac,850,16000)}"/>
        <path class="xx-mcl" d="${EX.path(A,mc,0,15500)}"/>
        <text class="xx-lab plants-c-atc" x="${A.sx(16000)}" y="${A.sy(ac(16000))+14}" text-anchor="end">AC</text>
        <text class="xx-lab xx-c-mc" x="${A.sx(13000)}" y="${A.sy(mc(13000))-7}" text-anchor="end">MC</text>
        <text class="xx-tick" x="${A.x+A.w}" y="${A.y+A.h+24}" text-anchor="end">output per plant</text>
        <line class="xx-guide plants-gx"/>
        <circle class="plants-mc" r="4"/><circle class="plants-ac" r="5.5"/>
        <text class="xx-lab plants-alab"></text>
        <text class="xx-alab" x="6" y="${B.y-10}">Total profit, US$ million</text>
        ${EX.axes(B,{xt:[1,2,3,4,5,6],yt:[0,3,6,9],xl:"Number of plants"})}
        ${bars}`)}
      ${EX.range({id:"plants-n",cls:"plants-n",label:"Plants",min:1,max:6,step:1,value:1})}
      ${EX.read([["Total output","plants-q"],["Price","plants-p"],["Each plant makes","plants-each"],["Profit","plants-pi"]])}
      <p class="econx-formula plants-f"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const G=this.G||this.geo(), A=G.A, B=G.B, $=s=>el.querySelector(s);
    const ac=q=>250000/q+40+.01*q, mc=q=>40+.02*q;
    const Qn=n=>900/(.04+.02/n), prof=n=>{ const Q=Qn(n); return (940-.02*Q)*Q-n*250000-40*Q-.01*Q*Q/n; };
    const usd=(v,dp)=>EX.money(v,"US$",dp), mil=v=>"US$"+EX.n(v/1e6,2)+"m";
    let n=1; const tried=new Set([1]); const r=$(".plants-n");
    const g=EX.goal(el,{key:"plants-best",text:"Pick the number of plants that maximises profit.",done:()=>n===4,
      why:"Four plants: each runs at 5,000, its lowest-AC size, where AC = MC = US$140. Set MR = 140 and Q = 20,000. Profit is US$8.0m, against US$6.5m with one plant.",
      answer:()=>set(4)});
    function draw(){
      const Q=Qn(n), P=940-.02*Q, q=Q/n, pi=prof(n);
      EX.at($(".plants-ac"),{cx:A.sx(q),cy:A.sy(ac(q))}); EX.at($(".plants-mc"),{cx:A.sx(q),cy:A.sy(mc(q))});
      EX.at($(".plants-gx"),{x1:A.sx(q),x2:A.sx(q),y1:A.sy(Math.max(ac(q),mc(q))),y2:A.sy(0)});
      const al=$(".plants-alab"), lo=q>5000;
      EX.at(al,{x:A.sx(q)+8,y:lo?A.sy(ac(q))+15:A.sy(ac(q))-8,"text-anchor":"start"}); al.textContent="AC "+EX.n(ac(q));
      el.querySelectorAll(".plants-bar").forEach(b=>{ const k=+b.dataset.plantsN, v=prof(k)/1e6, seen=tried.has(k), rc=b.querySelector("rect"), t=b.querySelector("text");
        const h=seen?v:9; EX.at(rc,{y:B.sy(h),height:B.sy(0)-B.sy(h)});
        b.setAttribute("class","plants-bar"+(seen?" seen":"")+(k===n?" now":""));
        EX.at(t,{y:seen?B.sy(v)-4:B.sy(4.5)}); t.textContent=seen?EX.n(v,2):"?"; });
      r.value=n; EX.txt(el,".plants-n-v",n);
      EX.txt(el,".plants-q",EX.n(Q)); EX.txt(el,".plants-p",usd(P,2)); EX.txt(el,".plants-each",EX.n(q)); EX.txt(el,".plants-pi",mil(pi));
      $(".plants-f").innerHTML=`MR = MC: 940 − 0.04Q = 40 + 0.02Q ÷ ${n}<br>Q = 900 ÷ (0.04 + 0.02 ÷ ${n}) = <b>${EX.n(Q)}</b>, profit <b>${mil(pi)}</b>`;
      if(n===4) EX.hint(el,"ok",`Each plant runs at 5,000, its lowest-AC size, where AC = MC = US$140. That is the cheapest way to make each unit.`);
      else if(n<4) EX.hint(el,"",`Each plant makes ${EX.n(q)}, past its lowest-AC size of 5,000, so its MC (${usd(mc(q))}) is high. Another plant would cut the cost of the last units.`);
      else EX.hint(el,"bad",`Each plant now makes only ${EX.n(q)}, below 5,000, so AC is rising again. The extra US$250,000 of fixed cost is not worth it.`);
    }
    function set(v){ n=v; tried.add(v); draw(); }
    r.addEventListener("input",()=>set(+r.value));
    r.addEventListener("change",()=>g.settle());
    el.querySelectorAll(".plants-bar").forEach(b=>b.addEventListener("click",()=>{ set(+b.dataset.plantsN); g.settle(); }));
    draw();
  }
};
