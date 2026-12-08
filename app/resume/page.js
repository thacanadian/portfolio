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
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7 }}>Fort Worth, Texas · <a href="mailto:noahwkry@gmail.com">noahwkry@gmail.com</a> · <a href="https://github.com/thacanadian">GitHub</a> · <a href="https://www.linkedin.com/in/noah-krynicki-48513b312/">LinkedIn</a></p>
        </header>
        <section><h2 style={headingStyle}>Professional Summary</h2><p style={bodyStyle}>Software developer and operations leader combining API integrations, AI automation, B2B outreach, and customer support. Trained 70+ employees, built software tested by 20+ users, and lead operations supporting $25K–$35K in weekly sales.</p></section>
        <section style={sectionStyle}><h2 style={headingStyle}>Experience</h2>
          <h3 style={jobStyle}>Manager (promoted from Associate) — Andy’s Frozen Custard · Apr 2025–Present</h3><p style={bodyStyle}>Support $25K–$35K in weekly sales and oversee about $1K in daily till controls. Partnered with the GM on labor savings and waste control during a period with 20% year-over-year net profit growth from October 2025 to October 2026. Maintain a near-20% labor-to-sales ratio and about 20 labor hours under budget, and supported 15% year-over-year sales growth. Trained 24+ employees, including managers-in-training and assistant general managers, while leading a team of 22–30 serving 400–600 guests daily. Lead shifts of 4–7 and serve as Manager on Duty on assigned shifts.</p>
          <h3 style={jobStyle}>Founder — Apex Aircraft Care · Jun 2026–Present</h3><p style={bodyStyle}>Launched a mobile aircraft detailing venture in DFW. Built its website, pricing, operating procedures, client communication workflows, and monday.com CRM pipeline. About 200 B2B prospecting touches generated roughly 25 replies, 10 calls, 5 meetings, 2 quotes, and 2 jobs.</p>
          <h3 style={jobStyle}>Trainer and Customer Service Team Member — Raising Cane’s · Oct 2024–Feb 2026</h3><p style={bodyStyle}>Trained and onboarded 50+ employees across service and kitchen operations, earned recognition among top performers, and resolved customer and team issues.</p>
        </section>
        <section style={sectionStyle}><h2 style={headingStyle}>Technical Projects</h2>
          <h3 style={jobStyle}>FormForge — Fitness planning and tracking</h3><p style={bodyStyle}>Built a fitness app combining workout plans, calorie tracking, nutrition planning, and weekly check-ins. Tested by 20+ beta users.</p>
          <h3 style={jobStyle}>LeadsAI — B2B prospecting and outreach automation</h3><p style={bodyStyle}>Sourced 2,000+ business leads with contact emails and addresses. Built React Native and Electron software used by 3 people, integrating search APIs, account research, and Gmail OAuth outreach.</p>
          <h3 style={jobStyle}>Apex Aircraft Care + AeroDetail OS — Aviation operations</h3><p style={bodyStyle}>Apex is the aircraft detailing venture. AeroDetail OS is its internal sales and operations application.</p>
          <h3 style={jobStyle}>Casper — Privacy-focused AI assistant · In development</h3><p style={bodyStyle}>Building a personal AI assistant. Personally tested Gmail sending, document creation, and Monday CRM updates. Work includes API permissions, coding, AI-assisted development, and troubleshooting. GitHub access is still being tested; cross-chat memory needs improvement.</p>
        </section>
        <section style={sectionStyle}><h2 style={headingStyle}>Additional Experience</h2>
          <h3 style={jobStyle}>Volunteer, AV and Technology Support — Church</h3><p style={bodyStyle}>Troubleshoot audio, projection, hardware, and connectivity issues during live events under time pressure.</p>
        </section>
        <section style={sectionStyle}><h2 style={headingStyle}>Skills</h2><p style={bodyStyle}>Go · React · React Native · Electron · Python fundamentals · REST APIs · OAuth · Gmail API · OpenAI API · Web scraping · GitHub · Windows · WSL · Ollama · Vercel · Netlify · Issue triage · Root-cause analysis · Bug reproduction · Technical documentation · User support · Customer onboarding · Escalation resolution · Training · CRM · Account research · Lead generation · Outbound outreach · KPI tracking · Workflow automation · Standard operating procedures</p></section>
        <section style={sectionStyle}><h2 style={headingStyle}>Education</h2><p style={bodyStyle}><strong>B.S. Business Administration, Business Management</strong> — Western Governors University · Planned start May 2027; expected August 2028<br />Business Management coursework — Liberty University; associate degree not awarded<br />Harvard CS50 coursework · High school diploma, 2026 (dual enrollment)</p></section>
      </article>
    </main>
  );
}
