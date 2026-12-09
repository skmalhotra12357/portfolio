import * as m from "motion/react-m";
import { skillGroups } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import { getIcon } from "./icons.js";

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const pill = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function Skills() {
  return (
    <section id="skills" className="section bg-surface/50">
      <div className="container-x">
        <SectionHeading
          eyebrow="Skills"
          title="Tech stack"
          subtitle="The tools and technologies I work with."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={0.08 * i}>
              <div className="card card-hover h-full p-6 sm:p-7">
                <h3 className="mb-5 flex items-center gap-3 font-display text-lg font-semibold">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-accent to-accent2" />
                  {group.title}
                </h3>

                <m.ul
                  variants={list}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-40px" }}
                  className="flex flex-wrap gap-3"
                >
                  {group.skills.map((skill) => {
                    const Icon = getIcon(skill.icon);
                    return (
                      <m.li
                        key={skill.name}
                        variants={pill}
                        whileHover={{ y: -4 }}
                        className="group flex items-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium transition-colors duration-300 hover:border-accent/60"
                      >
                        <Icon
                          size={18}
                          aria-hidden="true"
                          className="text-muted transition-colors duration-300 group-hover:text-accent"
                        />
                        {skill.name}
                      </m.li>
                    );
                  })}
                </m.ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
