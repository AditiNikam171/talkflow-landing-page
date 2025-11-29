import { Quote } from "lucide-react"

export function TestimonialsSection() {
  return (
    <section className="bg-gray-50 py-18 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-wide">
            What Our Customers Say
          </h2>
          <p className="font-serif text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Join thousands of businesses that have transformed their customer conversations
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Testimonial Card 1 */}
          <div className="bg-white rounded-xl p-8 border border-[#E0E0E0] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 space-y-6">
            <Quote className="w-12 h-12 text-[#00BFA5]" strokeWidth={1.5} />

            <p className="font-serif text-muted-foreground leading-relaxed text-lg">
              "This platform has completely revolutionized how we handle customer support. Response times dropped by 80%
              and satisfaction scores are at an all-time high."
            </p>

            <div className="flex items-center gap-4 pt-4">
              <div className="w-12 h-12 rounded-full bg-[#00BFA5]/10 flex items-center justify-center">
                <span className="font-sans text-[#00BFA5] font-semibold text-lg">SJ</span>
              </div>
              <div>
                <p className="font-sans font-semibold text-foreground">Sarah Johnson</p>
                <p className="font-serif text-sm text-muted-foreground">Head of Customer Success</p>
              </div>
            </div>
          </div>

          {/* Testimonial Card 2 */}
          <div className="bg-white rounded-xl p-8 border border-[#E0E0E0] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 space-y-6">
            <Quote className="w-12 h-12 text-[#00BFA5]" strokeWidth={1.5} />

            <p className="font-serif text-muted-foreground leading-relaxed text-lg">
              "The automation features saved our team countless hours. We can now focus on complex issues while the AI
              handles routine inquiries perfectly."
            </p>

            <div className="flex items-center gap-4 pt-4">
              <div className="w-12 h-12 rounded-full bg-[#00BFA5]/10 flex items-center justify-center">
                <span className="font-sans text-[#00BFA5] font-semibold text-lg">MC</span>
              </div>
              <div>
                <p className="font-sans font-semibold text-foreground">Michael Chen</p>
                <p className="font-serif text-sm text-muted-foreground">Support Team Lead</p>
              </div>
            </div>
          </div>

          {/* Testimonial Card 3 */}
          <div className="bg-white rounded-xl p-8 border border-[#E0E0E0] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 space-y-6">
            <Quote className="w-12 h-12 text-[#00BFA5]" strokeWidth={1.5} />

            <p className="font-serif text-muted-foreground leading-relaxed text-lg">
              "Incredible ROI and our customers love the instant responses. The multi-agent inbox makes team
              collaboration seamless and efficient."
            </p>

            <div className="flex items-center gap-4 pt-4">
              <div className="w-12 h-12 rounded-full bg-[#00BFA5]/10 flex items-center justify-center">
                <span className="font-sans text-[#00BFA5] font-semibold text-lg">EP</span>
              </div>
              <div>
                <p className="font-sans font-semibold text-foreground">Emily Parker</p>
                <p className="font-serif text-sm text-muted-foreground">Operations Director</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
