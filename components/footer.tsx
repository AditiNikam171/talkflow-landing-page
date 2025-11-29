import { Twitter, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Footer Links Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="font-sans text-white font-bold text-xl mb-4 tracking-wide">ChatBot AI</h3>
            <p className="font-serif text-sm leading-relaxed">
              Automate customer conversations at scale with intelligent AI-powered solutions.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-sans text-white font-semibold mb-4 tracking-wide">Product</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  Integrations
                </a>
              </li>
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  API Documentation
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-sans text-white font-semibold mb-4 tracking-wide">Company</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-sans text-white font-semibold mb-4 tracking-wide">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  Community
                </a>
              </li>
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  Guides
                </a>
              </li>
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  API Status
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-sans text-white font-semibold mb-4 tracking-wide">Legal</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#" className="font-serif hover:text-[#00BFA5] transition-colors text-sm">
                  GDPR
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom - Social Media and Copyright */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-serif text-sm text-gray-400">© 2025 ChatBot AI. All rights reserved.</p>

          {/* Social Media Icons */}
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#00BFA5] transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#00BFA5] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
