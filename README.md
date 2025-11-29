
# TalkFlow Landing Page

A modern, responsive landing page for TalkFlow - an AI-powered customer conversation automation platform. Built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

## Features

### Hero Section
- Responsive layout with content on the left and chatbot illustration on the right
- Gradient background overlay blending teal to dark teal-green
- Bold headline with enhanced typography (20% larger font, wider letter-spacing)
- Highlighted key phrases in teal accent color
- CTA button with teal glow shadow and smooth hover animation (2px upward lift)

### Features Section
- Four feature cards in a responsive grid layout (4 columns desktop, 2 tablet, 1 mobile)
- Features: Bulk Messaging, Smart Auto-Replies, Scheduler, Multi-agent Inbox
- Teal-accented icons with subtle background tint
- Subtle borders and rounded corners (12px)
- Smooth hover effects with card lift (4px) and enhanced shadows

### Testimonials Section
- Three customer testimonial cards with light grey background
- Prominent quote icons in teal
- Circular avatar placeholders
- Subtle drop shadows that enhance on hover
- Fully responsive grid layout

### Pricing Section
- Three-tier pricing table: Free, Pro (Recommended), Enterprise
- Pro plan highlighted with:
  - Pulsing teal glow animation on border
  - Solid teal CTA button
  - Vertical offset to lift above other cards
- Feature comparison with larger teal checkmarks
- Detailed pricing and feature lists

### Footer
- Dark multi-column layout with link sections:
  - Product, Company, Resources, Legal
- Social media icons (Twitter, LinkedIn) with teal hover effects
- Copyright information and company name

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **UI Library:** React 19.2
- **Styling:** Tailwind CSS v4
- **Components:** shadcn/ui
- **Typography:** 
  - Headlines: Inter (sans-serif)
  - Body: Merriweather (serif)
- **Icons:** Lucide React
- **Language:** TypeScript

## Design System

### Color Palette
- **Primary Teal:** #00BFA5
- **Background Gradient:** Soft pastel aqua (cyan-50) to vibrant teal
- **Neutral Grays:** Light gray borders (#E0E0E0), dark footer (gray-900)

### Typography
- **Headlines:** Inter font with bold weights, increased letter-spacing
- **Body Text:** Merriweather serif font for readability
- **Line Height:** 1.4-1.6 for optimal readability

### Spacing
- 15% increased vertical padding between major sections
- Consistent gap spacing using Tailwind's spacing scale

### Effects
- Subtle geometric pattern texture on background
- Smooth transitions (300ms) on all interactive elements
- Hover effects with translateY and shadow enhancements
- Pulsing glow animation on recommended pricing card

## Project Structure

\`\`\`
├── app/
│   ├── globals.css          # Global styles with theme tokens and animations
│   ├── layout.tsx            # Root layout with font configuration
│   └── page.tsx              # Main landing page
├── components/
│   ├── hero-section.tsx      # Hero section component
│   ├── features-section.tsx  # Features grid component
│   ├── testimonials-section.tsx # Testimonials component
│   ├── pricing-section.tsx   # Pricing table component
│   ├── footer.tsx            # Footer component
│   └── ui/
│       └── button.tsx        # Reusable button component
├── public/
│   └── modern-abstract-chatbot-ui-interface-with-teal-acc.jpg
└── README.md
\`\`\`

## Getting Started

### Prerequisites
- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd talkflow-landing-page
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
yarn install
# or
pnpm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
# or
yarn dev
# or
pnpm dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Customization Guide

### Change Colors
Update the teal accent color in `app/globals.css`:
\`\`\`css
:root {
  --primary: 174 100% 37%; /* Change this for different teal shade */
}
\`\`\`

### Modify Content
- **Hero Text:** Edit `components/hero-section.tsx`
- **Features:** Update feature cards in `components/features-section.tsx`
- **Testimonials:** Modify quotes in `components/testimonials-section.tsx`
- **Pricing:** Adjust plans and pricing in `components/pricing-section.tsx`
- **Footer Links:** Edit links in `components/footer.tsx`

### Change Fonts
Update fonts in `app/layout.tsx`:
\`\`\`tsx
import { Cute_Font as YourFont, Cormorant as YourMonoFont } from 'next/font/google'
\`\`\`

Then update `app/globals.css`:
\`\`\`css
@theme inline {
  --font-sans: 'YourFont', sans-serif;
  --font-serif: 'YourSerifFont', serif;
}
\`\`\`

### Adjust Gradient Background
Modify the gradient in `app/page.tsx`:
\`\`\`tsx
className="bg-linear-to-br from-cyan-50 via-teal-50/40 to-[#00BFA5]/20"
\`\`\`

## Component API

### Button Component
\`\`\`tsx
import { Button } from "@/components/ui/button"

<Button variant="default" size="lg">
  Get Started
</Button>
\`\`\`

**Variants:** default, destructive, outline, secondary, ghost, link
**Sizes:** default, sm, lg, icon

## Performance Optimizations

- Next.js Image component for optimized images
- Font optimization with next/font
- Responsive images with appropriate sizing
- Smooth CSS transitions with transform and opacity
- Minimal JavaScript with server-side rendering

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the MIT License.

## Built With Vercel v0

This landing page was designed and built using Vercel v0, an AI-powered development tool:
- Component-based architecture
- Responsive design patterns
- Modern UI/UX best practices
- Accessibility features
- Performance optimizations

## Deployment

### Deploy to Vercel

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com):

1. Push your code to GitHub, GitLab, or Bitbucket
2. Import your repository to Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy with one click

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## Support

For issues or questions, please open an issue in the repository or contact support.

## Acknowledgments

- Design system inspired by modern SaaS landing pages
- UI components powered by shadcn/ui
- Icons from Lucide React
- Typography by Google Fonts (Inter, Merriweather)
