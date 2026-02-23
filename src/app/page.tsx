import ContactCTA from "@/components/ContactCTA";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Showcase from "@/components/Showcase";

export default function Home() {
  return (
    <main className="bg-white selection:bg-brand-green selection:text-white">
      <Hero />
      <Marquee />
      <Showcase />
      <Process />
      <Services />
      <ContactCTA />
    </main>
  );
}
