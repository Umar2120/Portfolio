import { PROFILE } from "../data";
import Icon from "./Icon";
import logo from "./logo.jpeg";
import TypedLine from "./TypedLine";

export default function Hero({ linkProps }) {
  return (
    <header className="hero">
      <div>
        <div className="hero__eyebrow">{PROFILE.location}</div>
        <h1>
          Hi, I&apos;m {PROFILE.name} -<br />
          <span>{PROFILE.role}</span>
        </h1>
        <p className="tagline">{PROFILE.tagline}</p>
        <div className="hero__cta">
          <a href="#projects" className="btn btn--primary" {...linkProps}>
            View Work <Icon name="arrowUpRight" size={15} />
          </a>
          <a
            href="https://wa.me/message/CANZA6W5HBKCH1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp"
            {...linkProps}
          >
            <Icon name="messageCircle" size={15} /> WhatsApp
          </a>
          <a href="#contact" className="btn" {...linkProps}>
            <Icon name="mail" size={15} /> Hire Me
          </a>
        </div>
        <div className="hero__terminal">
          <TypedLine />
        </div>
      </div>

      <div className="avatar-wrap">
        <div className="avatar-frame">
          <div className="avatar-inner">
            <img src={logo} alt={`${PROFILE.name} avatar`} />
          </div>
        </div>
      </div>
    </header>
  );
}
