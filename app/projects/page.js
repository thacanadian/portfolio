"use client";
import { useEffect, useState } from "react";

const cases = [
  {
    id: "leadsai", name: "LeadsAI", category: "Small-business workflow", status: "Prototype",
    problem: "[TODO: describe the specific prospecting or outreach friction you observed, and where you observed it.]",
    role: "I built the React Native and Electron app, including integrations with search APIs, account research, and Gmail OAuth outreach.",
    build: "A B2B prospecting and outreach app that has sourced 2,000+ business leads with contact emails and addresses.",
    decisions: "[TODO: describe one real design or technical decision and the tradeoff you considered.]",
    users: "Used by 3 people.",
    image: null, alt: "", caption: "[TODO: add a current LeadsAI screenshot or short demo.]",
    links: [["GitHub", "https://github.com/thacanadian/LeadsAI"]],
  },
  {
    id: "apex-aircraft-care", name: "Apex Aircraft Care + AeroDetail OS", category: "Aviation operations", status: "In development",
    problem: "[TODO: explain the real operational problem you encountered while preparing Apex Aircraft Care and how you noticed it.]",
    role: "I started Apex Aircraft Care and built AeroDetail OS as internal software for the company.",
    build: "Apex is a mobile aircraft detailing venture. I built its website, pricing, operating procedures, client communication workflows, and CRM pipeline. AeroDetail OS supports its CRM, quoting, jobs, client records, and sales work. About 200 B2B prospecting touches generated roughly 25 replies, 10 calls, 5 meetings, 2 quotes, and 2 jobs.",
    decisions: "[TODO: describe one choice you made about what to build into AeroDetail OS and what you left out.]",
    users: "[TODO: clarify who has used AeroDetail OS and whether it supports live customer work.]",
    image: "/projects/aero-dashboard.webp", alt: "AeroDetail OS dashboard interface", caption: "AeroDetail OS · internal operations dashboard",
    links: [["Apex details", "https://github.com/thacanadian/Apex-Aircraft-Care"], ["AeroDetail OS repository", "https://github.com/thacanadian/AeroDetail-OS"]],
  },
  {
    id: "formforge", name: "FormForge", category: "Product validation", status: "In beta",
    problem: "[TODO: describe what content creation or workflow problem led you to build FormForge, based on your experience or user conversations.]",
    role: "I built the React Native app, adding account features and integrations with OpenAI, Gmail, REST APIs, OAuth, and payments.",
    build: "An AI content and workflow automation app.",
    decisions: "[TODO: describe a product change made in response to a specific piece of beta feedback.]",
    users: "20+ beta testers.",
    image: null, alt: "", caption: "[TODO: add a screenshot of the current AI content and workflow app.]",
    links: [["GitHub", "https://github.com/thacanadian/Formforge"]],
  },
];

const more = [
  ["CinePulse", "Adaptive movie discovery prototype", "Prototype", "https://github.com/thacanadian/cinepulse"],
  ["LessonLoop", "Mobile-first lesson recap concept", "Prototype", "mailto:noahwkry@gmail.com?subject=LessonLoop%20prototype", "Details on request"],
  ["AeroOps", "Aviation operations platform in development", "Private", "https://github.com/thacanadian/aeroops-control", "Private repository"],
  ["Neon City", "Browser-based open-world game experiment", "Prototype", "https://github.com/thacanadian/Neon-City"],
  ["Slice-to-Fit", "Browser game built around a slicing mechanic", "Prototype", "https://github.com/thacanadian/Slice-to-Fit"],
  ["Gravity Shift", "Physics puzzle game with directional gravity", "Prototype", "https://github.com/thacanadian/gravity-shift-game"],
  ["Minecraft Systems", "Java mod and plugin experiments", "Prototype", "mailto:noahwkry@gmail.com?subject=Minecraft%20Systems%20projects", "Details on request"],
  ["Casper", "Privacy-focused AI assistant in development", "In development", "https://github.com/thacanadian/casper"],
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
        {project.image ? <figure className="shot reveal"><button onClick={() => setLightbox(project.image)} aria-label={`Expand ${project.name} screenshot`}><img src={project.image} alt={project.alt} /></button><figcaption>{project.caption}</figcaption></figure> : <div className="projectMediaTodo reveal">{project.caption}</div>}
      </section>)}
      <section id="more-projects" className="moreArchive"><div className="detailHead"><div><span>OTHER BUILDS</span><h2>More projects</h2></div><p>Smaller experiments and prototypes, collected in one place.</p></div><ul>{more.map(([name, description, status, url, linkLabel]) => <li key={name}><div><h3>{name}</h3><p>{description}</p></div><span>{status}</span><a href={url} target={url.startsWith("mailto:") ? undefined : "_blank"} rel={url.startsWith("mailto:") ? undefined : "noreferrer"} aria-label={`${linkLabel || "GitHub"} for ${name}`}>{linkLabel || "GitHub"} ↗</a></li>)}</ul></section>
    </div>
    {lightbox && <div className="lightbox" onClick={() => setLightbox(null)}><button aria-label="Close image">×</button><img src={lightbox} alt="Expanded project interface screenshot" /></div>}
  </main>;
}
