/* @topic pt_comp @order 1 */
/* ---- pt_comp: size of the pie vs split of the pie (+ pollution) ----
   Pie size: D P = 100 − Q, S P = 20 + Q (GH₵, illustrative; matches figure pc_surplus).
     Total surplus at traded Q = 80Q − Q²; DWL = (40 − Q)² = ½·|40 − Q|·|80 − 2Q|.
   Pie split: tutoring, 15 h/week, parents' max GH₵100/h, teacher's min GH₵60/h (worked example).
     CS = (100 − fee)·15, PS = (fee − 60)·15, total 600 at every fee.
   Pollution: private MC P = 20 + Q, social MC P = 20 + e + Q. Market Q = 40, social Q_s = (80 − e)/2,
     DWL = ½·(40 − Q_s)·e = e²/4. A tax of e per unit moves the market to Q_s. */
ECONX.comp={
  prompt:"Three short games about surplus. First change how much is traded, then change the price, then add pollution.",
  html(){ const P=EX.plot({x:44,y:12,w:244,h:156,xr:[0,80],yr:[0,100]}), F=EX.plot({x:44,y:12,w:244,h:156,xr:[0,20],yr:[40,110]});
    const dS=EX.path(P,q=>20+q,0,80,2), dD=EX.path(P,q=>100-q,0,80,2);
    return `<div class="econx-wrap">
      ${EX.seg("ctab",[["size","Pie size"],["split","Pie split"],["poll","Pollution"]],"size")}
      <div class="comp-pane" data-pane="size">
        ${EX.svg(300,204,"Supply and demand: drag the quantity traded to see the total surplus and the deadweight loss",`
          ${EX.axes(P,{xt:[0,20,40,60,80],yt:[0,20,40,60,80,100],xl:"Quantity Q",yl:"GH₵"})}
          <path class="comp-z-tot"/><path class="xx-z-cs"/><path class="xx-z-ps"/><path class="xx-z-dwl"/>
          <path class="xx-s" d="${dS}"/><path class="xx-d" d="${dD}"/>
          <text class="xx-lab xx-c-d" x="${P.sx(76)}" y="${P.sy(24)-6}" text-anchor="end">D</text>
          <text class="xx-lab xx-c-s" x="${P.sx(76)}" y="${P.sy(96)+12}" text-anchor="end">S</text>
          <line class="xx-guide ag"/>
          <text class="xx-lab comp-tlab xx-c-ink" text-anchor="middle"></text><text class="xx-lab comp-tlab2 xx-c-ink" text-anchor="middle"></text>
          <g class="comp-ah"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
        ${EX.range({id:"comp-q",cls:"comp-q",label:"Quantity traded",min:0,max:60,step:1,value:20})}
        ${EX.read([["Total surplus (the pie)","comp-tot"],["Deadweight loss","comp-dwl"],["Last unit is worth","comp-mb"],["Last unit costs","comp-mc"]])}
        <p class="econx-formula comp-fa"></p>
      </div>
      <div class="comp-pane" data-pane="split" hidden>
        ${EX.svg(300,204,"Tutoring deal: drag the hourly fee to see how the GH₵600 gain is split between parents and teacher",`
          ${EX.axes(F,{xt:[0,5,10,15,20],yt:[40,60,80,100],xl:"Hours a week",yl:"GH₵/h"})}
          <rect class="xx-z-cs bcs"/><rect class="xx-z-ps bps"/>
          <rect class="comp-box" x="${F.sx(0)}" y="${F.sy(100)}" width="${F.sx(15)-F.sx(0)}" height="${F.sy(60)-F.sy(100)}"/>
          <text class="xx-lab xx-c-d" x="${F.sx(7.5)}" y="${F.sy(100)-5}" text-anchor="middle">Parents' max GH₵100</text>
          <text class="xx-lab xx-c-s" x="${F.sx(7.5)}" y="${F.sy(60)+14}" text-anchor="middle">Teacher's min GH₵60</text>
          <text class="xx-lab xx-c-d comp-lcs" text-anchor="middle"></text><text class="xx-lab xx-c-s comp-lps" text-anchor="middle"></text>
          <line class="comp-fee"/>
          <g class="comp-fh"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
        <p class="comp-ask">Predict first: if the fee rises from GH₵75 to GH₵90, is the total gain higher, lower or the same?</p>
        ${EX.seg("cpred",[["up","Higher"],["down","Lower"],["same","The same"]],"")}
        ${EX.range({id:"comp-f",cls:"comp-f",label:"Hourly fee",min:60,max:100,step:1,value:75})}
        ${EX.read([["Parents' gain (CS)","comp-cs"],["Teacher's gain (PS)","comp-ps"],["Total gain","comp-st"]])}
        <p class="econx-formula comp-fb"></p>
      </div>
      <div class="comp-pane" data-pane="poll" hidden>
        ${EX.svg(300,204,"Pollution: drag the external cost per unit to see how far the market over-produces",`
          ${EX.axes(P,{xt:[0,20,40,60,80],yt:[0,20,40,60,80,100],xl:"Quantity Q",yl:"GH₵"})}
          <path class="xx-z-dwl pdwl"/>
          <path class="xx-s" d="${dS}"/><path class="xx-d" d="${dD}"/><path class="xx-mcl smc"/>
          <text class="xx-lab xx-c-d" x="${P.sx(76)}" y="${P.sy(24)-6}" text-anchor="end">D</text>
          <text class="xx-lab xx-c-s" x="0" y="11" transform="translate(${P.sx(57)},${P.sy(77)}) rotate(${-(Math.atan2(P.h/100,P.w/80)*180/Math.PI).toFixed(1)})">Private MC</text>
          <text class="xx-lab xx-c-mc comp-smlab" text-anchor="start">Social MC</text>
          <line class="xx-guide pg1"/><line class="xx-guide pg2"/>
          <circle class="comp-dot pm" r="4.5"/><circle class="comp-dot ps" r="4.5"/>
          <text class="xx-tick comp-qlab" text-anchor="middle"></text>
          <g class="comp-eh"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
        ${EX.range({id:"comp-e",cls:"comp-e",label:"Pollution damage per unit",min:0,max:40,step:5,value:20})}
        ${EX.seg("ctax",[["off","No tax"],["on","Tax = damage per unit"]],"off")}
        ${EX.read([["Market sells","comp-qm"],["Best for society","comp-qs"],["Price","comp-pp"],["Deadweight loss","comp-pdwl"]])}
        <p class="econx-formula comp-fc"></p>
      </div>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=EX.plot({x:44,y:12,w:244,h:156,xr:[0,80],yr:[0,100]}), F=EX.plot({x:44,y:12,w:244,h:156,xr:[0,20],yr:[40,110]});
    const $=s=>el.querySelector(s), pane=k=>el.querySelector(`[data-pane="${k}"]`);
    const gm=EX.money, n1=v=>EX.n(v,v%1?1:0);
    let tab="size", q=20, fee=75, pred=null, e=20, tax=false;
    const goals={
      size:{key:"comp-size",text:"Make the pie as big as it can be.",done:()=>q===40,
        why:"At Q = 40 the last unit is worth GH₵60 to buyers and costs GH₵60 to make. Every trade worth more than it costs happens, so the pie is GH₵1,600 and nothing is lost.",answer:()=>setQ(40)},
      split:{key:"comp-split",text:"Work out what happens to the total gain when the fee rises from GH₵75 to GH₵90.",done:()=>pred==="same",
        why:"The same. The parents lose GH₵225 and the teacher gains GH₵225. The price only moves money between them. The 15 hours, and so the GH₵600 pie, do not change.",answer:()=>{ pickPred("same"); setF(90); }},
      poll:{key:"comp-tax",text:"Set a tax that removes the over-production.",done:()=>tax&&e>0,
        why:"",answer:()=>{ if(e===0) e=20; setTax(true); }}
    };
    const pollWhy=()=>`A tax of GH₵${e} a unit makes the firm pay for the damage it causes. It now sells ${n1((80-e)/2)} units at GH₵${n1(100-(80-e)/2)}, where buyers' value equals the full social cost. The red triangle is gone.`;
    let g=EX.goal(el,goals.size);

    /* ---------- tab A: pie size ---------- */
    const ah=$(".comp-ah"), rq=$(".comp-q");
    function drawSize(){
      const top=100-q, bot=20+q, lo=Math.min(q,40), dwl=(40-q)*(40-q), tot=80*q-q*q;
      if(q===40){ EX.at($(".comp-z-tot"),{d:""}); EX.at($(".xx-z-cs"),{d:EX.poly(P,[[0,100],[40,60],[0,60]])}); EX.at($(".xx-z-ps"),{d:EX.poly(P,[[0,20],[40,60],[0,60]])}); }
      else { EX.at($(".comp-z-tot"),{d:lo>0?EX.poly(P,[[0,100],[lo,100-lo],[lo,20+lo],[0,20]]):""}); EX.at($(".xx-z-cs"),{d:""}); EX.at($(".xx-z-ps"),{d:""}); }
      EX.at(pane("size").querySelector(".xx-z-dwl"),{d:q===40?"":EX.poly(P,[[q,top],[40,60],[q,bot]])});
      EX.at($(".ag"),{x1:P.sx(q),y1:P.sy(Math.max(top,bot)),x2:P.sx(q),y2:P.sy(0)});
      const tl=$(".comp-tlab");
      const t2=$(".comp-tlab2"); EX.at(t2,{x:P.sx(13),y:P.sy(54)+8}); t2.textContent=q===40?"PS 800":"";
      if(q===40){ EX.at(tl,{x:P.sx(13),y:P.sy(66)}); tl.textContent="CS 800"; }
      else { EX.at(tl,{x:P.sx(Math.max(lo,8)/2+1),y:P.sy(60)+4}); tl.textContent=lo>=8?"pie":""; }
      ah.setAttribute("transform",`translate(${P.sx(q)},${P.sy(top)})`);
      rq.value=q; EX.txt(el,".comp-q-v",q);
      EX.txt(el,".comp-tot",gm(tot)); EX.txt(el,".comp-dwl",gm(dwl)); EX.txt(el,".comp-mb",gm(top)); EX.txt(el,".comp-mc",gm(bot));
      $(".comp-fa").innerHTML=q===40?`Pie = CS 800 + PS 800 = <b>1,600</b>. DWL = <b>0</b>`:
        `DWL = ½ × ${Math.abs(40-q)} × ${Math.abs(top-bot)} = <b>${EX.n(dwl)}</b>. Pie = 1,600 − ${EX.n(dwl)} = <b>${EX.n(tot)}</b>`;
      if(q===40) EX.hint(el,"ok",`Demand meets supply. The last unit is worth GH₵60 and costs GH₵60, so no gain is left untaken. Here the GH₵1,600 pie splits into CS 800 and PS 800.`);
      else if(q<40) EX.hint(el,"",`Unit ${q+1} is worth GH₵${99-q} to a buyer and costs only GH₵${21+q} to make. That trade would add value, but it does not happen. The red triangle is the lost value.`);
      else EX.hint(el,"bad",`Too much is traded. The last unit costs GH₵${bot} to make but is worth only GH₵${top} to the buyer. Each unit past 40 shrinks the pie.`);
    }
    function setQ(v){ q=v; drawSize(); }
    EX.drag(pane("size"),ah,P,{axis:"x",min:0,max:60,step:1,label:"Quantity traded",get:()=>q,set:v=>{ ah.classList.add("moved"); setQ(v); },text:()=>`Quantity ${q}, total surplus GH₵${80*q-q*q}`,end:()=>g.settle()});
    rq.addEventListener("input",()=>{ ah.classList.add("moved"); setQ(+rq.value); });
    rq.addEventListener("change",()=>g.settle());

    /* ---------- tab B: pie split ---------- */
    const fh=$(".comp-fh"), rf=$(".comp-f");
    function drawSplit(){
      const cs=(100-fee)*15, ps=(fee-60)*15;
      EX.at($(".bcs"),{x:F.sx(0),y:F.sy(100),width:F.sx(15)-F.sx(0),height:F.sy(fee)-F.sy(100)});
      EX.at($(".bps"),{x:F.sx(0),y:F.sy(fee),width:F.sx(15)-F.sx(0),height:F.sy(60)-F.sy(fee)});
      EX.at($(".comp-fee"),{x1:F.sx(0),y1:F.sy(fee),x2:F.sx(15),y2:F.sy(fee)});
      EX.at($(".comp-lcs"),{x:F.sx(7.5),y:(F.sy(100)+F.sy(fee))/2+4}); EX.txt(el,".comp-lcs",fee<=96?"CS "+EX.n(cs):"");
      EX.at($(".comp-lps"),{x:F.sx(7.5),y:(F.sy(fee)+F.sy(60))/2+4}); EX.txt(el,".comp-lps",fee>=64?"PS "+EX.n(ps):"");
      fh.setAttribute("transform",`translate(${F.sx(15)},${F.sy(fee)})`);
      rf.value=fee; EX.txt(el,".comp-f-v","GH₵"+fee);
      EX.txt(el,".comp-cs",gm(cs)); EX.txt(el,".comp-ps",gm(ps)); EX.txt(el,".comp-st",gm(cs+ps));
      $(".comp-fb").innerHTML=`(100 − ${fee}) × 15 + (${fee} − 60) × 15 = ${EX.n(cs)} + ${EX.n(ps)} = <b>600</b>`;
      if(!pred){ EX.hint(el,"","They agreed GH₵75 an hour. Make your prediction above to unlock the fee."); return; }
      const said={up:"higher",down:"lower",same:"the same"}[pred];
      if(fee===90) EX.hint(el,pred==="same"?"ok":"",`At GH₵90 the parents keep ${gm(cs)} and the teacher gets ${gm(ps)}. The total is still GH₵600. You said ${said}.${pred==="same"?"":" Tap “The same” to lock in the answer."}`);
      else if(fee===60||fee===100) EX.hint(el,"",`At GH₵${fee} ${fee===60?"the parents":"the teacher"} take the whole GH₵600. Even at the extremes, the total does not change.`);
      else EX.hint(el,"",`Each GH₵1 on the fee moves GH₵15 from parents to teacher (15 hours). The pie stays GH₵600 because the hours do not change.${pred!=="same"?" Slide to GH₵90 to test your answer.":""}`);
    }
    function setF(v){ fee=v; drawSplit(); }
    function pickPred(v){ pred=v; el.querySelectorAll("[data-cpred]").forEach(b=>{ const on=b.dataset.cpred===v; b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); }); lockF(); drawSplit(); }
    function lockF(){ const off=!pred; rf.disabled=off; pane("split").classList.toggle("comp-locked",off); }
    EX.drag(pane("split"),fh,F,{axis:"y",min:60,max:100,step:1,label:"Hourly fee",get:()=>fee,set:v=>{ if(!pred) return; fh.classList.add("moved"); setF(v); },text:()=>`Fee GH₵${fee}`,end:()=>{ if(pred) g.settle(); }});
    rf.addEventListener("input",()=>{ fh.classList.add("moved"); setF(+rf.value); });
    rf.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"cpred",v=>{ pickPred(v); g.settle(); });

    /* ---------- tab C: pollution ---------- */
    const eh=$(".comp-eh"), re=$(".comp-e");
    function drawPoll(){
      const qs=(80-e)/2, qm=tax?qs:40, price=100-qm, dwl=tax?0:e*e/4;
      EX.at($(".smc"),{d:EX.path(P,x=>20+e+x,0,80-e,2),style:e===0?"opacity:0":""});
      const sl=$(".comp-smlab"), ang=Math.atan2(P.h/100,P.w/80)*180/Math.PI; EX.at(sl,{x:0,y:-5,transform:`translate(${P.sx(1.5)},${P.sy(21.5+e)}) rotate(${-ang.toFixed(1)})`}); sl.textContent=e===0?"":"Social MC";
      EX.at($(".pdwl"),{d:dwl>0?EX.poly(P,[[qs,100-qs],[40,60+e],[40,60]]):""});
      EX.at($(".pg1"),{x1:P.sx(40),y1:P.sy(60+e),x2:P.sx(40),y2:P.sy(0),style:tax&&e>0?"opacity:.25":""});
      EX.at($(".pg2"),{x1:P.sx(qs),y1:P.sy(100-qs),x2:P.sx(qs),y2:P.sy(0)});
      EX.at($(".pm"),{cx:P.sx(qm),cy:P.sy(price)}); EX.at($(".ps"),{cx:P.sx(qs),cy:P.sy(100-qs),style:qs===qm?"opacity:0":""});
      const ql=$(".comp-qlab"); EX.at(ql,{x:P.sx(qs)-3,y:P.sy(0)-4,"text-anchor":"end"}); ql.textContent=qs===40?"":"Qs";
      eh.setAttribute("transform",`translate(${P.sx(40)},${P.sy(60+e)})`);
      re.value=e; EX.txt(el,".comp-e-v","GH₵"+e);
      EX.txt(el,".comp-qm",EX.n(qm,qm%1?1:0)); EX.txt(el,".comp-qs",EX.n(qs,qs%1?1:0)); EX.txt(el,".comp-pp",gm(price,"GH₵",price%1?1:0)); EX.txt(el,".comp-pdwl",gm(dwl,"GH₵",dwl%1?2:0));
      $(".comp-fc").innerHTML=e===0?`No damage: social MC = private MC, so Q = <b>40</b> is best.`:
        (tax?`With the tax, the firm's cost is 20 + ${e} + Q. 100 − Q = ${20+e} + Q gives Q = <b>${n1(qs)}</b>. DWL = <b>0</b>`:
        `Best: 100 − Q = ${20+e} + Q, so Qs = ${n1(qs)}. DWL = ½ × (40 − ${n1(qs)}) × ${e} = <b>${EX.n(dwl,dwl%1?2:0)}</b>`);
      if(e===0) EX.hint(el,"","No damage to others, so the market's 40 units are already best for society. Drag the red dot up to add pollution.");
      else if(tax) EX.hint(el,"ok",`The tax puts the GH₵${e} of damage into the firm's own cost. It now stops at ${n1(qs)} units, where the last unit is worth what it really costs society.`);
      else EX.hint(el,"bad",`The firm counts only its private cost, so it sells 40. But units ${n1(qs)} to 40 cost society more than buyers value them, because of GH₵${e} of damage each.`);
    }
    function setE(v){ e=v; drawPoll(); }
    function setTax(on){ tax=on; el.querySelectorAll("[data-ctax]").forEach(b=>{ const o=(b.dataset.ctax==="on")===on; b.classList.toggle("on",o); b.setAttribute("aria-pressed",o); }); drawPoll(); goals.poll.why=pollWhy(); }
    EX.drag(pane("poll"),eh,P,{axis:"y",min:60,max:100,step:5,label:"Pollution damage per unit",get:()=>60+e,set:v=>{ eh.classList.add("moved"); setE(v-60); },text:()=>`Damage GH₵${e} per unit`,end:()=>{ goals.poll.why=pollWhy(); g.settle(); }});
    re.addEventListener("input",()=>{ eh.classList.add("moved"); setE(+re.value); });
    re.addEventListener("change",()=>{ goals.poll.why=pollWhy(); g.settle(); });
    EX.onSeg(el,"ctax",v=>{ setTax(v==="on"); g.settle(); });

    /* ---------- tabs ---------- */
    const draw={size:drawSize,split:drawSplit,poll:drawPoll};
    EX.onSeg(el,"ctab",v=>{ tab=v; el.querySelectorAll(".comp-pane").forEach(p=>p.hidden=p.dataset.pane!==v); goals.poll.why=pollWhy(); g=EX.goal(el,goals[v]); draw[v](); });
    goals.poll.why=pollWhy(); lockF(); drawSplit(); drawPoll(); drawSize();
  }
};
