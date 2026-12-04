/* @topic pt_demand @order 1 */
/* ---- pt_demand: predict, then reveal. Movement along demand or a shift of the curve? ----
   Curves read from the topic figure (PREP_FIGS.demand_shift), GH₵:
   D₀: Q = 100 − 1.25P (P = 80 − 0.8Q); D₁ = D₀ shifted left 20 (Q = 80 − 1.25P); D₂ = shifted right 20 (Q = 120 − 1.25P).
   At P 40: D₁ 30, D₀ 50, D₂ 70. Start at B (50, 40). Price up slides to A (25, 60); price down slides to (75, 20).
   The learner taps an answer first; only then the curve or the point moves and the reason appears. */
ECONX.demand={
  prompt:"Read the news. Decide what happens to demand in that market, then tap your answer. The chart moves only after you commit.",
  EV:[
    {m:"Kenkey",t:"Kenkey sellers in Accra raise the price of a ball from GH₵10 to GH₵15.",a:"along",d:1,
      why:"Only kenkey's own price changed. Buyers slide up along the same curve and buy fewer balls."},
    {m:"MTN data bundles",t:"MTN cuts the price of its data bundles.",a:"along",d:-1,
      why:"The good's own price fell. Buyers slide down along the curve and buy more. The curve itself stays where it is."},
    {m:"Soft drinks",t:"A new tax pushes up the shop price of soft drinks.",a:"along",d:1,
      why:"The tax reaches buyers through the drinks' own price, so they slide up along demand. The tax shifts supply, not demand."},
    {m:"Bolt rides in Accra",t:"Uber cuts its fares in Accra.",a:"left",
      why:"Uber is a substitute for Bolt. When Uber gets cheaper, fewer riders want Bolt at every Bolt fare."},
    {m:"Lunch at chop bars near offices",t:"A COVID-19 lockdown sends office workers home.",a:"left",
      why:"There are fewer buyers nearby at every price, so demand shifts left. The chop bar's price never changed."},
    {m:"Imported rice",t:"Money sent home by relatives abroad raises household incomes.",a:"right",
      why:"Rice is a normal good. With more income, households buy more at every price, so demand shifts right."},
    {m:"Live chickens",t:"Christmas is two weeks away.",a:"right",
      why:"The season raises how many chickens families want at every price. That is a shift, not a slide."},
    {m:"Phone cases",t:"Smartphone prices rise sharply.",a:"left",
      why:"Phones and cases are complements. Fewer new phones means fewer cases wanted at every case price."}
  ],
  html(){ const P=this.P=EX.plot({x:44,y:12,w:244,h:168,xr:[0,100],yr:[0,100]});
    return `<div class="econx-wrap">
      <div class="dm-card"><div class="dm-k"></div><p class="dm-ev"></p></div>
      <div class="econx-seg dm-pick" role="group" aria-label="Your prediction">
        <button type="button" data-dm="along">Slide along</button><button type="button" data-dm="right">Shift right</button><button type="button" data-dm="left">Shift left</button>
      </div>
      ${EX.svg(300,212,"Demand diagram. After you predict, the point slides along demand or the whole curve shifts.",`
        ${EX.axes(P,{xt:[0,30,50,70,100],yt:[0,20,40,60,80],xl:"Quantity bought",yl:"GH₵"})}
        <path class="xx-d xx-ghost dm-d0" d="${EX.path(P,q=>80-0.8*q,0,100,2)}"/>
        <text class="xx-lab xx-c-d dm-l0" x="${P.sx(94)}" y="${P.sy(9)}">D₀</text>
        <path class="xx-d dm-d"/><text class="xx-lab xx-c-d dm-l"></text>
        <line class="xx-guide gx"/><line class="xx-guide gy"/>
        <text class="xx-tick xx-plab"></text>
        <circle class="dm-from" r="4"/>
        <circle class="xx-pt dm-pt" r="6"/>`)}
      ${EX.read([["Event","dm-n"],["Score","dm-s"],["Price","dm-p"],["Quantity","dm-q"]])}
      <div class="econx-hint"></div>
      <button type="button" class="dm-next" hidden>Next event</button>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=this.P||EX.plot({x:44,y:12,w:244,h:168,xr:[0,100],yr:[0,100]}), $=s=>el.querySelector(s), EV=this.EV;
    const btns=[...el.querySelectorAll("[data-dm]")], nx=$(".dm-next");
    const NAME={along:"Slide along",right:"Shift right",left:"Shift left"};
    const reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
    let order=[], i=0, score=0, answered=0, shown=false, busy=false, raf=0;
    let st={q:50,p:40,s:0};
    const g=EX.goal(el,{key:"demand-five",text:"Get 5 right.",done:()=>score>=5||shown,
      why:"A change in the good's own price slides you along the curve. Anything else that changes what buyers want at every price shifts the whole curve.",
      answer:()=>{ shown=true; }});
    function shuffle(){ order=EV.map((_,k)=>k); for(let k=order.length-1;k>0;k--){ const j=Math.floor(Math.random()*(k+1)); [order[k],order[j]]=[order[j],order[k]]; } }
    function draw(){
      const s=st.s, end=Math.min(100,100+s), endP=80-0.8*(end-s);
      EX.at($(".dm-d"),{d:s?EX.path(P,q=>80-0.8*(q-s),0,end,2):""});
      const l=$(".dm-l"); l.textContent=s>0?"D₂":s<0?"D₁":""; EX.at(l,s>0?{x:P.sx(86+s-20),y:P.sy(30)}:{x:P.sx(end)+4,y:P.sy(0)-4});
      $(".dm-d0").classList.toggle("xx-ghost",!!s); $(".dm-l0").style.opacity=s?.45:1;
      EX.at($(".gx"),{x1:P.sx(st.q),y1:P.sy(st.p),x2:P.sx(st.q),y2:P.sy(0)});
      EX.at($(".gy"),{x1:P.sx(0),y1:P.sy(st.p),x2:P.sx(st.q),y2:P.sy(st.p)});
      const pl=$(".xx-plab"); EX.at(pl,{x:P.x+4,y:P.sy(st.p)-5}); pl.textContent="P = "+EX.n(st.p);
      EX.at($(".dm-pt"),{cx:P.sx(st.q),cy:P.sy(st.p)});
      EX.txt(el,".dm-p",EX.money(st.p)); EX.txt(el,".dm-q",EX.n(st.q));
    }
    function card(){
      const e=EV[order[i]];
      $(".dm-ev").textContent=e.t; $(".dm-ev").dataset.ev=order[i];
      $(".dm-k").textContent=`Market: ${e.m}`;
      EX.txt(el,".dm-n",`${i+1} of ${EV.length}`); EX.txt(el,".dm-s",`${score} of ${answered}`);
      btns.forEach(b=>{ b.disabled=false; b.className=""; b.setAttribute("aria-pressed","false"); });
      st={q:50,p:40,s:0}; EX.at($(".dm-from"),{cx:-20,cy:-20}); draw();
      EX.hint(el,"","Predict first. Is this a change in the good's own price, or something else?");
      nx.hidden=true;
    }
    function animate(to,done){
      cancelAnimationFrame(raf); const from={...st};
      if(reduce){ st=to; draw(); done(); return; }
      const t0=performance.now(), D=750;
      const step=t=>{ const u=Math.min(1,(t-t0)/D), e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
        st={q:from.q+(to.q-from.q)*e,p:from.p+(to.p-from.p)*e,s:from.s+(to.s-from.s)*e}; draw();
        if(u<1) raf=requestAnimationFrame(step); else { st=to; draw(); done(); } };
      raf=requestAnimationFrame(step);
    }
    function pick(v){
      if(busy||!nx.hidden) return; busy=true;
      const e=EV[order[i]], ok=v===e.a; answered++; if(ok) score++;
      btns.forEach(b=>{ b.disabled=true; const k=b.dataset.dm; if(k===v){ b.classList.add("on"); b.setAttribute("aria-pressed","true"); } if(k===e.a) b.classList.add("dm-right"); else if(k===v) b.classList.add("dm-wrong"); });
      EX.txt(el,".dm-s",`${score} of ${answered}`);
      EX.at($(".dm-from"),{cx:P.sx(50),cy:P.sy(40)});
      const to=e.a==="along"?(e.d>0?{q:25,p:60,s:0}:{q:75,p:20,s:0}):e.a==="right"?{q:70,p:40,s:20}:{q:30,p:40,s:-20};
      animate(to,()=>{ busy=false;
        const move=e.a==="along"?(e.d>0?"Price up: the point slides up and to the left, from 50 to 25 units.":"Price down: the point slides down and to the right, from 50 to 75 units.")
          :e.a==="right"?"Same price, GH₵40: buyers now want 70 units, not 50.":"Same price, GH₵40: buyers now want 30 units, not 50.";
        EX.hint(el,ok?"ok":"bad",`${ok?"<b>Right.</b>":`<b>Not quite.</b> You said “${NAME[v]}”. The answer is “${NAME[e.a]}”.`} ${e.why} ${move}`);
        const last=i===EV.length-1; nx.textContent=last?"Play again":"Next event"; nx.hidden=false;
        g.check(); if(last&&score<5) g.settle();
      });
    }
    btns.forEach(b=>b.addEventListener("click",()=>pick(b.dataset.dm)));
    nx.addEventListener("click",()=>{ if(i===EV.length-1){ shuffle(); i=0; score=0; answered=0; } else i++; card(); });
    shuffle(); card();
  }
};
