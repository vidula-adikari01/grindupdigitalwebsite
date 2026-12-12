import type { Metadata } from "next";
import { Footer } from "../../components/footer";
import { Navbar } from "../../components/navbar";

export const metadata: Metadata = {
  title: "Credits",
};

export default function CreditsPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-[60vh] max-w-3xl px-4 pb-24 pt-32">
        <h1 className="mb-6 text-3xl font-bold text-white">Credits</h1>
        <p className="text-sm text-zinc-400">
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
      </main>
      <Footer />
    </>
  );
}
