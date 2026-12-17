export function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div>
      <span className="mb-4 block h-1.5 w-14 rounded-full bg-brand" />
      <p className="text-sm font-semibold uppercase tracking-[.2em] text-brand">{kicker}</p>
      <h2 className="mt-2 text-4xl font-extrabold sm:text-5xl">{title}</h2>
    </div>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => <li key={s} className="rounded-full border border-line bg-bg/60 px-3 py-1 text-sm font-semibold">{s}</li>)}
    </ul>
  );
}
