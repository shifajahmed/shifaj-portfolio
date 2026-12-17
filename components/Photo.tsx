"use client";
import { useState } from "react";

// Photo: public/me.jpg. Na thakle monogram dekhabe.
export default function Photo({ src, alt, initial }: { src: string; alt: string; initial: string }) {
  const [bad, setBad] = useState(false);
  if (bad) return <div className="grid h-full w-full place-items-center bg-gradient-to-br from-brand/40 to-panel font-display text-9xl font-extrabold text-ink/30">{initial}</div>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} onError={() => setBad(true)} className="h-full w-full object-cover object-top" />;
}
