import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <main
      id="top"
      className="min-h-screen px-5 py-5 min-[641px]:px-[clamp(1.25rem,5vw,5rem)] min-[641px]:py-[clamp(1.25rem,3vw,2.5rem)]"
    >
      <Navbar />
      <Hero />
    </main>
  );
}
