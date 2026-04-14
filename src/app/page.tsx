import { Header } from "@/components/Header";
import {
  AboutSection,
  BenefitsSection,
  ContactSection,
  FAQSection,
  Footer,
  HeroSection,
  ReviewsSection,
  ServicesSection,
} from "@/components/Sections";

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <BenefitsSection />
      <ReviewsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
