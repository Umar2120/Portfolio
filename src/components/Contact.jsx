import { PROFILE } from "../data";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function Contact({ linkProps }) {
  return (
    <section id="contact" className="section">
      <SectionHeading eyebrow="04 - let's build something" title="Start a project" />
      <div className="contact-wrap">
        <div>
          <p className="contact-copy">
            Have a product idea, dashboard, or app that needs building? I take on a limited
            number of freelance projects each quarter - let&apos;s discuss the right approach
            for your launch.
          </p>
          <div className="contact-links">
            <a className="icon-btn" href={`mailto:${PROFILE.email}`} {...linkProps} aria-label="Email">
              <Icon name="mail" size={18} />
            </a>
            <a
              className="contact-pill"
              href="https://wa.me/message/CANZA6W5HBKCH1"
              target="_blank"
              rel="noopener noreferrer"
              {...linkProps}
            >
              <Icon name="messageCircle" size={18} /> WhatsApp
            </a>
            <a className="icon-btn" href="https://github.com/Umar2120" {...linkProps} aria-label="GitHub">
              <Icon name="github" size={18} />
            </a>
            <a className="icon-btn" href="#" {...linkProps} aria-label="LinkedIn">
              <Icon name="linkedin" size={18} />
            </a>
          </div>
        </div>
        <div className="contact-card">
          <div className="row"><span>status</span><span>available_for_hire</span></div>
          <div className="row"><span>email</span><span>{PROFILE.email}</span></div>
          <div className="row"><span>response_time</span><span>~24h</span></div>
          <div className="row"><span>stack</span><span>React - Next.js - Node</span></div>
        </div>
      </div>
    </section>
  );
}
