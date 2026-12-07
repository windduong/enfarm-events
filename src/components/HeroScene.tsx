"use client";

import { useEffect, useRef } from "react";

export function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const hero = node.closest(".hero");
    if (!hero) return;

    const onMove = (event: Event) => {
      const pointer = event as PointerEvent;
      const rect = hero.getBoundingClientRect();
      const x = (pointer.clientX - rect.left) / rect.width - 0.5;
      const y = (pointer.clientY - rect.top) / rect.height - 0.5;
      node.style.setProperty("--mx", x.toFixed(3));
      node.style.setProperty("--my", y.toFixed(3));
    };

    hero.addEventListener("pointermove", onMove);
    return () => hero.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="hero-scene" ref={ref} aria-hidden>
      <span className="orb orb-a" />
      <span className="orb orb-b" />
      <span className="orb orb-c" />
      <span className="spark s1" />
      <span className="spark s2" />
      <span className="spark s3" />
      <span className="spark s4" />
      <span className="spark s5" />
      <span className="hero-sheen" />
    </div>
  );
}
