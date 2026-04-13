# Enterprise Blockchain Landing Page

A premium, award-winning landing page for [@psavelis/enterprise-blockchain](https://github.com/psavelis/enterprise-blockchain) — production-grade enterprise blockchain modules featuring post-quantum cryptography, recursive STARK settlement, and multi-rail infrastructure.

## Design Philosophy

This landing page embodies the design principles of industry-leading developer tools like Stripe, Vercel, Supabase, and Temporal:

- **Visual Style**: Modern, sophisticated, trustworthy premium tech aesthetic
- **Color Palette**: Deep blacks (#0a0a0a, #111111), teal accents (#00d4ff), subtle neon glows
- **Typography**: Inter font with generous spacing and high contrast
- **Animations**: Subtle, purposeful Framer Motion animations — no excessive particle effects
- **Overall Feeling**: Battle-tested enterprise software — serious, reliable, architect-level

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS 4
- **Components**: shadcn/ui patterns
- **Animations**: Framer Motion
- **Fonts**: Inter (UI), JetBrains Mono (code)

## Page Structure

1. **Navbar** — Minimal sticky navigation with npm install button
2. **Hero Section** — Full viewport with quantum visualization canvas
3. **Trust Bar** — GitHub stars, npm downloads, TypeScript, Apache 2.0
4. **Core Modules** — Three main packages grid
5. **Enterprise Grade** — Hexagonal architecture, post-quantum, MPC/HSM features
6. **Live Demo** — Interactive STARK settlement flow simulation
7. **Use Cases** — Real-world applications cards
8. **Technical Excellence** — Performance metrics and code example
9. **Final CTA** — Call-to-action with installation command
10. **Footer** — Links, license, social

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/psavelis/enterprise-blockchain-landing.git
cd enterprise-blockchain-landing

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## Deployment

### Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import the repository on Vercel
3. Deploy with zero configuration

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/psavelis/enterprise-blockchain-landing)

### Other Platforms

The project can be deployed to any platform supporting Next.js:

- **Netlify**: Use the Next.js adapter
- **AWS Amplify**: Automatic Next.js detection
- **Docker**: Build with `next build && next start`

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Design system & global styles
│   ├── layout.tsx       # Root layout with SEO metadata
│   └── page.tsx         # Landing page composition
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx   # Sticky navigation
│   │   └── Footer.tsx   # Site footer
│   ├── sections/
│   │   ├── HeroSection.tsx        # Hero with canvas viz
│   │   ├── TrustBar.tsx           # Credibility metrics
│   │   ├── CoreModules.tsx        # Package showcase
│   │   ├── EnterpriseGrade.tsx    # Feature grid
│   │   ├── LiveDemo.tsx           # Interactive demo
│   │   ├── UseCases.tsx           # Application cards
│   │   ├── TechnicalExcellence.tsx # Metrics & code
│   │   └── FinalCTA.tsx           # Closing CTA
│   └── ui/
│       └── button.tsx   # Button component variants
└── lib/
    └── utils.ts         # Utility functions (cn)
```

## Customization

### Colors

Edit the CSS variables in `src/app/globals.css`:

```css
:root {
  --background: #0a0a0a;
  --accent-primary: #00d4ff;
  --accent-secondary: #00b8cc;
  /* ... */
}
```

### Content

Update the content in each section component:

- `HeroSection.tsx` — Headline, subheadline, CTAs
- `CoreModules.tsx` — Package descriptions
- `UseCases.tsx` — Application cards
- `TrustBar.tsx` — Metrics and stats

### Assets

Add your own assets to `public/`:

- `favicon.ico` — Browser favicon
- `og-image.png` — Open Graph image (1200x630)
- `apple-touch-icon.png` — iOS home screen icon

## Performance

The landing page is optimized for Core Web Vitals:

- **LCP**: Optimized hero section loading
- **FID**: Minimal JavaScript blocking
- **CLS**: Stable layout with defined dimensions
- **INP**: Responsive interactions with Framer Motion

## SEO

Comprehensive SEO implementation:

- Meta tags for title, description, keywords
- Open Graph tags for social sharing
- Twitter Card markup
- JSON-LD structured data
- Canonical URLs
- Robots configuration

## Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

## License

This landing page is open source under the [Apache 2.0 License](LICENSE).

## Author

Created by [psavelis](https://github.com/psavelis)

---

Built with precision for [@psavelis/enterprise-blockchain](https://github.com/psavelis/enterprise-blockchain)
