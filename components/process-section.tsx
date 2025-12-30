import { Search, Lightbulb, Rocket, LineChart, TrendingUp } from "lucide-react"

const processSteps = [
  {
    icon: Search,
    title: "Research and Analysis",
    description: "Deep dive into your business, audience, and competitors",
  },
  {
    icon: Lightbulb,
    title: "Strategy and Planning",
    description: "Custom marketing strategy aligned with your goals",
  },
  {
    icon: Rocket,
    title: "Content and Campaign Execution",
    description: "Professional creative production and campaign launch",
  },
  {
    icon: LineChart,
    title: "Performance Tracking",
    description: "Continuous monitoring and data-driven insights",
  },
  {
    icon: TrendingUp,
    title: "Scaling What Works",
    description: "Optimize and amplify successful strategies",
  },
]

export function ProcessSection() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-16 text-center text-balance">
            Our <span className="text-primary">Process</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {processSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="relative">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center glow-purple">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-foreground text-pretty">{step.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{step.description}</p>
                    </div>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[calc(100%+1rem)] w-8 h-0.5 bg-primary/20"></div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
