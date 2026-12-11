import Hero from "@/components/Hero";
import Wash from "@/components/Wash";
import Why from "@/components/Why";
import JarRun from "@/components/JarRun";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <main>
        <Hero />
        <Wash />
        <Why />
        <JarRun />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
