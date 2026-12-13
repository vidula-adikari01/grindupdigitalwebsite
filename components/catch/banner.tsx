"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FloatingChannels, type FloatingIcon } from "./channels";
import { Laptop } from "./laptop";
import { AppScreen } from "./screens";

// These hang over the edges of the glass panel.
const icons: FloatingIcon[] = [
  { channel: "whatsapp", className: "-top-10 right-[44%] h-20 w-20 -rotate-12 max-md:right-6", x: -180, y: -60, delay: 0.1 },
  { channel: "messenger", className: "-right-5 -top-10 h-24 w-24 rotate-12 max-md:hidden", x: 180, y: -70, delay: 0.25 },
  { channel: "facebook", className: "-bottom-9 right-[38%] h-16 w-16 rotate-6 max-md:-right-1 max-md:bottom-24", x: 120, y: 120, delay: 0.4 },
  { channel: "instagram", className: "-bottom-8 -left-4 h-16 w-16 -rotate-6", x: -160, y: 80, delay: 0.55 },
];

// Home page banner for Catch: a frosted glass panel over soft colour glows (the glows give the blur something to show).
export function CatchBanner() {
  return (
    <section aria-labelledby="catch-banner-title" className="px-4 py-16">
      <div className="relative isolate mx-auto max-w-6xl">
        <FloatingChannels icons={icons} />
        <p className="absolute -top-4 left-6 z-10 -rotate-3 rounded-lg bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.03em] text-zinc-950 shadow-lg shadow-black/40 sm:left-10 sm:text-sm">
          Flagship product
        </p>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-6 -top-10 h-64 w-64 rounded-full bg-brand/70 blur-3xl" />
          <div className="absolute -bottom-12 right-[8%] h-72 w-72 rounded-full bg-brand/60 blur-3xl" />
          <div className="absolute left-[40%] top-1/3 h-44 w-44 rounded-full bg-cyan/30 blur-3xl" />
        </div>
        <div className="grid items-center gap-8 rounded-[2rem] border border-white/15 bg-white/[0.07] p-6 text-white shadow-2xl shadow-black/40 ring-1 ring-inset ring-white/5 backdrop-blur-2xl sm:p-10 md:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 id="catch-banner-title" className="text-5xl font-black tracking-tight">
            Catch
          </h2>
          <p className="mt-2 text-lg font-semibold">Sales automation & lead follow-up system</p>
          <p className="mt-3 max-w-md leading-7 text-zinc-300">
            All your inboxes in one place: WhatsApp, Messenger, Instagram and more, with automatic replies. While you sleep, your sales engine keeps working.
          </p>
          <Link
            href="/portfolio/catch"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-white px-8 font-bold !text-zinc-950 transition hover:bg-zinc-200"
          >
            See more<span className="sr-only"> about Catch</span>
          </Link>
        </div>
        <Laptop label="The Catch inbox screen">
          {(compact) => <AppScreen active="inbox" compact={compact} />}
        </Laptop>
        </div>
      </div>
      <div className="mt-12 flex justify-center">
        <Link
          href="/portfolio?show=systems"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-zinc-800 bg-transparent px-8 text-base font-semibold text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-900 hover:text-white"
        >
          See what we build for you
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
