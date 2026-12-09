import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Estimate from "@/components/Estimate";
import CallBand from "@/components/CallBand";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";
import SmoothAnchors from "@/components/SmoothAnchors";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <HowItWorks />
        <Estimate />
        <CallBand />
      </main>
      <Footer />
      <MobileCallBar />
      <SmoothAnchors />
    </>
  );
}
