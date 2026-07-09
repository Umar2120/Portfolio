import { PROFILE } from "../data";
import Icon from "./Icon";

export default function Footer() {
  return (
    <footer>
      <span>Copyright {new Date().getFullYear()} {PROFILE.name}. Built with React.</span>
      <span className="mono">
        designed &amp; coded with <Icon name="terminal" size={12} style={{ verticalAlign: "-2px" }} />
      </span>
    </footer>
  );
}
