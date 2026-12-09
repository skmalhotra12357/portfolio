import { about } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import { getIcon } from "./icons.js";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="About" title="A little about me" />

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="space-y-5 leading-relaxed text-muted">
            {about.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </Reveal>

          <div className="space-y-4">
            {about.highlights.map((highlight, i) => {
              const Icon = getIcon(highlight.icon);
              return (
                <Reveal key={highlight.title} delay={0.1 * i}>
                  <div className="card card-hover flex gap-4 p-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display font-semibold">{highlight.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{highlight.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {about.stats.length > 0 && (
          <dl className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {about.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={0.08 * i}>
                <div className="card h-full p-6 text-center">
                  <dd className="gradient-text font-display text-3xl font-bold sm:text-4xl">
                    {stat.value}
                  </dd>
                  <dt className="mt-2 text-sm text-muted">{stat.label}</dt>
                </div>
              </Reveal>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
