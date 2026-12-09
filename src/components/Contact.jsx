import { useState } from "react";
import { FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import { contact, profile, socials } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import { getIcon } from "./icons.js";

const inputClass =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors duration-300 focus:border-accent focus:outline-none";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const update = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  /* No backend needed: this opens the visitor's email app with the message
     filled in. To receive messages directly instead, replace this function
     with a POST to your own API (FastAPI / Node) or a form service. */
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const details = [
    { icon: FiMail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    profile.phone && { icon: FiPhone, label: "Phone", value: profile.phone },
    profile.location && { icon: FiMapPin, label: "Location", value: profile.location },
  ].filter(Boolean);

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Contact" title={contact.heading} subtitle={contact.text} />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="space-y-4">
            {details.map((detail) => {
              const Wrapper = detail.href ? "a" : "div";
              return (
                <Wrapper
                  key={detail.label}
                  {...(detail.href ? { href: detail.href } : {})}
                  className="card card-hover flex items-center gap-4 p-5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                    <detail.icon size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-muted">{detail.label}</p>
                    <p className="mt-0.5 truncate font-medium">{detail.value}</p>
                  </div>
                </Wrapper>
              );
            })}

            <ul className="flex gap-3 pt-3">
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
          </Reveal>

          <Reveal delay={0.12}>
            <form onSubmit={handleSubmit} className="card space-y-5 p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium">Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium">Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={update}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={update}
                  placeholder="Tell me about your project or role..."
                  className={`${inputClass} resize-y`}
                />
              </label>
              <button type="submit" className="btn btn-primary group w-full sm:w-auto">
                Send Message
                <FiSend
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
