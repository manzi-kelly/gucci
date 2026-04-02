import Header from "./components/Header";
import HeroSection from "./sections/HeroSection";
import WhyChooseSection from "./sections/WhyChooseSection";
import TrustedCompaniesSection from "./sections/TrustedCompaniesSection";
import ServicesSection from "./sections/ServicesSection";
import ProjectsSection from "./sections/ProjectsSection";
import TestimonialsCountersSection from "./sections/TestimonialsCountersSection";
import BlogSection from "./sections/BlogSection";
import CTASection from "./sections/CTASection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#010b14] text-white">
      <Header />
      <HeroSection />
      <WhyChooseSection />
      <TrustedCompaniesSection />
      <ServicesSection />
      <ProjectsSection />
      <TestimonialsCountersSection />
      <BlogSection />
      <CTASection />
      <Footer />
    </div>
  );
}