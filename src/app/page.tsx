import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
// Previous animated illustration version, hidden for now (kept in the code):
// import HowItWorks from "@/components/HowItWorks";
import HowItWorksPhotos from "@/components/HowItWorksPhotos";
import Problems from "@/components/Problems";
import Estimate from "@/components/Estimate";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";
import SmoothAnchors from "@/components/SmoothAnchors";
import CtaTracking from "@/components/CtaTracking";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyUs />
        {/* <HowItWorks /> */}
        <HowItWorksPhotos />
        <Problems />
        <Estimate />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileCallBar />
      <SmoothAnchors />
      <CtaTracking />
    </>
  );
}
