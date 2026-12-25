import Hero from "@/components/home/Hero";
import TrustedDevelopers from "@/components/home/TrustedDevelopers";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import ExploreMarket from "@/components/home/ExploreMarket";
import MarketIntelligence from "@/components/home/MarketIntelligence";
import AwardsRecognition from "@/components/home/AwardsRecognition";
import Consultation from "@/components/home/Consultation";
import WhyInvestoXpert from "@/components/home/WhyInvestoXpert";
import OurPresence from "@/components/home/OurPresence";
import VideoTestimonials from "@/components/home/VideoTestimonials";
import PastEvents from "@/components/home/PastEvents";
import InvestmentJourney from "@/components/home/InvestmentJourney";
import CoreValues from "@/components/home/CoreValues";
import ConnectWithUs from "@/components/home/ConnectWithUs";
import FAQ from "@/components/home/FAQ";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustedDevelopers />
      <FeaturedProjects />
      <ExploreMarket />
      <MarketIntelligence />
      <AwardsRecognition />
      <Consultation />
      <WhyInvestoXpert />
      <OurPresence />
      <VideoTestimonials />
      <PastEvents />
      <InvestmentJourney />
      <CoreValues />
      <ConnectWithUs />
      <FAQ />
      <Footer />
    </main>
  );
}