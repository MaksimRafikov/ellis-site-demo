import { BeforeAfter } from "@/components/home/BeforeAfter";
import { FinalCta } from "@/components/home/FinalCta";
import { Founder } from "@/components/home/Founder";
import { Hero } from "@/components/home/Hero";
import { Media } from "@/components/home/Media";
import { MidCta } from "@/components/home/MidCta";
import { PortfolioSection } from "@/components/home/PortfolioSection";
import { Principles } from "@/components/home/Principles";
import { Services } from "@/components/home/Services";
import { Steps } from "@/components/home/Steps";
import { Splash } from "@/components/layout/Splash";

export default function HomePage() {
  return (
    <>
      <Splash />
      <Hero />
      <Founder />
      <Principles />
      <MidCta />
      <Services index="01" />
      <PortfolioSection index="02" />
      <BeforeAfter index="03" />
      <Steps index="04" />
      <Media index="05" />
      <FinalCta index="06" />
    </>
  );
}
