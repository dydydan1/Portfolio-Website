import { useEffect, useState } from "react";
import { navItems } from "./data.js";
import useReveal from "./useReveal.js";
import Navbar from "./components/Navbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import SkillsSection from "./components/SkillsSection.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import Footer from "./components/Footer.jsx";
import ChatAssistant from "./components/ChatAssistant.jsx";

function useScrollSpy() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const nodes = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.6] }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return active;
}

// The page is drawn by React after load, so the browser cannot jump to #projects by itself.
function useScrollToHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);
}

export default function App() {
  const active = useScrollSpy();
  useReveal();
  useScrollToHash();

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar active={active} />
      <main id="main">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      {import.meta.env.VITE_CHAT_API_URL && <ChatAssistant />}
    </>
  );
}
