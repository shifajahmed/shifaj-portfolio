import { skills } from "../lib/data";
import Reveal from "./Reveal";
import { SectionTitle } from "./ui";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal><SectionTitle kicker="Tech stack" title="Skillset" /></Reveal>
      <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr]">
        {skills.map(({ group, items }, gi) => (
          <Reveal key={group} delay={gi * 90}>
            <h3 className="inline-block rounded-full border border-line bg-panel px-6 py-2 text-lg font-bold shadow-lg">{group} <span className="text-hot">✦</span></h3>
            <ul className="mt-8 grid grid-cols-3 gap-x-4 gap-y-6">
              {items.map(({ name, Icon, color }) => (
                <li key={name} className="group flex flex-col items-center gap-2 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full border border-line bg-panel shadow-lg transition duration-300 group-hover:-translate-y-1.5 group-hover:border-brand group-hover:shadow-brand/30">
                    <Icon size={28} style={color ? { color } : undefined} />
                  </span>
                  <span className="text-xs font-bold">{name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
