"use client";
import { useEffect, useState } from "react";

const cases = [
  {
    id: "leadsai", name: "LeadsAI", category: "Small-business workflow", status: "Prototype",
    problem: "[TODO: describe the specific prospecting or outreach friction you observed, and where you observed it.]",
    role: "I designed and built LeadsAI as an independent software project.",
    build: "A cross-platform lead discovery and outreach workspace. The existing project includes a lead finder and sales-pipeline flows.",
    decisions: "[TODO: describe one real design or technical decision and the tradeoff you considered.]",
    users: "[TODO: say who has tried it, or confirm it has not been used by external users.]",
    image: "/projects/leads-finder.webp", alt: "LeadsAI lead finder interface", caption: "Lead Finder · prospect discovery screen",
    links: [["GitHub", "https://github.com/thacanadian/LeadsAI"]],
  },
  {
    id: "apex-aircraft-care", name: "Apex Aircraft Care + AeroDetail OS", category: "Aviation operations", status: "In development",
    problem: "[TODO: explain the real operational problem you encountered while preparing Apex Aircraft Care and how you noticed it.]",
    role: "I started Apex Aircraft Care and built AeroDetail OS as internal software for the company.",
    build: "Apex is the aircraft appearance company. AeroDetail OS is its internal tool for CRM, quoting, jobs, client records, and sales workflows.",
    decisions: "[TODO: describe one choice you made about what to build into AeroDetail OS and what you left out.]",
    users: "[TODO: clarify who has used AeroDetail OS and whether it supports live customer work.]",
    image: "/projects/aero-dashboard.webp", alt: "AeroDetail OS dashboard interface", caption: "AeroDetail OS · internal operations dashboard",
    links: [["Apex details", "https://github.com/thacanadian/Apex-Aircraft-Care"], ["AeroDetail OS repository", "https://github.com/thacanadian/AeroDetail-OS"]],
  },
  {
    id: "formforge", name: "FormForge", category: "Product validation", status: "In beta",
    problem: "[TODO: describe what fitness or training problem led you to build FormForge, based on your own experience or user conversations.]",
    role: "I built and continue to develop FormForge.",
    build: "A fitness app spanning training, nutrition, recovery, progress, backups, and AI-assisted coaching.",
    decisions: "[TODO: describe a product change made in response to a specific piece of beta feedback.]",
    users: "A private beta has 20+ testers.",
    image: "/projects/formforge-dashboard.webp", alt: "FormForge fitness dashboard interface", caption: "FormForge · dashboard screen",
    links: [["GitHub", "https://github.com/thacanadian/Formforge"]],
  },
];

const more = [
  ["CinePulse", "Adaptive movie discovery prototype", "Prototype", "https://github.com/thacanadian/cinepulse"],
  ["LessonLoop", "Mobile-first lesson recap concept", "Prototype", null],
  ["AeroOps", "Aviation operations platform in development", "Private", null],
  ["Neon City", "Browser-based open-world game experiment", "Prototype", "https://github.com/thacanadian/Neon-City"],
  ["Slice-to-Fit", "Browser game built around a slicing mechanic", "Prototype", "https://github.com/thacanadian/Slice-to-Fit"],
  ["Gravity Shift", "Physics puzzle game with directional gravity", "Prototype", "https://github.com/thacanadian/gravity-shift-game"],
  ["Minecraft Systems", "Java mod and plugin experiments", "Prototype", null],
];

export default function Projects() {
  const [lightbox, setLightbox] = useState(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")), { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return <main className="galleryPage">
    <nav className="galleryNav"><div className="shell"><a href="/">← Noah Krynicki</a><a href="/resume">Resume ↗</a></div></nav>
    <header className="galleryHero shell"><div className="breadcrumb"><a href="/">Home</a> / Projects</div><span className="no">PROJECT ARCHIVE</span><h1>Selected work<br /><em>and experiments.</em></h1><p>Three projects connect business workflows, aviation operations, and product development. The rest of the archive is below.</p><div className="galleryIndex">{cases.map((project) => <a key={project.id} href={`#${project.id}`}>{project.name}</a>)}</div></header>
    <div className="shell">
      {cases.map((project) => <section id={project.id} className="projectDetail caseStudy" key={project.id}>
        <div className="detailHead reveal"><div><span>{project.category} · {project.status}</span><h2>{project.name}</h2></div><div className="caseCopy">
          <div className="caseLine"><b>Problem</b><p>{project.problem}</p></div>
          <div className="caseLine"><b>My role</b><p>{project.role}</p></div>
          <div className="caseLine"><b>What I built</b><p>{project.build}</p></div>
          <div className="caseLine"><b>Decision</b><p>{project.decisions}</p></div>
          <div className="caseLine"><b>Who used it</b><p>{project.users}</p></div>
          <div className="storyLinks">{project.links.map(([label, url]) => <a className="goldLink" href={url} key={url} target="_blank" rel="noreferrer">{label} ↗</a>)}</div>
        </div></div>
        <figure className="shot reveal"><button onClick={() => setLightbox(project.image)} aria-label={`Expand ${project.name} screenshot`}><img src={project.image} alt={project.alt} /></button><figcaption>{project.caption}</figcaption></figure>
      </section>)}
      <section id="more-projects" className="moreArchive"><div className="detailHead"><div><span>OTHER BUILDS</span><h2>More projects</h2></div><p>Smaller experiments and prototypes, collected in one place.</p></div><ul>{more.map(([name, description, status, url]) => <li key={name}><div><h3>{name}</h3><p>{description}</p></div><span>{status}</span>{url && <a href={url} target="_blank" rel="noreferrer" aria-label={`${name} on GitHub`}>GitHub ↗</a>}</li>)}</ul></section>
    </div>
    {lightbox && <div className="lightbox" onClick={() => setLightbox(null)}><button aria-label="Close image">×</button><img src={lightbox} alt="Expanded project interface screenshot" /></div>}
  </main>;
}
