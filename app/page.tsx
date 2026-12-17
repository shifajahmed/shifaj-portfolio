import Contact from "../components/Contact";
import Cursor from "../components/Cursor";
import Experience from "../components/Experience";
import Hero from "../components/Hero";
import Navigation from "../components/Navigation";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import { profile } from "../lib/data";

export default function Home() {
  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-[var(--orb)]">
        <i className="absolute -left-32 -top-40 h-[520px] w-[520px] animate-float rounded-full bg-brand blur-[100px]" />
        <i className="absolute -right-36 top-1/3 h-[420px] w-[420px] animate-float rounded-full bg-hot/60 blur-[100px] [animation-delay:-6s]" />
        <i className="absolute -bottom-44 left-1/4 h-[460px] w-[460px] animate-float rounded-full bg-sky-500/50 blur-[100px] [animation-delay:-12s]" />
      </div>
      <Cursor />
      <Navigation />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <footer className="mx-auto flex max-w-6xl justify-between px-6 pb-10 pt-6 text-sm text-mute">
        <span>© {new Date().getFullYear()} {profile.name}. Shifaj.dev</span>
        <a href="#home" className="hover:text-ink">Back to top</a>
      </footer>
    </>
  );
}
