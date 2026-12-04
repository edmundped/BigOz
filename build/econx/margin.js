/* @topic pt_margin @order 1 */
/* ---- pt_margin: profit peaks where MR = MC, before revenue peaks ----
   Lecture microchip example (US$, as the topic's worked example): P = 170 − 20Q, C = 100 + 38Q.
   MR = 170 − 40Q, MC = 38, π = 132Q − 20Q² − 100. Q* = 3.3 (P = 104, π = 117.8); TR peaks at Q = 4.25 (361.25).
   Q moves in steps of 0.05 (held as k = 20Q); drags and slides snap onto 3.3 and 4.25 when close. */
ECONX.margin={
  prompt:"Drag the dot to choose output. The top panel shows revenue, cost and profit. The bottom shows what one more unit adds.",
  html(){ const T=this.T=EX.plot({x:44,y:12,w:244,h:110,xr:[0,8.5],yr:[0,450]}), B=this.B=EX.plot({x:44,y:150,w:244,h:110,xr:[0,8.5],yr:[-60,180]});
    const fy=v=>(v<0?"−":"")+EX.n(Math.abs(v)), pi=q=>132*q-20*q*q-100, r0=(132-Math.sqrt(9424))/40, r1=(132+Math.sqrt(9424))/40;
    return `<div class="econx-wrap">
      ${EX.svg(300,290,"Two panels sharing output Q. Top: total revenue, total cost and profit. Bottom: demand, marginal revenue and marginal cost. Drag the point to change output.",`
        ${EX.axes(T,{yt:[0,100,200,300,400],yl:"$ total"})}
        ${EX.axes(B,{xt:[0,1,2,3,4,5,6,7,8],yt:[-50,0,50,100,150],xl:"Output Q",yl:"$ per unit",fy})}
        <line class="mg-zero" x1="${B.x}" y1="${B.sy(0)}" x2="${B.x+B.w}" y2="${B.sy(0)}"/>
        <line class="mg-bar"/>
        <path class="xx-atc" d="${EX.path(T,q=>170*q-20*q*q,0,8.5)}"/>
        <path class="xx-mcl" d="${EX.path(T,q=>100+38*q,0,8.5,2)}"/>
        <path class="mg-hill" d="${EX.path(T,pi,r0,r1)}"/>
        <circle class="mg-peak" cx="${T.sx(4.25)}" cy="${T.sy(361.25)}" r="2.5"/>
        <text class="xx-tick" x="${T.sx(4.25)}" y="${T.sy(361.25)-8}" text-anchor="middle">TR peak</text>
        <text class="xx-lab mg-c-tr" x="${T.sx(7.6)+5}" y="${T.sy(140)}">TR</text>
        <text class="xx-lab xx-c-mc" x="${T.sx(8.5)}" y="${T.sy(423)+14}" text-anchor="end">TC</text>
        <text class="xx-lab mg-c-pi" x="${T.sx(5.8)+4}" y="${T.sy(0)-5}">profit</text>
        <path class="xx-d" d="${EX.path(B,q=>170-20*q,0,8.5,2)}"/>
        <path class="xx-mrl" d="${EX.path(B,q=>170-40*q,0,5.75,2)}"/>
        <line class="xx-mcl" x1="${B.sx(0)}" y1="${B.sy(38)}" x2="${B.sx(8.5)}" y2="${B.sy(38)}"/>
        <text class="xx-lab xx-c-d" x="${B.sx(8.5)}" y="${B.sy(18)}" text-anchor="end">D</text>
        <text class="xx-lab xx-c-d" x="${B.sx(5.2)+6}" y="${B.sy(-44)}">MR</text>
        <text class="xx-lab xx-c-mc" x="${B.sx(8.5)}" y="${B.sy(38)-5}" text-anchor="end">MC = 38</text>
        <line class="xx-guide gx"/><line class="xx-guide gy"/>
        <text class="xx-tick xx-plab"></text>
        <circle class="mg-pdot" r="5"/><circle class="mg-ddot" r="5"/>
        <g class="xx-mh"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
      ${EX.range({id:"mg-q",cls:"mg-q",label:"Output Q",min:0,max:8.5,step:0.05,value:2})}
      ${EX.read([["Marginal revenue","mg-mr"],["Marginal cost","mg-mc"],["Price","mg-p"],["Revenue (TR)","mg-tr"],["Total cost","mg-tc"],["Profit","mg-pi"]])}
      <p class="econx-formula mg-f"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const T=this.T||EX.plot({x:44,y:12,w:244,h:110,xr:[0,8.5],yr:[0,450]}), B=this.B||EX.plot({x:44,y:150,w:244,h:110,xr:[0,8.5],yr:[-60,180]}), $=s=>el.querySelector(s);
    const r2=v=>Math.round(v*100)/100, dp=v=>{ v=r2(v); return Number.isInteger(v)?0:Number.isInteger(v*10)?1:2; };
    const m=v=>EX.money(r2(v),"$",dp(v)), nn=v=>(r2(v)<0?"−":"")+EX.n(Math.abs(r2(v)),dp(v));
    let k=40; /* k = 20Q */
    const r=$(".mg-q"), h=$(".xx-mh");
    let ptr=false;
    const snapK=(v,mag)=>{ let c=Math.round(Math.max(0,Math.min(8.5,v))*20); if(!mag) return c; if(c>=64&&c<=68) c=66; else if(c>=83&&c<=87) c=85; return c; };
    const g=EX.goal(el,{key:"margin-max",text:"Find the output with the highest profit — then check: is revenue at its peak there?",done:()=>k===66,
      why:"Profit peaks at Q = 3.3, where MR = MC = $38 and profit is $117.8. Revenue peaks later, at 4.25. A revenue-maximiser (the franchisor) would overproduce.",answer:()=>set(66)});
    function draw(){
      const q=k/20, mr=170-2*k, p=170-k, tr=q*p, tc=100+38*q, pi=tr-tc;
      EX.at($(".mg-bar"),{x1:T.sx(q),x2:T.sx(q),y1:T.cx(tr),y2:T.cx(tc),class:"mg-bar "+(pi>=0?"pos":"neg")});
      EX.at($(".gx"),{x1:B.sx(q),y1:T.sy(Math.max(tr,tc)),x2:B.sx(q),y2:B.sy(-60)});
      EX.at($(".gy"),{x1:B.sx(0),y1:B.sy(p),x2:B.sx(q),y2:B.sy(p)});
      const pl=$(".xx-plab"); EX.at(pl,{x:B.sx(q)+9,y:B.cx(p)-6,opacity:q>5.5?0:1}); pl.textContent="P = "+nn(p);
      EX.at($(".mg-pdot"),{cx:T.sx(q),cy:T.cx(pi),"fill-opacity":pi>=0?1:0});
      EX.at($(".mg-ddot"),{cx:B.sx(q),cy:B.cx(p)});
      h.setAttribute("transform",`translate(${B.sx(q)},${B.cx(mr)})`);
      r.value=q; EX.txt(el,".mg-q-v",nn(q));
      EX.txt(el,".mg-mr",m(mr)); EX.txt(el,".mg-mc","$38"); EX.txt(el,".mg-p",m(p)); EX.txt(el,".mg-tr",m(tr)); EX.txt(el,".mg-tc",m(tc)); EX.txt(el,".mg-pi",m(pi));
      $(".mg-pi").className="mg-pi"+(pi<0?" down":"");
      $(".mg-f").innerHTML=`Profit = TR − TC = ${nn(tr)} − ${nn(tc)} = <b>${nn(pi)}</b><br>MR − MC = ${nn(mr)} − 38 = <b>${nn(mr-38)}</b>`;
      if(k===66) EX.hint(el,"ok",`MR = MC = $38. Profit is at its peak, $117.8. Read the price off demand: $104.`);
      else if(k===85) EX.hint(el,"",`MR = 0, so revenue is at its peak ($361.25). But each unit still costs $38, so profit ($99.75) is already below its peak.`);
      else if(mr>38) EX.hint(el,"",`One more unit adds about ${m(mr)} to revenue and $38 to cost. That is a gain, so profit is still rising: make more.`);
      else if(mr>0) EX.hint(el,"",`One more unit adds only about ${m(mr)} to revenue but $38 to cost. Revenue still rises, yet profit falls: make less.`);
      else EX.hint(el,"bad",`MR is ${m(mr)}: one more unit lowers revenue and adds $38 of cost. Both push profit down.`);
    }
    function set(c){ k=c; draw(); }
    EX.drag(el,h,B,{axis:"x",min:0,max:8.5,step:0.05,label:"Output",get:()=>k/20,set:v=>{ h.classList.add("moved"); set(snapK(v,ptr)); },
      text:()=>`Output ${nn(k/20)}, marginal revenue $${170-2*k}, profit ${m(132*k/20-20*(k/20)*(k/20)-100)}`,end:()=>g.settle()});
    r.addEventListener("input",()=>{ h.classList.add("moved"); set(snapK(+r.value)); });
    const svg=el.querySelector("svg"); svg.addEventListener("pointerdown",()=>{ ptr=true; },true); ["pointerup","pointercancel"].forEach(t=>svg.addEventListener(t,()=>{ ptr=false; }));
    r.addEventListener("change",()=>g.settle());
    draw();
  }
};
