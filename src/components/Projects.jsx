import { PROJECTS } from "../data";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function Projects({ viewProps }) {
  return (
    <section id="projects" className="section">
      <SectionHeading eyebrow="03 - selected work" title="Projects" />
      <div className="projects-grid">
        {PROJECTS.map((project) => {
          const CardTag = project.link ? "a" : "div";
          const cardExtraProps = project.link
            ? { href: project.link, target: "_blank", rel: "noopener noreferrer" }
            : {};

          return (
            <CardTag
              className={`project-card ${project.link ? "" : "project-card--static"}`}
              key={project.title}
              {...cardExtraProps}
              {...viewProps}
            >
              <div className="project-card__glow" style={{ background: project.color }} />
              {project.link && <span className="project-live-badge">live</span>}
              <span
                className="project-tag mono"
                style={{ color: project.color, borderColor: `${project.color}55` }}
              >
                {project.tag}
              </span>
              <h3>
                {project.title}{" "}
                {project.link ? (
                  <Icon name="externalLink" size={14} style={{ opacity: 0.7 }} />
                ) : (
                  <span className="mono case-study-label">case study</span>
                )}
              </h3>
              <p>{project.desc}</p>
              <div className="stack-row">
                {project.stack.map((stackItem) => (
                  <span className="stack-chip" key={stackItem}>{stackItem}</span>
                ))}
              </div>
            </CardTag>
          );
        })}
      </div>
    </section>
  );
}
