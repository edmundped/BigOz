/* @course crs */
/* ---- crs_ecgloss: who pays for power that is lost or never paid for? (ECG case) ----
   Of 100 units ECG buys, a share L is lost before billing; of the rest, a share C is collected.
   Paid share = (1 − L) × C. If cost per unit bought = 100, the price each PAID unit must carry to
   recover cost is 100 ÷ [(1 − L) × C]. Case figures: L = 26.88% (2025), 19.2% (Dec 2027 target);
   collection 86% (IMF, 2024), ~70% and 48% (ministry); cost of sales GH₵34.77bn (2025).
   Gap at cost price = (1 − paid share) × 34.77 (illustrative scaling). Checks: L 26.88, C 86 →
   paid 62.9%, index 159, gap GH₵12.9bn. L 19.2, C 100 → index 124 (challenge ≤ 125). */
ECONX.crs_ecgloss={
  prompt:"Drag the dot to change how much of its billing ECG collects. Use the slider to change system losses. See what each paying customer must carry.",
  html(){ const P=this.P=EX.plot({x:44,y:26,w:240,h:132,xr:[40,100],yr:[100,300]});
    return `<div class="econx-wrap">
      ${EX.seg("eg",[["imf","IMF 86% (2024)"],["min","Ministry ~70%"],["old","Earlier 48%"],["tgt","2027 loss target"]],"imf")}
      ${EX.svg(300,238,"Tariff needed per paid unit against the collection rate, with a bar showing what happens to 100 units of power bought",`
        ${EX.axes(P,{xt:[40,50,60,70,80,90,100],yt:[100,150,200,250,300],fx:v=>v+"%",xl:"Collection rate C"})}
        <text class="xx-alab" x="8" y="12">Price needed per paid unit</text>
        <line class="xx-mcl" x1="${P.sx(40)}" y1="${P.sy(100)}" x2="${P.sx(100)}" y2="${P.sy(100)}"/>
        <text class="xx-lab xx-c-mc" x="${P.sx(41)}" y="${P.sy(100)-5}">cost per unit bought = 100</text>
        <path class="xx-ghost eg-tg"/>
        <text class="xx-tick eg-tgl" text-anchor="end"></text>
        <path class="xx-d eg-cv"/>
        <line class="xx-guide gx"/><line class="xx-guide gy"/>
        <text class="xx-tick eg-plab" text-anchor="start"></text>
        <g class="xx-mh"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>
        <text class="xx-tick" x="12" y="196" text-anchor="start">100 units bought:</text>
        <rect class="eg-b-lost" y="201" height="16"/><rect class="eg-b-unpaid" y="201" height="16"/><rect class="eg-b-paid" y="201" height="16"/>
        <text class="eg-bt eg-t-lost" y="212" text-anchor="middle"></text><text class="eg-bt eg-t-unpaid" y="212" text-anchor="middle"></text><text class="eg-bt eg-t-paid" y="212" text-anchor="middle"></text>
        <text class="eg-key" x="12" y="232"><tspan class="eg-k-lost">■</tspan> lost <tspan class="eg-k-unpaid" dx="8">■</tspan> billed, not paid <tspan class="eg-k-paid" dx="8">■</tspan> billed and paid</text>`)}
      ${EX.range({id:"eg-c",cls:"eg-c",label:"Collection rate C",min:40,max:100,step:1,value:86})}
      ${EX.range({id:"eg-l",cls:"eg-l",label:"System losses L",min:10,max:35,step:0.01,value:26.88})}
      ${EX.read([["Power paid for","eg-ps"],["Price needed per paid unit","eg-ix"],["Mark-up on payers","eg-mu"],["Gap at cost price*","eg-gap"]])}
      <p class="econx-formula eg-f"></p>
      <div class="econx-hint"></div>
      <p class="eg-note">*Illustrative: the unpaid share applied to ECG's 2025 cost of sales of GH₵34.77bn, as if each unit billed were priced at cost.</p>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=this.P||EX.plot({x:44,y:26,w:240,h:132,xr:[40,100],yr:[100,300]}), $=s=>el.querySelector(s);
    let C=86, L=26.88;
    const rc=$(".eg-c"), rl=$(".eg-l"), h=$(".xx-mh");
    const need=(l,c)=>100/((1-l/100)*(c/100));
    const g=EX.goal(el,{key:"crs-ecgloss-burden",text:"Get the mark-up that paying customers carry down to 25% or less.",
      done:()=>need(L,C)<=125.0001,
      why:"Paid share (1 − L) × C must reach 0.8. Even at the 19.2% loss target, collection must be close to 100%. Whatever is lost or unpaid is carried by someone: paying customers through the tariff, or the budget if the tariff does not allow it.",
      answer:()=>{ L=19.2; C=100; draw(); }});
    const BX=12, BW=276;
    function draw(){
      const l=L/100, c=C/100, paid=(1-l)*c, ix=need(L,C), unpaid=(1-l)*(1-c);
      EX.at($(".eg-cv"),{d:EX.path(P,x=>need(L,x),40,100)});
      const showT=Math.abs(L-19.2)>0.05;
      EX.at($(".eg-tg"),{d:showT?EX.path(P,x=>need(19.2,x),40,100):""});
      const tl=$(".eg-tgl"); EX.at(tl,{x:P.sx(100),y:P.sy(need(19.2,100))+12}); tl.textContent=showT?"19.2% target":"";
      const y=Math.min(300,ix);
      EX.at($(".gx"),{x1:P.sx(C),y1:P.sy(y),x2:P.sx(C),y2:P.sy(100)});
      EX.at($(".gy"),{x1:P.sx(40),y1:P.sy(y),x2:P.sx(C),y2:P.sy(y)});
      const pl=$(".eg-plab"); EX.at(pl,{x:P.sx(C)+10,y:P.sy(y)-8,"text-anchor":C>85?"end":"start"}); if(C>85) pl.setAttribute("x",P.sx(C)-10); pl.textContent=ix>300?"above 300":EX.n(ix);
      h.setAttribute("transform",`translate(${P.sx(C)},${P.sy(y)})`);
      const segs=[["lost",l],["unpaid",unpaid],["paid",paid]]; let x0=BX;
      segs.forEach(([k,v])=>{ const w=BW*v; EX.at($(".eg-b-"+k),{x:x0,width:Math.max(0,w)}); const t=$(".eg-t-"+k); EX.at(t,{x:x0+w/2}); t.textContent=w>26?EX.n(v*100,1):""; x0+=w; });
      rc.value=C; rl.value=L; EX.txt(el,".eg-c-v",C+"%"); EX.txt(el,".eg-l-v",EX.n(L,2)+"%");
      EX.txt(el,".eg-ps",EX.n(paid*100,1)+"%"); EX.txt(el,".eg-ix",EX.n(ix)); EX.txt(el,".eg-mu","+"+EX.n(ix-100)+"%");
      EX.txt(el,".eg-gap","GH₵"+EX.n((1-paid)*34.77,1)+"bn");
      $(".eg-f").innerHTML=`Price needed = 100 ÷ [(1 − ${EX.n(l,4)}) × ${EX.n(c,2)}] = <b>${EX.n(ix)}</b>`;
      const dL=c, dC=1-l;
      let msg=`One point less loss raises the paid share by ${EX.n(dL,2)} points. One point more collection raises it by ${EX.n(dC,2)} points. `;
      if(ix<=125) EX.hint(el,"ok",msg+`Payers now carry ${EX.n(ix-100)}% on top of cost. Compare this with where ECG actually is.`);
      else if(C<=55) EX.hint(el,"bad",msg+`Fewer than half the units bought are paid for, so each payer must carry the cost of more than one unit.`);
      else EX.hint(el,"",msg+`Every lost or unpaid unit raises the price each paying unit must carry, or leaves a gap for the budget.`);
    }
    function setC(v){ C=v; h.classList.add("moved"); draw(); }
    EX.drag(el,h,P,{axis:"x",min:40,max:100,step:1,label:"Collection rate",get:()=>C,set:setC,text:()=>`Collection ${C}%, price needed ${EX.n(need(L,C))}`,end:()=>g.settle()});
    rc.addEventListener("input",()=>setC(+rc.value)); rc.addEventListener("change",()=>g.settle());
    rl.addEventListener("input",()=>{ L=+rl.value; draw(); }); rl.addEventListener("change",()=>g.settle());
    const pre={imf:[26.88,86],min:[26.88,70],old:[26.88,48],tgt:[19.2,86]};
    EX.onSeg(el,"eg",v=>{ L=pre[v][0]; C=pre[v][1]; draw(); g.settle(); });
    draw();
  }
};
