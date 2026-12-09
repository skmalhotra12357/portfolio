import { useMemo, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { FiGithub, FiExternalLink, FiStar } from "react-icons/fi";
import { projects } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Projects() {
  const [filter, setFilter] = useState("All");

  // Filter buttons are built from the categories used in the data file
  const categories = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category))],
    []
  );
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          subtitle="A selection of my work. Each one links to the code or a live demo."
        />

        {categories.length > 2 && (
          <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  filter === category
                    ? "border-transparent bg-gradient-to-r from-accent to-accent2 text-bg"
                    : "border-line text-muted hover:border-accent hover:text-accent"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        <div className="grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => (
              <m.article
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.06 * (i % 2), ease: [0.22, 1, 0.36, 1] }}
                className="card card-hover group flex flex-col overflow-hidden"
              >
                {/* Screenshot, or a gradient placeholder until you add one */}
                <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-gradient-to-br from-accent/15 via-surface to-accent2/15">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center transition-transform duration-700 group-hover:scale-105">
                      <span className="font-display text-sm uppercase tracking-[0.3em] text-muted/70">
                        Project Screenshot
                      </span>
                    </div>
                  )}

                  <span className="chip absolute left-4 top-4 !bg-bg/80 backdrop-blur">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="chip absolute right-4 top-4 gap-1.5 !border-accent/50 !bg-bg/80 !text-accent backdrop-blur">
                      <FiStar size={12} aria-hidden="true" /> Featured
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <h3 className="font-display text-2xl font-semibold transition-colors duration-300 group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {(project.live || project.github) && (
                    <div className="mt-6 flex gap-5 border-t border-line pt-5 text-base font-medium">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-ink transition-colors hover:text-accent"
                        >
                          <FiExternalLink aria-hidden="true" /> Live Demo
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-ink transition-colors hover:text-accent"
                        >
                          <FiGithub aria-hidden="true" /> Source Code
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </m.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
