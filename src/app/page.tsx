import About, { Manifesto } from "./_site/About";
import Compound from "./_site/Compound";
import Contact from "./_site/Contact";
import Faq from "./_site/Faq";
import Features from "./_site/Features";
import Footer from "./_site/Footer";
import Header from "./_site/Header";
import Hero from "./_site/Hero";
import Network from "./_site/Network";
import Process from "./_site/Process";
import Services from "./_site/Services";
import Tape from "./_site/Tape";
import Testimonials from "./_site/Testimonials";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <Tape />
        <Features />
        <Manifesto />
        <About />
        <Services />
        <Network />
        <Compound />
        <Process />
        <Faq />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
