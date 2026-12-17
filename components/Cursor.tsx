"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY; el.style.opacity = "1";
      el.dataset.hot = (e.target as Element).closest("a,button,input,textarea") ? "1" : "0";
    };
    const loop = () => { x += (tx - x) * 0.2; y += (ty - y) * 0.2; el.style.transform = `translate(${x - 18}px,${y - 18}px)`; raf = requestAnimationFrame(loop); };
    addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={ref} aria-hidden className="group pointer-events-none fixed left-0 top-0 z-[60] hidden opacity-0 md:block">
      <div className="h-9 w-9 rounded-full border-2 border-brand/80 transition duration-200 group-data-[hot=1]:scale-150 group-data-[hot=1]:bg-brand/15" />
    </div>
  );
}
