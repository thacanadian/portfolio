const projects = [
  {name:"Apex Aircraft Care", category:"Business · Aviation", description:"A mobile detailing venture and its internal operations tools.", id:"apex-aircraft-care", icon:"plane"},
  {name:"LeadsAI", category:"Prospecting · Automation", description:"A lead research and outreach app used by three people.", id:"leadsai", icon:"leads"},
  {name:"FormForge", category:"Fitness · AI", description:"Workout and nutrition planning with weekly check-ins.", id:"formforge", icon:"fitness"},
  {name:"CASPER", category:"Android · AI", description:"A local-first assistant for voice and connected workflows.", id:"casper", icon:"spark"},
];
function Mark({type}) {
  const paths = {
    plane: <><path d="M12 33l13-5 13-18 4 1-6 17 12 5-1 3-14-2-8 9-3-1 4-9-12 3z"/></>,
    leads: <><path d="M11 42h35M14 36l9-10 8 5 13-17"/><circle cx="23" cy="26" r="2"/><circle cx="31" cy="31" r="2"/><circle cx="44" cy="14" r="2"/></>,
    fitness: <><path d="M17 21v14m5-18v22m13-22v22m5-18v14M22 28h13M12 25v6m33-6v6"/></>,
    spark: <><path d="M37 15a17 17 0 1 0 0 26"/><path d="M37 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></>,
  };
  return <svg viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>;
}
export default function MobileWork() {
  return <div className="mobileWork">
    {projects.map((p,i)=><a key={p.id} href={`/projects#${p.id}`} className={`mobileProject mobileProject-${p.icon}`}>
      <span className="projectMark"><Mark type={p.icon}/></span>
      <span className="mobileProjectCopy"><small>{p.category}</small><strong>{p.name}</strong><span>{p.description}</span></span>
      <span className="projectArrow" aria-hidden="true">↗</span>
    </a>)}
    <a className="mobileArchive" href="/projects">All project case studies <span aria-hidden="true">→</span></a>
  </div>;
}
