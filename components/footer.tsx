"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { contactDetails } from "../data/site";

const footerLinks = {
  Home: ["Services", "Strategy", "Work", "Testimonials"],
  Portfolio: ["Posts", "Videos", "Branding", "Web"],
  Products: ["Starter", "Growth", "Performance"],
  Contact: ["Book a Call", contactDetails.email, contactDetails.phoneDisplay],
};

export function Footer({ light = false }: { light?: boolean }) {
  const title = light ? "text-zinc-950" : "text-white";
  const rule = light ? "border-zinc-200" : "border-zinc-800";
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer ref={ref} className={`border-t ${rule} ${light ? "bg-white" : "bg-zinc-950"}`}>
      <div className="mx-auto max-w-6xl px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-8 md:grid-cols-5"
        >
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <Image
                src="/logo/digital-logo-purple.png"
                width={12345}
                height={4059}
                alt="GrindUp Digital"
                className="h-auto w-40"
              />
            </Link>
            <p className="mb-4 text-sm text-zinc-500">Creative digital agency for startups and growing businesses.</p>
            <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 ${rule} ${light ? "bg-zinc-50" : "bg-zinc-900"}`}>
              <span className={`h-2 w-2 rounded-full pulse-glow ${light ? "bg-emerald-500" : "bg-lime"}`} />
              <span className={`text-xs ${light ? "text-zinc-600" : "text-zinc-400"}`}>Ready for new projects</span>
            </div>
          </div>

          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className={`mb-4 text-sm font-semibold ${title}`}>{group}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <span className={`text-sm text-zinc-500 transition-colors ${light ? "hover:text-zinc-950" : "hover:text-white"}`}>{link}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={`mt-16 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row ${rule}`}
        >
          <div className="text-center sm:text-left">
            <p className="text-sm text-zinc-500">&copy; {new Date().getFullYear()} GrindUp Digital. All rights reserved.</p>
            <p className="mt-1 text-xs text-zinc-500">
              Laptop mockup adapted from{" "}
              <a href="https://www.figma.com/community/file/1032250363162630031" target="_blank" rel="noreferrer" className="underline">
                MacBook Pro 14
              </a>{" "}
              by Alexander Greene,{" "}
              <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer" className="underline">
                CC BY 4.0
              </a>
              .
            </p>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-sm text-zinc-500">Portfolio</span>
            <span className="text-sm text-zinc-500">Products</span>
            <Link href="/contact" className={`text-sm text-zinc-500 transition-colors ${light ? "hover:text-zinc-950" : "hover:text-white"}`}>
              Contact
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
