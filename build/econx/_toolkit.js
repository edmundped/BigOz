/* ================= EXPLORER TOOLKIT (EX) =================
   Shared helpers so every explorer looks and behaves the same.
   An explorer is ECONX[key] = {prompt, html(), init(el)}.
   - EX.plot({x,y,w,h,xr,yr}) maps data to SVG coordinates.
   - EX.axes(P,{xt,yt,xl,yl,fx,fy}) draws axes, ticks and labels.
   - EX.path(P,f,a,b) draws y=f(x) between a and b.
   - EX.drag(el,handle,P,{axis,min,max,step,get,set}) makes a point draggable
     (44px touch area, keyboard arrows, tap anywhere on the chart to jump).
   - EX.range(...) is a 44px slider row; EX.goalBox() + EX.goal(el,...) is the
     challenge with a success state and a "Show me" after 3 tries or 45 s.
   ======================================================== */
const EX={
  svg(w,h,label,inner){ return `<svg viewBox="0 0 ${w} ${h}" class="econx-svg" role="img" aria-label="${label}">${inner}</svg>`; },
  plot(o){ const P={x:o.x||40,y:o.y||14,w:o.w||246,h:o.h||150,xr:o.xr,yr:o.yr};
    P.sx=v=>P.x+(v-P.xr[0])/(P.xr[1]-P.xr[0])*P.w;
    P.sy=v=>P.y+P.h-(v-P.yr[0])/(P.yr[1]-P.yr[0])*P.h;
    P.ix=px=>P.xr[0]+(px-P.x)/P.w*(P.xr[1]-P.xr[0]);
    P.iy=py=>P.yr[0]+(P.y+P.h-py)/P.h*(P.yr[1]-P.yr[0]);
    P.cx=v=>Math.max(P.y,Math.min(P.y+P.h,P.sy(v)));   /* clamp a y into the plot */
    return P; },
  axes(P,o){ o=o||{}; const fx=o.fx||EX.n, fy=o.fy||EX.n, b=P.y+P.h; let s="";
    (o.yt||[]).forEach(v=>{ const y=P.sy(v); s+=`<line class="xx-grid" x1="${P.x}" y1="${y}" x2="${P.x+P.w}" y2="${y}"/><text class="xx-tick" x="${P.x-4}" y="${y+3.5}" text-anchor="end">${fy(v)}</text>`; });
    (o.xt||[]).forEach(v=>{ const x=P.sx(v); s+=`<line class="xx-axis" x1="${x}" y1="${b}" x2="${x}" y2="${b+3}"/><text class="xx-tick" x="${x}" y="${b+13}" text-anchor="middle">${fx(v)}</text>`; });
    s+=`<line class="xx-axis" x1="${P.x}" y1="${b}" x2="${P.x+P.w}" y2="${b}"/><line class="xx-axis" x1="${P.x}" y1="${P.y}" x2="${P.x}" y2="${b}"/>`;
    if(o.xl) s+=`<text class="xx-alab" x="${P.x+P.w}" y="${b+25}" text-anchor="end">${o.xl}</text>`;
    if(o.yl) s+=`<text class="xx-alab" x="${P.x-34}" y="${P.y-4}">${o.yl}</text>`;
    return s; },
  path(P,f,a,b,n){ n=n||48; let d=""; for(let k=0;k<=n;k++){ const x=a+(b-a)*k/n, y=f(x); d+=(k?"L":"M")+P.sx(x).toFixed(1)+","+P.cx(y).toFixed(1); } return d; },
  poly(P,pts){ return "M"+pts.map(p=>P.sx(p[0]).toFixed(1)+","+P.sy(p[1]).toFixed(1)).join("L")+"Z"; },
  $(el,s){ return el.querySelector(s); },
  at(node,a){ if(node) for(const k in a) node.setAttribute(k,a[k]); return node; },
  txt(el,s,t){ const n=el.querySelector(s); if(n) n.textContent=t; },
  n(v,dp){ dp=dp||0; const r=Math.round(v*Math.pow(10,dp))/Math.pow(10,dp); return r.toLocaleString("en-GB",{minimumFractionDigits:dp,maximumFractionDigits:dp}); },
  money(v,cur,dp){ const neg=v<0; return (neg?"−":"")+(cur||"GH₵")+EX.n(Math.abs(v),dp); },
  snap(v,min,max,step){ v=Math.max(min,Math.min(max,v)); return step?Math.round((v-min)/step)*step+min:v; },
  hint(el,cls,html){ const h=el.querySelector(".econx-hint"); if(!h) return; h.className="econx-hint "+(cls||""); h.innerHTML=html; },
  range(o){ return `<div class="econx-ctrl"><label for="${o.id}">${o.label} <b class="${o.cls}-v">—</b></label><input id="${o.id}" type="range" class="${o.cls}" min="${o.min}" max="${o.max}" step="${o.step||1}" value="${o.value}"></div>`; },
  read(items){ return `<div class="econx-read" aria-live="polite">${items.map(i=>`<span>${i[0]}<b class="${i[1]}">—</b></span>`).join("")}</div>`; },
  seg(name,opts,on){ return `<div class="econx-seg${opts.length===4?" four":""}" role="group">${opts.map(o=>`<button type="button" data-${name}="${o[0]}" class="${o[0]===on?"on":""}" aria-pressed="${o[0]===on}">${o[1]}</button>`).join("")}</div>`; },
  onSeg(el,name,fn){ el.querySelectorAll(`[data-${name}]`).forEach(b=>b.addEventListener("click",()=>{ el.querySelectorAll(`[data-${name}]`).forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b);}); fn(b.dataset[name]); })); },
  /* a draggable point. handle = an SVG <g> holding the visible dot; we add a big hit circle. */
  drag(el,handle,P,o){
    const svg=el.querySelector("svg"); const axis=o.axis||"x";
    const hit=document.createElementNS("http://www.w3.org/2000/svg","circle");
    EX.at(hit,{r:22,class:"xx-hit"}); handle.insertBefore(hit,handle.firstChild);
    EX.at(handle,{tabindex:"0",role:"slider","aria-label":o.label||"Drag point","aria-valuemin":o.min,"aria-valuemax":o.max});
    handle.classList.add("xx-handle");
    const toVal=e=>{ const r=svg.getBoundingClientRect(), vb=svg.viewBox.baseVal; const px=(e.clientX-r.left)/r.width*vb.width, py=(e.clientY-r.top)/r.height*vb.height; return axis==="y"?P.iy(py):P.ix(px); };
    let on=false;
    const move=e=>{ if(!on) return; e.preventDefault(); o.set(EX.snap(toVal(e),o.min,o.max,o.step)); upd(); };
    const upd=()=>{ handle.setAttribute("aria-valuenow",o.get()); if(o.text) handle.setAttribute("aria-valuetext",o.text()); };
    svg.addEventListener("pointerdown",e=>{ on=true; try{svg.setPointerCapture(e.pointerId);}catch(_){} move(e); });
    svg.addEventListener("pointermove",move);
    const end=()=>{ if(on){ on=false; if(o.end) o.end(); } };
    svg.addEventListener("pointerup",end); svg.addEventListener("pointercancel",end);
    handle.addEventListener("keydown",e=>{ const k=e.key, st=o.step||((o.max-o.min)/50); let v=o.get();
      if(k==="ArrowRight"||k==="ArrowUp") v+=st; else if(k==="ArrowLeft"||k==="ArrowDown") v-=st; else return;
      e.preventDefault(); o.set(EX.snap(v,o.min,o.max,o.step)); upd(); if(o.end) o.end(); });
    svg.style.touchAction="none"; upd();
    return {upd};
  },
  goalBox(){ return `<div class="econx-goal" aria-live="polite"><span class="g-ic" aria-hidden="true">◎</span><div><b class="g-t"></b><p class="g-why"></p><button type="button" class="g-show" hidden>Show me</button></div></div>`; },
  /* o: {key, text, done:()=>bool, why, answer:()=>void}. Call .settle() when a drag or slide ends, or after a tap on a discrete control. */
  goal(el,o){
    const box=el.querySelector(".econx-goal"); if(!box) return {check(){},settle(){}};
    const solved=()=>!!(((String(o.key).startsWith("crs-")&&typeof CRS!=="undefined"?CRS:PREPSTATE).xsolved||{})[o.key]);
    let tries=0, won=false; const t0=Date.now();
    box.classList.remove("done","was"); box.querySelector(".g-why").innerHTML="";
    EX.txt(box,".g-t","Challenge: "+o.text);
    const old=box.querySelector(".g-show"), show=old.cloneNode(true); show.hidden=true; old.replaceWith(show);
    show.addEventListener("click",()=>{ o.answer(); g.check(true); });
    const g={
      check(viaShow){ const ok=!!o.done();
        if(ok&&!won){ won=true; box.classList.add("done"); EX.txt(box,".g-t",(viaShow?"Here it is: ":"Found it! ")+o.text.replace(/[.?!]$/,"")); box.querySelector(".g-why").innerHTML=o.why; show.hidden=true;
          if(!viaShow&&!solved()){ const course=String(o.key).startsWith("crs-")&&typeof CRS!=="undefined"; const S=course?CRS:PREPSTATE; S.xsolved=S.xsolved||{}; S.xsolved[o.key]=Date.now(); if(course) crsSave(); else prepSave(); if(typeof momentumAward==="function") momentumAward(course?"rimf":"econ","x:"+o.key,15,"Solved a challenge"); } }
        return ok; },
      /* call when the learner lets go of a control: success is judged here, not mid-drag */
      settle(){ if(won) return; if(g.check()) return; tries++; if(tries>=3||Date.now()-t0>45000) show.hidden=false; }
    };
    setTimeout(()=>{ if(!won&&show.isConnected) show.hidden=false; },45000);
    if(solved()) box.classList.add("was");
    return g;
  }
};
