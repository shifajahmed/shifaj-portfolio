import { experience } from "../lib/data";
import Reveal from "./Reveal";
import { SectionTitle } from "./ui";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal><SectionTitle kicker="Journey" title="Experience" /></Reveal>
      <ol className="relative mt-14 space-y-8 border-l-2 border-brand/50 pl-8">
        {experience.map((e, i) => (
          <Reveal key={e.role} delay={i * 100}>
            <li className="relative rounded-3xl border border-line bg-panel p-7">
              <span className="absolute -left-[2.6rem] top-8 h-4 w-4 rounded-full border-4 border-bg bg-brand" />
              <p className="text-sm font-bold text-hot">{e.when}</p>
              <h3 className="mt-1 text-2xl font-bold">{e.role} <span className="text-base font-semibold text-mute">· {e.org}</span></h3>
              <p className="mt-2 max-w-2xl text-mute">{e.text}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
