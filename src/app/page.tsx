import { About } from "@/components/About";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { TechStack } from "@/components/TechStack";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-[100] rounded-full bg-[#051428] px-4 py-2.5 text-sm font-semibold text-white shadow-md"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <Hero />
        <Services />
        <Projects />
        <TechStack />
        <About />
        <ContactForm />
      </main>

      <Footer />
    </>
  );
}
