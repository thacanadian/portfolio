"use client";
import { useEffect } from "react";

const featured = [
  {
    id: "leadsai",
    title: "LeadsAI",
    eyebrow: "Small-business workflow",
    intro: "A workspace for moving from prospect research to outreach.",
    image: "/projects/leads-finder.webp",
    imageAlt: "LeadsAI lead finder interface showing prospect discovery",
    caption: "Lead Finder · prospect discovery screen",
    role: "I designed and built LeadsAI as an independent software project.",
    decisions: "[TODO: explain one important product decision or tradeoff.]",
    users: "[TODO: say who has used or tested LeadsAI, or state that it has not had external users.]",
    status: "Prototype",
    className: "featuredLeads",
    link: "/projects#leadsai",
  },
  {
    id: "apex-aircraft-care",
    title: "Apex Aircraft Care + AeroDetail OS",
    eyebrow: "Aviation operations",
    intro: "Apex is the aircraft appearance company. AeroDetail OS is the internal software built to organize its work.",
    image: "/projects/aero-dashboard.webp",
    imageAlt: "AeroDetail OS dashboard interface",
    caption: "AeroDetail OS · internal operations dashboard",
    role: "I started Apex Aircraft Care and built AeroDetail OS to support its operations.",
    decisions: "[TODO: describe a real workflow problem you observed and one choice you made while building the internal tool.]",
    users: "[TODO: clarify who has used AeroDetail OS and whether it is currently used in live operations.]",
    status: "In development",
    className: "featuredAviation",
    link: "/projects#apex-aircraft-care",
  },
  {
    id: "formforge",
    title: "FormForge",
    eyebrow: "Product validation",
    intro: "A fitness app covering training, nutrition, recovery, progress, backups, and AI-assisted coaching.",
    image: "/projects/formforge-dashboard.webp",
    imageAlt: "FormForge fitness dashboard interface",
    caption: "FormForge · dashboard screen",
    role: "I built and continue to develop FormForge.",
    decisions: "[TODO: describe one change made after beta feedback, with the user feedback or observation that led to it.]",
    users: "A private beta has 20+ testers.",
    status: "In beta",
    className: "featuredFormforge",
    link: "/projects#formforge",
  },
];

export default function Home() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")), { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((element) => io.observe(element));
    const scroll = () => {
      const doc = document.documentElement;
      const progress = document.querySelector("#progress");
      if (progress) progress.style.width = `${(doc.scrollTop / (doc.scrollHeight - doc.clientHeight || 1)) * 100}%`;
    };
    addEventListener("scroll", scroll, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", scroll); };
  }, []);

  return <main>
    <div id="progress" />
    <nav className="nav shell" aria-label="Main navigation">
      <a className="brand" href="#top" aria-label="Noah Krynicki home">NK</a>
      <div className="navlinks"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#about">About</a><a href="#contact">Contact</a></div>
      <div className="navright"><a className="resume" href="/resume">Resume ↓</a></div>
    </nav>

    <header id="top" className="hero shell">
      <div className="availability"><i /> IMPLEMENTATION · PRODUCT OPERATIONS · TECHNICAL CUSTOMER SUCCESS</div>
      <h1>I’m Noah, a shift manager in Fort Worth who builds software for problems I’ve seen at work.</h1>
      <div className="heroBottom"><div>
        <p>I’m looking for implementation, product operations, and technical customer success roles where I can understand a team’s workflow, improve the tools around it, and help people use them.</p>
        <div className="heroCtas"><a className="button" href="#work">Selected work ↓</a><a className="button alt" href="/resume">Resume ↗</a><a className="button alt" href="mailto:noahwkry@gmail.com">Email ↗</a></div>
      </div></div>
      <div className="heroIndex"><span>FORT WORTH / DFW, TX</span><span>OPEN TO LOCAL, HYBRID, OR REMOTE ROLES</span><a href="https://www.linkedin.com/in/noah-krynicki-48513b312/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
    </header>

    <section id="work" className="work"><div className="shell">
      <div className="head reveal"><div><h2>Selected work</h2></div><p>Three projects that connect business workflows, aviation, and product development.</p></div>
      <div className="featuredList">{featured.map((project) => <article className={`featuredStory ${project.className} reveal`} id={project.id} key={project.id}>
        <div className="featuredMedia"><img src={project.image} alt={project.imageAlt} /><p>{project.caption}</p></div>
        <div className="featuredCopy"><span className="storyEyebrow">{project.eyebrow}</span><h3>{project.title}</h3><p className="storyIntro">{project.intro}</p>
          <dl><div><dt>My role</dt><dd>{project.role}</dd></div><div><dt>Decision</dt><dd>{project.decisions}</dd></div><div><dt>Who used it</dt><dd>{project.users}</dd></div><div><dt>Status</dt><dd>{project.status}</dd></div></dl>
          <div className="storyLinks"><a href={project.link}>{project.id === "apex-aircraft-care" ? "Read the aviation case study ↓" : "Read the case study ↓"}</a></div>
        </div>
      </article>)}</div>
      <a className="galleryCta" href="/projects">More projects ↗</a>
    </div></section>

    <section id="experience" className="experience"><div className="shell">
      <div className="head light reveal"><div><h2>Experience</h2></div><p>People, process, and technical support in day-to-day work.</p></div>
      <div className="timeline reveal">
        <div className="row rowAndy"><span>2025 — NOW</span><div><h3>Andy’s Frozen Custard</h3><p>Manager</p></div><em>Lead shifts of 4–7, train teammates, and resolve customer and operating problems in a high-volume environment serving hundreds of guests each day. <strong>[TODO: add one specific training example and one specific operating problem you solved.]</strong></em></div>
        <div className="row"><span>2026 — NOW</span><div><h3>Apex Aircraft Care</h3><p>Founder</p></div><em>Started an aviation appearance business and developed its service approach, customer outreach, and internal operating tools. [TODO: add the reason you started Apex and one concrete early customer or operations lesson.]</em></div>
        <div className="row"><span>2025 — NOW</span><div><h3>Self-directed projects</h3><p>Software projects</p></div><em>Build and iterate on software projects, including FormForge, LeadsAI, and AeroDetail OS.</em></div>
        <div className="row"><span>PROJECT-BASED</span><div><h3>Startup Web Development</h3><p>Independent</p></div><em>Supported 2–3 early-stage ventures with website development and related technical work, without publishing client details. [TODO: clarify your role, services, and one example you can share publicly.]</em></div>
        <div className="row"><span>VOLUNTEER</span><div><h3>Technical Production &amp; IT Support</h3><p>Church technology team</p></div><em>Helped troubleshoot AV routing, servers, POS and payment hardware, routers, accounts, and end-user support. [TODO: add one concrete example of a technical issue you resolved.]</em></div>
        <div className="row"><span>2025 — 2026</span><div><h3>Raising Cane’s</h3><p>Trainer</p></div><em>Promoted to Trainer and onboarded teammates across customer service and kitchen operations. [TODO: confirm the 2025–2026 dates because they overlap with Andy’s.]</em></div>
      </div>
    </div></section>

    <section id="about"><div className="shell">
      <div className="head light reveal"><div><h2>About</h2></div></div>
      <div className="aboutGrid"><div className="portraitPlaceholder reveal" role="img" aria-label="Portrait photo of Noah to be added"><span>PHOTO TO ADD</span><p>[TODO: provide a portrait photo to host on the site.]</p></div><div className="copy reveal">
        <p className="lead">I work in a busy store, started an aviation service business, and build software around the work I know.</p>
        <p>At Andy’s Frozen Custard, I lead shifts and help solve the problems that interrupt a team’s day. With Apex Aircraft Care, I’m building an aviation appearance business and AeroDetail OS, an internal tool for its work. [TODO: add your personal reason for starting Apex and what you learned from connecting the business to the software.]</p>
        <p>I’m completing a Bachelor of Business Administration at Western Governors University, expected May 2028. Texas real estate sales agent licensing is in progress.</p>
        <p className="locationLine">Based in Fort Worth / DFW, Texas. Open to local, hybrid, and remote roles. <a href="https://www.linkedin.com/in/noah-krynicki-48513b312/" target="_blank" rel="noreferrer">LinkedIn ↗</a></p>
      </div></div>
    </div></section>

    <section className="moreProjects"><div className="shell"><div className="head light reveal"><div><h2>More projects</h2></div><p>Games and experiments live in the full archive.</p></div><a className="galleryCta" href="/projects">Browse the project archive ↗</a></div></section>

    <section id="contact" className="contact shell"><span className="no reveal">CONTACT</span><h2 className="reveal">Looking for a teammate<br /><em>who can make it work?</em></h2><p className="reveal">I’m pursuing implementation, product operations, and technical customer success roles. Email is the best way to reach me, and I aim to reply within one business day.</p><div className="buttons reveal"><a className="button" href="mailto:noahwkry@gmail.com">Email Noah ↗</a><a className="button alt" href="/resume">Resume ↓</a><a className="button alt" href="https://www.linkedin.com/in/noah-krynicki-48513b312/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></section>
    <footer className="footer shell"><strong>NK</strong><span>© 2026 Noah Krynicki</span><span><a href="/privacy">Privacy</a> · <a href="https://github.com/thacanadian">GitHub</a> · <a href="#top">Back to top ↑</a></span></footer>
    <div className="mobileCta"><a href="#work">Work ↓</a><a href="mailto:noahwkry@gmail.com">Email ↗</a></div>
  </main>;
}
