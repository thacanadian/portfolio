export default function MobileIntro() {
  return (
    <header className="mobileIntro">
      <p className="mobileEyebrow"><span aria-hidden="true" /> Implementation · Operations</p>
      <h1>I turn tools into working workflows.</h1>
      <p className="mobileLead">I’m Noah, a Fort Worth software builder pursuing technical implementation and customer success.</p>
      <div className="mobileIntroActions">
        <a className="mobilePrimary" href="#work">Explore work <span aria-hidden="true">↘</span></a>
        <a className="mobileSecondary" href="#about">About me <span aria-hidden="true">→</span></a>
      </div>
      <div className="mobileBlueprint" aria-hidden="true">
        <div className="blueprintCaption"><span>PROJECT SYSTEMS</span><strong>Build / Test / Improve</strong></div>
        <svg viewBox="0 0 180 112" fill="none" className="blueprintArt">
          <g stroke="#78a8c2" strokeWidth="1" opacity=".5">
            {[0, 1, 2, 3].map(i => <path key={i} d={`M18 ${68-i*13} L87 ${28-i*6} L157 ${49-i*6} L87 ${90-i*13} Z`}/>)}
            <path d="M18 68v10l69 23 70-41V49M87 90v11M87 28v62M18 68l139-19" strokeDasharray="3 4"/>
          </g>
          <g fill="#c89a52"><circle cx="87" cy="10" r="3"/><circle cx="157" cy="31" r="2.5"/><circle cx="18" cy="68" r="2.5"/></g>
        </svg>
      </div>
      <div className="mobileProof" aria-label="Project highlights">
        <div><strong>20+</strong><span>FormForge testers</span></div>
        <div><strong>2,000+</strong><span>Leads sourced</span></div>
        <div><strong>2</strong><span>Apex jobs</span></div>
      </div>
    </header>
  );
}
