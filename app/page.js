import PageWrapper from "@/components/layout/PageWrapper";
import Hero from "@/components/landing/Hero";
import Stats from "@/components/landing/Stats";
import HowItWorks from "@/components/landing/HowItWorks";
import Features from "@/components/landing/Features";
import Benefits from "@/components/landing/Benefits";
import Testimonials from "@/components/landing/Testimonials";
import CTA from "@/components/landing/CTA";

// Server Component by default -- only Hero (animated demo) opts into
// client-side interactivity. Everything else here is static content.
export default function LandingPage() {
  return (
    <PageWrapper>
      <Hero />
      <Stats />
      <HowItWorks />
      <Features />
      <Benefits />
      <Testimonials />
      <CTA />
    </PageWrapper>
  );
}
