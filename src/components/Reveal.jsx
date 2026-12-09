import * as m from "motion/react-m";

/* Fades and slides its children in the first time they scroll into view. */
export default function Reveal({ children, delay = 0, y = 28, className = "" }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
