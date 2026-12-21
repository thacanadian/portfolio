const highlights = [
  ["20+", "FormForge testers", "formforge"],
  ["2,000+", "LeadsAI prospects", "leadsai"],
  ["2", "Apex jobs", "apex-aircraft-care"]
];
export default function HeroProof() {
  return <div className="heroProof" aria-label="Project highlights">
    {highlights.map(([number,label,id])=><a key={id} href={'#'+id}>
      <strong>{number}</strong><span>{label} <span aria-hidden="true">↘</span></span>
    </a>)}
  </div>;
}
