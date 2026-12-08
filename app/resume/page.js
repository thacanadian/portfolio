"use client";

const sectionStyle = { marginTop: 28 };
const headingStyle = { marginBottom: 8, fontSize: 15, letterSpacing: ".1em", textTransform: "uppercase" };
const jobStyle = { margin: "18px 0 5px", fontSize: 16 };
const bodyStyle = { margin: 0, color: "#3f474c", lineHeight: 1.65 };

export default function Resume() {
  return (
    <main className="resumePage" style={{ background: "#efece3", minHeight: "100vh", color: "#10161b", fontFamily: "Arial, sans-serif", padding: "48px 20px" }}>
      <article style={{ maxWidth: 900, margin: "0 auto", background: "#fffdf7", padding: "clamp(28px,6vw,64px)", boxShadow: "0 20px 70px rgba(16,22,27,.12)" }}>
        <nav className="resumeActions" aria-label="Résumé actions" style={{ display: "flex", justifyContent: "space-between", gap: 20 }}>
          <a href="/" style={{ fontSize: 12, letterSpacing: ".12em" }}>← PORTFOLIO</a>
          <button type="button" onClick={() => window.print()} style={{ border: 0, background: "transparent", cursor: "pointer", fontSize: 12, letterSpacing: ".12em" }}>PRINT / SAVE PDF ↓</button>
        </nav>
        <header style={{ borderBottom: "2px solid #10161b", paddingBottom: 24, marginBottom: 26 }}>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(42px,7vw,72px)", fontWeight: 400, letterSpacing: "-.04em", margin: "22px 0 8px" }}>Noah Krynicki</h1>
          <p style={{ margin: "0 0 12px", color: "#596166" }}>Implementation · Product Operations · Technical Customer Success</p>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7 }}>Fort Worth / DFW, Texas · <a href="mailto:noahwkry@gmail.com">noahwkry@gmail.com</a> · <a href="https://github.com/thacanadian">GitHub</a> · <a href="https://www.linkedin.com/in/noah-krynicki-48513b312/">LinkedIn</a></p>
        </header>
        <section><h2 style={headingStyle}>Relevant Skills</h2><p style={bodyStyle}>Customer support · Team training · Shift leadership · Workflow improvement · Software implementation · JavaScript · TypeScript · Go · Python · React · React Native · APIs · GitHub · Vercel · Microsoft 365 · Google Workspace</p></section>
        <section style={sectionStyle}><h2 style={headingStyle}>Selected Projects</h2>
          <h3 style={jobStyle}>Apex Aircraft Care + AeroDetail OS — Founder and internal software project</h3><p style={bodyStyle}>Started an aircraft appearance business in DFW and built internal software to support its CRM, quoting, jobs, client records, and sales workflows.</p>
          <h3 style={jobStyle}>LeadsAI — Software project</h3><p style={bodyStyle}>Built a cross-platform lead discovery and outreach workspace with lead-finding and pipeline flows.</p>
          <h3 style={jobStyle}>FormForge — Software project · In beta</h3><p style={bodyStyle}>Built a fitness app spanning training, nutrition, recovery, progress, backups, and AI-assisted coaching. A private beta has 20+ testers.</p>
        </section>
        <section style={sectionStyle}><h2 style={headingStyle}>Experience</h2>
          <h3 style={jobStyle}>Andy’s Frozen Custard — Manager · 2025–Present</h3><p style={bodyStyle}>Lead shifts of 4–7, train teammates, and resolve customer and operating problems in a high-volume environment serving hundreds of guests each day. Provide hands-on support for point-of-sale and payment hardware, connectivity, employee accounts, and other store technology.</p>
          <h3 style={jobStyle}>Raising Cane’s — Trainer · 2025–2026</h3><p style={bodyStyle}>Trained teammates across customer service and kitchen operations in a high-volume restaurant environment.</p>
          <h3 style={jobStyle}>Startup Web Development — Independent, project-based</h3><p style={bodyStyle}>Supported 2–3 early-stage ventures with website development and related technical work.</p>
          <h3 style={jobStyle}>Technical Production &amp; IT Support — Church technology team, volunteer</h3><p style={bodyStyle}>Helped troubleshoot AV routing, servers, POS and payment hardware, routers, accounts, and end-user support.</p>
        </section>
        <section style={sectionStyle}><h2 style={headingStyle}>Education</h2><p style={bodyStyle}><strong>Bachelor of Business Administration</strong> — Western Governors University, in progress · Expected May 2028</p><p style={{ ...bodyStyle, marginTop: 8 }}>Texas real estate sales agent licensing requirements — in progress.</p></section>
      </article>
    </main>
  );
}
