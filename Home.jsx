import Hero from "../components/Hero";
import Impact from "../components/Impact";
import UpcomingSection from "../components/UpcomingSection";
import AdmissionRoadmap from "../components/AdmissionRoadmap";
import NewsSection from "../landing-page/components/NewsSection";
import ServicesSection from "../landing-page/components/ServicesSection";
import CtaBanner from "../landing-page/components/CtaBanner";
import "../landing-page/styles/style.css";
import { REGISTER_URL } from "../config";

export default function Home() {
  return (
    <main>
      <Hero />
      <Impact />
      <NewsSection />
      <ServicesSection />
      <UpcomingSection />
      <AdmissionRoadmap startHref={REGISTER_URL} />
      <CtaBanner />
    </main>
  );
}
