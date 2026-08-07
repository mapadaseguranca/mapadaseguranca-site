import { Metadata } from "next";
import { HeroAbout } from "@/components/PageComponents/About/HeroAbout";
import { OurFocus } from "@/components/PageComponents/About/OurFocus";
import { Story } from "@/components/PageComponents/About/Story";
import { Team } from "@/components/PageComponents/About/Team";
import { AboutCTA } from "@/components/PageComponents/About/TrustStripCTA";

export const metadata: Metadata = {
  title: "Sobre Nós",
};

export default function SobrePage() {
  return (
    <>
      <HeroAbout/>

      <OurFocus/>

      <Story/>

      {/* <Team/> */}

      <AboutCTA />
    </>
  );
}
