/* @course crs */
/* ---- crs_instruments: why a tax (or tradable permits) cuts pollution more cheaply than a uniform standard ----
   Slide numbers (two-firm example): firms must cut 100 tonnes in total. Marginal abatement cost (MAC):
   Firm A = q, Firm B = 3q. Cost of cutting q: A = ½q², B = ½ × 3 × q².
   Split mode: A cuts a, B cuts 100 − a. Total cost = ½a² + 1.5(100 − a)². Uniform 50/50 → 1,250 + 3,750 = 5,000.
   Minimum where MACs are equal: a = 3(100 − a) → a = 75, B = 25, cost 2,812.5 + 937.5 = 3,750 (25% cheaper).
   Tax mode: tax t per tonne; each firm cuts until MAC = t: A cuts t, B cuts t/3, total 4t/3. t = 75 → 100 tonnes. */
ECONX.crs_instruments={
  prompt:"Two firms must cut 100 tonnes of emissions between them. Firm A cleans up cheaply, Firm B does not. Who should do the cutting?",
  geo(){ return EX.plot({x:44,y:22,w:240,h:160,xr:[0,100],yr:[0,300]}); },
  html(){ const P=this.P=this.geo();
    return `<div class="econx-wrap">
      ${EX.seg("imode",[["split","Regulator splits the 100 t"],["tax","Set a tax per tonne"]],"split")}
      ${EX.svg(300,214,"Marginal abatement cost of two firms: the split of 100 tonnes, or each firm's response to a tax",`
        ${EX.axes(P,{xt:[0,25,50,75,100],yt:[0,50,100,150,200,250,300]})}
        <text class="xx-alab xi-xl" x="${P.x+P.w}" y="${P.y+P.h+25}" text-anchor="end"></text>
        <text class="xx-alab" x="10" y="14">Cost of the last tonne</text>
        <path class="xi-za"/><path class="xi-zb"/>
        <line class="xx-mcl xi-tax"/>
        <text class="xx-tick xx-c-mc xi-taxl"></text>
        <path class="xi-a"/><path class="xi-b"/>
        <text class="xx-lab xi-c-a xi-al"></text><text class="xx-lab xi-c-b xi-bl"></text>
        <line class="xx-guide xi-g"/><line class="xx-guide xi-g2"/>
        <g class="xi-h"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
      ${EX.range({id:"xi-v",cls:"xi-v",label:"Firm A cuts (t)",min:0,max:100,step:1,value:50})}
      ${EX.read([["Firm A cuts","xi-qa"],["Firm B cuts","xi-qb"],["Total cut","xi-tot"],["Total cost","xi-cost"]])}
      <p class="econx-formula xi-f"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=this.P||this.geo(), $=s=>el.querySelector(s), n=EX.n, n1=v=>EX.n(v,v%1?1:0);
    let mode="split", a=50, t=30;
    const r=$(".xi-v"), h=$(".xi-h"), lab=el.querySelector('label[for="xi-v"]');
    const goals={
      split:{key:"crs-instruments-split",text:"Find the cheapest way to share the 100 tonnes.",done:()=>mode==="split"&&a===75,
        why:"At A = 75 and B = 25 the last tonne costs 75 at both firms. Any other split moves cutting to the firm where it costs more. Total cost falls from 5,000 (50 each) to 3,750: 25% cheaper.",answer:()=>set(75)},
      tax:{key:"crs-instruments-tax",text:"Set the tax that gets exactly 100 tonnes cut in total.",done:()=>mode==="tax"&&t===75,
        why:"Each firm cuts until its own cost of the last tonne equals the tax: A cuts 75 (75 = q), B cuts 25 (75 = 3q). The regulator never needed to know their costs: the tax found the cheapest split by itself.",answer:()=>set(75)}
    };
    let g=EX.goal(el,goals.split);
    function draw(){
      const split=mode==="split";
      let qa,qb,cost,fl;
      if(split){
        qa=a; qb=100-a; cost=.5*qa*qa+1.5*qb*qb;
        EX.at($(".xi-a"),{d:EX.path(P,x=>x,0,100,2)}); EX.at($(".xi-b"),{d:EX.path(P,x=>3*(100-x),0,100,2)});
        EX.at($(".xi-za"),{d:qa>0?EX.poly(P,[[0,0],[qa,0],[qa,qa]]):""});
        EX.at($(".xi-zb"),{d:qb>0?EX.poly(P,[[qa,0],[100,0],[qa,3*qb]]):""});
        EX.at($(".xi-tax"),{x1:0,y1:0,x2:0,y2:0}); EX.txt(el,".xi-taxl","");
        EX.at($(".xi-al"),{x:P.sx(3),y:P.sy(104),"text-anchor":"start"}).textContent="A's cost of last tonne";
        EX.at($(".xi-bl"),{x:P.sx(14),y:P.sy(286),"text-anchor":"start"}).textContent="B's cost of last tonne";
        EX.txt(el,".xi-xl","Tonnes cut by A (B cuts the rest)");
        EX.at($(".xi-g"),{x1:P.sx(qa),y1:P.sy(Math.max(qa,3*qb)),x2:P.sx(qa),y2:P.sy(0)});
        EX.at($(".xi-g2"),{x1:0,y1:0,x2:0,y2:0});
        h.setAttribute("transform",`translate(${P.sx(qa)},${P.sy(qa)})`);
        fl=`½ × ${qa}² + ½ × 3 × ${qb}² = ${n1(.5*qa*qa)} + ${n1(1.5*qb*qb)} = <b>${n1(cost)}</b>`;
        r.value=a; EX.txt(el,".xi-v-v",a);
      } else {
        qa=Math.min(100,t); qb=t/3; cost=.5*qa*qa+1.5*qb*qb;
        EX.at($(".xi-a"),{d:EX.path(P,x=>x,0,100,2)}); EX.at($(".xi-b"),{d:EX.path(P,x=>3*x,0,100,2)});
        EX.at($(".xi-za"),{d:qa>0?EX.poly(P,[[0,0],[qa,0],[qa,qa]]):""});
        EX.at($(".xi-zb"),{d:qb>0?EX.poly(P,[[0,0],[qb,0],[qb,3*qb]]):""});
        EX.at($(".xi-tax"),{x1:P.sx(0),y1:P.sy(t),x2:P.sx(100),y2:P.sy(t)});
        EX.at($(".xi-taxl"),t<56?{x:P.sx(100),y:P.sy(t)-5,"text-anchor":"end"}:{x:P.sx((t/3+Math.min(100,t))/2),y:P.sy(t)-5,"text-anchor":"middle"}).textContent="tax = "+t;
        EX.at($(".xi-al"),{x:P.sx(100),y:P.sy(100)-8,"text-anchor":"end"}).textContent="A: q";
        EX.at($(".xi-bl"),{x:P.sx(90),y:P.sy(286),"text-anchor":"end"}).textContent="B: 3q";
        EX.txt(el,".xi-xl","Tonnes cut by each firm");
        EX.at($(".xi-g"),{x1:P.sx(qa),y1:P.sy(Math.min(t,100)),x2:P.sx(qa),y2:P.sy(0)});
        EX.at($(".xi-g2"),{x1:P.sx(qb),y1:P.sy(t),x2:P.sx(qb),y2:P.sy(0)});
        h.setAttribute("transform",`translate(${P.sx(0)},${P.sy(t)})`);
        fl=`A: q = ${t} → cuts ${n1(qa)}. B: 3q = ${t} → cuts ${n1(qb)}. Total <b>${n1(qa+qb)}</b> t`;
        r.value=t; EX.txt(el,".xi-v-v",t);
      }
      EX.txt(el,".xi-qa",n1(qa)+" t"); EX.txt(el,".xi-qb",n1(qb)+" t");
      EX.txt(el,".xi-tot",n1(qa+qb)+" t"); EX.txt(el,".xi-cost",n1(cost));
      $(".xi-f").innerHTML=fl;
      if(split){
        const ma=qa, mb=3*qb;
        if(a===75) EX.hint(el,"ok",`The last tonne costs 75 at both firms. No swap can lower the bill: this is the least-cost split, 3,750.`);
        else if(a===50) EX.hint(el,"",`A uniform standard: 50 each costs 5,000. B's last tonne costs 150 but A could cut one more for just 51. Move cutting to A.`);
        else if(ma<mb) EX.hint(el,"",`B's last tonne costs ${n(mb)}, A's only ${n(ma)}. Shift a tonne from B to A and society saves about ${n(mb-ma)}.`);
        else EX.hint(el,"bad",`Now A's last tonne (${n(ma)}) costs more than B's (${n(mb)}). Too much of the cutting sits with A.`);
      } else {
        const tot=qa+qb;
        if(t===75) EX.hint(el,"ok",`Exactly 100 tonnes, split 75 and 25, at the least cost of 3,750. A tradable permit market for 100 tonnes would end at a permit price of 75.`);
        else if(tot<100) EX.hint(el,"",`At a tax of ${t}, any tonne cheaper than ${t} to cut is cut. Together they cut only ${n1(tot)} tonnes: the tax is too low for the target.`);
        else EX.hint(el,"bad",`At a tax of ${t} they cut ${n1(tot)} tonnes, more than the target. With a tax the regulator fixes the price, so the quantity is a guess until firms respond.`);
      }
    }
    function set(v){ if(mode==="split") a=v; else t=v; draw(); }
    EX.drag(el,h,P,{axis:"x",min:0,max:100,step:1,label:"Firm A's cut",get:()=>mode==="split"?a:t,
      set:v=>{ h.classList.add("moved"); if(mode==="split") set(v); },text:()=>mode==="split"?`A cuts ${a}`:`Tax ${t}`,end:()=>g.settle()});
    /* in tax mode a drag on the chart sets the tax from the height of the pointer */
    const svg=el.querySelector("svg");
    svg.addEventListener("pointermove",e=>{ if(mode!=="tax"||!(e.buttons&1)) return; const b=svg.getBoundingClientRect(), vb=svg.viewBox.baseVal;
      set(EX.snap(P.iy((e.clientY-b.top)/b.height*vb.height),0,150,5)); });
    svg.addEventListener("pointerdown",e=>{ if(mode!=="tax") return; const b=svg.getBoundingClientRect(), vb=svg.viewBox.baseVal;
      set(EX.snap(P.iy((e.clientY-b.top)/b.height*vb.height),0,150,5)); });
    r.addEventListener("input",()=>{ h.classList.add("moved"); set(+r.value); });
    r.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"imode",v=>{ mode=v;
      if(v==="split"){ r.min=0; r.max=100; r.step=1; lab.firstChild.textContent="Firm A cuts (t) "; }
      else { r.min=0; r.max=150; r.step=5; lab.firstChild.textContent="Tax per tonne "; }
      g=EX.goal(el,goals[v]); draw(); });
    draw();
  }
};
