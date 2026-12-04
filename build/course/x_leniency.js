/* @course crs */
/* ---- crs_leniency: why the first to confess breaks the cartel (Lecture 2 slides) ----
   Two cartel members (You, Rival). Each chooses Stay silent or Confess. Illustrative numbers, GH₵ million:
   G = 25 extra profit if the cartel carries on; F = 100 fine if caught; d = chance a dawn raid uncovers it.
   Both silent: 25 − 100d each. Confess alone: leniency on → 0 (immunity, cartel ends); off → −100.
   Silent while rival confesses: −100. Both confess: on → −50 (each 50% chance of being first; the second pays
   in full); off → −100. Without leniency, Silent is the best reply (weakly when the rival confesses): cartel holds.
   With leniency, Confess beats Silent against a silent rival when 25 − 100d < 0, i.e. d above 25%.
   d = 25% is a tie; the lowest slider value where Confess is strictly dominant is 30%. */
ECONX.crs_leniency={
  prompt:"You and one rival run a price-fixing cartel. Switch the leniency programme on, then raise the chance of a dawn raid. When does running to the authority first become the best move?",
  html(){
    const cx=[96,196], cy=[44,104], W=94, H=54;
    let cells="";
    for(let r=0;r<2;r++) for(let c=0;c<2;c++) cells+=`<g class="ln-cell" data-lc="${r}${c}">
      <rect x="${cx[c]}" y="${cy[r]}" width="${W}" height="${H}" rx="6"/>
      <text class="ln-py" x="${cx[c]+W/2-6}" y="${cy[r]+H/2+6}" text-anchor="end"></text>
      <text class="ln-cm" x="${cx[c]+W/2}" y="${cy[r]+H/2+6}" text-anchor="middle">,</text>
      <text class="ln-pr" x="${cx[c]+W/2+6}" y="${cy[r]+H/2+6}"></text>
      <text class="ln-st sy" x="${cx[c]+6}" y="${cy[r]+14}"></text>
      <text class="ln-st sr" x="${cx[c]+W-6}" y="${cy[r]+14}" text-anchor="end"></text></g>`;
    return `<div class="econx-wrap">
      ${EX.seg("lnon",[["off","No leniency"],["on","Leniency programme"]],"off")}
      ${EX.svg(300,186,"Payoff table for you and your rival: stay silent or confess",`
        <text class="xx-lab ln-cr" x="193" y="14" text-anchor="middle">Rival</text>
        <text class="xx-alab" x="143" y="36" text-anchor="middle">Silent</text><text class="xx-alab" x="243" y="36" text-anchor="middle">Confess</text>
        <text class="xx-lab ln-cy" x="14" y="102" text-anchor="middle" transform="rotate(-90 14 102)">You</text>
        <text class="xx-alab" x="88" y="75" text-anchor="end">Silent</text><text class="xx-alab" x="88" y="135" text-anchor="end">Confess</text>
        ${cells}
        <text class="xx-tick" x="290" y="176" text-anchor="end">You first, rival second · GH₵m, illustrative</text>`)}
      ${EX.range({id:"ln-d",cls:"ln-d",label:"Dawn-raid risk",min:0,max:60,step:5,value:10})}
      ${EX.read([["If rival stays silent","ln-b1"],["If rival confesses","ln-b2"],["Equilibrium","ln-ne"],["The cartel","ln-ct"]])}
      <p class="econx-formula ln-f"></p>
      <p class="ln-note">Leniency: the first firm to confess pays no fine. ★ marks a best reply: yours on the left of a cell, your rival's on the right. Dawn-raid risk is the chance the authority uncovers the cartel anyway. Extra cartel profit 25, fine 100. If both confess, each has an even chance of being first.</p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const $=s=>el.querySelector(s);
    let on=false, d=10;
    const r=$(".ln-d");
    const sg=v=>(v<0?"−":"")+EX.n(Math.abs(v));
    /* your payoff for (you, rival), 0 = silent, 1 = confess */
    function pay(y,x){ const ss=25-d; /* d in %, fine 100 → expected fine = d */
      if(y===0&&x===0) return ss;
      if(y===0&&x===1) return -100;
      if(y===1&&x===0) return on?0:-100;
      return on?-50:-100; }
    const goal={key:"crs-leniency-dominant",text:"With leniency on, find the lowest raid chance at which confessing beats silence whatever your rival does.",done:()=>on&&d===30,
      why:"Silence against a silent rival is worth 25 − 100 × 0.30 = −5, but confessing first is worth 0. Against a confessing rival, confessing (−50) beats silence (−100). So confessing is dominant for both, and the cartel collapses. At 25% the two are tied at 0.",
      answer:()=>{ on=true; segSet(); d=30; draw(); }};
    const g=EX.goal(el,goal);
    function segSet(){ el.querySelectorAll("[data-lnon]").forEach(b=>{ const o=(b.dataset.lnon==="on")===on; b.classList.toggle("on",o); b.setAttribute("aria-pressed",o); }); }
    const nm=k=>k===0?"Silent":"Confess";
    function best(x){ const a=pay(0,x), b=pay(1,x); return a>b?[0]:b>a?[1]:[0,1]; }
    function draw(){
      r.value=d; EX.txt(el,".ln-d-v",d+"%");
      const br=[best(0),best(1)]; /* your best replies to rival silent / confess; rival's are symmetric */
      const nash=[];
      for(let y=0;y<2;y++) for(let x=0;x<2;x++){
        const c=el.querySelector(`[data-lc="${y}${x}"]`), py=pay(y,x), pr=pay(x,y);
        c.querySelector(".ln-py").textContent=sg(py); c.querySelector(".ln-pr").textContent=sg(pr);
        const yb=br[x].includes(y), rb=br[y].includes(x);
        c.querySelector(".sy").textContent=yb?"★":""; c.querySelector(".sr").textContent=rb?"★":"";
        const strict=br[x].length===1&&br[y].length===1;
        c.classList.toggle("nash",yb&&rb&&strict); c.classList.toggle("weak",yb&&rb&&!strict);
        if(yb&&rb&&strict) nash.push(y===0?"Both silent":"Both confess");
      }
      EX.txt(el,".ln-b1",br[0].length>1?"Either (tie)":nm(br[0][0]));
      EX.txt(el,".ln-b2",br[1].length>1?"Either (tie)":nm(br[1][0]));
      EX.txt(el,".ln-ne",nash.length?nash.join(" or "):"Both confess");
      const dom=br[0].length===1&&br[0][0]===1&&br[1].length===1&&br[1][0]===1;
      const ct=$(".ln-ct"); ct.textContent=!on?"Holds":dom?"Breaks up":d===25?"On the edge":"Fragile"; ct.className="ln-ct"+(!on?" hold":dom?" brk":"");
      $(".ln-f").innerHTML=`Both silent: 25 − ${d}% × 100 = <b>${sg(25-d)}</b> · Confess alone: <b>${on?"0 (immunity)":"−100 (full fine)"}</b>`;
      if(!on) return EX.hint(el,"",`No programme: a firm that confesses still pays the full fine, so confessing never pays. Staying silent is worth ${sg(25-d)} against −100. The cartel is stable even though raids happen ${d}% of the time.`);
      if(dom) return EX.hint(el,"ok",`Confessing is the dominant strategy. A silent rival leaves you ${sg(25-d)} if you stay quiet, but 0 if you confess first. A confessing rival leaves you −100 if you stay quiet. Each firm races to the authority: the prisoner's dilemma now works against the cartel.`);
      if(d===25) return EX.hint(el,"",`On the edge: staying silent with a silent rival is worth 25 − 25 = 0, exactly what immunity gives. One more step of raid risk tips both firms into confessing.`);
      return EX.hint(el,"",`Fragile. If you trust your rival, silence pays (${sg(25-d)} against 0). But if you fear they will confess, you must confess first (−50 against −100). Leniency plants this fear. Raise the raid risk and trust stops paying at all.`);
    }
    r.addEventListener("input",()=>{ d=+r.value; draw(); });
    r.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"lnon",v=>{ on=v==="on"; draw(); g.settle(); });
    draw();
  }
};
