import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <div className="container mx-auto px-4 py-14 md:py-23 relative">
      {/* Gradient Background Overlay */}
      <div className="absolute inset-0 bg-linear-to-br from-[#00BFA5]/5 via-[#00897B]/5 to-transparent rounded-3xl -z-10"></div>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
        {/* Content Section */}
        <div className="text-center lg:text-left space-y-6">
          <h1 className="font-sans text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight text-balance tracking-wide">
            Automate customer conversations at scale.
          </h1>

          <p className="font-serif text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 text-pretty leading-relaxed">
            Transform your customer support with intelligent automation.{" "}
            <span className="font-bold text-[#00BFA5]">Deliver instant, personalized support 24/7</span> while your team
            focuses on what matters most.
          </p>

          <div className="pt-2">
            <Button
              size="lg"
              className="font-sans bg-[#00BFA5] hover:bg-[#00BFA5]/90 text-white font-semibold px-8 py-6 text-lg rounded-lg transition-all hover:scale-105 shadow-[0_4px_14px_0_rgba(0,191,165,0.39)] hover:shadow-[0_6px_20px_rgba(0,191,165,0.5)] hover:-translate-y-0.5"
            >
              Get Early Access
            </Button>
          </div>
        </div>

        {/* Illustration Section */}
        <div className="flex items-center justify-center lg:justify-end">
          <div className="relative w-full max-w-md lg:max-w-lg aspect-square">
            <img
              src="/modern-abstract-chatbot-ui-interface-with-teal-acc.jpg"
              alt="Chatbot UI Illustration"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
