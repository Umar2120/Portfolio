import { useEffect, useRef } from "react";

export default function MagicCursor({ variant }) {
  const ringRef = useRef(null);
  const dotRefs = useRef([]);

  useEffect(() => {
    const move = (event) => {
      const transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      if (ringRef.current) {
        ringRef.current.style.transform = transform;
      }
      dotRefs.current.forEach((element) => {
        if (element) element.style.transform = transform;
      });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const trailColors = ["#00D9FF", "#4FC9E8", "#8FB8F0", "#B39CF5", "#7C5CFC"];

  return (
    <>
      {trailColors.map((color, index) => (
        <div
          key={color}
          ref={(element) => {
            dotRefs.current[index] = element;
          }}
          className="cursor-trail-dot"
          style={{
            transitionDuration: `${120 + index * 90}ms`,
            width: `${9 - index}px`,
            height: `${9 - index}px`,
            background: color,
            opacity: 0.55 - index * 0.08,
          }}
        />
      ))}
      <div ref={ringRef} className={`cursor-ring cursor-ring--${variant}`}>
        <span className="cursor-ring__label">
          {variant === "view" ? "VIEW" : variant === "link" ? "<>" : ""}
        </span>
      </div>
    </>
  );
}
