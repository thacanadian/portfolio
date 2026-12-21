"use client";
import {useState} from "react";

export default function ProjectWalkthrough({steps, name}) {
  const [step, setStep] = useState(0);
  return <div className="walkthrough">
    <p className="walkthroughLabel">Guided workflow · {name}</p>
    <div aria-live="polite" aria-atomic="true">
      <span className="stepCount">Step {step + 1} of {steps.length}</span>
      <h3>{steps[step][0]}</h3>
      <p>{steps[step][1]}</p>
    </div>
    <div className="stepControls">
      <button type="button" disabled={step === 0} onClick={()=>setStep(s=>s-1)}>Previous</button>
      <button type="button" onClick={()=>setStep(s=>s === steps.length-1 ? 0 : s+1)}>{step === steps.length-1 ? "Restart walkthrough" : "Next step"}</button>
    </div>
  </div>;
}
