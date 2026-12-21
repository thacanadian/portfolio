"use client";
import {useState} from "react";

function ApexPreview() {
  const [service,setService]=useState("interior");
  const [ready,setReady]=useState(false);
  const services={interior:["Cabin detail",6,85],extended:["Extended cabin detail",10,85]};
  const [label,hours,rate]=services[service];
  return <>
    <label htmlFor="apex-service">Service scope</label>
    <select id="apex-service" value={service} onChange={e=>{setService(e.target.value);setReady(false);}}>
      <option value="interior">Cabin detail</option><option value="extended">Extended cabin detail</option>
    </select>
    <div className="previewResult" aria-live="polite"><strong>{label}</strong><span>{hours} hours × ${rate}/hour</span><b>Sample quote: ${hours*rate}</b></div>
    <button type="button" onClick={()=>setReady(!ready)}>{ready?"Reset quote":"Prepare proposal"}</button>
    <p className="previewFeedback" aria-live="polite">{ready?"Sample proposal prepared for review.":""}</p>
  </>;
}

function FitnessPreview() {
  const [focus,setFocus]=useState("consistency");
  const [saved,setSaved]=useState(false);
  const plans={consistency:"Schedule three manageable sessions this week.",recovery:"Plan lighter sessions and allow recovery time.",strength:"Review your current lifts and plan gradual progression."};
  return <>
    <label htmlFor="fitness-focus">Weekly focus</label>
    <select id="fitness-focus" value={focus} onChange={e=>{setFocus(e.target.value);setSaved(false);}}>
      <option value="consistency">Consistency</option><option value="recovery">Recovery</option><option value="strength">Strength</option>
    </select>
    <div className="previewResult" aria-live="polite"><strong>Example plan</strong><span>{plans[focus]}</span></div>
    <button type="button" onClick={()=>setSaved(!saved)}>{saved?"Reset check-in":"Save sample check-in"}</button>
    <p className="previewFeedback" aria-live="polite">{saved?"Sample check-in saved in this preview.":""}</p>
  </>;
}

function LeadsPreview() {
  const [market,setMarket]=useState("Aviation");
  const [queued,setQueued]=useState(false);
  const markets={Aviation:["Sample Air Services","Sample Hangar Co."],Fitness:["Sample Training Studio","Sample Fitness Club"]};
  return <>
    <label htmlFor="leads-market">Target market</label>
    <select id="leads-market" value={market} onChange={e=>{setMarket(e.target.value);setQueued(false);}}>
      <option>Aviation</option><option>Fitness</option>
    </select>
    <div className="previewResult" aria-live="polite"><strong>Sample results</strong>{markets[market].map(n=><span key={n}>{n}</span>)}</div>
    <button type="button" onClick={()=>setQueued(!queued)}>{queued?"Reset results":"Queue first lead"}</button>
    <p className="previewFeedback" aria-live="polite">{queued?markets[market][0]+" added to the sample queue.":""}</p>
  </>;
}

function CasperPreview() {
  const [task,setTask]=useState("document");
  const [state,setState]=useState("idle");
  const actions={document:"Create a sample document",crm:"Add a sample Monday CRM item"};
  return <>
    <label htmlFor="casper-task">Choose a task</label>
    <select id="casper-task" value={task} onChange={e=>{setTask(e.target.value);setState("idle");}}>
      <option value="document">Create document</option><option value="crm">Add CRM item</option>
    </select>
    <div className="previewResult" aria-live="polite"><strong>{state==="done"?"Completed":state==="review"?"Awaiting confirmation":"Ready"}</strong><span>{actions[task]}</span></div>
    {state==="review" ? <div className="stepControls">
      <button type="button" onClick={()=>setState("done")}>Confirm sample action</button>
      <button type="button" onClick={()=>setState("idle")}>Cancel</button>
    </div> : <button type="button" onClick={()=>setState(state==="done"?"idle":"review")}>{state==="done"?"Reset task":"Review action"}</button>}
    <p className="previewFeedback" aria-live="polite">{state==="done"?"Sample action completed. No external account was changed.":""}</p>
  </>;
}

export default function ProductPreview({id,name}) {
  const Previews={"apex-aircraft-care":ApexPreview,formforge:FitnessPreview,leadsai:LeadsPreview,casper:CasperPreview};
  const Preview=Previews[id];
  if(!Preview)return null;
  return <section className="productPreview" aria-label={name+" interactive preview"}>
    <p className="previewKicker">Interactive preview · sample data</p>
    <h4>Try a workflow</h4>
    <p>Explore a simplified example. Changes stay in this preview.</p>
    <Preview/>
  </section>;
}
