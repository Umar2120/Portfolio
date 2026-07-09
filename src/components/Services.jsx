import { SERVICES } from "../data";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function Services({ linkProps }) {
  return (
    <section id="services" className="section">
      <SectionHeading eyebrow="02 - what I offer" title="Services" />
      <div className="services-grid">
        {SERVICES.map((service) => {
          return (
            <div className="service-card" key={service.title} {...linkProps}>
              <div className="service-icon">
                <Icon name={service.icon} size={20} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
