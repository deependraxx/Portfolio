import React, { useMemo, useEffect, useRef } from "react";
import { useSpring, animated } from "react-spring";
import { TypeAnimation } from "react-type-animation";
import "./Home.css";

function getCssVar(name, fallback) {
  if (typeof window === "undefined" || !window.getComputedStyle) return fallback;
  try {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  } catch {
    return fallback;
  }
}

function Home() {
  const secondaryColor = useMemo(() => getCssVar("--secondary", "#b5714a"), []);

  // animated color - initial read
  const initialText = getCssVar("--text", "#1d1a16");
  const nameSpringRef = useRef();
  const [introName, api] = useSpring(() => ({
    from: { opacity: 0, transform: "translateY(12px)", color: initialText },
    to: { opacity: 1, transform: "translateY(0)", color: initialText },
    delay: 300,
  }));

  // observe theme changes and update spring color target
  useEffect(() => {
    const root = document.documentElement;
    const obs = new MutationObserver(() => {
      const newText = getCssVar("--text", "#1d1a16");
      // update spring color target (will animate)
      api.start({ color: newText });
    });
    obs.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, [api]);

  // other springs (unchanged)
  const introHighlight = useSpring({
    from: { opacity: 0, transform: "translateY(10px)" },
    to: { opacity: 1, transform: "translateY(0)" },
    delay: 150,
  });

  const introTagline = useSpring({
    from: { opacity: 0, transform: "translateY(12px)", color: secondaryColor },
    to: { opacity: 1, transform: "translateY(0)", color: secondaryColor },
    delay: 450,
  });

  const introBio = useSpring({
    from: { opacity: 0, transform: "translateY(10px)" },
    to: { opacity: 1, transform: "translateY(0)" },
    delay: 600,
  });

  const introButton = useSpring({
    from: { opacity: 0, transform: "translateY(8px)" },
    to: { opacity: 1, transform: "translateY(0)" },
    delay: 750,
  });

  return (
    <section id="home" className="home-section">
      <div className="home-intro">
        <animated.p className="intro-highlight" style={introHighlight}>
          Hi, my name is
        </animated.p>

        <animated.h1 className="intro-name" style={introName}>
          <TypeAnimation
            sequence={["Deependra Singh", 1200]}
            wrapper="span"
            speed={20}
            repeat={Infinity}
          />
        </animated.h1>

        <animated.h2 className="intro-tagline" style={introTagline}>
          I build things for the web.
        </animated.h2>

        <animated.p className="intro-bio" style={introBio}>
          I'm a software engineer specializing in building (and occasionally
          designing) exceptional digital experiences.
        </animated.p>

        <animated.div style={introButton}>
          <a href="https://www.linkedin.com/in/deependraxx" target="_blank" rel="noopener noreferrer" className="intro-contact-button" role="button">
            Get In Touch
          </a>
        </animated.div>
      </div>
    </section>
  );
}

export default Home;
