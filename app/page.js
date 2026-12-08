"use client";
import { useEffect } from "react";

const featured = [
  {
    id: "leadsai",
    title: "LeadsAI",
    eyebrow: "Small-business workflow",
    intro: "I built a lead discovery and outreach app that has sourced 2,000+ business leads and been used by three people.",
    image: null,
    imageAlt: "",
    caption: "[TODO: add a current LeadsAI screenshot or short demo.]",
    role: "I built the React Native and Electron app, integrating search APIs, account research, and Gmail OAuth outreach.",
    decisions: "[TODO: explain one important product decision or tradeoff.]",
    users: "Used by 3 people. The project has sourced 2,000+ business leads with contact emails and addresses.",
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
    role: "I started Apex Aircraft Care, then built AeroDetail OS to support the company’s operations.",
    decisions: "[TODO: describe one choice you made about what to build into AeroDetail OS and what you left out.]",
    users: "[TODO: clarify who has used AeroDetail OS and whether it supports live customer work.]",
    status: "In development",
    className: "featuredAviation",
    link: "/projects#apex-aircraft-care",
  },
  {
    id: "formforge",
    title: "FormForge",
    eyebrow: "Product validation",
    intro: "An AI content and workflow automation app tested by 20+ beta users.",
    image: null,
    imageAlt: "",
    caption: "[TODO: add a screenshot of the current AI content and workflow app.]",
    role: "I built the React Native app, adding user accounts and integrations with OpenAI, Gmail, REST APIs, OAuth, and payments.",
    decisions: "[TODO: describe one product change made after specific beta feedback, and what feedback led to it.]",
    users: "20+ beta users.",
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
      <h1>I’m Noah, a Fort Worth manager who builds software for problems I’ve seen at work.</h1>
      <div className="heroBottom"><div>
        <p>I’m looking for implementation, product operations, and technical customer success roles where I can understand a team’s workflow, improve the tools around it, and help people use them.</p>
        <div className="heroCtas"><a className="button" href="#work">Selected work ↓</a><a className="button alt" href="/resume">Resume ↗</a><a className="button alt" href="mailto:noahwkry@gmail.com">Email ↗</a></div>
      </div></div>
      <div className="heroIndex"><span>FORT WORTH / DFW, TX</span><span>OPEN TO LOCAL, HYBRID, OR REMOTE ROLES</span><a href="https://www.linkedin.com/in/noah-krynicki-48513b312/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
    </header>

    <section id="work" className="work"><div className="shell">
      <div className="head reveal"><div><h2>Selected work</h2></div><p>Three projects that connect business workflows, aviation, and product development.</p></div>
      <div className="featuredList">{featured.map((project) => <article className={`featuredStory ${project.className} reveal`} id={project.id} key={project.id}>
        <div className={`featuredMedia ${project.image ? "" : "featuredMediaMissing"}`}>{project.image ? <img src={project.image} alt={project.imageAlt} /> : <div className="mediaTodo">{project.caption}</div>}{project.image && <p>{project.caption}</p>}</div>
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
        <div className="row rowAndy"><span>APR 2025 — NOW</span><div><h3>Andy’s Frozen Custard</h3><p>Manager</p></div><em>Lead shifts of 4–7 in a store serving 400–600 guests daily, with a 22–30 person team. Trained 24+ employees, including managers-in-training and assistant general managers. Support $25K–$35K in weekly sales and oversee about $1K in daily till controls. Keep labor near 20% of sales and about 20 hours under budget. Supported 15% year-over-year sales growth. Partnered with the GM on labor savings and waste control during a period with 20% year-over-year net profit growth from October 2025 to October 2026. <strong>[TODO: add one specific training example and one operating problem you solved.]</strong></em></div>
        <div className="row"><span>JUN 2026 — NOW</span><div><h3>Apex Aircraft Care</h3><p>Founder</p></div><em>Launched a mobile aircraft detailing venture and built its website, pricing, operating procedures, client communication workflows, and monday.com CRM pipeline. About 200 B2B prospecting touches generated roughly 25 replies, 10 calls, 5 meetings, 2 quotes, and 2 jobs. <strong>[TODO: add what led you to start Apex and one lesson from those early customer conversations.]</strong></em></div>
        <div className="row"><span>2025 — NOW</span><div><h3>Self-directed projects</h3><p>Software projects</p></div><em>Build and iterate on FormForge, an AI content and workflow app with 20+ beta testers, and LeadsAI, a B2B prospecting app used by 3 people that has sourced 2,000+ leads.</em></div>
        <div className="row"><span>PROJECT-BASED</span><div><h3>Startup Web Development</h3><p>Independent</p></div><em>Supported 2–3 early-stage ventures with website development and related technical work, without publishing client details. [TODO: clarify your role, services, and one example you can share publicly.]</em></div>
        <div className="row"><span>VOLUNTEER</span><div><h3>Technical Production &amp; IT Support</h3><p>Church technology team</p></div><em>Troubleshoot audio, projection, hardware, and connectivity issues during live events under time pressure. [TODO: add one specific technical issue you resolved.]</em></div>
        <div className="row"><span>OCT 2024 — FEB 2026</span><div><h3>Raising Cane’s</h3><p>Trainer and Customer Service Team Member</p></div><em>Trained and onboarded 50+ employees across service and kitchen operations, recognized among top performers, and resolved customer and team issues. <strong>[TODO: confirm these dates because they overlap with Andy’s starting April 2025.]</strong></em></div>
      </div>
    </div></section>

    <section id="about"><div className="shell">
      <div className="head light reveal"><div><h2>About</h2></div></div>
      <div className="aboutGrid"><div className="portrait reveal"><img src="/noah-krynicki.webp" alt="Noah Krynicki" /></div><div className="copy reveal">
        <p className="lead">I work in a busy store, started an aviation service business, and build software around the work I know.</p>
        <p>At Andy’s Frozen Custard, I lead shifts and help solve the problems that interrupt a team’s day. With Apex Aircraft Care, I’m building an aviation appearance business and AeroDetail OS, an internal tool for its work. [TODO: add your personal reason for starting Apex and what you learned from connecting the business to the software.]</p>
        <p>I’m completing a B.S. in Business Administration, Business Management at Western Governors University, expected 2028. Texas real estate sales agent licensing is in progress.</p>
        <p className="locationLine">Based in Fort Worth / DFW, Texas. Open to local, hybrid, and remote roles. <a href="https://www.linkedin.com/in/noah-krynicki-48513b312/" target="_blank" rel="noreferrer">LinkedIn ↗</a></p>
      </div></div>
    </div></section>

    <section className="moreProjects"><div className="shell"><div className="head light reveal"><div><h2>More projects</h2></div><p>Other software projects and experiments live in the full archive.</p></div><a className="galleryCta" href="/projects">Browse the project archive ↗</a></div></section>

    <section id="contact" className="contact shell"><span className="no reveal">CONTACT</span><h2 className="reveal">Looking for a teammate<br /><em>who can make it work?</em></h2><p className="reveal">I’m pursuing implementation, product operations, and technical customer success roles. Email is the best way to reach me, and I aim to reply within one business day.</p><div className="buttons reveal"><a className="button" href="mailto:noahwkry@gmail.com">Email Noah ↗</a><a className="button alt" href="/resume">Resume ↓</a><a className="button alt" href="https://www.linkedin.com/in/noah-krynicki-48513b312/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></section>
    <footer className="footer shell"><strong>NK</strong><span>© 2026 Noah Krynicki</span><span><a href="/privacy">Privacy</a> · <a href="https://github.com/thacanadian">GitHub</a> · <a href="#top">Back to top ↑</a></span></footer>
    <div className="mobileCta"><a href="#work">Work ↓</a><a href="mailto:noahwkry@gmail.com">Email ↗</a></div>
  </main>;
}
