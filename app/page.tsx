import { Hero } from "@/components/sections/hero";
import { ParticleWave } from "@/components/ui/particle-wave";
import { TrustedBy } from "@/components/sections/trusted-by";
import { Services } from "@/components/sections/services";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Portfolio } from "@/components/sections/portfolio";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      
      <div className="relative w-full z-0">
        <div className="absolute inset-0 -z-10">
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            <ParticleWave />
          </div>
        </div>

        <TrustedBy />
        <Services />
        <WhyChooseUs />
        <ProcessTimeline />
        <Portfolio />
        <Testimonials />
        <FAQ />
        <Contact />
      </div>
    </>
  );
}
