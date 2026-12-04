/* @topic pt_elast @order 1 */
/* ---- pt_elast: why does a price cut raise revenue up top and lower it at the bottom? ----
   Demand Q = 100 − P (GH₵, illustrative; matches the topic figure elastic_tr). TR = P × Q, peak GH₵2,500 at P = 50.
   |E| = P / (100 − P). A move from the last price you let go of is split into the red strip (revenue lost)
   and the green strip (revenue gained), like the −200 / +700 boxes in the figure. Price moves in steps of GH₵5. */
ECONX.elast={
  prompt:"Drag the dot along demand to change the price. Compare the red strip you lose with the green strip you gain.",
  html(){ const P=this.P=EX.plot({x:44,y:12,w:244,h:150,xr:[0,100],yr:[0,100]}), H=this.H=EX.plot({x:44,y:194,w:244,h:56,xr:[0,100],yr:[0,2500]});
    return `<div class="econx-wrap">
      ${EX.svg(300,280,"Demand curve with the revenue rectangle, and the total revenue hump below. Drag the point to change the price.",`
        ${EX.axes(P,{xt:[0,20,40,60,80,100],yt:[0,20,40,60,80],yl:"GH₵"})}
        ${EX.axes(H,{xt:[0,20,40,60,80,100],yt:[0,2500],xl:"Quantity Q"})}
        <rect class="el-rev"/><rect class="xx-z-loss el-lost"/><rect class="xx-z-profit el-gain"/><rect class="el-old"/>
        <path class="xx-d" d="${EX.path(P,q=>100-q,0,100,2)}"/>
        <text class="xx-lab xx-c-d" x="${P.sx(97)}" y="${P.sy(10)}" text-anchor="end">D</text>
        <text class="xx-tick el-zl" x="${P.sx(31)}" y="${P.sy(86)}">|E| &gt; 1 elastic</text>
        <text class="xx-tick el-zl" x="${P.sx(71)}" y="${P.sy(44)}">|E| &lt; 1</text>
        <text class="xx-tick el-zl" x="${P.sx(71)}" y="${P.sy(44)+11}">inelastic</text>
        <circle class="el-mid" cx="${P.sx(50)}" cy="${P.sy(50)}" r="2.5"/>
        <path class="xx-atc" d="${EX.path(H,q=>100*q-q*q,0,100)}"/>
        <text class="xx-lab el-c-tr" x="${H.sx(13)}" y="${H.sy(250)}">TR</text>
        <line class="xx-guide gx"/><line class="xx-guide gy"/>
        <text class="xx-tick xx-plab"></text>
        <circle class="el-hdot" r="5"/>
        <g class="xx-eh"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
      ${EX.range({id:"el-p",cls:"el-p",label:"Price GH₵",min:5,max:95,step:5,value:80})}
      ${EX.read([["Price","el-pv"],["Quantity","el-qv"],["Elasticity |E|","el-ev"],["Revenue (TR)","el-tr"]])}
      <p class="econx-formula el-f"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=this.P||EX.plot({x:44,y:12,w:244,h:150,xr:[0,100],yr:[0,100]}), H=this.H||EX.plot({x:44,y:194,w:244,h:56,xr:[0,100],yr:[0,2500]}), $=s=>el.querySelector(s);
    let p=80, base=80, fresh=true;
    const r=$(".el-p"), h=$(".xx-eh");
    const rect=(n,x0,x1,y0,y1)=>{ if(x1<=x0||y1<=y0){ EX.at(n,{width:0,height:0}); return; } EX.at(n,{x:P.sx(x0),y:P.sy(y1),width:P.sx(x1)-P.sx(x0),height:P.sy(y0)-P.sy(y1)}); };
    const g=EX.goal(el,{key:"elast-max",text:"Find the price that earns the most revenue.",done:()=>p===50,
      why:"At GH₵50, |E| = 1 and revenue is GH₵2,500. Above it, a cut gains more than it loses. Below it, a cut loses more than it gains.",answer:()=>{ fresh=true; set(50); }});
    function draw(){
      const q=100-p, tr=p*q, e=p/q, bq=100-base;
      rect($(".el-rev"),0,q,0,p);
      rect($(".el-old"),0,bq,0,base);
      let lost=0, gain=0;
      if(p<base){ rect($(".el-lost"),0,bq,p,base); rect($(".el-gain"),bq,q,0,p); lost=(base-p)*bq; gain=p*(q-bq); }
      else if(p>base){ rect($(".el-gain"),0,q,base,p); rect($(".el-lost"),q,bq,0,base); gain=(p-base)*q; lost=base*(bq-q); }
      else { rect($(".el-lost"),0,0,0,0); rect($(".el-gain"),0,0,0,0); }
      EX.at($(".gx"),{x1:P.sx(q),y1:P.sy(p),x2:P.sx(q),y2:H.sy(0)});
      EX.at($(".gy"),{x1:P.sx(0),y1:P.sy(p),x2:P.sx(q),y2:P.sy(p)});
      const pl=$(".xx-plab"); EX.at(pl,{x:P.x+4,y:p>15?P.sy(p)+12:P.sy(p)-5}); pl.textContent="P = "+p;
      h.setAttribute("transform",`translate(${P.sx(q)},${P.sy(p)})`);
      EX.at($(".el-hdot"),{cx:H.sx(q),cy:H.sy(tr)});
      r.value=p; EX.txt(el,".el-p-v",p);
      EX.txt(el,".el-pv",EX.money(p)); EX.txt(el,".el-qv",EX.n(q)); EX.txt(el,".el-ev",EX.n(e,2)); EX.txt(el,".el-tr",EX.money(tr));
      const btr=base*bq, d=tr-btr;
      $(".el-f").innerHTML=p===base?`TR = P × Q = ${p} × ${q} = <b>${EX.n(tr)}</b>. Move the price to see what you lose and gain.`
        :`Red: <b>−${EX.n(lost)}</b> ${p<base?`on ${bq} units already sold`:`on ${bq-q} units no longer sold`}. Green: <b>+${EX.n(gain)}</b> ${p<base?`from ${q-bq} new buyers`:`on ${q} units still sold`}. TR ${EX.n(btr)} → <b>${EX.n(tr)}</b> (${d>=0?"+":"−"}${EX.n(Math.abs(d))}).`;
      if(p>50) EX.hint(el,"e",`<b>Elastic</b> (|E| = ${EX.n(e,2)}, above 1). Buyers react strongly. A price cut wins more from new buyers than it loses on units already sold, so revenue rises.`);
      else if(p<50) EX.hint(el,"i",`<b>Inelastic</b> (|E| = ${EX.n(e,2)}, below 1). Buyers barely react. A price cut loses more on units already sold than it wins from new buyers, so revenue falls.`);
      else EX.hint(el,"",`<b>Unit elastic</b> (|E| = 1). This is the top of the revenue hump: a price change either way lowers revenue.`);
    }
    function set(v){ if(fresh){ base=p; fresh=false; } p=v; draw(); }
    function done(){ fresh=true; g.settle(); }
    EX.drag(el,h,P,{axis:"x",min:5,max:95,step:5,label:"Quantity on demand",get:()=>100-p,set:v=>{ h.classList.add("moved"); set(100-v); },
      text:()=>`Price GH₵${p}, quantity ${100-p}, revenue GH₵${EX.n(p*(100-p))}`,end:done});
    r.addEventListener("input",()=>{ h.classList.add("moved"); set(+r.value); });
    r.addEventListener("change",done);
    draw();
  }
};
