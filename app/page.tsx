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
    <main
      id="top"
      className="min-h-screen px-5 py-5 mobile:px-page-x mobile:py-page-y"
    >
      <Navbar />
      <Hero />
      <Innovation />
      <Research />
      <Capabilities />
      <Impact />
      <FinalCta />
      <Footer />
    </main>
  );
}
