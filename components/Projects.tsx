
import { projects } from "../lib/data";
import Reveal from "./Reveal";
import Shot from "./Shot";
import { Chips, SectionTitle } from "./ui";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <SectionTitle kicker="Selected work" title="Projects" />
      </Reveal>

      <Reveal delay={100}>
        <p className="mt-4 max-w-xl text-mute">
          Each project shows the goal, what I built and the stack behind it.
          Open any card to try the live site.
        </p>
      </Reveal>

      <div className="mt-14">
        {projects.map((p, i) => (
          <article
            key={p.title}
            style={{ top: `${96 + i * 28}px` }}
            className="sticky mb-12 grid gap-8 rounded-3xl border border-line bg-panel p-6 shadow-2xl shadow-black/20 md:grid-cols-[1fr_1.15fr] md:p-10"
          >
            <div className="flex flex-col justify-center">
              <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[.16em] text-mute">
                <i className="h-2.5 w-2.5 rounded-full bg-hot" />
                {p.type}
              </p>

              <h3 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                {p.title}
              </h3>

              <dl className="my-5 space-y-3 text-[0.95rem]">
                <div>
                  <dt className="font-bold">Goal</dt>
                  <dd className="text-mute">{p.goal}</dd>
                </div>

                <div>
                  <dt className="font-bold">What I built</dt>
                  <dd className="text-mute">{p.built}</dd>
                </div>
              </dl>

              <Chips items={p.stack} />

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/40"
                >
                  View live site
                </a>

                <a
                  href={p.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-5 py-2.5 text-sm font-bold transition hover:border-brand"
                >
                  View code
                </a>
              </div>
            </div>

            <Shot title={p.title} live={p.live} image={p.image} />
          </article>
        ))}
      </div>
    </section>
  );
}
