/* @topic pt_bargain @order 1 */
/* ---- pt_bargain: optimists go to court ----
   Worked example and figure bargain_zone (US$ thousands). Claim 1,000. Legal costs: Government 400, contractor 300 (×2: 800, 600).
   p = Government's belief it wins; q = contractor's belief that the Government wins (whole percents, step 5).
   Government's floor = 1,000p − cost_G. Contractor's ceiling = 1,000q + cost_C. Zone = ceiling − floor = 700 + 1,000(q − p) (×2: 1,400 + …).
   Settle if zone ≥ 0. Trial needs p − q > 0.70 with normal bills; with bills ×2 it can never happen (zone ≥ 400). */
ECONX.bargain={
  prompt:"Set how confident each side is. If the contractor will pay more than the Government would accept, they settle. If not, it's court.",
  html(){ const L=this.L=EX.plot({x:22,y:20,w:262,h:112,xr:[-800,1600],yr:[0,1]});
    const row=(c,y,lab)=>`<text class="bg-row" x="4" y="${y-19}">${lab}</text>
        <line class="bg-rail" x1="${L.sx(-800)}" y1="${y}" x2="${L.sx(1600)}" y2="${y}"/>
        <line class="xx-guide bg-g${c}"/>
        <line class="bg-arr bg-a${c}" y1="${y}" y2="${y}" marker-end="url(#bg-tip-${c})"/>
        <text class="bg-cost bg-c${c}" y="${y-6}" text-anchor="middle"></text>
        <circle class="bg-ev bg-e${c}" cy="${y}" r="4.5"/>
        <text class="bg-evl bg-el${c}" y="${y+15}" text-anchor="middle"></text>
        <circle class="bg-pin bg-p${c}" cy="${y}" r="6"/>
        <text class="bg-pv bg-v${c}" y="${y+15}" text-anchor="middle"></text>`;
    return `<div class="econx-wrap">
      ${EX.seg("bgx",[["1","Normal legal bills"],["2","Legal bills ×2"]],"1")}
      ${EX.svg(300,168,"Number line: the Government's lowest acceptable settlement, the contractor's highest offer, and the settlement zone between them",`
        <defs><marker id="bg-tip-f" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="3.5" markerHeight="3.5" orient="auto"><path d="M0,0L8,4L0,8Z" class="bg-tipf"/></marker>
        <marker id="bg-tip-c" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="3.5" markerHeight="3.5" orient="auto"><path d="M0,0L8,4L0,8Z" class="bg-tipc"/></marker></defs>
        ${row("f",34,"Government: lowest deal it accepts")}
        ${row("c",80,"Contractor: highest deal it pays")}
        <rect class="bg-zone" y="104" height="20" rx="4"/>
        <text class="bg-zl" y="118" text-anchor="middle"></text>
        <line class="xx-axis" x1="${L.x}" y1="${L.y+L.h}" x2="${L.x+L.w}" y2="${L.y+L.h}"/>
        ${[-800,-400,0,400,800,1200,1600].map(v=>`<line class="xx-axis" x1="${L.sx(v)}" y1="${L.y+L.h}" x2="${L.sx(v)}" y2="${L.y+L.h+3}"/><text class="xx-tick" x="${L.sx(v)}" y="${L.y+L.h+13}" text-anchor="middle">${(v<0?"−":"")+EX.n(Math.abs(v))}</text>`).join("")}
        <text class="xx-alab" x="${L.x+L.w}" y="${L.y+L.h+25}" text-anchor="end">US$ thousands</text>`)}
      ${EX.range({id:"bg-p",cls:"bg-p",label:"Government's belief it wins",min:0,max:100,step:5,value:60})}
      ${EX.range({id:"bg-q",cls:"bg-q",label:"Contractor's belief the Government wins",min:0,max:100,step:5,value:60})}
      ${EX.read([["Government's floor","bg-fl"],["Contractor's ceiling","bg-ce"],["Settlement zone","bg-z"],["Result","bg-r"]])}
      <p class="econx-formula bg-fm"></p>
      <div class="econx-hint"></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const L=this.L||EX.plot({x:22,y:20,w:262,h:112,xr:[-800,1600],yr:[0,1]}), $=s=>el.querySelector(s);
    let p=60, q=60, x2=1, won=false;
    const rp=$(".bg-p"), rq=$(".bg-q");
    const cG=()=>400*x2, cC=()=>300*x2, fl=()=>10*p-cG(), ce=()=>10*q+cC(), zone=()=>ce()-fl();
    const k=v=>EX.money(v,"US$")+(v?"k":"");
    const num=v=>(v<0?"−":"")+EX.n(Math.abs(v));
    const g=EX.goal(el,{key:"bargain-trial",text:"Make both sides optimistic enough that the case goes to trial.",
      done:()=>{ const ok=x2===1&&zone()<0; if(ok) won=true; return ok; },
      get why(){ return `The Government won't take less than ${k(fl())}. The contractor won't pay more than ${k(ce())}. No deal fits, so both pay the 700 in legal bills. Now double the legal bills. Does it still go to trial?`; },
      answer:()=>{ x2=1; el.querySelectorAll("[data-bgx]").forEach(b=>{ b.classList.toggle("on",b.dataset.bgx==="1"); b.setAttribute("aria-pressed",b.dataset.bgx==="1"); }); p=95; q=20; draw(); }});
    function mark(c,y,ev,end){ const xe=L.sx(ev), xn=L.sx(end);
      EX.at($(".bg-a"+c),{x1:xe,x2:xn+(end>ev?-6:6)});
      EX.at($(".bg-e"+c),{cx:xe}); EX.at($(".bg-p"+c),{cx:xn});
      EX.at($(".bg-c"+c),{x:(xe+xn)/2}); EX.txt(el,".bg-c"+c,(end>ev?"+":"−")+EX.n(Math.abs(end-ev)));
      EX.at($(".bg-g"+c),{x1:xn,y1:y,x2:xn,y2:L.y+L.h});
      /* value labels sit under the line; keep the two apart when they are close */
      const gap=Math.abs(xn-xe), off=gap<34?(34-gap)/2:0, sgn=end>ev?1:-1;
      EX.at($(".bg-v"+c),{x:xn+sgn*off}); EX.txt(el,".bg-v"+c,num(end));
      EX.at($(".bg-el"+c),{x:xe-sgn*off}); EX.txt(el,".bg-el"+c,"court "+num(ev)); }
    function draw(){
      const f=fl(), c=ce(), z=zone(), ok=z>=0;
      mark("f",34,10*p,f); mark("c",80,10*q,c);
      const a=Math.min(f,c), b=Math.max(f,c), xa=L.sx(a), xb=L.sx(b);
      EX.at($(".bg-zone"),{x:xa,width:Math.max(2,xb-xa),class:"bg-zone "+(ok?"ok":"no")});
      const zl=$(".bg-zl"); zl.textContent=ok?"Deal zone "+num(z):"No deal: trial";
      if(xb-xa>84) EX.at(zl,{x:(xa+xb)/2,"text-anchor":"middle"});
      else if(xb+90<L.x+L.w) EX.at(zl,{x:xb+6,"text-anchor":"start"});
      else EX.at(zl,{x:xa-6,"text-anchor":"end"});
      zl.setAttribute("class","bg-zl "+(ok?"":"out"));
      rp.value=p; rq.value=q; EX.txt(el,".bg-p-v",p+"%"); EX.txt(el,".bg-q-v",q+"%");
      EX.txt(el,".bg-fl",k(f)); EX.txt(el,".bg-ce",k(c)); EX.txt(el,".bg-z",k(z)); EX.txt(el,".bg-r",ok?"Settle":"Trial");
      $(".bg-z").className="bg-z "+(ok?"up":"down"); $(".bg-r").className="bg-r "+(ok?"up":"down");
      $(".bg-fm").innerHTML=`Zone = (1,000 × ${(q/100).toFixed(2)} + ${cC()}) − (1,000 × ${(p/100).toFixed(2)} − ${cG()}) = <b>${num(z)}</b>`;
      if(x2===2&&won) EX.hint(el,"ok",`Doubling the bills adds 700 to the zone, so it is now at least 400. Court is so costly that even the most optimistic pair settles. Higher legal costs make a deal more likely.`);
      else if(x2===2&&ok) EX.hint(el,"",`With double bills the zone is at least 400, whatever the beliefs. Court costs too much for anyone to choose it. Switch back to normal bills to find a trial.`);
      else if(!ok) EX.hint(el,"bad",`Each side expects to do better in court than any deal the other will accept. Their optimism gap of ${p-q} points is bigger than the 70 points of legal bills.`);
      else if(z===0) EX.hint(el,"",`Only one deal works: ${num(f)}. A little more optimism on either side and the case goes to court.`);
      else if(p===q) EX.hint(el,"",`Both sides agree on the odds, so the zone is exactly the two legal bills: ${num(cG()+cC())}. Settling saves both bills.`);
      else if(p>q) EX.hint(el,"",`The Government rates its chances ${p-q} points higher than the contractor does. That optimism gap eats ${num(10*(p-q))} of the zone.`);
      else EX.hint(el,"ok",`The contractor fears losing more than the Government expects to win. That adds ${num(10*(q-p))} to the zone, so a deal is easy.`);
    }
    rp.addEventListener("input",()=>{ p=+rp.value; draw(); }); rp.addEventListener("change",()=>g.settle());
    rq.addEventListener("input",()=>{ q=+rq.value; draw(); }); rq.addEventListener("change",()=>g.settle());
    EX.onSeg(el,"bgx",v=>{ x2=+v; draw(); g.settle(); });
    draw();
  }
};
