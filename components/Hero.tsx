import {
  FiDownloadCloud,
  FiFacebook,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";
import { profile } from "../lib/data";
import Photo from "./Photo";
import Reveal from "./Reveal";
import Typed from "./Typed";

export default function Hero() {
  const socials = [
    [FiGithub, profile.github, "GitHub"],
    [FiLinkedin, profile.linkedin, "LinkedIn"],
    [FiFacebook, profile.facebook, "Facebook"],
  ] as const;
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pb-16 pt-28"
    >
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <Reveal>
            <p className="text-xl font-semibold text-mute">Hi! I&apos;m</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-2 bg-gradient-to-r from-ink via-brand to-hot bg-clip-text text-5xl font-extrabold leading-[1.05] text-transparent sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 min-h-[2.2rem] text-2xl font-bold sm:text-3xl">
              I&apos;m a <Typed words={profile.roles} />
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-5 max-w-xl text-lg text-mute">{profile.bio}</p>
          </Reveal>
          <Reveal
            delay={320}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            {socials
              .filter(([, href]) => href)
              .map(([Icon, href, label]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-12 w-12 place-items-center rounded-full border-2 border-brand/60 text-brand transition hover:-translate-y-1 hover:bg-brand hover:text-white"
                >
                  <Icon size={20} />
                </a>
              ))}

            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-bold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/40"
            >
              <FiDownloadCloud size={18} /> Download resume
            </a>
          </Reveal>
        </div>
        <Reveal delay={200}>
          <div className="relative mx-auto aspect-square w-72 sm:w-96">
            <div className="absolute -inset-6 rounded-full bg-brand/30 blur-3xl" />
            <div className="relative h-full w-full overflow-hidden rounded-full p-1.5">
              <div className="absolute -inset-1/2 animate-spin-slow bg-[conic-gradient(from_0deg,rgb(var(--brand)),rgb(var(--hot)),rgb(var(--brand)))]" />
              <div className="relative h-full w-full overflow-hidden rounded-full bg-panel">
                <Photo
                  src="/shifaj.png"
                  alt={`Portrait of ${profile.name}`}
                  initial="S"
                />
              </div>
            </div>
            <div className="absolute -left-2 bottom-8 animate-bob rounded-2xl border border-line bg-panel/90 px-4 py-2 shadow-xl backdrop-blur">
              <b className="font-display text-xl">{profile.years}</b>
              <span className="ml-1.5 text-sm text-mute">years experience</span>
            </div>
            <div className="absolute -right-2 top-10 animate-bob rounded-2xl border border-line bg-panel/90 px-4 py-2 text-sm font-semibold shadow-xl backdrop-blur [animation-delay:-2s]">
              Next.js · Node.js
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
