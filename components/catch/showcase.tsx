"use client";

import { useEffect, useState } from "react";
import { Laptop } from "./laptop";
import { AppScreen, screens } from "./screens";

export function Showcase() {
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const screen = screens[index];

  // Cycles through the screens until the visitor picks one.
  useEffect(() => {
    if (!autoPlay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % screens.length), 5000);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  return (
    <div>
      <Laptop label={`The Catch ${screen.tab} screen. ${screen.caption}`}>
        {(compact) => <AppScreen active={screen.key} compact={compact} />}
      </Laptop>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {screens.map((item, itemIndex) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={itemIndex === index}
            onClick={() => {
              setIndex(itemIndex);
              setAutoPlay(false);
            }}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              itemIndex === index ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            }`}
          >
            {item.tab}
          </button>
        ))}
      </div>
      <p className="mx-auto mt-4 min-h-12 max-w-md text-zinc-600">{screen.caption}</p>
    </div>
  );
}
