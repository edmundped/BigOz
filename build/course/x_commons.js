/* @course crs */
/* ---- crs_commons: the tragedy of the commons on a shared fishery (Lecture 1, efficiency conditions slide) ----
   The slide gives the result (open access N = 16 canoes, efficient N = 8) and the rules AR(N) = c vs MR(N) = c,
   but not the catch function. Illustrative numbers that reproduce it (GH₵ thousand per canoe per season):
   Catch value per canoe AR(N) = 100 − 5N, total catch TR = 100N − 5N², extra catch from one more canoe MR(N) = 100 − 10N,
   cost per canoe c = 20. Open access: 100 − 5N = 20 → N = 16, rent 0. Efficient: 100 − 10N = 20 → N = 8, rent (60 − 20) × 8 = 320.
   Licence fee F: entry stops where AR(N) = c + F → N = (80 − F)/5. F = 40 gives N = 8 and fee revenue 40 × 8 = 320 (the whole rent). */
ECONX.crs_commons={
  prompt:"A shared fishery (illustrative numbers): each canoe costs GH₵20k a season to run, and every extra canoe lowers everyone's catch. Find the best fleet, then see what open access does.",
  html(){ const P=EX.plot({x:44,y:22,w:240,h:150,xr:[0,20],yr:[0,100]});
    return `<div class="econx-wrap">
      ${EX.seg("cmode",[["plan","Plan the fleet"],["fee","Open access + licence fee"]],"plan")}
      ${EX.svg(300,210,"Catch value per canoe and extra catch from one more canoe against the number of canoes, with the cost per canoe",`
        ${EX.axes(P,{xt:[0,4,8,12,16,20],yt:[0,20,40,60,80],xl:"Canoes N",yl:"GH₵k"})}
        <path class="xx-z-profit cm-rent"/><path class="cm-z-fee"/>
        <path class="xx-mrl" d="${EX.path(P,n=>100-10*n,0,10)}"/>
        <line class="xx-mcl" x1="${P.sx(0)}" y1="${P.sy(20)}" x2="${P.sx(20)}" y2="${P.sy(20)}"/>
        <line class="cm-fee-l" x1="${P.sx(0)}" x2="${P.sx(20)}"/>
        <path class="xx-d" d="${EX.path(P,n=>100-5*n,0,20,2)}"/>
        <text class="xx-lab xx-c-d" x="${P.sx(2.4)}" y="${P.sy(94)}">AR: catch per canoe</text>
        <text class="xx-lab xx-c-d" x="${P.sx(7.1)}" y="${P.sy(10)}">MR</text>
        <text class="xx-lab xx-c-mc" x="${P.sx(11)}" y="${P.sy(20)+13}">c = 20</text>
        <text class="xx-lab cm-fee-t" x="${P.sx(20)}" text-anchor="end"></text>
        <line class="xx-guide gx"/>
        <text class="xx-tick cm-plab"></text>
        <circle class="cm-pt" r="6"/>
        <g class="cm-h"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
      <div class="cm-plan">${EX.range({id:"cm-n",cls:"cm-n",label:"Canoes N",min:0,max:20,step:1,value:16})}</div>
      <div class="cm-feec" hidden>${EX.range({id:"cm-f",cls:"cm-f",label:"Licence fee, GH₵k",min:0,max:60,step:5,value:0})}<p class="cm-note">Anyone may fish if they pay the fee. Canoes keep entering while a canoe still makes money.</p></div>
      ${EX.read([["Catch per canoe","cm-ar"],["MR: extra catch","cm-mr"],["Fishers' total rent","cm-rt"],["Fee revenue","cm-fr"]])}
      <p class="econx-formula cm-fm"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=EX.plot({x:44,y:22,w:240,h:150,xr:[0,20],yr:[0,100]}), $=s=>el.querySelector(s);
    const k=v=>EX.money(v)+"k";
    let mode="plan", N=16, F=0;
    const h=$(".cm-h"), rn=$(".cm-n"), rf=$(".cm-f");
    const goals={
      plan:{key:"crs-commons-best",text:"Find the fleet size that makes the fishery's total rent as large as possible.",done:()=>mode==="plan"&&N===8,
        why:"At N = 8 the extra catch from the last canoe (MR) just equals its GH₵20k cost. Total rent is GH₵320k. Each canoe still earns GH₵40k above cost, so outsiders want in. That is the tragedy.",answer:()=>setN(8)},
      fee:{key:"crs-commons-fee",text:"Set the licence fee that stops entry at the efficient 8 canoes.",done:()=>mode==="fee"&&F===40,
        why:"With a GH₵40k fee a canoe breaks even at N = 8 (catch 60 = cost 20 + fee 40). The fee collects the whole GH₵320k rent for the state or the community, instead of letting extra canoes waste it."  ,answer:()=>setF(40)}
    };
    let g=EX.goal(el,goals.plan);
    function draw(){
      const n=mode==="fee"?(80-F)/5:N, ar=100-5*n, mr=100-10*n, net=ar-20-(mode==="fee"?F:0);
      const rent=(ar-20)*n, feeRev=(mode==="fee"?F:0)*n, fishers=rent-feeRev;
      const top=mode==="fee"?20+F:20;
      /* rent area: between AR and c (plan) or between AR and c+F (fee) */
      EX.at($(".cm-rent"),{d:n>0&&ar!==top?EX.poly(P,[[0,top],[0,ar],[n,ar],[n,top]]):"",class:ar>=top?"xx-z-profit cm-rent":"xx-z-loss cm-rent"});
      EX.at($(".cm-z-fee"),{d:mode==="fee"&&F>0&&n>0?EX.poly(P,[[0,20],[0,20+F],[n,20+F],[n,20]]):""});
      EX.at($(".cm-fee-l"),{y1:P.sy(20+F),y2:P.sy(20+F),style:mode==="fee"&&F>0?"":"display:none"});
      const ft=$(".cm-fee-t"); EX.at(ft,{y:P.sy(20+F)+12}); ft.textContent=mode==="fee"&&F>=15?"c + fee":"";
      EX.at($(".gx"),{x1:P.sx(n),y1:P.sy(ar),x2:P.sx(n),y2:P.sy(0)});
      const pl=$(".cm-plab"); EX.at(pl,{x:P.sx(n)+(n>12?-12:10),y:P.sy(ar)+(n>12?-12:-8),"text-anchor":n>12?"end":"start"}); pl.textContent="N = "+n;
      EX.at($(".cm-pt"),{cx:P.sx(n),cy:P.sy(ar),style:mode==="fee"?"":"opacity:0"});
      h.style.display=mode==="plan"?"":"none"; h.setAttribute("transform",`translate(${P.sx(n)},${P.sy(ar)})`);
      rn.value=N; EX.txt(el,".cm-n-v",N); rf.value=F; EX.txt(el,".cm-f-v",F);
      EX.txt(el,".cm-ar",k(ar)); EX.txt(el,".cm-mr",n>0?k(mr):"—"); EX.txt(el,".cm-rt",k(fishers)); EX.txt(el,".cm-fr",k(feeRev));
      const fm=$(".cm-fm");
      if(mode==="plan"){
        fm.innerHTML=`Rent = (AR − c) × N = (${ar} − 20) × ${n} = <b>${EX.n(rent)}</b>`;
        if(n===8) EX.hint(el,"ok",`MR = c: the 8th canoe adds exactly GH₵20k of catch, its cost. Rent peaks at GH₵320k. But each canoe earns GH₵${ar-20}k above cost, which invites entry.`);
        else if(n===16) EX.hint(el,"bad",`Open access ends here: AR = c, so a new canoe just breaks even. The whole rent is gone. Twice as many canoes now land a smaller total catch (GH₵320k against GH₵480k at N = 8).`);
        else if(n===0) EX.hint(el,"",`No canoes, no catch. The first canoe would add GH₵95k of fish for GH₵20k of cost.`);
        else if(n<8) EX.hint(el,"",`The next canoe adds GH₵${100-10*n-5}k of catch for GH₵20k of cost. Adding canoes still raises total rent.`);
        else if(n<16) EX.hint(el,"",`Each canoe still earns GH₵${ar-20}k above cost, so a newcomer wants in. ${105-10*n>0?`But the last canoe added only GH₵${105-10*n}k to the total catch and cost GH₵20k: it mostly takes fish from others.`:`But the last canoe cut the total catch by GH₵${10*n-105}k and cost GH₵20k: it only takes fish from others.`}`);
        else EX.hint(el,"bad",`Catch per canoe (GH₵${ar}k) is below the GH₵20k cost. Canoes lose money; some will leave.`);
      } else {
        fm.innerHTML=F>0?`Entry stops where AR = c + fee: 100 − 5N = ${20+F}, so N = <b>${n}</b>. Fee revenue = ${F} × ${n} = <b>${EX.n(feeRev)}</b>`:`No fee: entry stops where AR = c: 100 − 5N = 20, so N = <b>16</b>`;
        if(F===40) EX.hint(el,"ok",`Fee = AR − c at N = 8 (60 − 20 = 40). Entry stops at the efficient fleet, and the GH₵320k rent becomes public revenue.`);
        else if(F===0) EX.hint(el,"bad",`Open access: 16 canoes, zero rent. Each fisher ignores that their canoe lowers everyone else's catch.`);
        else if(F<40) EX.hint(el,"",`${n} canoes still enter. The fee is too low to keep the fleet at 8, so some rent is still wasted on extra canoes.`);
        else EX.hint(el,"",`Only ${n} canoes enter. The fee is too high: the extra catch from one more canoe (GH₵${100-10*n-5}k) would still beat its GH₵20k cost.`);
      }
    }
    function setN(v){ N=v; draw(); }
    function setF(v){ F=v; draw(); }
    EX.drag(el,h,P,{axis:"x",min:0,max:20,step:1,label:"Number of canoes",get:()=>N,set:v=>{ if(mode!=="plan") return; h.classList.add("moved"); setN(v); },text:()=>`${N} canoes, total rent GH₵${(80-5*N)*N}k`,end:()=>{ if(mode==="plan") g.settle(); }});
    rn.addEventListener("input",()=>{ h.classList.add("moved"); setN(+rn.value); });
    rn.addEventListener("change",()=>g.settle());
    rf.addEventListener("input",()=>setF(+rf.value));
    rf.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"cmode",v=>{ mode=v; $(".cm-plan").hidden=v!=="plan"; $(".cm-feec").hidden=v!=="fee"; g=EX.goal(el,goals[v]); draw(); });
    draw();
  }
};
