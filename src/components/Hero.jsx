import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { FiArrowRight, FiDownload, FiMapPin } from "react-icons/fi";
import { profile, socials } from "../data/portfolio.js";
import useTypewriter from "../hooks/useTypewriter.js";
import { getIcon } from "./icons.js";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

// Tech badges that float around the photo
const badges = [
  { icon: "react", className: "-left-3 top-6 sm:-left-6", delay: "0s" },
  { icon: "python", className: "-right-3 top-14 sm:-right-6", delay: "1.2s" },
  { icon: "node", className: "-left-4 bottom-16 sm:-left-8", delay: "2.1s" },
  { icon: "ai", className: "-right-2 bottom-6 sm:-right-5", delay: "0.6s" },
  { icon: "fastapi", className: "left-1/2 -top-5 -translate-x-1/2", delay: "1.7s" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const typed = useTypewriter(profile.roles, { enabled: !reduce });

  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden pt-24 pb-16">
      {/* Background: soft colour blobs + faint grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -left-32 top-10 h-96 w-96 animate-blob rounded-full bg-accent/20 blur-[110px]" />
        <div className="absolute -right-24 bottom-0 h-[26rem] w-[26rem] animate-blob rounded-full bg-accent2/20 blur-[120px] [animation-delay:-6s]" />
      </div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: text */}
        <m.div variants={container} initial="hidden" animate="show">
          {profile.availability && (
            <m.p
              variants={item}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-4 py-2 text-sm font-medium text-muted"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </m.p>
          )}

          <m.p variants={item} className="mb-3 text-xl text-muted">
            Hi, I'm
          </m.p>

          <m.h1
            variants={item}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"
          >
            <span className="gradient-text">{profile.name}</span>
          </m.h1>

          <m.p
            variants={item}
            className="mt-5 flex min-h-[3.5rem] items-start font-display text-2xl font-medium text-ink sm:min-h-[2.5rem] sm:text-3xl"
          >
            <span>
              {typed}
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-[1.1em] w-[2px] translate-y-1 animate-blink bg-accent"
              />
            </span>
          </m.p>

          <m.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.tagline}
          </m.p>

          <m.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="btn btn-primary group">
              View My Work
              <FiArrowRight
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <FiDownload aria-hidden="true" /> Download Resume
              </a>
            )}
          </m.div>

          <m.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <ul className="flex gap-3">
              {socials.map((social) => {
                const Icon = getIcon(social.icon);
                return (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="icon-btn"
                    >
                      <Icon size={18} />
                    </a>
                  </li>
                );
              })}
            </ul>
            {profile.location && (
              <span className="inline-flex items-center gap-2 text-sm text-muted">
                <FiMapPin aria-hidden="true" className="text-accent" /> {profile.location}
              </span>
            )}
          </m.div>
        </m.div>

        {/* Right: photo / initials with floating tech badges */}
        <m.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-64 sm:w-80 lg:w-[22rem]"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-br from-accent/40 to-accent2/40 blur-2xl"
          />
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-card to-surface">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt={profile.name}
                width="560"
                height="560"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="grid h-full w-full place-items-center">
                <span className="gradient-text font-display text-8xl font-bold sm:text-9xl">
                  {profile.initials}
                </span>
              </div>
            )}
          </div>

          {badges.map((badge) => {
            const Icon = getIcon(badge.icon);
            return (
              <span
                key={badge.icon}
                aria-hidden="true"
                style={{ animationDelay: badge.delay }}
                className={`absolute grid h-12 w-12 animate-float place-items-center rounded-2xl border border-line bg-card/90 text-accent shadow-xl backdrop-blur ${badge.className}`}
              >
                <Icon size={22} />
              </span>
            );
          })}
        </m.div>
      </div>
    </section>
  );
}
