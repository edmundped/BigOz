/* @topic pt_games @order 1 */
/* ---- pt_games: can you make the cartel stick? ----
   1 Best replies: Coke–Pepsi matrix from figure payoff_matrix, payoffs (Coke, Pepsi) in $m:
     DD (4,2), DR (8,1), RD (2,5), RR (6,4). Discount is dominant for both, so Nash = (Discount, Discount).
   2 Meet again: price war (Weekend 2 notes), US$m per round: both High 10, both Low 7, cheat 12 against 5.
     Grim trigger. Keep = 10/(1 − δ); cheat = 12 + 7δ/(1 − δ). The deal holds when δ ≥ 0.4 (a tie counts as holding).
   3 Gold mine (Weekend 3 notes): honour (50, 50); expropriate (−20, 80 − F); stay out (0, 0), payoffs (firm, state).
     The state honours only if 50 > 80 − F, i.e. a penalty F above US$30m. */
ECONX.games={
  prompt:"Three short games about trust between rivals. Find the trap first, then look for ways out of it.",
  html(){
    const cx=[74,182], cy=[46,108], W=108, H=62;
    const pay=[[[4,2],[8,1]],[[2,5],[6,4]]];
    let cells="";
    for(let r=0;r<2;r++) for(let c=0;c<2;c++) cells+=`<g class="games-cell" data-gc="${r}${c}" tabindex="0" role="button" aria-label="Coke ${r?"Regular":"Discount"}, Pepsi ${c?"Regular":"Discount"}: Coke ${pay[r][c][0]}, Pepsi ${pay[r][c][1]}">
      <rect x="${cx[c]}" y="${cy[r]}" width="${W}" height="${H}" rx="6"/>
      <text class="games-pc" x="${cx[c]+W/2-12}" y="${cy[r]+H/2+7}" text-anchor="end">${pay[r][c][0]}</text>
      <text class="games-comma" x="${cx[c]+W/2}" y="${cy[r]+H/2+7}" text-anchor="middle">,</text>
      <text class="games-pp" x="${cx[c]+W/2+12}" y="${cy[r]+H/2+7}">${pay[r][c][1]}</text>
      <text class="games-st sc" x="${cx[c]+W/2-34}" y="${cy[r]+H/2+6}" text-anchor="end"></text>
      <text class="games-st sp" x="${cx[c]+W/2+34}" y="${cy[r]+H/2+6}"></text></g>`;
    return `<div class="econx-wrap">
      ${EX.seg("gtab",[["br","1 Best replies"],["rep","2 Meet again"],["mine","3 Gold mine"]],"br")}
      <div class="games-pane" data-pane="br">
        <p class="games-ask"></p>
        ${EX.svg(300,194,"Coke and Pepsi payoff table: tap the better cell for each firm",`
          <text class="xx-lab games-cpp" x="236" y="14" text-anchor="middle">Pepsi</text>
          <text class="xx-alab" x="128" y="38" text-anchor="middle">Discount</text><text class="xx-alab" x="236" y="38" text-anchor="middle">Regular</text>
          <text class="xx-lab games-cpc" x="14" y="110" text-anchor="middle" transform="rotate(-90 14 110)">Coke</text>
          <text class="xx-alab" x="68" y="81" text-anchor="end">Discount</text><text class="xx-alab" x="68" y="143" text-anchor="end">Regular</text>
          <rect class="games-line" rx="8"/>
          ${cells}
          <text class="xx-tick" x="290" y="190" text-anchor="end">Coke's payoff first, Pepsi's second ($m)</text>`)}
        <div class="games-tools"><button type="button" class="games-reset">Start again</button></div>
        ${EX.read([["Best replies found","games-n"],["Nash equilibrium","games-ne"]])}
      </div>
      <div class="games-pane" data-pane="rep" hidden>
        ${EX.svg(300,176,"Value of keeping the cartel deal against cheating now, and ten rounds of prices",`
          <text class="xx-alab" x="10" y="27">Keep the deal</text><text class="xx-alab" x="10" y="61">Cheat now</text>
          <rect class="games-bk" x="96" y="14" height="20" rx="4"/><rect class="games-bc" x="96" y="48" height="20" rx="4"/>
          <text class="games-bv bkv" y="28"></text><text class="games-bv bcv" y="62"></text>
          <text class="xx-tick" x="96" y="84">Value of all rounds, US$m</text>
          <text class="xx-alab games-strip" x="10" y="108"></text>
          <text class="xx-tick" x="10" y="134">You</text><text class="xx-tick" x="10" y="160">Rival</text>
          <g class="games-coins"></g>`)}
        ${EX.range({id:"games-d",cls:"games-d",label:"Chance you meet again next round",min:0,max:95,step:5,value:20})}
        ${EX.read([["Keep the deal","games-kv"],["Cheat now","games-cv"],["Verdict","games-vd"]])}
        <p class="econx-formula games-fd"></p>
      </div>
      <div class="games-pane" data-pane="mine" hidden>
        ${EX.svg(300,196,"Game tree: the firm decides whether to invest, then the state decides whether to honour the deal",`
          <path class="games-br bi" d="M34,108 L128,58"/><path class="games-br bo" d="M34,108 L128,160"/>
          <path class="games-br bh" d="M134,58 L214,24"/><path class="games-br be" d="M134,58 L214,96"/>
          <circle class="games-node" cx="30" cy="108" r="6"/><circle class="games-node" cx="131" cy="58" r="6"/>
          <text class="xx-lab xx-c-ink" x="30" y="128" text-anchor="middle">Firm</text>
          <text class="xx-lab xx-c-ink" x="124" y="50" text-anchor="end">State</text>
          <text class="games-bl" x="70" y="76" text-anchor="end">Invest</text><text class="games-bl" x="70" y="148" text-anchor="end">Stay out</text>
          <text class="games-bl" x="166" y="32" text-anchor="end">Honour</text><text class="games-bl" x="176" y="92" text-anchor="end">Seize</text>
          <text class="games-leaf lh" x="220" y="28">50, 50</text>
          <text class="games-leaf le" x="220" y="100"></text>
          <text class="games-leaf lo" x="134" y="164">0, 0</text>
          <text class="xx-tick" x="290" y="190" text-anchor="end">Payoffs: firm, state (US$m)</text>`)}
        ${EX.range({id:"games-f",cls:"games-f",label:"Penalty if the state seizes the mine",min:0,max:50,step:5,value:0})}
        ${EX.read([["State gets if it seizes","games-se"],["State's best move","games-sm"],["Firm's best move","games-fm"],["Outcome (firm, state)","games-oc"]])}
        <p class="econx-formula games-ff"></p>
      </div>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const $=s=>el.querySelector(s), pane=k=>el.querySelector(`[data-pane="${k}"]`);
    const pay=[[[4,2],[8,1]],[[2,5],[6,4]]], NM=["Discount","Regular"];
    /* step: who chooses, which line is fixed, correct cell */
    const ST=[{who:"Coke",fix:"c",k:0,ok:"00",ask:"Pepsi discounts. Which row pays Coke more? Tap that cell in the Discount column."},
              {who:"Coke",fix:"c",k:1,ok:"01",ask:"Pepsi stays Regular. Which row pays Coke more? Tap that cell in the Regular column."},
              {who:"Pepsi",fix:"r",k:0,ok:"00",ask:"Coke discounts. Which column pays Pepsi more? Tap that cell in the Discount row."},
              {who:"Pepsi",fix:"r",k:1,ok:"10",ask:"Coke stays Regular. Which column pays Pepsi more? Tap that cell in the Regular row."}];
    let tab="br", step=0, d=20, F=0;
    const goals={
      br:{key:"games-nash",text:"Star each firm's best reply, and find the cell where both are best-replying.",done:()=>step>=4,
        why:"Discount is best for Coke whatever Pepsi does (4 > 2, 8 > 6), and best for Pepsi whatever Coke does (2 > 1, 5 > 4). So both discount and get (4, 2), though (6, 4) is better for both. That is a prisoner's dilemma.",answer:()=>{ step=4; drawBr(); }},
      rep:{key:"games-delta",text:"Find the smallest chance of meeting again that keeps the cartel together.",done:()=>d===40,
        why:"At 40%, keeping the deal is worth 10 / 0.6 = US$16.67m and cheating is worth 12 + 7 × 0.4 / 0.6 = US$16.67m. Any less and cheating wins. OPEC members meet every year, which helps quotas hold.",answer:()=>setD(40)},
      mine:{key:"games-mine",text:"Find a penalty that gets the mine built.",done:()=>F>30,
        why:"With a penalty above US$30m, seizing gives the state less than 50, so honouring the deal pays. The firm can now trust the promise, invests, and both get US$50m. A credible commitment creates value.",answer:()=>setF(35)}
    };
    let g=EX.goal(el,goals.br);

    /* ---------- 1 best replies ---------- */
    const cellEl=rc=>el.querySelector(`[data-gc="${rc}"]`);
    function drawBr(){
      const s=ST[Math.min(step,3)];
      for(let r=0;r<2;r++) for(let c=0;c<2;c++){ const ce=cellEl(""+r+c);
        const coke=(step>0&&r===0&&c===0)||(step>1&&r===0&&c===1), pep=(step>2&&r===0&&c===0)||(step>3&&r===1&&c===0);
        ce.querySelector(".sc").textContent=coke?"★":""; ce.querySelector(".sp").textContent=pep?"★":"";
        ce.classList.toggle("nash",step>=4&&r===0&&c===0); ce.classList.toggle("coop",step>=4&&r===1&&c===1); }
      const ln=$(".games-line");
      if(step<4){ EX.at(ln,s.fix==="c"?{x:74+108*s.k-3,y:43,width:114,height:130,style:""}:{x:71,y:46+62*s.k-3,width:222,height:68,style:""}); }
      else EX.at(ln,{style:"display:none"});
      $(".games-ask").textContent=step<4?`Step ${step+1} of 4. ${s.ask}`:"Both firms starred the same cell: that is the Nash equilibrium.";
      EX.txt(el,".games-n",Math.min(step,4)+" of 4"); EX.txt(el,".games-ne",step>=4?"Both discount (4, 2)":"—");
      if(step>=4) EX.hint(el,"ok","Two stars in one cell: each firm is already doing its best given the other. But (6, 4), both Regular, is better for both. Neither trusts the other to stay there.");
      else if(step===0) EX.hint(el,"","Fix what the rival does, then compare only your own payoffs. Coke's payoff is the first number in each cell.");
    }
    function tapCell(rc){
      if(tab!=="br"||step>=4) return;
      const s=ST[step], r=+rc[0], c=+rc[1], inLine=s.fix==="c"?c===s.k:r===s.k;
      if(!inLine){ EX.hint(el,"bad",`${s.fix==="c"?"Pepsi":"Coke"}'s choice is fixed at ${NM[s.k]} for now. Look only inside the highlighted ${s.fix==="c"?"column":"row"}.`); shake(rc); g.settle(); return; }
      if(rc===s.ok){ step++; drawBr(); if(step<4) EX.hint(el,"ok",`Yes: ${s.who} gets ${s.who==="Coke"?pay[r][c][0]:pay[r][c][1]} there, the bigger number. ★ marks a best reply.`); g.settle(); return; }
      const alt=s.ok, ar=+alt[0], ac=+alt[1], mine=s.who==="Coke"?0:1;
      EX.hint(el,"bad",`Compare ${pay[ar][ac][mine]} with ${pay[r][c][mine]}: ${s.who} gets ${pay[ar][ac][mine]} by discounting and only ${pay[r][c][mine]} here. Only ${s.who}'s own payoff counts.`); shake(rc); g.settle();
    }
    function shake(rc){ const ce=cellEl(rc); ce.classList.remove("shake"); void ce.getBoundingClientRect(); ce.classList.add("shake"); }
    el.querySelectorAll("[data-gc]").forEach(ce=>{ ce.addEventListener("click",()=>tapCell(ce.dataset.gc)); ce.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); tapCell(ce.dataset.gc); } }); });
    $(".games-reset").addEventListener("click",()=>{ step=0; drawBr(); });

    /* ---------- 2 meet again ---------- */
    const rd=$(".games-d"), m=v=>"US$"+EX.n(v,Math.abs(v-Math.round(v))<0.005?0:2)+"m";
    function drawRep(){
      const x=d/100, keep=10/(1-x), cheat=12+7*x/(1-x), holds=keep>=cheat-1e-9, mx=Math.max(keep,cheat), sc=130/mx;
      EX.at($(".games-bk"),{width:(keep*sc).toFixed(1)}); EX.at($(".games-bc"),{width:(cheat*sc).toFixed(1)});
      EX.at($(".bkv"),{x:(96+keep*sc+5).toFixed(1)}); EX.txt(el,".bkv",m(keep));
      EX.at($(".bcv"),{x:(96+cheat*sc+5).toFixed(1)}); EX.txt(el,".bcv",m(cheat));
      EX.txt(el,".games-strip",holds?"Deal holds: prices stay High (H)":"You cheat once, then a price war for ever");
      let cs=""; for(let k=0;k<10;k++){ const X=56+k*23.5;
        const you=holds?"H":"L", riv=holds||k===0?"H":"L";
        cs+=`<circle class="games-coin ${you}" cx="${X}" cy="130" r="9"/><text class="games-ct" x="${X}" y="133.5" text-anchor="middle">${you}</text>`;
        cs+=`<circle class="games-coin ${riv}" cx="${X}" cy="156" r="9"/><text class="games-ct" x="${X}" y="159.5" text-anchor="middle">${riv}</text>`; }
      $(".games-coins").innerHTML=cs;
      rd.value=d; EX.txt(el,".games-d-v",d+"%");
      EX.txt(el,".games-kv",m(keep)); EX.txt(el,".games-cv",m(cheat)); const vd=$(".games-vd"); vd.textContent=holds?"Cartel holds":"Cartel cracks"; vd.className="games-vd "+(holds?"up":"down");
      const xs=EX.n(x,2);
      $(".games-fd").innerHTML=`Keep: 10 / (1 − ${xs}) = <b>${EX.n(keep,2)}</b>. Cheat: 12 + 7 × ${xs} / (1 − ${xs}) = <b>${EX.n(cheat,2)}</b>`;
      const fut=3*x/(1-x);
      if(d===0) EX.hint(el,"bad","You never meet again, so there is no future to lose. Cheating pays 12 instead of 10: the cartel cracks, as in the one-shot game.");
      else if(Math.abs(fut-2)<1e-9) EX.hint(el,"ok","Cheating gains 2 now (12 − 10) and loses 3 in every later round (10 − 7). At 40% those future losses are worth exactly 2. A tie: the deal just holds.");
      else EX.hint(el,holds?"ok":"bad",`Cheating gains 2 now (12 − 10) but loses 3 in every later round (10 − 7). At ${d}%, those future losses are worth 3 × ${xs} / ${EX.n(1-x,2)} = ${EX.n(fut,2)}, ${holds?"more than the 2 you gain. The deal holds.":"less than the 2 you gain. The cartel cracks."}`);
    }
    function setD(v){ d=v; drawRep(); }
    rd.addEventListener("input",()=>setD(+rd.value)); rd.addEventListener("change",()=>g.settle());

    /* ---------- 3 gold mine ---------- */
    const rf=$(".games-f");
    function drawMine(){
      const se=80-F, honour=50>se;
      EX.txt(el,".le",`−20, ${se}`);
      const on=(c,b)=>$(c).classList.toggle("on",b);
      on(".bh",honour); on(".be",!honour); on(".bi",honour); on(".bo",!honour);
      on(".lh",honour); on(".le",!honour); on(".lo",!honour);
      rf.value=F; EX.txt(el,".games-f-v","US$"+F+"m");
      EX.txt(el,".games-se","US$"+se+"m"); EX.txt(el,".games-sm",honour?"Honour":"Seize"); EX.txt(el,".games-fm",honour?"Invest":"Stay out"); EX.txt(el,".games-oc",honour?"50, 50":"0, 0");
      $(".games-ff").innerHTML=`State compares: honour 50 vs seize 80 − ${F} = ${se}. ${honour?"<b>50 > "+se+"</b>, so it honours.":(se===50?"<b>A tie</b>: no promise to honour.":"<b>"+se+" > 50</b>, so it seizes.")}`;
      if(honour) EX.hint(el,"ok",`Reason backwards. Seizing now gives the state only US$${se}m, less than 50, so it would honour. Knowing this, the firm invests and both get US$50m.`);
      else if(se===50) EX.hint(el,"",`At US$30m the state is indifferent: 50 either way. The notes need a penalty above US$30m, so the firm still cannot trust the promise and stays out.`);
      else EX.hint(el,"bad",`Reason backwards. Once the mine is built, seizing gives the state US$${se}m, more than 50. The firm sees this coming and stays out, so a deal worth 50 to each side never happens.`);
    }
    function setF(v){ F=v; drawMine(); }
    rf.addEventListener("input",()=>setF(+rf.value)); rf.addEventListener("change",()=>g.settle());

    /* ---------- tabs ---------- */
    const draw={br:drawBr,rep:drawRep,mine:drawMine};
    EX.onSeg(el,"gtab",v=>{ tab=v; el.querySelectorAll(".games-pane").forEach(p=>p.hidden=p.dataset.pane!==v); g=EX.goal(el,goals[v]); draw[v](); });
    drawRep(); drawMine(); drawBr();
  }
};
