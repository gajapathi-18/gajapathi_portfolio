import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
} from "./components";
import { useEffect, useState } from "react";
import { config } from "./constants/config";

const App = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }

    const updatePageEffects = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };

    const updateCursorGlow = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    window.addEventListener("scroll", updatePageEffects, { passive: true });
    window.addEventListener("pointermove", updateCursorGlow, { passive: true });
    updatePageEffects();

    return () => {
      window.removeEventListener("scroll", updatePageEffects);
      window.removeEventListener("pointermove", updateCursorGlow);
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="bg-primary relative z-0 overflow-hidden">
        <div
          className="fixed left-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-[#22d3ee] to-[#60a5fa]"
          style={{ width: `${scrollProgress}%` }}
        />
        <div className="cursor-glow pointer-events-none fixed inset-0 z-[50]" />
        <div className="ambient-orb ambient-orb-one" />
        <div className="ambient-orb ambient-orb-two" />
        <div className="bg-hero-pattern bg-cover bg-center bg-no-repeat">
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Tech />
        <Works />
        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
