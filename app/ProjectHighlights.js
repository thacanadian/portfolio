import {proof} from './ProjectProof';
import {cases} from './CaseStudies';
import ProjectWalkthrough from './ProjectWalkthrough';
import ProductPreview from './ProductPreview';
import ProjectCover from './ProjectCover';

export default function ProjectHighlights() {
  return <section id="work" className="proofSection">
    <p className="label">Selected work</p>
    <h2>Tools built around real workflows.</h2>
    <p>Open any project to explore the decisions and workflow right here.</p>
    <div className="proofGridCards">
      {proof.map(p=>{
        const study=cases.find(c=>c.id===p.id);
        return <article key={p.id} id={p.id} className="proofCard">
          <ProjectCover project={p}/>
          <div className="proofCardBody">
            <span className="status">{p.status}</span>
            <h3>{p.name}</h3>
            <p className="proofOutcome">{p.outcome}</p>
            <p><strong>Technical choice</strong> · {p.choice}</p>
            {p.demo && <a className="foldRepo" href={p.demo}>Investigate a sample case →</a>}
            <details className="projectFold">
              <summary><span>Project details</span><span className="foldIcon" aria-hidden="true"/></summary>
              <div className="foldContent">
                <ProductPreview id={p.id} name={p.name}/>
                {p.image && <figure className="dashboardEvidence"><img src={p.image} alt={p.alt} loading="lazy"/><figcaption>{p.tool} dashboard</figcaption></figure>}
                <h4>The problem</h4><p>{study.problem}</p>
                <h4>My role</h4><p>{study.role}</p>
                <h4>What I built</h4><p>{study.build}</p>
                <h4>Implementation</h4><p>{study.decisions}</p>
                <ProjectWalkthrough name={p.name} steps={p.steps}/>
                <h4>Testing and limits</h4><p>{study.real}</p>
                {study.next && <><h4>Next step</h4><p>{study.next}</p></>}
                <a className="foldRepo" href={p.repo}>View repository <span aria-hidden="true">↗</span></a>
              </div>
            </details>
          </div>
        </article>;
      })}
    </div>
    <p className="evidenceNote">Outcomes and usage counts are self-reported. Open a project for testing details and limitations.</p>
  </section>;
}
