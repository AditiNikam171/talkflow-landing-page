import { MessageSquare, Sparkles, Calendar, Users } from "lucide-react"

export function FeaturesSection() {
  return (
    <section className="container mx-auto px-4 py-18 md:py-28">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Feature Card: Bulk Messaging */}
        <div className="border border-[#E0E0E0] rounded-xl p-6 space-y-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="w-12 h-12 rounded-lg bg-[#00BFA5]/10 flex items-center justify-center">
            <MessageSquare className="w-6 h-6 text-[#00BFA5]" strokeWidth={2} />
          </div>
          <h3 className="font-sans text-xl font-semibold text-foreground tracking-wide">Bulk Messaging</h3>
          <p className="font-serif text-muted-foreground leading-relaxed">
            Send personalized messages to thousands of customers instantly with smart segmentation and targeting.
          </p>
        </div>

        {/* Feature Card: Smart Auto-Replies */}
        <div className="border border-[#E0E0E0] rounded-xl p-6 space-y-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="w-12 h-12 rounded-lg bg-[#00BFA5]/10 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-[#00BFA5]" strokeWidth={2} />
          </div>
          <h3 className="font-sans text-xl font-semibold text-foreground tracking-wide">Smart Auto-Replies</h3>
          <p className="font-serif text-muted-foreground leading-relaxed">
            AI-powered responses that understand context and deliver accurate answers to customer queries instantly.
          </p>
        </div>

        {/* Feature Card: Scheduler */}
        <div className="border border-[#E0E0E0] rounded-xl p-6 space-y-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="w-12 h-12 rounded-lg bg-[#00BFA5]/10 flex items-center justify-center">
            <Calendar className="w-6 h-6 text-[#00BFA5]" strokeWidth={2} />
          </div>
          <h3 className="font-sans text-xl font-semibold text-foreground tracking-wide">Scheduler</h3>
          <p className="font-serif text-muted-foreground leading-relaxed">
            Plan and automate your messaging campaigns with flexible scheduling for optimal customer engagement.
          </p>
        </div>

        {/* Feature Card: Multi-agent Inbox */}
        <div className="border border-[#E0E0E0] rounded-xl p-6 space-y-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div className="w-12 h-12 rounded-lg bg-[#00BFA5]/10 flex items-center justify-center">
            <Users className="w-6 h-6 text-[#00BFA5]" strokeWidth={2} />
          </div>
          <h3 className="font-sans text-xl font-semibold text-foreground tracking-wide">Multi-agent Inbox</h3>
          <p className="font-serif text-muted-foreground leading-relaxed">
            Collaborate seamlessly with your team through a unified inbox that routes conversations intelligently.
          </p>
        </div>
      </div>
    </section>
  )
}
