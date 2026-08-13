import { Capabilities } from "@/components/Capabilities";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Innovation } from "@/components/Innovation";
import { Hero } from "@/components/Hero";
import { Impact } from "@/components/Impact";
import { Navbar } from "@/components/Navbar";
import { Research } from "@/components/Research";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-background focus:px-4 focus:py-3 focus:text-foreground focus:outline-2 focus:outline-accent focus:outline-offset-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main
        id="main-content"
        className="min-h-screen px-5 py-5 mobile:px-page-x mobile:py-page-y"
      >
        <Hero />
        <Innovation />
        <Research />
        <Capabilities />
        <Impact />
        <FinalCta />
        <Footer />
      </main>
    </>
  );
}
