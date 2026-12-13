"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// "MacBook Pro 14 — Realistic Mockup" by Alexander Greene, CC BY 4.0 (credited on /credits; the licence requires it).
// Exported from Figma at 2432 x 1469. The display sits at x 249, y 36 and is 1934 x 1256.
const MOCKUP = { src: "/catch/macbook-pro-14-cutout.png", width: 2432, height: 1469 };
const SCREEN = { left: "10.238%", top: "2.451%", width: "79.523%", height: "85.5%" };
const SCREEN_RATIO = 1934 / 1256;
const NOTCH_HEIGHT = 40 / 1934; // relative to the display width

type LaptopProps = {
  label: string;
  children: (compact: boolean) => React.ReactNode;
  appName?: string; // shown in the menu bar
};

// Screens are drawn at a fixed size and scaled to fit, so they stay a true "screenshot" at any width.
// Narrow laptops get a smaller canvas with fewer panels, which keeps the text readable on phones.
export function Laptop({ label, children, appName = "Catch" }: LaptopProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const compact = width > 0 && width < 560;
  const canvas = compact ? 520 : 960;

  // The menu bar is as tall as the camera notch, so the notch never covers the app.
  const menu = canvas * NOTCH_HEIGHT;
  const height = canvas / SCREEN_RATIO;

  return (
    <div role="img" aria-label={label} className="relative mx-auto w-full max-w-4xl text-left">
      <Image
        src={MOCKUP.src}
        width={MOCKUP.width}
        height={MOCKUP.height}
        sizes="(min-width: 960px) 896px, 100vw"
        alt=""
        className="h-auto w-full"
      />
      <div ref={ref} aria-hidden="true" className="absolute overflow-hidden rounded-t-[1.45%/2.23%] bg-white" style={SCREEN}>
        {width > 0 ? (
          <div
            className="absolute left-0 top-0 flex origin-top-left flex-col"
            style={{ width: canvas, height, transform: `scale(${width / canvas})` }}
          >
            <div
              className="flex shrink-0 items-center justify-between border-b border-zinc-200 bg-zinc-100 px-3 font-semibold text-zinc-600"
              style={{ height: menu, fontSize: menu * 0.55 }}
            >
              <span>{appName}</span>
              <span>9:43 pm</span>
            </div>
            <div className="min-h-0 flex-1">{children(compact)}</div>
            {/* The overlay hides the mockup's own notch, so it is drawn again at the same size. */}
            <div className="absolute left-1/2 top-0 w-[13.13%] -translate-x-1/2 rounded-b-md bg-black" style={{ height: menu }}>
              <span className="absolute left-1/2 top-1/2 h-[30%] w-[5%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-800" />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
