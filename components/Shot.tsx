"use client";
import { useState } from "react";

export default function Shot({ title, live, image }: { title: string; live: string; image?: string }) {
  const [bad, setBad] = useState(false);
  const host = live.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const src = image || `https://s.wordpress.com/mshots/v1/${encodeURIComponent(live)}?w=1200&h=750`;
  return (
    <a href={live} aria-label={`Open ${title}`} className="block overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl shadow-brand/20 transition duration-500 hover:-translate-y-2 hover:-rotate-1">
      <div className="flex items-center gap-1.5 border-b border-line bg-panel px-4 py-3">
        <b className="h-2.5 w-2.5 rounded-full bg-red-400" /><b className="h-2.5 w-2.5 rounded-full bg-yellow-400" /><b className="h-2.5 w-2.5 rounded-full bg-green-400" />
        <span className="ml-3 flex-1 truncate rounded-full bg-bg px-3 py-0.5 text-xs text-mute">{host}</span>
      </div>
      <div className="aspect-[16/10] bg-bg">
        {bad ? (
          <div className="grid gap-3 p-6" aria-hidden>
            <i className="h-5 w-1/2 rounded bg-brand" /><i className="h-3 w-4/5 rounded bg-line" />
            <div className="grid grid-cols-3 gap-3"><i className="h-16 rounded-lg bg-line" /><i className="h-16 rounded-lg bg-line" /><i className="h-16 rounded-lg bg-line" /></div>
            <i className="h-8 w-2/5 rounded-full bg-hot" />
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={`${title} screenshot`} onError={() => setBad(true)} className="h-full w-full object-cover object-top" />
        )}
      </div>
    </a>
  );
}
