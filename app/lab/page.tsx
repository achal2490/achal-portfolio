'use client';

import { useRef, useState } from 'react';

function Architecture(){
  const [planned,setPlanned]=useState(false);
  const marker='url(#activityArrow)';
  const edge=(d:string)=><path d={d} fill="none" stroke="#334155" strokeWidth="1.5" markerEnd={marker}/>;
  function action(x:number,y:number,title:string,detail:string,width=222){
    return <g transform={`translate(${x} ${y})`}>
      <rect x={-width/2} width={width} height="50" rx="11" fill="white" stroke="#334155" strokeWidth="1.4"/>
      <text y="20" fontWeight="600">{title}</text><text y="38" fontSize="13">{detail}</text>
    </g>
  }
  const end=(x:number,y:number)=><g><circle cx={x} cy={y} r="11" fill="white" stroke="#1e293b" strokeWidth="1.6"/><circle cx={x} cy={y} r="7" fill="#1e293b"/></g>;
  return <figure className="arch">
    <div className="views">
      <button aria-pressed={planned} onClick={()=>setPlanned(true)}>Proposed architecture</button>
      <button aria-pressed={!planned} onClick={()=>setPlanned(false)}>Recorded workflow</button>
    </div>
    <figcaption>{planned?'Proposed · Six AI roles. Four specialists work in parallel. This design has not been run.':'Implemented · LangGraph runs three roles in sequence. Each uses Qwen3 4B through Ollama.'}</figcaption>
    <div className="sheet" tabIndex={0} role="region" aria-label="Scrollable UML activity diagram">
    <svg viewBox="0 0 820 810" role="img" aria-labelledby="processTitle processDesc" textAnchor="middle" fill="#17283c" fontFamily="Arial, sans-serif" fontSize="14">
      <title id="processTitle">{planned?'Proposed parallel investigation':'Recorded sequential investigation'}</title>
      <desc id="processDesc">{planned?'The supervisor dispatches four parallel analyses. After all return, software validates their combined evidence. A recommendation goes to human review. The underwriter may ask for more evidence.':'The supervisor selects a rule, the analyst checks outcomes and the reviewer submits or stops. Software verifies submissions before human review.'}</desc>
      <defs><marker id="activityArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#334155"/></marker></defs>
      <circle cx="370" cy="16" r="8"/>{edge('M370 24V40')}
      {action(370,40,'Chief Underwriter','Set investigation scope')}
      {edge('M370 90V100')}<path d="M370 100l13 13-13 13-13-13Z" stroke="#334155" fill="white"/>
      {edge('M370 126V140')}
      {action(370,140,'Investigation Supervisor',planned?'Delegate the investigation':'Choose a referral category')}
      {planned?<g>
        {edge('M370 190V208')}
        <rect x="94" y="208" width="552" height="6"/>
        {[100,280,460,640].map((x,i)=><g key={x}>
          {edge('M'+x+' 214V239')}
          {action(x,239,['Pattern Discovery','Historical Decisions','Rule Coverage','Policy Alignment'][i],['Group similar answers','Check final outcomes','Inspect referral paths','Check philosophy'][i],169)}
          {edge('M'+x+' 289V313')}
        </g>)}
        <rect x="94" y="313" width="552" height="6"/>
        {edge('M370 319V339')}
        {action(370,339,'Evidence aggregation','Combine specialist findings')}
        {edge('M370 389V420')}
      </g>:<g>
        {edge('M370 190V226')}
        {action(370,226,'Pattern & Evidence Analyst','Select group and check outcomes',250)}
        {edge('M370 276V303')}
        {action(370,303,'Rule & Policy Reviewer','Check referral path and policy',250)}
        {edge('M370 353V366')}
        <path d="M370 366l17 17-17 17-17-17Z" fill="white" stroke="#334155"/>
        {edge('M387 383H616')}{end(628,383)}<text x="503" y="374">[block or abstain]</text>
        {edge('M370 400V420')}<text x="412" y="413">[submit]</text>
        <text x="503" y="211">referral_distribution</text>
        <text x="525" y="294">recurring_text · cohort_outcomes</text>
        <text x="167" y="333">rule_definition</text>
        <path d="M222 328H245" stroke="#334155" strokeDasharray="3 3"/>
      </g>}
      {action(370,420,'Deterministic validation','Recheck policy, counts and impact',258)}
      {edge('M370 470V485')}
      <path d="M370 485l18 18-18 18-18-18Z" fill="white" stroke="#334155"/>
      {edge('M352 503H126')}{end(114,503)}<text x="236" y="494">[blocked or insufficient]</text>
      <text x="114" y="536">No proposal</text>
      <text x="408" y="539">[pass]</text>
      {planned?<g>
        {edge('M370 521V551')}
        {action(370,551,'Recommendation Agent','Draft a scoped rule amendment',246)}
        {edge('M370 601V627')}
      </g>:<g>{edge('M370 521V627')}<text x="474" y="580">Verified proposal</text></g>}
      {action(370,627,'Chief Underwriter Review','Evaluate evidence and exceptions',262)}
      {edge('M370 677V692')}
      <path d="M370 692l18 18-18 18-18-18Z" fill="white" stroke="#334155"/>
      {planned&&<g>{edge('M388 710H779V113H383')}<text x="589" y="702">[request more evidence]</text></g>}
      {edge('M370 728V773')}{end(370,785)}
      <text x="482" y="753">[reject or request testing]</text>
    </svg>
    </div>
    <p className="architectureNote">UML activity diagram · Arrows show control flow. Diamonds mark decisions or merges.{planned?' Solid bars split parallel work and join the results.':''} No path deploys a rule.</p>
    <details><summary>Technical workflow specification</summary>
      <pre>{planned?`Chief Underwriter → Supervisor
Fork
  Pattern Discovery      → answer groups
  Historical Decisions   → final outcomes
  Rule Coverage          → referral paths
  Underwriting Philosophy → policy constraints
Join all four → aggregate evidence
Validate → stop if blocked or insufficient
Pass → Recommendation Agent → human review
More evidence → Supervisor
Reject or request historical testing → End`:`LangGraph StateGraph · local Ollama
START → supervisor → analyst → reviewer → END
No eligible group → early exit
State: rule, candidate, outcomes, overlaps, verdict
Read-only tools → synthetic DuckDB
Policy override → block
Submit → opportunity() → union_impact()
Verified proposal → simulated human review`}</pre>
    </details>
  </figure>
}

function Cover() {
  return <div className="cover" aria-hidden="true">
    <svg viewBox="0 0 520 200" fill="none" preserveAspectRatio="xMidYMid meet">
    <>
      <g stroke="#86ac98" strokeWidth="2"><path d="M58 48H115Q138 48 138 70V130Q138 152 160 152H221M58 100H462M58 152H115Q138 152 138 130V70Q138 48 160 48H221M255 48H283Q300 48 300 67V133Q300 152 322 152H386M255 152H283Q300 152 300 133V67Q300 48 322 48H386"/></g>
      {[48,100,152].map((y,i)=><g key={y}><circle cx="58" cy={y} r="9" fill="#87a99b"/><rect x="217" y={y-17} width="38" height="34" rx="8" fill={i===1?'#d9ff63':'#274c46'} stroke="#a1c4b8"/><path d={'M228 '+y+'h16m-8 -8v16'} stroke={i===1?'#102624':'#a1c4b8'} strokeWidth="2"/></g>)}
      <path d="M58 100H217M255 100H433" stroke="#d9ff63" strokeWidth="3"/><circle cx="58" cy="100" r="10" fill="#d9ff63"/>
      <circle cx="386" cy="48" r="6" fill="#a1c4b8"/><circle cx="386" cy="152" r="6" fill="#a1c4b8"/>
      <circle cx="449" cy="100" r="25" fill="#d9ff63"/><path d="m437 100 8 8 16-17" stroke="#102624" strokeWidth="4"/>
    </>
    </svg>
  </div>
}

export default function LabPage(){
  const modal=useRef<HTMLDialogElement>(null);
  const demo='/achal-portfolio/referral-review.html';
  const launch=<a className="launch" href={demo}>Interactive demo <span>↗</span></a>;
  return <main className="gallery">
  <nav className="nav shell" aria-label="Primary navigation"><a className="brand" href="/achal-portfolio/" aria-label="Achal Gupta home">AG<span>.</span></a><div className="navLinks"><a href="/achal-portfolio/">Home</a><a href="/achal-portfolio/lab" className="active">AI Lab</a><a href="/achal-portfolio/case-studies">Case studies</a><a href="/achal-portfolio/experience">Work experience</a><a className="navCta" href="https://ie.linkedin.com/in/achal2490" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></nav>
  <div className="shell">
    <header className="intro"><p className="kicker">Achal Gupta　 /　 Independent projects</p>
    <h1>AI Lab<span>.</span></h1>
    <p>Explore how AI makes decisions, where it falls short and when a person takes over.</p></header>
    <section className="tiles" aria-label="Interactive demos">
      <article>
        <Cover/>
        <div className="copy">
          <div className="meta"><span>Life insurance</span><b>Recorded AI replay</b></div>
          <h2>Underwriting IQ</h2>
          <p>Which referrals could an insurer avoid? Follow three AI roles through a synthetic investigation, then decide whether a new questionnaire option deserves testing.</p>
          <div className="actions">{launch}<button onClick={()=>modal.current?.showModal()}>View summary</button></div>
        </div>
      </article>
    </section>
  </div>
  <dialog ref={modal} aria-labelledby="modalHeading" onClose={()=>{if(modal.current)modal.current.scrollTop=0}}>
    <div className="modalTop"><span className="kicker">Demo summary · Synthetic data</span><button aria-label="Close" onClick={()=>modal.current?.close()}>×</button></div>
    <h2 id="modalHeading">Underwriting IQ</h2>
    <h3>01　Problem statement</h3>
    <p>Life insurers send applications to human underwriters when an automated rule cannot resolve a risk. Some referrals reflect gaps in the questionnaire. Others involve several risks that still need expert judgement. A stable overall automation rate can hide both patterns.</p>
    <p><b>Which rules deserve a closer look?</b> To answer that, a Chief Underwriter needs to connect recurring answers, the rules that triggered review and the final decisions across many applications.</p>

    <h3>02　How agentic AI investigates referrals</h3>
    <p>The Chief Underwriter sets a goal, such as finding the busiest referral rule or investigating a specific category. Underwriting IQ turns that brief into a proposal for expert review. Each AI role makes a bounded choice using evidence from the previous step.</p>
    <ol className="investigation">
      <li><b>Choose where to look.</b> The supervisor compares referral counts with the brief. A named category can take priority over the busiest rule.</li>
      <li><b>Test a pattern.</b> The analyst selects a group of recurring answers. Read-only queries separate cases with additional triggers and count how often the remaining cases received standard terms.</li>
      <li><b>Decide whether to proceed.</b> The reviewer checks the rule definition, outcomes and supplied policy. It can submit a candidate, block it or abstain.</li>
    </ol>
    <p>Python independently checks the rule path and counts. It excludes overlapping risks, missing outcomes and nonstandard decisions from the estimate. A mandatory manual review policy blocks the proposal even if the AI recommends it.</p>

    <h3>03　Workflow architecture</h3>
    <p>LangGraph coordinates the handoffs. Three roles share one local Qwen model. Each receives a separate instruction and a limited set of actions. Only the application queries DuckDB.</p>
    <Architecture/>

    <h3>04　Sample output for the Chief Underwriter</h3>
    <section className="sampleOutput" aria-label="Illustrative recommendation">
      <span className="kicker">Synthetic evidence · Proposed for testing</span>
      <h4>Consider a dedicated option for guided hill walking</h4>
      <p><b>Rule gap.</b> Selecting “Other” and entering this activity as free text automatically triggers manual review.</p>
      <p><b>Evidence.</b> Of 33 matching referrals, 14 had another trigger and 3 lacked a final decision. All 16 remaining cases received standard terms.</p>
      <p><b>Potential impact.</b> If all 16 became automatic, straight-through processing could rise by up to 1.65 percentage points across 972 eligible applications.</p>
      <p><b>Decision requested.</b> Test the new option against historical applications. Keep ambiguous answers and additional risk triggers on their existing paths.</p>
    </section>

    <h3>05　Summary</h3>
    <p>Underwriting IQ helps a Chief Underwriter move from a broad question to a specific rule change worth testing. The agents choose what to investigate and whether to submit it. Software verifies the evidence. The underwriter decides whether to proceed.</p>
    <p className="note"><b>Product decision</b><br/>Keep the deterministic scan for broad discovery. It found both designed opportunities in 1.12 seconds. The AI team investigated one group per run and showed no coverage advantage. Its value for targeted investigations still needs user testing. Historical decisions alone cannot establish why a case was accepted or whether automation is safe.</p>
    {launch}
  </dialog>
  <footer><div className="shell footerBottom"><span>Achal Gupta</span><span>AI Lab · Data, AI &amp; analytics product practice</span><a href="/achal-portfolio/">Back to portfolio ↑</a></div></footer>
  <style>{`
  .gallery .intro{padding:42px 0 34px;border-top:1px solid var(--line)}
  .gallery .kicker,.gallery .meta{font:700 11px/1.5 monospace;text-transform:uppercase;letter-spacing:.11em;color:#47605a}
  .gallery .intro h1{font-size:clamp(60px,7vw,94px);line-height:1;letter-spacing:-.075em;margin:10px 0 14px}
  .gallery .intro h1 span{color:#76952c}.gallery .intro p:last-child{font-size:clamp(17px,2vw,21px);line-height:1.45;max-width:740px}
  .gallery .meta,.gallery .modalTop{display:flex;justify-content:space-between;align-items:center;gap:8px}
  .gallery .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,480px),1fr));gap:24px;padding-bottom:60px}
  .gallery article{background:#fffdf7;border-radius:20px;overflow:hidden;border:1px solid var(--line);display:flex;flex-direction:column}
  .gallery .cover{height:clamp(140px,14vw,196px);background-color:#10372f;background-image:radial-gradient(#ffffff25 1px,transparent 1px);background-size:16px 16px}

  .gallery .cover svg{width:100%;height:100%}.gallery .copy{display:flex;flex:1;flex-direction:column;padding:24px}
  .gallery .meta b{background:#ecf2df;color:#435725;letter-spacing:0;text-transform:none;padding:5px 9px;border-radius:20px;font:600 12px Arial}
  .gallery .copy h2,.gallery dialog h2{font-size:clamp(27px,3vw,36px);line-height:1.1;letter-spacing:-.05em;margin:14px 0 10px;font-weight:700}
  .gallery .copy p,.gallery dialog p{color:#425852;font-size:16px;line-height:1.55;margin-bottom:18px}
  .gallery .actions{display:flex;gap:10px;margin-top:auto;padding-top:6px;flex-wrap:wrap}
  .gallery button,.gallery .launch{font:650 14px/1.2 Arial,sans-serif;cursor:pointer;border:1px solid #aeb9af;padding:14px 17px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;gap:10px}
  .gallery .launch{background:#102624;color:white;border-color:#102624}.gallery .launch span{color:var(--lime)}.gallery button:hover,.gallery .launch:hover{background:#d9ff63;color:#102624}.gallery .launch:hover span{color:#102624}
  .gallery dialog{position:fixed;inset:0;margin:auto;background:#fffdf7;color:var(--ink);border:0;border-radius:20px;padding:0 28px 28px;width:min(980px,95vw);max-height:92dvh;overflow:auto}
  .gallery dialog::backdrop{background:#051f1dc2}.gallery .modalTop button{font-size:23px;border-radius:50%;width:36px;height:36px;padding:0}
  .gallery dialog h3{margin:17px 0 5px;font-weight:bold;font-size:18px}.gallery dialog p{margin-bottom:10px;font-size:15px}
  .gallery .modalTop{position:sticky;top:0;background:#fffdf7;z-index:2;padding:14px 0;border-bottom:1px solid var(--line)}
  .gallery dialog h3{margin-top:24px;font-size:20px;letter-spacing:-.03em}
  .gallery .arch{margin:18px 0;font-size:14px}
  .gallery .views{display:flex;gap:7px;flex-wrap:wrap}
  .gallery .views button{padding:10px 12px;font-size:13px}
  .gallery .views button[aria-pressed=true]{background:#102624;color:white}
  .gallery .arch figcaption{margin:12px 0;color:#3b4e56}
  .gallery .sheet{background:white;border:1px solid #cbd5df;overflow:auto}
  .gallery .sheet svg{display:block;width:100%;min-width:690px}
  .gallery dialog .architectureNote{font-size:13px;margin:9px 0}
  .gallery .arch summary{font-weight:600;cursor:pointer}
  .gallery .arch pre{font:13px/1.6 monospace;white-space:pre-wrap;padding:14px;background:#eef0ec}
  .gallery .investigation{list-style:decimal;padding-left:22px;color:#425852;font-size:15px;line-height:1.55}
  .gallery .investigation li{margin:8px 0;padding-left:4px}
  .gallery .investigation b,.gallery .sampleOutput b{color:#102624}
  .gallery .sampleOutput{background:#edf3ed;border-left:3px solid #47755b;padding:18px 20px;margin-top:12px}
  .gallery .sampleOutput h4{font-size:19px;line-height:1.3;font-weight:700;margin:7px 0 14px}
  .gallery .sampleOutput p:last-child{margin-bottom:0}
  .gallery dialog .note{font-size:14px;margin:16px 0;padding:14px;background:#f1eee4;border-radius:10px}
  .gallery article:only-child{display:grid;grid-template-columns:43% 1fr}
  .gallery article:only-child .cover{height:100%;min-height:250px}
  .gallery article:only-child .copy{padding:32px}
  @media(max-width:800px){.gallery .tiles,.gallery article:only-child{grid-template-columns:1fr}.gallery article:only-child .cover{height:150px;min-height:0}.gallery article:only-child .copy{padding:18px}.gallery .intro{padding:24px 0}.gallery .copy{padding:18px}.gallery .actions>*{flex:1 1 auto;padding:13px 10px;font-size:13px}.gallery dialog{padding:0 15px 18px}}
  `}</style>
  </main>
}
