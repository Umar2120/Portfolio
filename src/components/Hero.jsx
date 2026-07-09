import { PROFILE } from "../data";
import Icon from "./Icon";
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
            <svg width="60%" height="60%" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="8" r="4" stroke="#00d9ff" strokeWidth="1.4" />
              <path d="M4 20c0-4 3.6-6.5 8-6.5S20 16 20 20" stroke="#7c5cfc" strokeWidth="1.4" />
            </svg>
          </div>
        </div>
        <p className="mono avatar-note">// replace avatar-inner with your photo</p>
      </div>
    </header>
  );
}
