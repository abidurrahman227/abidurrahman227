import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section id="contact" className="py-20 lg:py-32 bg-card/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance leading-tight">
            This is not just a service package—
            <br />
            <span className="text-primary text-glow">it is a growth partnership</span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            Ready to transform your social media presence and drive real business growth? Let's discuss how we can help
            you achieve your goals.
          </p>

          <Button
            size="lg"
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground glow-purple text-lg px-10 h-14"
          >
            <a href="https://calendly.com" target="_blank" rel="noopener noreferrer">
              Book a Strategy Call
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
