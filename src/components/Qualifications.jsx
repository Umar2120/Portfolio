import { QUALIFICATIONS } from "../data";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function Qualifications() {
  return (
    <section id="about" className="section">
      <SectionHeading eyebrow="01 - background" title="Qualifications & Experience" />
      <div className="timeline">
        {QUALIFICATIONS.map((qualification) => {
          return (
            <div className="timeline-item" key={`${qualification.year}-${qualification.title}`}>
              <div className="timeline-year">{qualification.year}</div>
              <div className="timeline-icon">
                <Icon name={qualification.icon} size={16} />
              </div>
              <div className="timeline-content">
                <h3>{qualification.title}</h3>
                <div className="place">{qualification.place}</div>
                <p>{qualification.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
