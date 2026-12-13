import type { Metadata } from "next";
import { Footer } from "../../components/footer";
import { Navbar } from "../../components/navbar";
import { PricingSection } from "../../components/pricing-section";

export const metadata: Metadata = {
  title: "Packages & Pricing",
  description: "Monthly content and marketing packages from GrindUp Digital: reels, flyers, ad testing and strategy.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 pt-20">
      <Navbar />
      <h1 className="sr-only">GrindUp Digital packages and pricing</h1>
      <PricingSection />
      <Footer />
    </main>
  );
}
