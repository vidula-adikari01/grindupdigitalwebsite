import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "../../../components/footer";
import { Navbar } from "../../../components/navbar";

export const metadata: Metadata = {
  title: "GarageOS: Workshop & Spare Parts Management",
  alternates: { canonical: "/portfolio/garageos" },
  description: "Job cards, quotes, spare parts stock and invoicing for vehicle workshops.",
};

const features = [
  { title: "Job cards", text: "Follow each vehicle from check-in and diagnosis to release." },
  { title: "Quotes and approvals", text: "Record what the customer approves, item by item." },
  { title: "Spare parts stock", text: "Reserve, return and track every part movement." },
  { title: "Invoices and payments", text: "Issue invoices, take part payments and see reports." },
];

const screens = [
  { src: "/systems/garageos-dashboard.jpg", alt: "GarageOS workshop overview with active jobs", caption: "The day's workshop at a glance" },
  { src: "/systems/garageos-job.jpg", alt: "GarageOS job card at the customer approval stage", caption: "One job, stage by stage" },
];

export default function GarageOsPage() {
  return (
    <main className="min-h-screen bg-zinc-950">
      <Navbar />
      <div className="mx-auto max-w-5xl px-5 pb-24 pt-36">
        <Link href="/portfolio" className="text-sm text-zinc-400 hover:text-white">
          ← Back to portfolio
        </Link>
        <h1 className="mt-6 text-4xl font-bold text-white sm:text-6xl">GarageOS</h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-400">
          Workshop and spare parts management for owners, service advisors, mechanics and storekeepers.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
              <h2 className="font-semibold text-white">{feature.title}</h2>
              <p className="mt-2 text-sm text-zinc-400">{feature.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 space-y-10">
          {screens.map((screen) => (
            <figure key={screen.src}>
              <Image src={screen.src} alt={screen.alt} width={800} height={500} unoptimized className="w-full rounded-2xl border border-zinc-800" />
              <figcaption className="mt-3 text-center text-sm text-zinc-500">{screen.caption}. Demo data.</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link href="/contact/demo?system=garageos" className="inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-200">
            Ask for a demo
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  );
}
