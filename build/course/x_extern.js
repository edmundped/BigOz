/* @course crs */
/* ---- crs_extern: the corrective tax (and subsidy) that removes the deadweight loss (Lecture 3, Part A) ----
   Negative (slide numbers): demand P = 120 − Q, private cost 20 + Q, external cost 20 per unit, social cost 40 + Q.
   Tax t per unit: 20 + t + Q = 120 − Q → Q = (100 − t)/2. Buyers pay 120 − Q, sellers keep 120 − Q − t.
   DWL = area between social cost and demand between Q and 40 = (Q − 40)² (t = 0: Q = 50, DWL = 100; t = 20: Q = 40, DWL = 0, revenue 800).
   Positive (slide numbers): private benefit 100 − Q, social benefit 120 − Q, MC = 40.
   Subsidy s per unit: 100 + s − Q = 40 → Q = 60 + s. Lost gain = ½(80 − Q)² (s = 0: 200; s = 20: 0). Subsidy bill = sQ. */
ECONX.crs_extern={
  prompt:"Slide the tax (or drag the dot) and watch the red triangle. Which tax makes the polluter behave as if it paid for the damage?",
  geo(){ return EX.plot({x:44,y:22,w:240,h:160,xr:[0,120],yr:[0,120]}); },
  html(){ const P=this.P=this.geo();
    return `<div class="econx-wrap">
      ${EX.seg("xemode",[["neg","Pollution: a tax"],["pos","Spillover: a subsidy"]],"neg")}
      ${EX.svg(300,214,"Externality diagram: demand or benefit curves, private and social cost, and the market output under a tax or subsidy",`
        ${EX.axes(P,{xt:[0,20,40,60,80,100,120],yt:[0,20,40,60,80,100,120],xl:"Quantity Q",yl:"Price"})}
        <path class="xe-z-rev"/><path class="xx-z-dwl xe-dwl"/>
        <g class="xe-neg">
          <path class="xx-s" d="${EX.path(P,q=>20+q,0,100,2)}"/>
          <path class="xx-mcl" d="${EX.path(P,q=>40+q,0,80,2)}"/>
          <path class="xe-tax"/>
          <path class="xx-d" d="${EX.path(P,q=>120-q,0,120,2)}"/>
          <text class="xx-lab xx-c-d" x="${P.sx(2)}" y="${P.sy(86)}">Demand</text>
          <text class="xx-lab xx-c-mc" x="${P.sx(66)}" y="${P.sy(112)}" text-anchor="end">Social cost</text>
          <text class="xx-lab xx-c-s" x="${P.sx(88)}" y="${P.sy(98)}">Private cost</text>
        </g>
        <g class="xe-pos">
          <line class="xx-mcl" x1="${P.sx(0)}" y1="${P.sy(40)}" x2="${P.sx(120)}" y2="${P.sy(40)}"/>
          <path class="xx-s" d="${EX.path(P,q=>120-q,0,120,2)}"/>
          <path class="xe-tax"/>
          <path class="xx-d" d="${EX.path(P,q=>100-q,0,100,2)}"/>
          <text class="xx-lab xx-c-s" x="${P.sx(14)}" y="${P.sy(112)}">Social benefit</text>
          <text class="xx-lab xx-c-d" x="${P.sx(2)}" y="${P.sy(53)}">Private benefit</text>
          <text class="xx-lab xx-c-mc" x="${P.sx(120)}" y="${P.sy(40)-5}" text-anchor="end">MC = 40</text>
        </g>
        <g class="xe-key"><line class="xe-tax" x1="170" y1="8" x2="186" y2="8"/><text class="xx-tick xe-keyt" x="190" y="11"></text></g>
        <line class="xx-guide xe-gx"/><line class="xx-guide xe-gy"/>
        <text class="xx-tick xe-qlab" text-anchor="start"></text>
        <g class="xe-h"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
      ${EX.range({id:"xe-t",cls:"xe-t",label:"Tax per unit",min:0,max:30,step:1,value:0})}
      ${EX.read([["Market output","xe-q"],["Buyers pay","xe-p"],["Tax revenue","xe-rev"],["Deadweight loss","xe-dwl-v"]])}
      <p class="econx-formula xe-f"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=this.P||this.geo(), $=s=>el.querySelector(s), $$=s=>el.querySelectorAll(s);
    let mode="neg", t=0;
    const r=$(".xe-t"), h=$(".xe-h"), n=EX.n, n1=v=>EX.n(v,v%1?1:0);
    const goals={
      neg:{key:"crs-extern-pigou",text:"Set the tax that makes the deadweight loss disappear.",done:()=>mode==="neg"&&t===20,
        why:"A tax of 20 equals the external cost per unit. The firm's cost line now sits exactly on the social cost line, so it chooses Q = 40 by itself. Buyers pay 80, sellers keep 60, and the tax raises 20 × 40 = 800.",answer:()=>set(20)},
      pos:{key:"crs-extern-subsidy",text:"Find the subsidy that closes the gap.",done:()=>mode==="pos"&&t===20,
        why:"A subsidy of 20 equals the external benefit per unit. Buyers now act on the full social benefit, so output rises from 60 to the efficient 80 and the lost gain of 200 is recovered. It costs the budget 20 × 80 = 1,600.",answer:()=>set(20)}
    };
    let g=EX.goal(el,goals.neg);
    function draw(){
      const neg=mode==="neg";
      $(".xe-neg").setAttribute("visibility",neg?"visible":"hidden");
      $(".xe-pos").setAttribute("visibility",neg?"hidden":"visible");
      const tax=$(neg?".xe-neg .xe-tax":".xe-pos .xe-tax");
      $(".xe-key").setAttribute("visibility",t>0?"visible":"hidden"); EX.txt(el,".xe-keyt",neg?"with the tax":"with the subsidy");
      let q,pb,ps,dwl,rev,dpoly,fl;
      if(neg){
        q=(100-t)/2; pb=120-q; ps=pb-t; dwl=(q-40)*(q-40); rev=t*q;
        EX.at(tax,{d:t>0?EX.path(P,x=>20+t+x,0,100-t,2):"",class:"xe-tax"});
        EX.at($(".xe-z-rev"),{d:t>0?EX.poly(P,[[0,ps],[0,pb],[q,pb],[q,ps]]):""});
        dpoly=q===40?"":EX.poly(P,[[40,80],[q,120-q],[q,40+q]]);
        fl=q===40?`Tax 20 = external cost: 20 + 20 + Q = 120 − Q, so Q = <b>40</b>. DWL = <b>0</b>`:
          `20 + ${t} + Q = 120 − Q → Q = ${n1(q)}. DWL = ½ × ${n1(Math.abs(q-40))} × ${n1(Math.abs(2*(q-40)))} = <b>${n1(dwl)}</b>`;
        h.setAttribute("transform",`translate(${P.sx(q)},${P.sy(pb)})`);
        EX.at($(".xe-gy"),{x1:P.sx(0),y1:P.sy(pb),x2:P.sx(q),y2:P.sy(pb)});
        EX.at($(".xe-gx"),{x1:P.sx(q),y1:P.sy(pb),x2:P.sx(q),y2:P.sy(0)});
      } else {
        q=60+t; pb=40-t; ps=40; dwl=.5*(80-q)*(80-q); rev=t*q;
        EX.at(tax,{d:t>0?EX.path(P,x=>100+t-x,0,100+t,2):"",class:"xe-tax"});
        EX.at($(".xe-z-rev"),{d:t>0?EX.poly(P,[[0,40-t],[0,40],[q,40],[q,40-t]]):""});
        dpoly=q===80?"":EX.poly(P,[[80,40],[q,40],[q,120-q]]);
        fl=q===80?`Subsidy 20 = external benefit: 100 + 20 − Q = 40, so Q = <b>80</b>. Lost gain = <b>0</b>`:
          `100 + ${t} − Q = 40 → Q = ${q}. Lost gain = ½ × ${Math.abs(80-q)} × ${Math.abs(80-q)} = <b>${n1(dwl)}</b>`;
        h.setAttribute("transform",`translate(${P.sx(q)},${P.sy(40)})`);
        EX.at($(".xe-gy"),{x1:0,y1:0,x2:0,y2:0});
        EX.at($(".xe-gx"),{x1:P.sx(q),y1:P.sy(Math.max(40,120-q)),x2:P.sx(q),y2:P.sy(0)});
      }
      EX.at($(".xe-dwl"),{d:dpoly});
      const ql=$(".xe-qlab"); EX.at(ql,{x:P.sx(q)+3,y:P.sy(0)-4}); ql.textContent="Q = "+n1(q);
      r.value=t; EX.txt(el,".xe-t-v",t);
      EX.txt(el,".xe-q",n1(q));
      EX.txt(el,".xe-p",n1(pb));
      EX.txt(el,".xe-rev",n1(rev));
      EX.txt(el,".xe-dwl-v",n1(dwl));
      $(".xe-f").innerHTML=fl;
      if(neg){
        if(t===0) EX.hint(el,"",`No tax. The firm ignores the damage of 20 per unit and makes 50. Units 41 to 50 cost society more than buyers value them.`);
        else if(t<20) EX.hint(el,"",`The tax closes part of the gap. Each unit beyond 40 still costs society ${n(40+q)} but is worth only ${n1(pb)} to its buyer.`);
        else if(t===20) EX.hint(el,"ok",`Tax = damage per unit. Buyers pay 80, sellers keep 60, revenue is 800. The tax removes a deadweight loss instead of creating one.`);
        else EX.hint(el,"bad",`The tax is bigger than the damage. Now output is too low: units worth more than their full social cost are not made.`);
      } else {
        if(t===0) EX.hint(el,"",`No subsidy. Buyers count only their own benefit, so they stop at 60. Units 61 to 80 are worth more to society than the 40 they cost.`);
        else if(t<20) EX.hint(el,"",`The subsidy closes part of the gap. Unit ${q+1} is still worth ${119-q} to society but costs only 40.`);
        else if(t===20) EX.hint(el,"ok",`Subsidy = external benefit per unit. Output reaches 80, where social benefit equals MC. The budget pays 1,600.`);
        else EX.hint(el,"bad",`The subsidy is bigger than the spillover. The last units now cost 40 but are worth less than that to society.`);
      }
    }
    function set(v){ t=v; draw(); }
    EX.drag(el,h,P,{axis:"x",min:35,max:90,step:.5,label:"Market output",
      get:()=>mode==="neg"?(100-t)/2:60+t,
      set:v=>{ h.classList.add("moved"); const nt=mode==="neg"?Math.round(100-2*v):Math.round(v-60); set(Math.max(0,Math.min(30,nt))); },
      text:()=>`Tax or subsidy ${t}`,end:()=>g.settle()});
    r.addEventListener("input",()=>{ h.classList.add("moved"); set(+r.value); });
    r.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"xemode",v=>{ mode=v; t=0;
      const lab=el.querySelector('label[for="xe-t"]'); lab.firstChild.textContent=(v==="neg"?"Tax per unit ":"Subsidy per unit ");
      el.querySelectorAll(".econx-read span")[2].firstChild.textContent=v==="neg"?"Tax revenue":"Subsidy bill";
      el.querySelectorAll(".econx-read span")[3].firstChild.textContent=v==="neg"?"Deadweight loss":"Lost gain";
      g=EX.goal(el,goals[v]); draw(); });
    draw();
  }
};
