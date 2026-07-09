import { PROFILE } from "../data";

export default function Nav({ linkProps }) {
  return (
    <nav className="nav">
      <div className="nav__logo">{`<${PROFILE.name.toLowerCase()} />`}</div>
      <ul className="nav__links">
        <li>
          <a href="#about" {...linkProps}>qualifications</a>
        </li>
        <li>
          <a href="#services" {...linkProps}>services</a>
        </li>
        <li>
          <a href="#projects" {...linkProps}>projects</a>
        </li>
        <li>
          <a href="#contact" {...linkProps}>contact</a>
        </li>
      </ul>
    </nav>
  );
}
