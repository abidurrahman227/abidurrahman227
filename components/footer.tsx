import { Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center glow-purple">
                  <span className="text-primary-foreground font-bold text-xl">B</span>
                </div>
                <span className="text-foreground font-bold text-xl">BrandUp Creative</span>
              </div>
              <p className="text-muted-foreground leading-relaxed max-w-md">
                We partner with ambitious businesses to deliver strategic growth through creative excellence,
                data-driven marketing, and unwavering commitment to your success.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Get in Touch</h3>
              <div className="space-y-3">
                <a
                  href="mailto:hello@brandupcreative.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>hello@brandupcreative.com</span>
                </a>
                <a
                  href="tel:+8801234567890"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>+880 123 456 7890</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} BrandUp Creative. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
