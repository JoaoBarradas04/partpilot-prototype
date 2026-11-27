/* ---------------- tabs ---------------- */
const tabs=[...document.querySelectorAll('.tab')];
tabs.forEach(t=>t.onclick=()=>{
  tabs.forEach(x=>x.setAttribute('aria-selected',x===t));
  document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v.id===t.dataset.view));
  window.scrollTo({top:0,behavior:'smooth'});
});

/* ---------------- tooltip ---------------- */
const tip=document.getElementById('ttip');
function showTip(e,html){tip.innerHTML=html;tip.classList.add('on');moveTip(e);}
function moveTip(e){const r=tip.getBoundingClientRect();let x=e.clientX+14,y=e.clientY-r.height-10;
  if(x+r.width>innerWidth-8)x=e.clientX-r.width-14; if(y<8)y=e.clientY+16;
  tip.style.left=x+'px';tip.style.top=y+'px';}
function hideTip(){tip.classList.remove('on');}
function bindTip(el,html){el.addEventListener('mouseenter',e=>showTip(e,html));el.addEventListener('mousemove',moveTip);el.addEventListener('mouseleave',hideTip);}

/* ---------------- 1. journey ---------------- */
const FUNNEL=[
 {k:'Attention',d:'She notices us',c:'#84b9f3'},
 {k:'Assessment',d:'She works out if it fits',c:'#519ced'},
 {k:'Preference',d:'She decides she wants it',c:'#257de0'},
 {k:'Action',d:'She buys',c:'#1b64be'},
 {k:'Loyalty',d:'It works, she stays',c:'#0f4a96'},
 {k:'Ambassador',d:'She brings the next one',c:'#0e3d7e'}
];
document.getElementById('ribbon').innerHTML=FUNNEL.map(f=>
 `<div class="st"><i style="background:${f.c}"></i><b>${f.k}</b><span>${f.d}</span></div>`).join('');

const S=(inner)=>`<svg viewBox="0 0 170 84" fill="none" stroke="#39414f" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const SK=[
 S(`<rect x="62" y="8" width="46" height="68" rx="7"/><line x1="78" y1="14" x2="92" y2="14"/><circle cx="85" cy="40" r="11"/><line x1="93" y1="48" x2="101" y2="56"/><text x="20" y="30" font-size="15" stroke="none" fill="#f47230" font-family="Space Grotesk">?</text><text x="134" y="56" font-size="15" stroke="none" fill="#f47230" font-family="Space Grotesk">?</text><text x="30" y="66" font-size="12" stroke="none" fill="#c9cdd6" font-family="Space Grotesk">?</text>`),
 S(`<rect x="28" y="10" width="114" height="64" rx="8"/><rect x="40" y="22" width="34" height="12" rx="6" fill="#f47230" stroke="none"/><rect x="80" y="22" width="30" height="12" rx="6"/><line x1="40" y1="48" x2="130" y2="48"/><line x1="40" y1="48" x2="94" y2="48" stroke="#1757ac" stroke-width="3"/><circle cx="94" cy="48" r="5" fill="#fff" stroke="#1757ac" stroke-width="2.4"/><line x1="40" y1="62" x2="76" y2="62" stroke="#c9cdd6"/>`),
 S(`<rect x="24" y="8" width="122" height="68" rx="8"/><rect x="34" y="18" width="16" height="16" rx="4"/><line x1="58" y1="23" x2="118" y2="23"/><line x1="58" y1="31" x2="96" y2="31" stroke="#c9cdd6"/><rect x="34" y="42" width="16" height="16" rx="4" stroke="#f47230"/><line x1="58" y1="47" x2="130" y2="47" stroke="#f47230"/><line x1="58" y1="55" x2="108" y2="55" stroke="#f47230" opacity=".5"/><line x1="34" y1="68" x2="80" y2="68" stroke="#c9cdd6"/>`),
 S(`<circle cx="54" cy="42" r="13"/><circle cx="118" cy="22" r="9"/><circle cx="118" cy="62" r="9"/><line x1="66" y1="37" x2="108" y2="25"/><line x1="66" y1="48" x2="108" y2="59"/><path d="M48 42h12" stroke="#f47230"/>`),
 S(`<circle cx="62" cy="34" r="13"/><path d="M40 72c4-13 12-19 22-19s18 6 22 19"/><path d="M104 24l20-8 20 8v16c0 13-9 21-20 25-11-4-20-12-20-25z" stroke="#1757ac"/><path d="M114 40l7 7 13-14" stroke="#f47230" stroke-width="2.4"/>`),
 S(`<path d="M44 28h56l8 44H36z"/><path d="M58 28c0-9 5-14 14-14s14 5 14 14"/><rect x="112" y="18" width="34" height="20" rx="4" stroke="#c9cdd6"/><rect x="112" y="48" width="34" height="20" rx="4" stroke="#c9cdd6"/><path d="M104 32h6M104 58h6" stroke="#f47230"/>`),
 S(`<rect x="40" y="10" width="52" height="66" rx="6"/><circle cx="66" cy="34" r="9"/><line x1="52" y1="60" x2="80" y2="60" stroke="#c9cdd6"/><path d="M108 56l22-22" stroke="#1757ac" stroke-width="3"/><path d="M128 30l8-8 6 6-8 8z" stroke="#1757ac"/><path d="M100 20l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="#f47230" stroke="none"/>`),
 S(`<path d="M52 20l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#f47230" stroke="none"/><path d="M92 20l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#f47230" stroke="none"/><path d="M132 20l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#e4e0d6" stroke="none"/><rect x="34" y="52" width="104" height="24" rx="7"/><line x1="46" y1="64" x2="104" y2="64" stroke="#c9cdd6"/>`),
 S(`<rect x="20" y="22" width="36" height="30" rx="5"/><rect x="62" y="22" width="36" height="30" rx="5"/><rect x="104" y="22" width="36" height="30" rx="5" stroke="#f47230"/><line x1="28" y1="64" x2="132" y2="64" stroke="#c9cdd6"/><path d="M120 70l10 6-10 6" stroke="#f47230"/><path d="M96 76h32" stroke="#f47230"/>`)
];
const JOURNEY=[
 {t:'She starts looking',w:'Day 0',f:0,b:['Connect'],says:'Searches for what parts she needs for a gaming PC, or opens a build link a friend dropped in Discord. She is unsure where to start and wary of being sold too much.',does:'Beginner guides written for the questions she actually types. Shared links open straight into the builder. No account asked for.'},
 {t:'She says what it is for',w:'Day 0, first minutes',f:1,b:['Customize'],says:'States the purpose, the budget, and that she wants to keep her old monitor.',does:'A short guided form instead of a parts catalogue. The proposal is built around her purpose, her money and the parts she already owns.'},
 {t:'She reads the proposal',w:'Day 0',f:1,b:['Engage'],says:'Asks herself whether she can trust this and whether she understands why each part is there. This is where a beginner either gets it or leaves.',does:'One line in plain language under every part, and a cheaper and a stronger alternative where that makes sense.',risk:1},
 {t:'She thinks it over',w:'Days 1–5',f:2,b:['Customize','Engage'],says:'Saves the build, shows it to a parent or a friend who knows computers, comes back to it a few times.',does:'The build is saved as a link without an account, with an optional price alert sent only with her explicit consent.'},
 {t:'She asks for a check',w:'Days 2–5',f:2,b:['Associate'],says:'Wants someone who knows what they are doing to look at it before she spends the money.',does:'The request goes to a verified specialist with a visible profile and rating, answered within 24 hours. Days instead of hours and she buys elsewhere.',risk:1},
 {t:'She buys',w:'Around day 6',f:3,b:['Connect'],says:'Orders the parts from the retailers we point her to.',does:'One step from the validated build to the partner retailers, total price in view, commission disclosed. This is where our interest and hers can part company.',risk:1},
 {t:'She puts it together',w:'Days 8–14',f:4,b:['Engage'],says:'Assembles it and presses the power button for the first time. The moment of greatest doubt in the whole journey.',does:'A checklist for her exact parts, and a short message asking whether it started, with a route to help if it did not.'},
 {t:'She tells us how it went',w:'Days 14–30',f:4,b:['Collaborate'],says:'Rates the build and the specialist, and reports anything that went wrong.',does:'The feedback goes back to the specialist and into the compatibility rule base, so the next recommendation is better.'},
 {t:'She brings the next one',w:'Month 1 and later',f:5,b:['Associate','Collaborate'],says:'Posts the build in the gallery and sends the link to a friend. Two years later she comes back to upgrade the graphics card instead of replacing the machine.',does:'A shareable build link with the specialist credited, and an upgrade path based on the build she already saved.'}
];
document.getElementById('board').innerHTML=JOURNEY.map((j,i)=>`
 <article class="card panel${j.risk?' risk':''}">
   ${j.risk?'<span class="risk-flag">Risk point</span>':''}
   <div class="sk">${SK[i]}</div>
   <div class="bd">
     <span class="no">${String(i+1).padStart(2,'0')} · ${j.w}</span>
     <h3>${j.t}</h3>
     <div class="chips"><span class="chip">${FUNNEL[j.f].k}</span>${j.b.map(b=>`<span class="chip b">${b}</span>`).join('')}</div>
     <p class="says">${j.says}</p>
     <div class="does"><b>PartPilot does</b>${j.does}</div>
   </div>
 </article>`).join('');

/* ---------------- 2. prototype ---------------- */
const STEPS=[
 {n:'Landing',tag:'Guides',title:'Attention — she arrives knowing nothing',f:'Attention',b:'Connect',
  nudge:'The main message is the promise itself, in her words, with the three frictions removed in one line: three questions, no account, a specialist checks it.',
  count:['Sessions from organic search, and the queries behind them','Sessions arriving through a shared build link','New against returning visitors'],
  vas:[['Gallery of validated builds, searchable by purpose and budget','Network-added value']]},
 {n:'Guided form',tag:'Step 1 of 3',title:'Assessment — purpose and budget, not parts',f:'Assessment',b:'Customize',
  nudge:'Three questions she can answer. Asking what she already owns respects her money and makes the proposal feel built for her rather than picked off a shelf.',
  count:['Builds started per session','Drop-off at each of the three steps','Share who tick a part they already own'],
  vas:[['Reuse advice: which parts you already own are worth keeping','Platform-added value · UN goal 12']]},
 {n:'The build + A/B',tag:'Your build',title:'Assessment → Preference — the moment the concept is tested',f:'Assessment',b:'Engage',
  nudge:'One line under every part saying why it fits. Our assumption is that beginners abandon out of uncertainty, not over price — so this is what we A/B test.',
  count:['Builds completed for every build started','Explanations opened','Exits from the compatibility explanation'],ab:1,
  vas:[['Recommendations ranked independently of commission','Trust builder'],['Assistant answering follow-up questions from the rule base and the validated builds','Interaction tool']]},
 {n:'Save and share',tag:'Saved',title:'Preference — let her leave without losing her',f:'Preference',b:'Customize',
  nudge:'A link instead of a sign-up. She shows it to someone she trusts, and that person becomes a second visitor to a build we made.',
  count:['Builds saved','Returns to a saved build','Price-alert opt-ins, and unsubscribes'],
  vas:[['Share link that lets a friend or parent comment','Interaction tool']]},
 {n:'Specialist check',tag:'Verified',title:'Preference — borrowed trust, and the queue that carries it',f:'Preference',b:'Associate',
  nudge:'A named, rated, verified person answers within 24 hours. The confirmation stays on the build and travels with the shared link.',
  count:['Validation requests','Median time to answer, and share answered within 24 h','Share of builds carrying a confirmation when bought'],
  vas:[['Verified specialist profiles with ratings and number of validated builds','Trust builder'],['Short chat with the specialist about a build','Interaction tool'],['Paid live build session, fee held in escrow until the buyer confirms','Interaction tool · financial safeguard']]},
 {n:'Buy',tag:'Checkout',title:'Action — where we earn, and where honesty costs us',f:'Action',b:'Connect',
  nudge:'Total in view, split per retailer, commission disclosed in plain words. The disclosure is the nudge: it is why she believes the recommendation.',
  count:['Clicks through to a partner retailer','Purchases the retailer confirms','Average basket, and share bought at the cheaper split'],
  vas:[['Commission shown openly, recommendations ranked independently of it','Trust builder · non-competitive assurance'],['Build list exported and bought at any retailer, not only partners','Open standards']]},
 {n:'First start-up',tag:'Your build',title:'Loyalty — the service does not end at payment',f:'Loyalty',b:'Engage',
  nudge:'A checklist for her exact parts, then one question. Asking “did it start?” is both the care and the measurement.',
  count:['Share of buyers who report the PC started','Help requests after purchase','Parts returned — the guardrail on everything above'],
  vas:[['Assembly checklist and first-start guide for the exact parts bought','Platform-added value'],['Help with returns if a validated build turns out incompatible','Trust builder · financial safeguard'],['Optional paid live build session by video','Interaction tool']]},
 {n:'Rate and share',tag:'Gallery',title:'Ambassador — the loop closes',f:'Ambassador',b:'Collaborate',
  nudge:'Credit the specialist in public, and keep the build so the upgrade in two years starts here rather than somewhere else.',
  count:['Builds shared or posted','Sessions arriving through those links','Second builds and upgrades from a saved build'],
  vas:[['Rule base that learns from every reported problem','Network-added value'],['Upgrade planner based on the saved build','Platform-added value'],['Reuse and recycling advice for the parts replaced','Platform-added value · UN goal 12'],['Gallery of validated builds','Network-added value']]}
];
const PARTS=[
 {t:'Graphics card',n:'RTX 4060, 8 GB',p:'4 290 kr',why:'This is the part that decides your frame rate. At 1080p on your monitor it runs the games you listed comfortably — a stronger card would cost more than your screen can show.',spec:'8 GB GDDR6 · 2460 MHz · 115 W · PCIe 4.0 ×8'},
 {t:'Processor',n:'Ryzen 5 7600',p:'2 190 kr',why:'Fast enough that it never holds the graphics card back, and it handles your coursework and twenty browser tabs without complaining.',spec:'6 cores / 12 threads · 3.8–5.1 GHz · AM5 · 65 W'},
 {t:'Memory',n:'32 GB DDR5-6000',p:'1 190 kr',why:'16 GB is the minimum today; 32 GB is the one upgrade here that you will not have to think about again for years.',spec:'2 × 16 GB · DDR5-6000 CL30 · EXPO'},
 {t:'Power supply',n:'650 W, 80+ Gold',p:'890 kr',why:'Sized with room to spare, so in two years you can drop in a bigger graphics card without replacing this too.',spec:'650 W · 80+ Gold · ATX 3.0 · 10 yr warranty'}
];
function renderParts(v){
  document.getElementById('partList').innerHTML=PARTS.map(p=>`
    <div class="partrow">
      <span class="pt">${p.t}</span>
      <div class="rowline"><span class="pn">${p.n}</span><span class="price">${p.p}</span></div>
      ${v==='B'?`<p class="why">${p.why}</p>`:`<p class="spec">${p.spec}</p><span class="lnk">Why this part? ›</span>`}
    </div>`).join('')+`<p class="tiny" style="margin-top:10px">+ 4 more parts · motherboard, storage, case, cooler</p>`;
}
renderParts('B');
document.querySelectorAll('#abToggle button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('#abToggle button').forEach(x=>x.classList.toggle('on',x===b));
  renderParts(b.dataset.v);
});

const steplist=document.getElementById('steplist'), annot=document.getElementById('annot');
steplist.innerHTML=STEPS.map((s,i)=>`<button data-i="${i}"${i===0?' aria-current="true"':''}><span class="n">${i+1}</span>${s.n}</button>`).join('');
function showStep(i){
  const s=STEPS[i];
  document.querySelectorAll('#steplist button').forEach(b=>b.setAttribute('aria-current',+b.dataset.i===i));
  document.querySelectorAll('.sc').forEach(sc=>sc.classList.toggle('on',+sc.dataset.sc===i+1));
  document.getElementById('scTag').textContent=s.tag;
  document.getElementById('screen').scrollTop=0;
  annot.innerHTML=`
   <div class="card">
     <h4>${s.title}</h4>
     <dl class="kv">
       <dt>Funnel step</dt><dd>${s.f}</dd>
       <dt>Behaviour</dt><dd>${s.b}</dd>
       <dt>Nudge</dt><dd>${s.nudge}</dd>
     </dl>
   </div>
   <div class="card">
     <h4>What we count here</h4>
     <ul>${s.count.map(c=>`<li>${c}</li>`).join('')}</ul>
   </div>
   ${s.vas?`<div class="card">
     <h4>Value-added services shown here</h4>
     <ul class="vas">${s.vas.map(([v,a])=>`<li><b>${v}</b> — <span class="tiny">${a}</span></li>`).join('')}</ul>
   </div>`:''}
   ${s.ab?`<div class="card hl">
     <h4>A/B test running on this screen</h4>
     <p style="font-size:13.3px;color:var(--ink2)">Switch the toggle at the top of the phone. <b>A</b> shows specifications and puts the reason behind a link; <b>B</b> shows one plain-language line under each part. Visitors who have seen neither are split at random, both versions run at the same time, and the size and end date are fixed before the start.</p>
     <ul><li>Deciding measure: builds completed for every build started</li><li>Read alongside: retailer clicks and validation requests</li><li>Guardrail: parts returned after purchase — a version that wins by hiding a hard choice shows up here</li></ul>
   </div>`:''}`;
}
steplist.onclick=e=>{const b=e.target.closest('button'); if(b) showStep(+b.dataset.i);};
showStep(0);

/* --- desktop (web) view --- */
const DANN={
 1:[['What the page has to do','A first-time visitor decides in seconds whether this site is for her. The main message says the target group and the promise in one line, and everything that could be read as “for experts” is pushed down the page.'],
    ['The hierarchy (session V)','Most important: the message to the lynchpin, top left, where the eye lands. A little less important: the nudging beside it — the rating, the quote, the shared-link box. Least important here, but not unimportant: the retailer and specialist sides, at the foot, because they are secondary target groups on this page.'],
    ['What we count','Sessions from organic search and the queries behind them, sessions from shared build links, clicks on “Start my build”, and how far down the page people get before they start.']],
 2:[['What the page has to do','This is the screen the concept rests on. Wider than the phone, it can show the reason, the total and the specialist at the same time, so the decision is made without scrolling back and forth.'],
    ['The hierarchy (session V)','Most important: the parts and the plain-language reason under each one. A little less important: the buy panel on the right, kept in view while she reads, with the commission disclosed in the same box as the price. Nothing is hidden behind a tab.'],
    ['What we count','Builds completed for every build started (the A/B measure), validation requests, clicks through to a retailer, and the return rate afterwards as the guardrail.']]
};
function wparts(){
  document.getElementById('wparts').innerHTML=PARTS.map(p=>`
    <div class="partrow">
      <span class="pt">${p.t}</span>
      <div class="rowline"><span class="pn">${p.n}</span><span class="price">${p.p}</span></div>
      <p class="why">${p.why}</p>
    </div>`).join('')+`<p class="tiny" style="margin-top:10px">+ 4 more parts · motherboard, storage, case, cooler</p>`;
}
function showDesk(d){
  document.querySelectorAll('.dtab').forEach(t=>t.classList.toggle('on',+t.dataset.d===d));
  document.querySelectorAll('.dsc').forEach(sc=>sc.classList.toggle('on',+sc.dataset.d===d));
  document.getElementById('dannot').innerHTML=DANN[d].map(([h,t])=>
    `<div class="card" style="padding:16px 18px"><h4 style="font-size:15px;margin-bottom:7px">${h}</h4><p style="font-size:13.3px;color:var(--ink2)">${t}</p></div>`).join('');
}
wparts(); showDesk(1);
document.querySelectorAll('.dtab').forEach(t=>t.onclick=()=>showDesk(+t.dataset.d));
document.getElementById('hierChk').onchange=e=>document.getElementById('bbody').classList.toggle('hier',e.target.checked);
/* --- specialist app (the attractor's side, Table 8 of the report) --- */
const SPEC=[
 {n:'Sign-up',tag:'Join',title:'Sign-up and verification',stage:'Stage 2 of the specialist journey',
  does:'Creates a profile with areas of knowledge and passes a short practical test on compatibility.',
  plat:'Checks identity and knowledge, and asks for any ties to brands or retailers to be declared.',
  count:['Specialists recruited, and how many pass the test','Declared ties to retailers','Share still active after three months']},
 {n:'Request queue',tag:'Queue',title:'Requests matched to what they know',stage:'Stage 3',
  does:'Receives requests that match their knowledge and answers within the agreed time.',
  plat:'Matches requests to skills and pre-checks standard builds automatically, so the specialist sees only the cases that need judgement.',
  count:['Requests handled per specialist','Time to answer against the 24 h promise','Share of builds confirmed automatically']},
 {n:'Validating',tag:'Validate',title:'What the rule base cannot decide',stage:'Stage 3',
  does:'Judges whether the configuration suits the stated purpose — the thing no rule can settle.',
  plat:'Shows what has already been checked mechanically, and puts the specialist’s name and rating on the build afterwards.',
  count:['Approvals against suggested changes','Builds that started first time, per specialist','Corrections fed back into the rule base']},
 {n:'Reputation',tag:'Profile',title:'Feedback, reputation and staying',stage:'Stages 4 and 5',
  does:'Sees the ratings buyers leave once their computer works, and may offer paid live build sessions.',
  plat:'Publishes the rating and the number of validated builds, credits the specialist on every shared build, and follows up those who go quiet.',
  count:['Rating and number of validated builds','Live sessions held, and the escrow released','Specialists still active after three months']}
];
const sList=document.getElementById('sSteplist'), sAnnot=document.getElementById('sAnnot');
sList.innerHTML=SPEC.map((x,i)=>`<button data-i="${i}"${i===0?' aria-current="true"':''}><span class="n">${i+1}</span>${x.n}</button>`).join('');
function showSpec(i){
  const x=SPEC[i];
  document.querySelectorAll('#sSteplist button').forEach(b=>b.setAttribute('aria-current',+b.dataset.i===i));
  document.querySelectorAll('.ssc').forEach(sc=>sc.classList.toggle('on',+sc.dataset.sc===i+1));
  document.getElementById('sTag').textContent=x.tag;
  document.getElementById('sScreen').scrollTop=0;
  sAnnot.innerHTML=`
   <div class="card"><h4>${x.title}</h4>
     <dl class="kv"><dt>Where</dt><dd>${x.stage}</dd><dt>Specialist does</dt><dd>${x.does}</dd><dt>PartPilot does</dt><dd>${x.plat}</dd></dl>
   </div>
   <div class="card"><h4>What we count here</h4><ul>${x.count.map(c=>`<li>${c}</li>`).join('')}</ul></div>`;
}
sList.onclick=e=>{const b=e.target.closest('button'); if(b) showSpec(+b.dataset.i);};
showSpec(0);

document.querySelectorAll('#modebar button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('#modebar button').forEach(x=>x.classList.toggle('on',x===b));
  const m=b.dataset.m;
  document.getElementById('modePhone').hidden=m!=='phone';
  document.getElementById('modeDesktop').hidden=m!=='desktop';
  document.getElementById('modeSpec').hidden=m!=='spec';
});

/* ---------------- 3. dashboard (group 9's 12-month model, 2027) ---------------- */
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const D={
 sessions:[4269,3971,4071,3773,3475,3326,3177,8985,8142,7397,13503,10823],
 started:[1526,1420,1455,1349,1242,1189,1136,3212,2911,2644,4827,3872],
 completed:[630,596,623,585,546,528,568,1658,1520,1407,2510,2068],
 clicks:[342,323,338,317,296,286,308,899,824,763,1363,1122],
 purchases:[80,78,85,85,82,80,94,294,285,275,515,424],
 completion:[41.3,42.0,42.8,43.4,44.0,44.4,50.0,51.6,52.2,53.2,52.0,53.4],
 returns:[6.7,6.6,6.6,5.8,6.0,6.1,5.3,4.9,4.5,4.3,4.2,4.1],
 wait:[30,29,28,26,25,24,23,27,20,18,27,22]
};
D.commission=D.purchases.map(p=>p*583);
const sum=a=>a.reduce((x,y)=>x+y,0);
const fmt=n=>Math.round(n).toLocaleString('en-US').replace(/,/g,' ');
const Y={sessions:sum(D.sessions),started:sum(D.started),completed:sum(D.completed),
         clicks:sum(D.clicks),purchases:sum(D.purchases),commission:sum(D.commission)};

const sel0=-1;
const periodSel=document.getElementById('period');
periodSel.innerHTML='<option value="-1">Full year 2027</option>'+MON.map((m,i)=>`<option value="${i}">${m} 2027</option>`).join('');

function kpis(s){
  const yr=s<0;
  const sess=yr?Y.sessions:D.sessions[s], comp=yr?Y.completed:D.completed[s],
        pur=yr?Y.purchases:D.purchases[s], com=yr?Y.commission:D.commission[s],
        ret=yr?4.80:D.returns[s], wt=yr?24:D.wait[s],
        cr=yr?(Y.completed/Y.started*100):D.completion[s];
  const rows=[
   ['Sessions',fmt(sess),yr?'12 months of 2027':`${(sess/Y.sessions*100).toFixed(1)}% of the year`,'flat'],
   ['Builds completed',fmt(comp),`${cr.toFixed(1)}% of builds started`,cr>=50?'up':'dn'],
   ['Confirmed purchases',fmt(pur),`${(pur/sess*100).toFixed(2)}% of sessions`,'flat'],
   ['Commission (NOK)',yr?'1,4 M':fmt(com),'≈ 583 kr per purchase','flat'],
   ['Return rate',ret.toFixed(2).replace('.',',')+'%',ret>4?'▲ above the 4% target':'✓ at or under the 4% target',ret>4?'dn':'up'],
   ['Validation wait (hours)',String(wt),wt>=24?'▲ at or past the 24 h promise':'✓ inside the 24 h promise',wt>=24?'dn':'up']
  ];
  document.getElementById('kpis').innerHTML=rows.map(r=>
   `<div class="card kpi"><div class="lb">${r[0]}</div><div class="vl">${r[1]}</div><div class="dl ${r[3]}">${r[2]}</div></div>`).join('');
}

const FSTEPS=[['Sessions','sessions'],['Builds started','started'],['Builds completed','completed'],
              ['Clicks to retailer','clicks'],['Confirmed purchases','purchases']];
const FC=['#84b9f3','#519ced','#257de0','#1b64be','#0f4a96'];
function funnel(s){
  const v=FSTEPS.map(([,k])=>s<0?Y[k]:D[k][s]);
  document.getElementById('funnelTitle').textContent=(s<0?'Full-year':MON[s]+' 2027')+' conversion funnel';
  document.getElementById('funnel').innerHTML=FSTEPS.map(([lab],i)=>`
   <div class="fstep">
     <span class="fl"><b>${['Attention','Assessment','Assessment','Action','Action'][i]}</b>${lab}</span>
     <div class="fbar" data-i="${i}" style="width:${Math.max(v[i]/v[0]*100,1.1)}%;background:${FC[i]}"></div>
     <span class="fv">${fmt(v[i])}</span>
     ${i?`<span class="fconv">${(v[i]/v[i-1]*100).toFixed(1)}% of the step above</span>`:''}
   </div>`).join('');
  const loss=[[1,'never start a build','Normal for search traffic: most arrive to read a guide. The guides are doing acquisition, not conversion.'],
              [3,'finish a build and never click through to a retailer','Here the price is in view for the first time, and the specialist queue is what holds people up.'],
              [4,'click through and do not buy','The retailer owns this step. Stock, delivery and the price on their page decide it, and we only see whether it closed.']];
  document.getElementById('funnelLoss').innerHTML=
   `<div class="note" style="font-weight:600;color:var(--ink2);margin-bottom:9px">Where the losses are</div>`+
   loss.map(([i,what,why])=>`<p style="font-size:13.2px;margin-bottom:8px"><b class="price">${fmt(v[i-1]-v[i])}</b> <span style="color:var(--ink2)">(${(100-v[i]/v[i-1]*100).toFixed(1)}%) ${what}.</span> <span class="tiny">${why}</span></p>`).join('');
  document.querySelectorAll('.fbar').forEach(b=>{const i=+b.dataset.i;
    bindTip(b,`<b>${FSTEPS[i][0]}</b><br>${fmt(v[i])}${i?`<br>${(v[i]/v[i-1]*100).toFixed(1)}% of ${FSTEPS[i-1][0].toLowerCase()}<br>${(v[i]/v[0]*100).toFixed(2)}% of sessions`:''}`);});
}

/* --- small charts --- */
function chart(o){
  const W=520,H=o.h||132,L=o.L||44,R=46,T=12,B=24,n=12;
  const x=i=>L+i*(W-L-R)/(n-1), y=v=>H-B-((v-(o.ymin||0))/(o.ymax-(o.ymin||0)))*(H-T-B);
  const ticks=o.ticks||[0,.5,1], span=o.ymax-(o.ymin||0);
  const gl=ticks.map(f=>{const yy=H-B-f*(H-T-B);return `<line x1="${L}" y1="${yy}" x2="${W-R}" y2="${yy}"/>`}).join('');
  const gt=ticks.map(f=>{const yy=H-B-f*(H-T-B),val=(o.ymin||0)+f*span;
    return `<text x="${L-8}" y="${yy+4}" text-anchor="end">${o.fmtY?o.fmtY(val):Math.round(val)}</text>`}).join('');
  const band=o.sel>=0?`<rect x="${x(o.sel)-14}" y="${T}" width="28" height="${H-T-B}" fill="#12141a" opacity=".06" rx="4"/>`:'';
  let marks='';
  if(o.type==='bar'){
    const bw=(W-L-R)/n-6;
    marks=o.data.map((v,i)=>`<rect x="${x(i)-bw/2}" y="${y(v)}" width="${bw}" height="${Math.max(H-B-y(v),1)}" rx="3" fill="${o.color}"/>`).join('');
  }else{
    marks=`<path d="${o.data.map((v,i)=>`${i?'L':'M'}${x(i)} ${y(v)}`).join(' ')}" fill="none" stroke="${o.color}" stroke-width="2" stroke-linejoin="round"/>`
      +o.data.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="3.6" fill="${o.color}" stroke="#fff" stroke-width="1.8"/>`).join('');
  }
  const tgt=o.target!=null?`<line x1="${L}" y1="${y(o.target)}" x2="${W-R}" y2="${y(o.target)}" stroke="#12141a" stroke-width="1.6" stroke-dasharray="6 4"/>
    <text x="${L+6}" y="${y(o.target)-7}" font-size="10.5" font-weight="600" font-family="Inter" fill="#4a5060" stroke="#fff" stroke-width="3" paint-order="stroke">${o.targetLabel}</text>`:'';
  const end=`<text x="${x(11)+8}" y="${y(o.data[11])+4}" font-family="Space Grotesk" font-size="12" font-weight="600" fill="#12141a">${o.fmtV(o.data[11])}</text>`;
  const xt=MON.map((m,i)=>i%2?'':`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${m}</text>`).join('');
  const hit=o.data.map((v,i)=>`<rect class="hit" data-i="${i}" data-v="${o.fmtV(v)}" x="${x(i)-18}" y="${T}" width="36" height="${H-T-B}" fill="transparent"/>`).join('');
  return `<div style="margin-bottom:4px"><div class="note" style="font-weight:600;color:var(--ink2)">${o.title}</div>
   <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;overflow:visible" data-title="${o.title}">
     <g class="grid">${gl}</g>${band}<g class="axis">${gt}${xt}</g>${tgt}${marks}${end}${hit}
   </svg></div>`;
}
function bindCharts(root){
  root.querySelectorAll('svg').forEach(svg=>{const t=svg.dataset.title;
    svg.querySelectorAll('.hit').forEach(h=>bindTip(h,`<b>${MON[h.dataset.i]} 2027</b><br>${t}<br>${h.dataset.v}`));});
}
const kfmt=v=>v>=1000?(v/1000).toFixed(v>=10000?0:1).replace('.',',')+' k':String(Math.round(v));
function draw(s){
  document.getElementById('season').innerHTML=
    chart({title:'Sessions',data:D.sessions,color:'#257de0',ymax:15000,fmtY:kfmt,fmtV:fmt,sel:s})+
    chart({title:'Builds completed',data:D.completed,color:'#00b894',ymax:3000,fmtY:kfmt,fmtV:fmt,sel:s})+
    chart({title:'Confirmed purchases',data:D.purchases,color:'#6a4ce2',ymax:600,fmtV:fmt,sel:s});
  document.getElementById('comm').innerHTML=
    chart({title:'Confirmed purchases',type:'bar',data:D.purchases,color:'#f47230',ymax:600,fmtV:fmt,sel:s})+
    chart({title:'Commission earned, NOK',data:D.commission,color:'#257de0',ymax:320000,fmtY:kfmt,fmtV:fmt,sel:s});
  document.getElementById('guard').innerHTML=
    chart({title:'Completion rate, builds completed / started',data:D.completion,color:'#257de0',ymin:35,ymax:60,
           ticks:[0,.5,1],target:50,targetLabel:'target 50%',fmtY:v=>v.toFixed(0)+'%',fmtV:v=>v.toFixed(1)+'%',sel:s,h:140})+
    chart({title:'Return rate, parts returned after purchase',data:D.returns,color:'#f47230',ymax:8,
           ticks:[0,.5,1],target:4,targetLabel:'target 4%',fmtY:v=>v.toFixed(0)+'%',fmtV:v=>v.toFixed(1)+'%',sel:s,h:140});
  bindCharts(document.getElementById('season'));
  bindCharts(document.getElementById('comm'));
  bindCharts(document.getElementById('guard'));
}
function setPeriod(s){
  kpis(s); funnel(s); draw(s);
  document.getElementById('periodNote').textContent = s<0
    ? 'Every figure on this page is the 2027 model. Pick a month to see that month.'
    : `${MON[s]} 2027 · ${(D.sessions[s]/Y.sessions*100).toFixed(1)}% of the year's sessions, ${(D.purchases[s]/Y.purchases*100).toFixed(1)}% of its purchases.`;
}
periodSel.onchange=()=>setPeriod(+periodSel.value);
setPeriod(sel0);

const AQ=[['Organic search',35434],['Discord and forums',14608],['Shared build links',9064],['Direct',8690],['Other',7116]];
const amax=Math.max(...AQ.map(a=>a[1]));
document.getElementById('acq').innerHTML=AQ.map(([t,v])=>`
 <div class="hb"><span class="t">${t}</span>
  <div class="track"><div class="fill" data-t="${t}" data-v="${v}" style="width:${v/amax*100}%"></div></div>
  <span class="v">${(v/74912*100).toFixed(1)}%</span></div>`).join('');
document.querySelectorAll('.hb .fill').forEach(f=>bindTip(f,`<b>${f.dataset.t}</b><br>${fmt(+f.dataset.v)} sessions`));
