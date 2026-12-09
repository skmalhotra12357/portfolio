import { FiAward, FiArrowUpRight } from "react-icons/fi";
import { achievements } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";

export default function Achievements() {
  if (!achievements.length) return null;

  return (
    <section id="achievements" className="section bg-surface/50">
      <div className="container-x">
        <SectionHeading eyebrow="Achievements" title="Certifications & highlights" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((entry, i) => {
            const Wrapper = entry.url ? "a" : "div";
            const linkProps = entry.url
              ? { href: entry.url, target: "_blank", rel: "noreferrer" }
              : {};

            return (
              <Reveal key={`${entry.title}-${i}`} delay={0.08 * i}>
                <Wrapper {...linkProps} className="card card-hover group flex h-full gap-4 p-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                    <FiAward size={20} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-semibold leading-snug">{entry.title}</h3>
                    <p className="mt-1 text-sm text-muted">{entry.issuer}</p>
                    <p className="mt-3 text-xs uppercase tracking-wider text-muted/80">
                      {entry.date}
                    </p>
                  </div>
                  {entry.url && (
                    <FiArrowUpRight
                      aria-hidden="true"
                      className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  )}
                </Wrapper>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
