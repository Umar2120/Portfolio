import { useEffect, useState } from "react";
import { PROFILE } from "../data";

export default function TypedLine() {
  const full = `const dev = { name: "${PROFILE.name}", role: "Freelancer", status: "available" };`;
  const [text, setText] = useState("");

  useEffect(() => {
    let index = 0;
    const id = setInterval(() => {
      index += 1;
      setText(full.slice(0, index));
      if (index >= full.length) clearInterval(id);
    }, 28);

    return () => clearInterval(id);
  }, [full]);

  return (
    <div className="terminal">
      <div className="terminal__bar">
        <span className="dot" style={{ background: "#ff5f56" }} />
        <span className="dot" style={{ background: "#ffbd2e" }} />
        <span className="dot" style={{ background: "#27c93f" }} />
        <span className="terminal__title">intro.js</span>
      </div>
      <div className="terminal__body">
        <span className="terminal__prompt">1</span>
        <code>
          {text}
          <span className="terminal__cursor">|</span>
        </code>
      </div>
    </div>
  );
}
