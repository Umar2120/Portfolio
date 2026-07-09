import { useMemo, useState } from "react";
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
