"use client";
import { FormEvent } from "react";
import { FiGithub, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { profile } from "../lib/data";
import Reveal from "./Reveal";

const field =
  "w-full rounded-xl border border-line bg-bg px-4 py-3 outline-none transition placeholder:text-mute/70 focus:border-brand";

export default function Contact() {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Project enquiry from ${f.get("name")}`)}&body=${encodeURIComponent(body)}`;
  };
  const rows = [
    [FiMail, "Email", profile.email, `mailto:${profile.email}`],
    [FiMapPin, "Location", profile.location, ""],
    [FiGithub, "GitHub", "github.com/shifajahmed", profile.github],
  ] as const;
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[.2em] text-brand">
            Get in touch
          </p>
          <h2 className="mt-3 text-5xl font-extrabold leading-[1.05] sm:text-6xl">
            Let&apos;s build <br />
            the <span className="text-mute/60">future.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-mute">
            Have an idea? I&apos;m available for freelance projects. Tell me
            what you need and I&apos;ll reply within one day with next steps and
            a price.
          </p>
          <ul className="mt-8 space-y-4">
            {rows.map(([Icon, label, value, href]) => (
              <li key={label} className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-line bg-panel">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-mute">
                    {label}
                  </p>
                  {href ? (
                    <a href={href} className="font-semibold hover:text-brand">
                      {value}
                    </a>
                  ) : (
                    <p className="font-semibold">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <form
            onSubmit={onSubmit}
            className="space-y-5 rounded-3xl border border-line bg-panel p-7 shadow-2xl shadow-black/10 sm:p-9"
          >
            {[
              ["name", "Name", "Your name", "text"],
              ["email", "Email", "Your email", "email"],
            ].map(([n, l, p, t]) => (
              <label
                key={n}
                className="block text-xs uppercase tracking-wider text-mute"
              >
                {l}
                <input
                  required
                  name={n}
                  type={t}
                  placeholder={p}
                  className={`${field} mt-2 text-base normal-case tracking-normal text-ink`}
                />
              </label>
            ))}
            <label className="block text-xs uppercase tracking-wider text-mute">
              Message
              <textarea
                required
                name="message"
                rows={4}
                placeholder="Tell me about your project..."
                className={`${field} mt-2 resize-none text-base normal-case tracking-normal text-ink`}
              />
            </label>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink py-3.5 font-bold text-bg transition hover:-translate-y-0.5 hover:bg-brand hover:text-white"
            >
              Send message <FiSend />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
