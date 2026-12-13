import type { Metadata } from "next";
import { Suspense } from "react";
import { DemoRequestForm } from "../../../components/demo-request-form";
import { Footer } from "../../../components/footer";
import { Navbar } from "../../../components/navbar";

export const metadata: Metadata = {
  title: "Ask for a Demo",
  alternates: { canonical: "/contact/demo" },
  description: "Custom-built business systems, AI automation and software shaped around the way you work.",
};

export default function DemoRequestPage() {
  return (
    <main className="min-h-screen bg-zinc-950">
      <Navbar />
      <section className="relative overflow-hidden px-4 pb-24 pt-40">
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
        <div className="surface-grid pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-6xl">
          <p className="inline-flex rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-400">
            Ask for a demo
          </p>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            We build everything custom for you.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400">
            We custom build every system. First we learn how your business works, then we shape the software around your
            team, your process and your customers.
          </p>
          <Suspense>
            <DemoRequestForm />
          </Suspense>
        </div>
      </section>
      <Footer />
    </main>
  );
}
