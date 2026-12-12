"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

export type Channel = "whatsapp" | "messenger" | "instagram" | "facebook";


const backgrounds: Record<Channel, string> = {
  whatsapp: "#25D366",
  messenger: "linear-gradient(200deg, #a033ff, #0099ff 75%)",
  instagram: "linear-gradient(45deg, #f9a03f, #e1306c 50%, #833ab4)",
  facebook: "#1877F2",
};

function Glyph({ channel }: { channel: Channel }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[64%] w-[64%]" aria-hidden="true">
      {channel === "whatsapp" ? (
        <>
          <path d="M3.5 20.5l1.3-4.2a8.5 8.5 0 1 1 3 3z" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
          <path
            d="M9 7.8c.4 0 .7 0 1 .7l.7 1.7-.7 1c.8 1.5 2 2.7 3.6 3.4l.8-.9 1.9.9c0 1.2-1 2-2 2-3 0-6.700-3.600-6.700-6.500 0-1.2.700-2.300 1.400-2.300Z"
            fill="#fff"
          />
        </>
      ) : null}
      {channel === "messenger" ? (
        <>
          <path d="M12 2.5c-5.400 0-9.500 4-9.500 9.200 0 2.800 1.100 5.100 3 6.800v3.200l3-1.600c1.100.3 2.300.5 3.500.5 5.400 0 9.500-4 9.500-9.100S17.400 2.500 12 2.500Z" fill="#fff" />
          <path d="M6.5 14.5l3.800-5.400 2.700 2.200 4.500-2.200-3.800 5.400-2.700-2.200z" fill="#0f8cff" />
        </>
      ) : null}
      {channel === "instagram" ? (
        <g fill="none" stroke="#fff" strokeWidth="2">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17" cy="7" r="0.6" fill="#fff" />
        </g>
      ) : null}
      {channel === "facebook" ? (
        <path d="M13.5 22v-8h2.800l.5-3.5h-3.300V8.3c0-1 .4-1.8 1.9-1.8h1.6V3.4c-.3 0-1.3-.2-2.500-.2-2.600 0-4.300 1.600-4.300 4.500v2.800H7.400V14h2.800v8z" fill="#fff" />
      ) : null}
    </svg>
  );
}

export function ChannelIcon({ channel, className = "" }: { channel: Channel; className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-[28%] ${className}`}
      style={{ background: backgrounds[channel] }}
    >
      <Glyph channel={channel} />
    </span>
  );
}

// A round, raised version of the icon for the large floating ones.
function Coin({ channel }: { channel: Channel }) {
  return (
    <span className="relative block h-full w-full">
      <span
        className="absolute inset-0 translate-x-[7%] translate-y-[4%] rounded-full brightness-[0.55]"
        style={{ background: backgrounds[channel] }}
      />
      <span
        className="absolute inset-0 flex items-center justify-center rounded-full shadow-[inset_4px_5px_9px_rgba(255,255,255,0.45),inset_-5px_-7px_12px_rgba(0,0,0,0.22)]"
        style={{ background: backgrounds[channel] }}
      >
        <span className="flex h-full w-full items-center justify-center drop-shadow-[3px_4px_1px_rgba(0,0,0,0.28)]">
          <Glyph channel={channel} />
        </span>
      </span>
    </span>
  );
}

// x / y are where each icon flies in from, in pixels.
export type FloatingIcon = { channel: Channel; className: string; x: number; y: number; delay: number };

// Sideways motion blur: many copies spread along one line and averaged together
// ("plus-lighter" with equal opacity), so the whole coin smears like a fast photo.
const COPIES = 17;
const BLUR = 13; // total smear once landed, as % of the icon size
const EASE = [0.16, 1, 0.3, 1] as const;

// Channel coins that rush in and stay motion-blurred, the first time their area is scrolled into view.
// The whole area is watched, not each icon, because icons start outside the screen.
export function FloatingChannels({ icons }: { icons: FloatingIcon[] }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      {icons.map((icon, position) => {
        const transition = { duration: 1.1, delay: icon.delay, ease: EASE };

        return (
          <motion.span
            key={icon.channel + icon.className}
            className={`absolute ${icon.className}`}
            initial={reduceMotion ? false : { opacity: 0, x: icon.x * 1.5, y: icon.y * 1.5 }}
            animate={inView ? { opacity: 1, x: 0, y: 0 } : undefined}
            transition={transition}
          >
            {/* Gentle float once landed. Each icon has its own pace and direction, so they never move in step. */}
            <motion.span
              className="relative isolate block h-full w-full blur-[0.6px]"
              animate={
                reduceMotion || !inView
                  ? undefined
                  : { y: [0, position % 2 ? 9 : -9, 0], x: [0, position % 2 ? -5 : 5, 0], rotate: [0, position % 2 ? -4 : 4, 0] }
              }
              transition={{ duration: 4.5 + position * 0.6, delay: icon.delay + 1, repeat: Infinity, ease: "easeInOut" }}
            >
              {Array.from({ length: COPIES }, (_, index) => {
                const offset = (index / (COPIES - 1) - 0.5) * BLUR;
                return (
                  <motion.span
                    key={index}
                    className="absolute inset-0 mix-blend-plus-lighter"
                    style={{ opacity: 1 / COPIES }}
                    initial={reduceMotion ? { x: `${offset}%` } : { x: `${offset * 7}%` }}
                    animate={inView ? { x: `${offset}%` } : undefined}
                    transition={transition}
                  >
                    <Coin channel={icon.channel} />
                  </motion.span>
                );
              })}
            </motion.span>
          </motion.span>
        );
      })}
    </div>
  );
}
