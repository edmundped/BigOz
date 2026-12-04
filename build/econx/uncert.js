/* @topic pt_uncert @order 1 */
/* ---- pt_uncert: when is a test worth buying? ----
   Worked example and figure ev_tree (US$ thousands). Drill: oil +600, dry −200; walk away 0.
   Seismic test: P(good | oil) = 0.75, P(good | dry) = 1/3. Prior π = chance of oil (slider, step 5%).
   P(G) = 0.75π + (1 − π)/3 · P(oil | G) = 0.75π / P(G) · P(oil | B) = 0.25π / (1 − P(G)).
   EV without = max(0, 800π − 200) · EV with = P(G)·max(0, 800·P(oil|G) − 200) + P(B)·max(0, 800·P(oil|B) − 200).
   EVI = EV with − EV without; EVI > 0 only for 12.9% < π < 47.1% (peak 62.5 at π = 25%). */
ECONX.uncert={
  prompt:"Slide the chance of oil. The tree rolls back live: watch when a bad test result would stop you drilling.",
  calc(pi){ const g=.75*pi+(1-pi)/3, b=1-g, og=g>0?.75*pi/g:0, ob=b>0?.25*pi/b:0;
    const dN=800*pi-200, dG=800*og-200, dB=800*ob-200, cl=v=>Math.abs(v)<1e-9?0:v;
    const evN=Math.max(0,dN), evW=g*Math.max(0,dG)+b*Math.max(0,dB);
    return {g,b,og,ob,dN:cl(dN),dG:cl(dG),dB:cl(dB),evN,evW,evi:Math.max(0,cl(evW-evN))}; },
  html(){ const S=this.S=EX.plot({x:44,y:184,w:240,h:56,xr:[0,100],yr:[0,75]});
    /* tree geometry: R root square, N no-test square, T test circle, G/B decision squares after the result */
    const end=200, br=(cls,x1,y1,x2,y2)=>`<g class="uc-br ${cls}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><path class="uc-cut" d="M${(x1+x2)/2-4},${(y1+y2)/2+5}l5,-10M${(x1+x2)/2+1},${(y1+y2)/2+5}l5,-10"/></g>`;
    return `<div class="econx-wrap">
      ${EX.svg(300,270,"Decision tree for drilling with and without a seismic test, and a chart of the test's value against the chance of oil",`
        <text class="xx-tick" x="296" y="164" text-anchor="end">US$ thousands</text>
        <line class="uc-stem" x1="20" y1="70" x2="72" y2="30"/><line class="uc-stem" x1="20" y1="70" x2="72" y2="112"/>
        <text class="uc-bl" x="64" y="24" text-anchor="end">No test</text><text class="uc-bl" x="58" y="124" text-anchor="end">Test</text>
        ${br("uc-nd",84,30,end,16)}${br("uc-nw",84,30,end,44)}
        <line class="uc-stem" x1="84" y1="112" x2="144" y2="86"/><line class="uc-stem" x1="84" y1="112" x2="144" y2="138"/>
        <text class="uc-bl uc-pg" x="104" y="88" text-anchor="middle"></text><text class="uc-bl uc-pb" x="104" y="141" text-anchor="middle"></text>
        ${br("uc-gd",156,86,end,76)}${br("uc-gw",156,86,end,96)}
        ${br("uc-bd",156,138,end,128)}${br("uc-bw",156,138,end,148)}
        <rect class="uc-sq" x="8" y="64" width="12" height="12"/><rect class="uc-sq" x="72" y="24" width="12" height="12"/>
        <circle class="uc-ch" cx="78" cy="112" r="6.5"/>
        <rect class="uc-sq" x="144" y="80" width="12" height="12"/><rect class="uc-sq" x="144" y="132" width="12" height="12"/>
        <text class="uc-nv uc-vN" x="78" y="19" text-anchor="middle"></text><text class="uc-nv uc-vT" x="78" y="130" text-anchor="middle"></text>
        <text class="uc-nv uc-vR" x="14" y="59" text-anchor="middle"></text>
        <text class="uc-post uc-oG" x="150" y="105" text-anchor="middle"></text><text class="uc-post uc-oB" x="150" y="157" text-anchor="middle"></text>
        <text class="uc-end uc-tnd" x="${end+4}" y="19"></text><text class="uc-end uc-tnw" x="${end+4}" y="47">Walk away 0</text>
        <text class="uc-end uc-tgd" x="${end+4}" y="79"></text><text class="uc-end uc-tgw" x="${end+4}" y="99">Walk away 0</text>
        <text class="uc-end uc-tbd" x="${end+4}" y="131"></text><text class="uc-end uc-tbw" x="${end+4}" y="151">Walk away 0</text>
        ${EX.axes(S,{xt:[0,25,50,75,100],yt:[0,25,50],fx:v=>v+"%",xl:"Chance of oil",yl:"Test worth"})}
        <path class="uc-area" d="${EX.path(S,v=>this.calc(v/100).evi,0,100,200)}L${S.sx(100)},${S.sy(0)}L${S.sx(0)},${S.sy(0)}Z"/>
        <path class="uc-curve" d="${EX.path(S,v=>this.calc(v/100).evi,0,100,200)}"/>
        <line class="xx-guide uc-gx"/>
        <g class="xx-mh uc-h"><circle class="xx-ring" r="7"/><circle class="xx-pt" r="7"/></g>`)}
      ${EX.range({id:"uc-pi",cls:"uc-pi",label:"Chance of oil",min:0,max:100,step:5,value:40})}
      ${EX.read([["EV without test","uc-n"],["EV with test","uc-w"],["Value of the test","uc-v"]])}
      <p class="econx-formula uc-f"></p>
      <div class="econx-hint"></div>
      <div class="uc-play"><button type="button" class="uc-go">Drill once and see</button><p class="uc-out" aria-live="polite">Luck or judgement? Drill a few wells at this chance of oil.</p></div>
      ${EX.goalBox()}
    </div>`; },
  init(el){
    const S=this.S||EX.plot({x:44,y:184,w:240,h:56,xr:[0,100],yr:[0,75]}), $=s=>el.querySelector(s), C=this.calc;
    let pc=40, wells=[];
    const r=$(".uc-pi"), h=$(".uc-h");
    const k=v=>{ const t=Math.round(v*10)/10; return EX.money(t,"US$",Number.isInteger(t)?0:1)+(t?"k":""); };
    const kn=v=>{ const t=Math.round(v); return (t<0?"−":"")+EX.n(Math.abs(t)); };
    const kd=v=>{ const t=Math.round(v*10)/10; return (t<0?"−":"")+EX.n(Math.abs(t),Number.isInteger(t)?0:1); };
    const pct=v=>Math.round(v*100)+"%";
    const g=EX.goal(el,{key:"uncert-zero",text:"Find a chance of oil where this accurate test is worth nothing.",
      done:()=>C(pc/100).evi===0,
      get why(){ const c=C(pc/100); return pc>=50?`The test can't change your decision there. Even after a bad result the chance of oil is ${pct(c.ob)}, so you still drill. A test you would ignore is worth nothing.`
        :`The test can't change your decision there. Even after a good result the chance of oil is only ${pct(c.og)}, so you still walk away. A test you would ignore is worth nothing.`; },
      answer:()=>set(60)});
    /* mark a branch pair: the chosen one bold, the rejected one faded and cut (//). A tie leaves both open. */
    const pick=(d,w,v)=>{ $(d).classList.toggle("on",v>0); $(d).classList.toggle("rej",v<0); $(w).classList.toggle("on",v<0); $(w).classList.toggle("rej",v>0); };
    function draw(){
      const pi=pc/100, c=C(pi);
      pick(".uc-nd",".uc-nw",c.dN); pick(".uc-gd",".uc-gw",c.dG); pick(".uc-bd",".uc-bw",c.dB);
      EX.txt(el,".uc-tnd","Drill "+kn(c.dN)); EX.txt(el,".uc-tgd","Drill "+kn(c.dG)); EX.txt(el,".uc-tbd","Drill "+kn(c.dB));
      EX.txt(el,".uc-pg","Good "+pct(c.g)); EX.txt(el,".uc-pb","Bad "+pct(c.b));
      EX.txt(el,".uc-oG","oil "+pct(c.og)); EX.txt(el,".uc-oB","oil "+pct(c.ob));
      EX.txt(el,".uc-vN",kd(c.evN)); EX.txt(el,".uc-vT",kd(c.evW)); EX.txt(el,".uc-vR",kd(c.evW));
      const y=S.sy(c.evi); EX.at($(".uc-gx"),{x1:S.sx(pc),y1:S.y,x2:S.sx(pc),y2:S.y+S.h});
      h.setAttribute("transform",`translate(${S.sx(pc)},${y})`);
      r.value=pc; EX.txt(el,".uc-pi-v",pc+"%");
      EX.txt(el,".uc-n",k(c.evN)); EX.txt(el,".uc-w",k(c.evW)); EX.txt(el,".uc-v",k(c.evi));
      $(".uc-v").classList.toggle("up",c.evi>0);
      $(".uc-f").innerHTML=`EVI = ${kd(c.evW)} − ${kd(c.evN)} = <b>${k(c.evi)}</b>`;
      if(c.evi>0&&c.dN>0) EX.hint(el,"ok",`Without the test you would drill. A bad result cuts the chance of oil to ${pct(c.ob)}, so you would walk away. The test saves you from some dry holes.`);
      else if(c.evi>0) EX.hint(el,"ok",`Without the test you would walk away. A good result lifts the chance of oil to ${pct(c.og)}, so you would drill. The test finds oil you would have missed.`);
      else if(pc>=50) EX.hint(el,"",`Even a bad result leaves a ${pct(c.ob)} chance of oil, and drilling still pays. You drill whatever the test says, so it adds nothing.`);
      else EX.hint(el,"",`Even a good result gives only a ${pct(c.og)} chance of oil. Drilling still loses on average. You walk away whatever the test says, so it adds nothing.`);
      tally();
    }
    function tally(last){ const o=$(".uc-out"); if(!wells.length){ o.innerHTML="Luck or judgement? Drill a few wells at this chance of oil (no test)."; return; }
      const c=C(pc/100), n=wells.length, oil=wells.filter(Boolean).length, avg=(oil*600-(n-oil)*200)/n, dN=c.dN;
      let s="";
      if(last!==undefined) s=last?`<b>Oil: +US$600k.</b> `:`<b>Dry hole: −US$200k.</b> `;
      if(last===false&&dN>0) s+=`Still the right call: drilling was worth ${k(dN)} on average when you chose. `;
      else if(last===true&&dN<0) s+=`Lucky. Drilling was a bad bet: worth ${k(dN)} on average. `;
      s+=`${n} well${n>1?"s":""}: ${oil} oil, ${n-oil} dry. Average ${avg<0?"−":"+"}US$${EX.n(Math.abs(avg))}k, expected ${dN<0?"−":"+"}US$${EX.n(Math.abs(dN))}k.`;
      o.innerHTML=s; }
    function set(v){ if(v!==pc) wells=[]; pc=v; draw(); }
    EX.drag(el,h,S,{axis:"x",min:0,max:100,step:5,label:"Chance of oil",get:()=>pc,set:v=>{ h.classList.add("moved"); set(v); },text:()=>`Chance of oil ${pc}%`,end:()=>g.settle()});
    r.addEventListener("input",()=>{ h.classList.add("moved"); set(+r.value); });
    r.addEventListener("change",()=>g.settle());
    $(".uc-go").addEventListener("click",()=>{ const hit=Math.random()<pc/100; wells.push(hit); tally(hit); });
    draw();
  }
};
