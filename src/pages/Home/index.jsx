import { Helmet } from 'react-helmet-async'
import { useApp } from '../../context/AppContext'
import { Marquee } from '../../components/Marquee'
import { Hero } from './Hero'
import { CaseGrid } from './CaseGrid'
import { ServicesPreview } from './ServicesPreview'
import { Pricing } from './Pricing'
import { Testimonial } from './Testimonial'
import { HomeFAQ } from './HomeFAQ'
import { FinalCTA } from './FinalCTA'

export default function HomePage() {
  const { tweaks } = useApp()

  return (
    <>
      <Helmet>
        <title>Fire Dolphin — websites that burn slow. Independent web design studio.</title>
        <meta name="description" content="Fire Dolphin is a two-person web design & hosting studio. Bespoke marketing sites from $12k, 4–8 weeks. Managed hosting from $49/mo. Booking Q3 2026." />
        <link rel="canonical" href="https://firedolph.in/" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What does a Fire Dolphin website cost?", "acceptedAnswer": { "@type": "Answer", "text": "Landing pages start at $12,000 (3 weeks). Full marketing sites start at $28,000 (6 weeks). Hosting is $49/month." } },
            { "@type": "Question", "name": "How long does a project take?", "acceptedAnswer": { "@type": "Answer", "text": "A landing page is 3 weeks end-to-end. A full site is 6 weeks. We only run one project at a time." } },
            { "@type": "Question", "name": "Do you use templates or AI-generated design?", "acceptedAnswer": { "@type": "Answer", "text": "No. Every site is designed and built from a blank canvas. We use AI as a drafting tool for copy and code, never for final design." } },
          ],
        })}</script>
      </Helmet>

      {/* Each section below is independently removable */}
      <Hero tweaks={tweaks} />
      <Marquee />
      <CaseGrid />
      <ServicesPreview />
      <Pricing />
      <Testimonial />
      <HomeFAQ />
      <FinalCTA />
    </>
  )
}
