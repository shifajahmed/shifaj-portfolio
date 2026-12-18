
"use client";

import { useEffect, useRef, useState } from "react";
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
  const frameRef = useRef<HTMLDivElement>(null);

  const [tilt, setTilt] = useState({
    mx: 50,
    my: 50,
    rotateX: 0,
    rotateY: 0,
  });

  const [scrollY, setScrollY] = useState(0);

  const socials = [
    [FiGithub, profile.github, "GitHub"],
    [FiLinkedin, profile.linkedin, "LinkedIn"],
    [FiFacebook, profile.facebook, "Facebook"],
  ] as const;

  // Mouse movement
  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();

    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;

    setTilt({
      mx,
      my,
      rotateX: (50 - my) / 8,
      rotateY: (mx - 50) / 8,
    });
  }

  // Reset mouse movement
  function handleMouseLeave() {
    setTilt({
      mx: 50,
      my: 50,
      rotateX: 0,
      rotateY: 0,
    });
  }

  // Scroll parallax
  useEffect(() => {
    function handleScroll() {
      setScrollY(window.scrollY);
    }

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28"
    >
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_.85fr]">

        {/* LEFT CONTENT */}
        <div>
          <Reveal>
            <p className="text-xl font-semibold text-mute">
              Hi! I&apos;m
            </p>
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
            <p className="mt-5 max-w-xl text-lg text-mute">
              {profile.bio}
            </p>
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
              <FiDownloadCloud size={18} />
              Download resume
            </a>
          </Reveal>
        </div>

        {/* RIGHT PHOTO SECTION */}
        <Reveal delay={200}>
          <div
            ref={frameRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative mx-auto flex aspect-square w-72 items-center justify-center sm:w-96"
            style={{
              perspective: "1000px",
              transform: `translateY(${Math.max(scrollY * -0.06, -35)}px)`,
            }}
          >
            {/* Background Glow */}
            <div className="absolute -inset-10 rounded-full bg-brand/20 blur-3xl animate-pulse" />

            {/* Orbit Ring */}
            <div className="absolute inset-[-18px] rounded-full border border-dashed border-brand/40 animate-spin-slow">
              <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-brand shadow-lg shadow-brand/50" />
            </div>

            {/* Outer Glow */}
            <div className="absolute -inset-6 rounded-full bg-brand/30 blur-3xl" />

            {/* 3D Image Wrapper */}
            <div
              className="relative z-10 h-full w-full rounded-full transition-transform duration-300 ease-out"
              style={{
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Rotating Gradient Border */}
              <div className="absolute -inset-1 overflow-hidden rounded-full">
                <div className="absolute -inset-1/2 animate-spin-slow bg-[conic-gradient(from_0deg,rgb(var(--brand)),rgb(var(--hot)),rgb(var(--brand)))]" />
              </div>

              {/* Photo */}
              <div className="absolute inset-1 overflow-hidden rounded-full bg-panel">
                <Photo
                  src="/shifaj.png"
                  alt={`Portrait of ${profile.name}`}
                  initial="S"
                />
              </div>

              {/* Mouse Spotlight */}
              <div
                className="pointer-events-none absolute inset-0 z-20 rounded-full transition-all duration-200"
                style={{
                  background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(255,255,255,0.20), transparent 45%)`,
                }}
              />
            </div>

            {/* Experience Card */}
            {/* Outer wrapper: independent floating animation */}
            <div className="animate-bob absolute -left-3 bottom-7 z-30 motion-reduce:animate-none">
              {/* Inner wrapper: mouse movement */}
              <div
                className="rounded-2xl border border-line bg-panel/90 px-4 py-2.5 shadow-xl backdrop-blur transition-transform duration-300"
                style={{
                  transform: `translate3d(${(tilt.mx - 50) * -0.18}px, ${(tilt.my - 50) * -0.12}px, 24px)`,
                }}
              >
                <b className="font-display text-xl">
                  {profile.years}
                </b>
                <span className="ml-1.5 text-sm text-mute">
                  years experience
                </span>
              </div>
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}
