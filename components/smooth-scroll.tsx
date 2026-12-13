"use client";

import type React from "react";
import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const frame = requestAnimationFrame(raf);

    // A link clicked while the page is still gliding would carry the glide onto the next page
    // and land it near the bottom, so end the glide at the click.
    function stopGlide(event: MouseEvent) {
      if ((event.target as Element).closest("a[href]")) {
        lenis.stop();
        lenis.start();
      }
    }
    document.addEventListener("click", stopGlide, true);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", stopGlide, true);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
