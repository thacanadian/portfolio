import {proof} from './ProjectProof';
export default function ProjectHighlights() {
  return <section id="work" className="proofSection">
    <p className="label">Selected work</p>
    <h2>Tools built around real workflows.</h2>
    <div className="proofGridCards">
      {proof.map(p=><article key={p.id} className="proofCard">
        {p.image && <a className="proofImage" href={'/projects#'+p.id} aria-label={'Explore '+p.name}><img src={p.image} alt={p.alt} loading="lazy" width="720" height="382"/></a>}
        <div className="proofCardBody">
          <span className="status">{p.status}</span>
          <h3>{p.name}</h3>
          <p className="proofOutcome">{p.outcome}</p>
          <p><strong>Technical choice</strong> · {p.choice}</p>
          <a className="proofLink" href={'/projects#'+p.id}>Explore workflow and evidence <span aria-hidden="true">→</span></a>
        </div>
      </article>)}
    </div>
    <p className="evidenceNote">Outcomes and usage counts are self-reported. Each case study links to its repository and explains what has been tested.</p>
  </section>;
}
