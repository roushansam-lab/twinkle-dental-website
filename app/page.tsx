import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Treatments from "@/components/sections/Treatments";
import { WhyUs, Gallery, Doctor, Testimonials, Appointment, Contact } from "@/components/sections/Sections";
import ClientShell from "@/components/ui/ClientShell";

export default function Page() {
  return (
    <ClientShell>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Treatments />
        <WhyUs />
        <Gallery />
        <Doctor />
        <Testimonials />
        <Appointment />
        <Contact />
      </main>
      <Footer />
    </ClientShell>
  );
}
