import { Hero } from "@/components/PageComponents/Home/HeroHome";
// import { TrustStrip } from "@/components/PageComponents/TrustStrip";
import { FeaturedTrainings } from "@/components/PageComponents/Home/FeaturedTrainings";
import { HowItWorks } from "@/components/PageComponents/Home/HowItWorks";
// import { Testimonials } from "@/components/PageComponents/Home/Testimonials";
import { CTA } from "@/components/PageComponents/Home/HomeCTA";

export default function Home() {
  return (
    <>
      <Hero/>

      {/* <TrustStrip/> */}

      <FeaturedTrainings/>

      <HowItWorks/>

      {/* <Testimonials/> */}

      <CTA/>
    </>
  );
}
