"use client";
import {useState} from "react";
const interests = [
 {name:"Software", heading:"I build tools around work I actually do.", text:"LeadsAI grew out of prospecting for my own business. AeroDetail OS helps me manage Apex’s leads, quotes, and jobs. I’m looking to bring that practical approach into a software role.", href:"/projects#leadsai", link:"Explore LeadsAI"},
 {name:"AI", heading:"I want AI to do useful work.", text:"With CASPER, I connect an assistant to Gmail, documents, and Monday CRM. My work includes API permissions, coding, AI-assisted development, and testing. GitHub access and memory across chats still need work.", href:"/projects#casper", link:"Explore CASPER"},
 {name:"Fintech", heading:"I want to bring that experience into finance.", text:"At Andy’s, I work with till controls, labor costs, and business performance. At Apex, I built pricing and quoting workflows. I’m interested in applying my software and integration experience to financial products while learning the industry.", href:"#experience", link:"See my operations experience"}
];
export default function CareerText(){
 const [active,setActive]=useState(0);
 const current=interests[active];
 return <div className="careerText">
 <p className="label">Choose an interest to explore</p>
 <div className="wordChoices" role="group" aria-label="Career interests">
 {interests.map((item,index)=><button key={item.name} type="button" aria-pressed={active===index} aria-controls="career-answer" onClick={()=>setActive(index)}>{item.name}<span aria-hidden="true">↗</span></button>)}
 </div>
 <div id="career-answer" className="careerAnswer" aria-live="polite" aria-atomic="true">
 <div key={current.name} className="careerAnswerText"><h3>{current.heading}</h3><p>{current.text}</p><a href={current.href}>{current.link} →</a></div>
 </div>
 </div>;
}
