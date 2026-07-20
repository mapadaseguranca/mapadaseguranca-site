import { Hero } from "@/components/PageComponents/Home/Hero";
import { TrustStrip } from "@/components/PageComponents/Home/TrustStrip";
import { FeaturedTrainings } from "@/components/PageComponents/Home/FeaturedTrainings";
import { HowItWorks } from "@/components/PageComponents/Home/HowItWorks";
import { Testimonials } from "@/components/PageComponents/Home/Testimonials";
import { CTA } from "@/components/PageComponents/Home/CTA";

export default function Home() {
  return (
    <>
      <Hero/>

      <TrustStrip/>

      <FeaturedTrainings/>

      <HowItWorks/>

      <Testimonials/>

      <CTA/>
    </>
  );
}
