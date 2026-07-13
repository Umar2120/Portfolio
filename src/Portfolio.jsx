import { useEffect, useMemo, useState } from "react";
import CircuitBackground from "./components/CircuitBackground";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import MagicCursor from "./components/MagicCursor";
import Nav from "./components/Nav";
import Projects from "./components/Projects";
import Qualifications from "./components/Qualifications";
import Services from "./components/Services";

export default function Portfolio() {
  const [cursorVariant, setCursorVariant] = useState("default");

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const easeOutCubic = (value) => 1 - Math.pow(1 - value, 3);

    const scrollToAnchor = (event) => {
      const link = event.target.closest('a[href^="#"]');

      if (!link || link.hash.length <= 1) {
        return;
      }

      const target = document.querySelector(link.hash);

      if (!target) {
        return;
      }

      event.preventDefault();

      if (reduceMotion.matches) {
        target.scrollIntoView();
        window.history.pushState(null, "", link.hash);
        return;
      }

      const navHeight = document.querySelector(".nav")?.offsetHeight ?? 0;
      const startY = window.scrollY;
      const targetY = target.getBoundingClientRect().top + startY - navHeight - 24;
      const distance = targetY - startY;
      const duration = Math.min(950, Math.max(520, Math.abs(distance) * 0.55));
      const startTime = performance.now();

      const animateScroll = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        window.scrollTo(0, startY + distance * easeOutCubic(progress));

        if (progress < 1) {
          requestAnimationFrame(animateScroll);
          return;
        }

        window.history.pushState(null, "", link.hash);
      };

      requestAnimationFrame(animateScroll);
    };

    document.addEventListener("click", scrollToAnchor);

    return () => {
      document.removeEventListener("click", scrollToAnchor);
    };
  }, []);

  const linkProps = useMemo(
    () => ({
      onMouseEnter: () => setCursorVariant("link"),
      onMouseLeave: () => setCursorVariant("default"),
    }),
    []
  );

  const viewProps = useMemo(
    () => ({
      onMouseEnter: () => setCursorVariant("view"),
      onMouseLeave: () => setCursorVariant("default"),
    }),
    []
  );

  return (
    <div className="portfolio-root">
      <MagicCursor variant={cursorVariant} />
      <CircuitBackground />
      <Nav linkProps={linkProps} />
      <Hero linkProps={linkProps} />
      <Qualifications />
      <Services linkProps={linkProps} />
      <Projects viewProps={viewProps} />
      <Contact linkProps={linkProps} />
      <Footer />
    </div>
  );
}
