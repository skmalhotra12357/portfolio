import { FiBriefcase, FiBookOpen, FiMapPin, FiCalendar } from "react-icons/fi";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";

const timelineIcons = { briefcase: FiBriefcase, book: FiBookOpen };

/* Used for both Experience and Education. */
export default function Timeline({ id, eyebrow, title, items, icon = "briefcase", tinted = false }) {
  if (!items?.length) return null;
  const Icon = timelineIcons[icon] || FiBriefcase;

  return (
    <section id={id} className={`section ${tinted ? "" : "bg-surface/50"}`}>
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={title} />

        <ol className="relative ml-5 space-y-8 border-l border-line pl-9 sm:ml-6 sm:pl-12">
          {items.map((entry, i) => (
            <li key={`${entry.role}-${i}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[3.55rem] top-5 grid h-10 w-10 place-items-center rounded-full border border-line bg-bg text-accent sm:-left-[4.3rem]"
              >
                <Icon size={16} />
              </span>

              <Reveal delay={0.08 * i}>
                <div className="card card-hover p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                    <div>
                      <h3 className="font-display text-lg font-semibold sm:text-xl">{entry.role}</h3>
                      <p className="mt-1 font-medium text-accent">{entry.org}</p>
                    </div>
                    <div className="space-y-1 text-sm text-muted sm:text-right">
                      <p className="inline-flex items-center gap-2 sm:flex sm:justify-end">
                        <FiCalendar aria-hidden="true" /> {entry.period}
                      </p>
                      {entry.location && (
                        <p className="ml-4 inline-flex items-center gap-2 sm:ml-0 sm:flex sm:justify-end">
                          <FiMapPin aria-hidden="true" /> {entry.location}
                        </p>
                      )}
                    </div>
                  </div>

                  {entry.points?.length > 0 && (
                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted">
                      {entry.points.map((point, j) => (
                        <li key={j} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
