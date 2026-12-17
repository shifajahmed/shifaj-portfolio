"use client";
import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { sections } from "../lib/data";

function useActive() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return active;
}

export default function Navigation() {
  const active = useActive();
  const [theme, setTheme] = useState("dark");
  useEffect(() => setTheme(document.documentElement.dataset.theme || "dark"), []);
  const toggle = () => {
    const t = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch {}
    setTheme(t);
  };
  return (
    <>
      <header className="fixed left-1/2 top-4 z-50 flex w-[min(94vw,760px)] -translate-x-1/2 items-center justify-between gap-2 rounded-full border border-line bg-panel/70 py-2 pl-5 pr-2 backdrop-blur-xl">
        <a href="#home" className="hidden font-display text-lg font-extrabold sm:block">Shifaj<span className="text-brand">.dev</span></a>
        <nav className="no-scrollbar flex flex-1 items-center gap-4 overflow-x-auto overflow-y-hidden py-2 text-sm font-semibold text-mute sm:justify-center sm:gap-6">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={`relative whitespace-nowrap py-1 transition-colors hover:text-ink after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:rounded after:bg-brand after:transition-all ${active === id ? "text-ink after:w-full" : "after:w-0"}`}>{label}</a>
          ))}
        </nav>
        <button onClick={toggle} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-panel transition hover:rotate-12 hover:border-brand">
          {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>
      </header>
      <div className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 rounded-full border border-line bg-panel/70 px-2 py-3 backdrop-blur lg:flex">
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-label={label} title={label} className={`h-2.5 w-2.5 rounded-full transition-all ${active === id ? "scale-150 bg-brand" : "bg-mute/50 hover:bg-mute"}`} />
        ))}
      </div>
    </>
  );
}
