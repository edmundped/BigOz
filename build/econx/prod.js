/* @topic pt_prod @order 1 */
/* ---- pt_prod: hire one more? ----
   Figure production_mp (illustrative, GH₵). TP = 6L² − 0.2L³, MP = 12L − 0.6L², AP = 6L − 0.2L².
   Output price GH₵5, wage GH₵192/day, MRP = 5·MP. Profit from labour = 5·TP − 192L = area between MRP and the wage from 0 to L.
   MRP = wage at L = 4 (MP rising: profit at its lowest, −352) and L = 16 (MP falling: profit at its highest, 512). */
ECONX.prod={
  prompt:"Drag the dot to add workers to a shop with fixed space. Keep hiring while the next worker brings in more than the wage.",
  W:192, PR:5,
  tp:L=>6*L*L-.2*L*L*L, mp:L=>12*L-.6*L*L,
  html(){ const A=this.A=EX.plot({x:44,y:20,w:244,h:94,xr:[0,20],yr:[0,800]}), B=this.B=EX.plot({x:44,y:160,w:244,h:104,xr:[0,20],yr:[0,320]});
    const W=this.W, mrp=L=>this.PR*this.mp(L);
    return `<div class="econx-wrap">
      ${EX.svg(300,298,"Total product of labour above, and marginal revenue product against the wage below. Drag to choose the number of workers.",`
        ${EX.axes(A,{xt:[0,4,8,12,16,20],yt:[0,200,400,600],yl:"Output"})}
        <path class="xx-s" d="${EX.path(A,this.tp,0,20)}"/>
        <text class="xx-lab xx-c-s" x="${A.sx(10)-6}" y="${A.sy(400)-6}" text-anchor="end">TP</text>
        <line class="xx-guide pd-ax"/><line class="xx-guide pd-ay"/>
        ${EX.axes(B,{xt:[0,4,8,12,16,20],yt:[0,100,200,300],xl:"Workers L",yl:"GH₵/day"})}
        <path class="xx-z-loss pd-z1"/><path class="xx-z-profit pd-z2"/><path class="xx-z-loss pd-z3"/>
        <line class="xx-mcl" x1="${B.sx(0)}" y1="${B.sy(W)}" x2="${B.sx(20)}" y2="${B.sy(W)}"/>
        <text class="xx-lab xx-c-mc" x="${B.sx(20)}" y="${B.sy(W)-5}" text-anchor="end">Wage 192</text>
        <path class="xx-d" d="${EX.path(B,mrp,0,20)}"/>
        <text class="xx-lab xx-c-d" x="${B.sx(10)}" y="${B.sy(300)-5}" text-anchor="middle">MRP = 5 × MP</text>
        <line class="xx-guide pd-bx"/>
        <circle class="xx-pt pd-bp" r="5"/>
        <g class="xx-mh pd-h"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
      ${EX.range({id:"pd-l",cls:"pd-l",label:"Workers",min:0,max:20,step:1,value:6})}
      ${EX.read([["Output","pd-tp"],["MRP of the last worker","pd-mrp"],["Wage","pd-w"],["Profit from labour","pd-pi"]])}
      <p class="econx-formula pd-f"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const A=this.A||EX.plot({x:44,y:20,w:244,h:94,xr:[0,20],yr:[0,800]}), B=this.B||EX.plot({x:44,y:160,w:244,h:104,xr:[0,20],yr:[0,320]});
    const $=s=>el.querySelector(s), W=this.W, PR=this.PR, tp=this.tp, mp=this.mp, mrp=L=>PR*mp(L);
    let L=6;
    const r=$(".pd-l"), h=$(".pd-h");
    const d1=v=>{ const t=Math.round(v*10)/10; return EX.n(t,Number.isInteger(t)?0:1); };
    const g=EX.goal(el,{key:"prod-best",text:"Find the team size with the highest profit.",done:()=>L===16,
      why:"At 16 workers MRP = wage = GH₵192, and MP is falling. Every worker up to here brought in more than the wage (green area). The 17th would bring in only GH₵153, so profit peaks at GH₵512.",
      answer:()=>{ h.classList.add("moved"); set(16); }});
    /* the area between MRP and the wage from a to b, as a polygon */
    const band=(a,b)=>{ if(b<=a) return ""; const n=24; let pts=[]; for(let k=0;k<=n;k++){ const x=a+(b-a)*k/n; pts.push([x,mrp(x)]); } pts.push([b,W],[a,W]); return EX.poly(B,pts); };
    function draw(){
      const r1=x=>Math.round(x*10)/10, t=r1(tp(L)), m=r1(mp(L)), v=r1(PR*m), pi=Math.round(PR*t-W*L);
      EX.at($(".pd-z1"),{d:band(0,Math.min(L,4))}); EX.at($(".pd-z2"),{d:band(4,Math.min(L,16))}); EX.at($(".pd-z3"),{d:band(16,L)});
      EX.at($(".pd-ax"),{x1:A.sx(L),y1:A.sy(t),x2:A.sx(L),y2:A.sy(0)}); EX.at($(".pd-ay"),{x1:A.sx(0),y1:A.sy(t),x2:A.sx(L),y2:A.sy(t)});
      EX.at($(".pd-bx"),{x1:B.sx(L),y1:B.sy(v),x2:B.sx(L),y2:B.sy(0)}); EX.at($(".pd-bp"),{cx:B.sx(L),cy:B.sy(v)});
      h.setAttribute("transform",`translate(${A.sx(L)},${A.sy(t)})`);
      r.value=L; EX.txt(el,".pd-l-v",L);
      EX.txt(el,".pd-tp",d1(t)+" units"); EX.txt(el,".pd-mrp",EX.money(v)); EX.txt(el,".pd-w",EX.money(W)); EX.txt(el,".pd-pi",EX.money(pi));
      $(".pd-mrp").className="pd-mrp "+(v>W?"up":v<W?"down":"");
      $(".pd-pi").className="pd-pi "+(pi>0?"up":pi<0?"down":"");
      $(".pd-f").innerHTML=`MRP = 5 × MP = 5 × ${d1(m)} = <b>${EX.money(v)}</b> ${v>W?">":v<W?"<":"="} wage GH₵192`;
      if(L===4) EX.hint(el,"i",`MRP = wage here too, but each next worker adds <b>more</b>. Profit is at its lowest point, not its highest. Keep going.`);
      else if(L===16) EX.hint(el,"ok",`MRP = wage, and MP is falling. The next worker would bring in only GH₵153, less than the GH₵192 wage.`);
      else if(L<=10) EX.hint(el,"",`MP is still rising: keep going. Each new worker adds more than the last, so the green gains will soon outweigh the red loss.`);
      else if(L<16) EX.hint(el,"ok",`Add a worker: this one brings in ${EX.money(v)}, more than the GH₵192 wage. Profit still rises.`);
      else EX.hint(el,"bad",`Stop: this worker costs more than she brings in. MRP ${EX.money(v)} is below the GH₵192 wage, so profit falls.`);
    }
    function set(v){ L=v; draw(); }
    EX.drag(el,h,A,{axis:"x",min:0,max:20,step:1,label:"Workers",get:()=>L,set:v=>{ h.classList.add("moved"); set(v); },text:()=>`${L} workers, profit GH₵${Math.round(PR*tp(L)-W*L)}`,end:()=>g.settle()});
    r.addEventListener("input",()=>{ h.classList.add("moved"); set(+r.value); });
    r.addEventListener("change",()=>g.settle());
    draw();
  }
};
