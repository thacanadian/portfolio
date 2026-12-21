export default function ProjectCover({project}) {
  return <div className="projectCover">
    <img src={project.cover} alt={project.name+" project cover"} loading="lazy" decoding="async"/>
  </div>;
}
