import { LazyMotion, domAnimation, MotionConfig } from "motion/react";
import { sections } from "./data/portfolio.js";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Timeline from "./components/Timeline.jsx";
import Achievements from "./components/Achievements.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { experience, education } from "./data/portfolio.js";

export default function App() {
  return (
    // LazyMotion loads only the animation features this site uses (smaller bundle).
    // reducedMotion="user" switches movement off for people who ask for that.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2"
        >
          Skip to content
        </a>

        <ScrollProgress />
        <Navbar />

        <main id="main">
          <Hero />
          <Marquee />
          {sections.about && <About />}
          {sections.skills && <Skills />}
          {sections.projects && <Projects />}
          {sections.experience && (
            <Timeline
              id="experience"
              eyebrow="Experience"
              title="Where I've worked"
              items={experience}
              icon="briefcase"
            />
          )}
          {sections.education && (
            <Timeline
              id="education"
              eyebrow="Education"
              title="Academic background"
              items={education}
              icon="book"
              tinted
            />
          )}
          {sections.achievements && <Achievements />}
          {sections.contact && <Contact />}
        </main>

        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}
