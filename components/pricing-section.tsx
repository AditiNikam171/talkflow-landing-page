import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export function PricingSection() {
  return (
    <section className="container mx-auto px-4 py-18 md:py-28">
      <div className="text-center mb-12">
        <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-wide">
          Simple, Transparent Pricing
        </h2>
        <p className="font-serif text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Choose the plan that fits your business needs. All plans include core features.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {/* Free Plan */}
        <div className="border border-border rounded-lg p-8 space-y-6 hover:shadow-md transition-shadow bg-white">
          <div>
            <h3 className="font-sans text-2xl font-bold text-foreground mb-2 tracking-wide">Free</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="font-sans text-4xl font-bold text-foreground">$0</span>
              <span className="font-serif text-muted-foreground">/month</span>
            </div>
            <p className="font-serif text-muted-foreground">Perfect for getting started</p>
          </div>

          <Button variant="outline" size="lg" className="font-sans w-full bg-transparent">
            Get Started
          </Button>

          <div className="space-y-3 pt-4">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Up to 100 conversations/month</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Basic auto-replies</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Single agent inbox</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Email support</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">7-day message history</span>
            </div>
          </div>
        </div>

        {/* Pro Plan - Recommended */}
        <div className="border-4 border-[#00BFA5] rounded-lg p-8 space-y-6 bg-white relative -translate-y-2 pricing-card-pro">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <span className="font-sans bg-[#00BFA5] text-white px-4 py-1 rounded-full text-sm font-semibold">
              Recommended
            </span>
          </div>

          <div>
            <h3 className="font-sans text-2xl font-semibold text-foreground mb-2 tracking-wide">Pro</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="font-sans text-4xl font-bold text-foreground">$49</span>
              <span className="font-serif text-muted-foreground">/month</span>
            </div>
            <p className="font-serif text-muted-foreground">For growing businesses</p>
          </div>

          <Button size="lg" className="font-sans w-full bg-[#00BFA5] hover:bg-[#00BFA5]/90 text-white">
            Start Free Trial
          </Button>

          <div className="space-y-3 pt-4">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Up to 5,000 conversations/month</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Smart AI auto-replies</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Multi-agent inbox (up to 5 agents)</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Bulk messaging & scheduler</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Priority support</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Unlimited message history</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Advanced analytics</span>
            </div>
          </div>
        </div>

        {/* Enterprise Plan */}
        <div className="border border-border rounded-lg p-8 space-y-6 hover:shadow-md transition-shadow bg-white">
          <div>
            <h3 className="font-sans text-2xl font-bold text-foreground mb-2 tracking-wide">Enterprise</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="font-sans text-4xl font-bold text-foreground">Custom</span>
            </div>
            <p className="font-serif text-muted-foreground">For large-scale operations</p>
          </div>

          <Button variant="outline" size="lg" className="font-sans w-full bg-transparent">
            Contact Sales
          </Button>

          <div className="space-y-3 pt-4">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Unlimited conversations</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Advanced AI customization</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Unlimited agents</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">All Pro features included</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Dedicated account manager</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">Custom integrations</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-[#00BFA5] mt-0.5 shrink-0" strokeWidth={2.5} />
              <span className="font-serif text-muted-foreground">SLA guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
