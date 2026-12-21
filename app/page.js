import Shell, {ContactLinks} from './PortfolioShell';
import CareerText from './CareerText';
import MobileIntro from './MobileIntro';
import HeroHeadline from './HeroHeadline';
import HeroProof from './HeroProof';
import ProjectHighlights from './ProjectHighlights';
import {more} from './project-data';
export default function Home(){return <Shell>
<MobileIntro/>
<header className="intro desktopIntro">
<p className="label">Technical implementation · Customer success</p>
<HeroHeadline/>
<p className="lede">I’m Noah, a manager and founder who builds software for real operations, from aircraft service quotes to fitness planning.</p>
<p>I’m pursuing technical implementation and customer success roles, with an interest in fintech.</p>
<div className="heroActions"><a className="button" href="#work">See the projects ↓</a><a href="#about">About me →</a></div>
<HeroProof/>
</header>
<ProjectHighlights/>
<section id="career-focus"><h2>Where I want to go next</h2><p>I’m pursuing technical implementation and customer success roles. My interests in product operations and fintech shape the kinds of teams I want to support.</p><CareerText/></section>

<section aria-labelledby="path"><h2 id="path">How I got here</h2><ol className="career"><li><span>Age 8</span><p>Started with Minecraft coding and mod packs, followed by small games using Blender, JavaScript, and HTML.</p></li><li><span>Oct 2024</span><p>Joined Raising Cane’s; trained and onboarded 50+ employees during my time there.</p></li><li><span>Apr 2025</span><p>Joined Andy’s. Promoted from Associate to Manager about three or four months later.</p></li><li><span>Jun 2026</span><p>Started Apex Aircraft Care. Built prospecting and internal tools around the business.</p></li><li><span>May 2027 · planned</span><p>Plan to start Business Administration at WGU, with expected completion in August 2028.</p></li></ol></section>
<section id="experience"><h2>Experience</h2><article className="job"><p className="label">Apr 2025–present</p><h3>Andy’s Frozen Custard</h3><p>Manager · promoted from Associate</p><p>I train teammates, standardize procedures, resolve customer escalations, and serve as Manager on Duty on my assigned shifts. Our 22–30 person team serves 400–600 customers daily.</p><ul><li>Trained 24+ employees, including 3 managers-in-training and 2 assistant general managers.</li><li>Support $25K–$35K in weekly sales and oversee $1K in daily till controls.</li><li>Achieved 20% year-over-year net profit growth from October 2025 to October 2026 in partnership with the GM, through labor savings and waste control.</li><li>Maintain a near-20% labor-to-sales ratio and about 20 labor hours under budget; supported 15% year-over-year sales growth.</li></ul></article>
<article className="job"><p className="label">Jun 2026–present</p><h3>Apex Aircraft Care · Founder</h3><p>I researched aviation accounts and managed outreach in monday.com CRM. I built the website, pricing, operating procedures, and client communication workflows for a mobile detailing venture.</p></article><article className="job"><p className="label">Oct 2024–Feb 2026</p><h3>Raising Cane’s · Trainer</h3><p>I trained and onboarded 50+ employees across service and kitchen, earned recognition among top performers, and resolved customer and team issues.</p></article><article className="job"><p className="label">Volunteer</p><h3>Church AV and technology support</h3><p>I troubleshoot audio, projection, hardware, and connectivity during live events under time pressure.</p></article></section>
<section><h2>Education</h2><p>WGU · B.S. Business Administration (Business Management) · planned start May 2027; expected completion August 2028.</p><p>Business Management coursework at Liberty University; associate degree not awarded.</p><p>Harvard CS50 coursework · High school diploma, 2026 (dual enrollment).</p></section>
<section id="about"><h2>A little more about me</h2><div className="about"><img src="/noah-krynicki.webp" alt="Noah Krynicki wearing a navy suit outdoors" width="400" height="400" loading="lazy"/><div><p>I started making things on a computer when I was eight. Minecraft mods led to small games, and later to tools I could use in a business.</p><p>I chose aviation because I saw an underserved opportunity in aircraft care. Starting Apex gave my software projects a practical purpose: finding prospects and keeping track of the work.</p><p>I’m competitive. I want to make what I build better, and I’m willing to work through the setup, testing, and troubleshooting that takes.</p></div></div></section>
<section><h2>More projects</h2><ul className="other">{more.map(([n,d,s,u])=><li key={n} className={n==="AeroOps"?"moreAeroOps":undefined}>{n==="AeroOps"&&<img src="/projects/aeroops.png" alt="AeroOps project cover" loading="lazy"/>}<a href={u}>{n}</a><span>{d}{n==='AeroOps'?' · Private repository':''}</span><small>{s}</small></li>)}</ul><a href="/projects">Full project archive →</a></section>
<section className="currently"><h2>Currently</h2><p>Working on CASPER and pursuing technical implementation and customer success roles, especially in fintech and operational software.</p><p className="label">Last updated December 9, 2026</p></section>
<section id="contact"><h2>Let’s talk about your team.</h2><p>I’m based in Fort Worth and open to local, hybrid, and remote roles in technology and finance. I’d like to hear from teams working on software, AI, financial products, or technical implementation.</p><ContactLinks/></section>
</Shell>}
