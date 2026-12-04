/* @topic pt_relcost @order 1 */
/* ---- pt_relcost: does the sunk cost change the answer? ----
   Matches figure relevant_cost (GH₵ thousand, illustrative).
   Option A = S (sunk) + 25 (common fixed) + 40 cash + 20 opportunity (rent given up) = S + 85.
   Option B = S + 25 + 55 cash = S + 80.  B is cheaper by 5 whatever S is.
   Leave out the opportunity cost and A looks cheaper (S + 65 vs S + 80): the wrong choice. */
ECONX.relcost={
  prompt:"Both options carry the money already spent. Drag the sunk cost up and down. Does the better option ever change?",
  geo(){ return EX.plot({x:44,y:24,w:244,h:170,xr:[0,10],yr:[0,300]}); },
  html(){ const P=this.P=this.geo();
    const segs=o=>["sunk","fixed","cash","opp"].map(k=>`<rect class="relcost-s relcost-${k}" data-b="${o}" data-k="${k}"/><text class="relcost-st" data-b="${o}" data-k="${k}" text-anchor="middle"></text>`).join("");
    return `<div class="econx-wrap">
      ${EX.seg("ropp",[["on","Count the rent you give up"],["off","Count cash costs only"]],"on")}
      ${EX.svg(300,226,"Two stacked cost bars that share the same sunk and fixed costs",`
        <text class="xx-alab" x="6" y="11">GH₵ thousand</text>
        ${EX.axes(P,{yt:[0,100,200,300]})}
        ${segs("A")}${segs("B")}
        <text class="xx-lab relcost-tot" data-b="A" text-anchor="middle"></text><text class="xx-lab relcost-tot" data-b="B" text-anchor="middle"></text>
        <text class="xx-alab" x="${P.sx(1.6)}" y="${P.y+P.h+14}" text-anchor="middle">Option A</text>
        <text class="xx-alab" x="${P.sx(4.7)}" y="${P.y+P.h+14}" text-anchor="middle">Option B</text>
        <line class="xx-guide relcost-ga"/><line class="xx-guide relcost-gb"/><path class="relcost-br"/>
        <text class="xx-lab relcost-g1"></text><text class="xx-lab relcost-g2"></text>
        <line class="relcost-sl"/>
        <g class="relcost-h"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
      ${EX.range({id:"relcost-s",cls:"relcost-sv",label:"Already spent (sunk)",min:0,max:200,step:10,value:30})}
      ${EX.read([["Option A","relcost-a"],["Option B","relcost-b"],["A − B","relcost-d"],["Choose","relcost-c"]])}
      <p class="econx-formula relcost-f"></p>
      <div class="econx-hint"></div>
      <div class="econx-seg"><button type="button" class="relcost-cant">It can't be done</button></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const P=this.P||this.geo(), $=s=>el.querySelector(s);
    let S=30, opp=true, moved=false, answered=false, nudge=false;
    const r=$(".relcost-sv"), h=$(".relcost-h"), k=v=>EX.money(v)+"k";
    const X={A:[.5,2.7],B:[3.6,5.8]};
    const g=EX.goal(el,{key:"relcost-sunk",text:"Find a sunk cost big enough to make A the better choice. Or tap “It can't be done”.",
      done:()=>moved&&answered,
      why:"Both bars carry the sunk cost, so it cancels out. However big it is, B stays cheaper by GH₵5k. Only costs that differ between options matter.",
      answer:()=>{ moved=true; answered=true; set(200); }});
    function draw(){
      const parts={A:{sunk:S,fixed:25,cash:40,opp:20},B:{sunk:S,fixed:25,cash:55,opp:0}};
      const tot={A:S+25+40+(opp?20:0),B:S+80}, d=tot.A-tot.B;
      for(const b of ["A","B"]){ let y0=0; const [x0,x1]=X[b];
        for(const key of ["sunk","fixed","cash","opp"]){ const v=parts[b][key], rc=el.querySelector(`rect[data-b="${b}"][data-k="${key}"]`), t=el.querySelector(`text.relcost-st[data-b="${b}"][data-k="${key}"]`);
          const ghost=key==="opp"&&!opp;
          EX.at(rc,{x:P.sx(x0),width:P.sx(x1)-P.sx(x0),y:P.sy(y0+v),height:Math.max(0,P.sy(y0)-P.sy(y0+v)),class:`relcost-s relcost-${key}${ghost?" relcost-ghost":""}`});
          const hp=P.sy(y0)-P.sy(y0+v);
          EX.at(t,{x:P.sx((x0+x1)/2),y:P.sy(y0+v/2)+3.5}); t.textContent=hp>=10?(ghost?"left out":({sunk:"sunk ",fixed:"fixed ",cash:"cash ",opp:"rent "}[key]+v)):"";
          if(!ghost) y0+=v; }
        EX.at(el.querySelector(`.relcost-tot[data-b="${b}"]`),{x:P.sx((x0+x1)/2),y:P.sy(parts[b].sunk+25+parts[b].cash+(b==="A"&&opp?20:0)+(b==="A"&&!opp?20:0))-5}).textContent=EX.n(tot[b]);
      }
      /* gap bracket on the right */
      const ya=P.sy(tot.A), yb=P.sy(tot.B), xr=P.sx(6.7);
      EX.at($(".relcost-ga"),{x1:P.sx(2.7),x2:xr,y1:ya,y2:ya}); EX.at($(".relcost-gb"),{x1:P.sx(5.8),x2:xr,y1:yb,y2:yb});
      EX.at($(".relcost-br"),{d:`M${xr},${ya}h4V${yb}h-4`,class:"relcost-br "+(opp?"ok":"bad")});
      const ym=(ya+yb)/2;
      EX.at($(".relcost-g1"),{x:xr+8,y:ym-3,class:"xx-lab relcost-g1 "+(opp?"ok":"bad")}).textContent=`Gap ${EX.n(Math.abs(d))}`;
      EX.at($(".relcost-g2"),{x:xr+8,y:ym+10,class:"xx-lab relcost-g2 "+(opp?"ok":"bad")}).textContent=opp?"choose B":"picks A ✗";
      /* the sunk level runs across both bars */
      EX.at($(".relcost-sl"),{x1:P.sx(.5),x2:P.sx(5.8),y1:P.sy(S),y2:P.sy(S)});
      h.setAttribute("transform",`translate(${P.sx(3.15)},${P.sy(S)})`);
      r.value=S; EX.txt(el,".relcost-sv-v",k(S));
      EX.txt(el,".relcost-a",k(tot.A)); EX.txt(el,".relcost-b",k(tot.B)); EX.txt(el,".relcost-d",EX.money(d)+"k");
      const c=$(".relcost-c"); c.textContent=opp?"B":"A (wrong)"; c.className="relcost-c "+(opp?"up":"down");
      $(".relcost-f").innerHTML=opp
        ? `A − B = (${S} + 25 + 40 + 20) − (${S} + 25 + 55) = <b>5</b><br>The sunk ${S} and the fixed 25 are in both, so they cancel.`
        : `A − B = (${S} + 25 + 40) − (${S} + 25 + 55) = <b>−15</b><br>The rent you give up is missing from A.`;
      if(nudge) EX.hint(el,"",`Try a few sunk costs on the slider first, then decide.`);
      else if(!opp) EX.hint(el,"bad",`Without the GH₵20k of rent you give up, A looks 15 cheaper. But using your own space has a cost, even with no cash out.`);
      else if(answered) EX.hint(el,"ok",`Right. A cost that is the same under every option cannot change the choice, however big it is.`);
      else EX.hint(el,"",`Sunk cost GH₵${S}k: A totals ${EX.n(tot.A)}, B totals ${EX.n(tot.B)}. Both bars carry the same sunk cost, so B still wins by 5.`);
    }
    function set(v){ S=v; nudge=false; draw(); }
    EX.drag(el,h,P,{axis:"y",min:0,max:200,step:10,label:"Sunk cost",get:()=>S,set:v=>{ h.classList.add("moved"); moved=true; set(v); },text:()=>`Sunk cost GH₵${S} thousand`,end:()=>g.settle()});
    r.addEventListener("input",()=>{ h.classList.add("moved"); moved=true; set(+r.value); });
    r.addEventListener("change",()=>g.settle());
    $(".relcost-cant").addEventListener("click",()=>{ if(moved) answered=true; else nudge=true; draw(); g.settle(); });
    EX.onSeg(el,"ropp",v=>{ opp=v==="on"; nudge=false; draw(); });
    draw();
  }
};
