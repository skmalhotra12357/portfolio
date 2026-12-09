import Reveal from "./Reveal.jsx";

export default function SectionHeading({ eyebrow, title, subtitle, center = false }) {
  return (
    <Reveal className={`mb-12 sm:mb-16 ${center ? "text-center" : ""}`}>
      <p className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
        <span className="h-px w-8 bg-accent" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 max-w-2xl text-muted ${center ? "mx-auto" : ""}`}>{subtitle}</p>
      )}
    </Reveal>
  );
}
