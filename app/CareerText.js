"use client";
import {useState} from "react";
const interests = [
 {name:"Implementation", heading:"I like getting tools working in context.", text:"With CASPER, I set up API permissions, tested integrations, and troubleshot workflows for Gmail, documents and Monday CRM. I want to bring that hands-on approach to technical implementation.", href:"/projects#casper", link:"Explore CASPER"},
 {name:"Customer success", heading:"I understand the work behind adoption.", text:"At Andy’s, I train teammates and resolve escalations. At Apex, I built quoting and job workflows around the needs of a service business. I’d bring that combination of training and troubleshooting to customers.", href:"#experience", link:"See my operations experience"},
 {name:"Fintech", heading:"I’m interested in financial workflows.", text:"At Andy’s, I work with till controls, labor costs and business performance. At Apex, I built pricing and quoting workflows. I’m interested in applying that experience to financial products while learning the industry.", href:"#experience", link:"See my operations experience"}
];
export default function CareerText(){
 const [active,setActive]=useState(0);
 const current=interests[active];
 return <div className="careerText">
 <p className="label">Choose an interest to explore</p>
 <div className="wordChoices" role="group" aria-label="Career interests">
 {interests.map((item,index)=><button key={item.name} type="button" aria-pressed={active===index} aria-controls="career-answer" onClick={()=>setActive(index)}>{item.name}</button>)}
 </div>
 <div id="career-answer" className="careerAnswer" aria-live="polite" aria-atomic="true">
 <div key={current.name} className="careerAnswerText"><h3>{current.heading}</h3><p>{current.text}</p><a href={current.href}>{current.link} →</a></div>
 </div>
 </div>;
}
