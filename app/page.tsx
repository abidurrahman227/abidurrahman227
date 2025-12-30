import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { WhySection } from "@/components/why-section"
import { PackageAccordion } from "@/components/package-accordion"
import { ProcessSection } from "@/components/process-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Header />
      <HeroSection />
      <WhySection />
      <PackageAccordion />
      <ProcessSection />
      <CTASection />
      <Footer />
    </main>
  )
}
