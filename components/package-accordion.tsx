"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Palette, Video, TrendingUp, BarChart3, Users, Headphones } from "lucide-react"

const packageItems = [
  {
    id: "creative",
    icon: Palette,
    title: "15 Creative Static Designs",
    items: [
      "Professional static designs following brand colors and visual identity",
      "Purpose-driven designs for branding, engagement, and conversions",
      "Optimized for paid campaigns and organic promotion",
      "Includes product highlights, offers, brand messaging, and campaign communication",
      "Focused on visual consistency and strong brand recall",
    ],
  },
  {
    id: "carousel",
    icon: Palette,
    title: "3 Carousel Designs",
    items: [
      "Multi-slide carousel designs with 4 to 6 slides",
      "Explain products, offers, or brand messages step by step",
      "Used for product breakdowns, comparisons, FAQs, and sales-focused content",
      "Consistent brand colors, fonts, and layout",
    ],
  },
  {
    id: "video",
    icon: Video,
    title: "4 Creative Short-Form Video Content",
    items: [
      "Short-form videos following brand colors, fonts, and tone",
      "Planned based on sales funnel: awareness, trust, and conversion",
      "Clean, ethical visuals with no haram music",
      "Prepared for multi-platform usage",
    ],
  },
  {
    id: "marketing",
    icon: TrendingUp,
    title: "Complete Social Media Marketing Support",
    items: [
      "Planning, managing, and improving social media presence with growth focus",
      "Content ideas, posting direction, optimization, engagement, and ad support",
    ],
  },
  {
    id: "page",
    icon: BarChart3,
    title: "Page Setup and Optimization",
    items: [
      "Optimized page structure with clear messaging and content flow",
      "Cover image optimization for trust and conversion",
    ],
  },
  {
    id: "content",
    icon: Palette,
    title: "Content and Copywriting",
    items: ["Business goal-based captions and content", "Meta system optimized content delivery"],
  },
  {
    id: "performance",
    icon: TrendingUp,
    title: "Performance Marketing (ROI-Focused)",
    items: [
      "Performance-driven ad campaigns for leads, sales, and conversions",
      "Audience research, targeting, creatives, budget control, and optimization",
    ],
  },
  {
    id: "analysis",
    icon: BarChart3,
    title: "Business Data Analysis",
    items: ["Review marketing and business data", "Support smarter growth decisions"],
  },
  {
    id: "competitor",
    icon: Users,
    title: "Competitor Analysis",
    items: ["Analyze competitor strengths and gaps", "Refine positioning and strategy"],
  },
  {
    id: "planning",
    icon: BarChart3,
    title: "Weekly Content Strategy Planning",
    items: ["Weekly performance review and quick direction adjustment"],
  },
  {
    id: "strategy",
    icon: TrendingUp,
    title: "Custom Monthly Marketing Strategy",
    items: ["Monthly plan including content calendar, funnels, and campaigns"],
  },
  {
    id: "platforms",
    icon: Palette,
    title: "Platforms Covered",
    items: ["Facebook and Instagram fully optimized"],
  },
  {
    id: "communication",
    icon: Headphones,
    title: "Direct Communication",
    items: ["Direct access to team and CEO for planning"],
  },
  {
    id: "support",
    icon: Headphones,
    title: "Ongoing Support",
    items: [
      "BrandUp Newsletter access",
      "BrandUp Friday Newsletter",
      "Business performance and growth support",
      "Dedicated business support communication",
      "Founder-level community access",
    ],
  },
]

export function PackageAccordion() {
  return (
    <section id="package" className="py-20 lg:py-32 bg-card/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
              What You Will Get
            </h2>
            <div className="inline-flex flex-col items-center gap-2 mt-6">
              <span className="text-sm text-muted-foreground uppercase tracking-wider">Monthly Investment</span>
              <span className="text-4xl md:text-5xl font-bold text-primary text-glow">15,000 BDT</span>
            </div>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {packageItems.map((item) => {
              const Icon = item.icon
              return (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="bg-card border border-border rounded-lg px-6 data-[state=open]:glow-purple transition-all"
                >
                  <AccordionTrigger className="hover:no-underline py-6">
                    <div className="flex items-center gap-4 text-left">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-lg md:text-xl font-semibold text-foreground">{item.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 pb-6">
                    <ul className="space-y-3 ml-14">
                      {item.items.map((bullet, index) => (
                        <li key={index} className="flex gap-3 text-muted-foreground leading-relaxed">
                          <span className="text-primary mt-1.5 flex-shrink-0">•</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
