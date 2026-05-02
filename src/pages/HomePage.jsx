import HeroSection from '../components/HeroSection'
import TrustStats from '../components/TrustStats'
import CollectionsGrid from '../components/CollectionsGrid'
import MidCta from '../components/MidCta'
import TrendingShowcase from '../components/TrendingShowcase'
import WhyUsPreview from '../components/WhyUsPreview'
import ReviewsCarousel from '../components/ReviewsCarousel'
import RealExperience from '../components/RealExperience'
import FinalCta from '../components/FinalCta'
import ContactPreview from '../components/ContactPreview'

function HomePage() {
  return (
    <>
      {/* Scene 1: First Impression — Hero */}
      <HeroSection />

      {/* Scene 2: Trust Building — Stats */}
      <TrustStats />

      {/* Scene 3: What You Sell — Categories */}
      <CollectionsGrid />

      {/* CTA #2 — Mid-page conversion point */}
      <MidCta />

      {/* Scene 4: Visual Attraction — Trending horizontal scroll */}
      <TrendingShowcase />

      {/* Scene 5: Why You — Decision moment */}
      <WhyUsPreview />

      {/* Scene 6: Social Proof — Reviews carousel */}
      <ReviewsCarousel />

      {/* Scene 7: Real Experience — Instagram grid */}
      <RealExperience />

      {/* Scene 8: Final Push — Big CTA */}
      <FinalCta />

      {/* Scene 9: Contact — Map + details */}
      <ContactPreview />

      {/* Scene 10: Footer — handled globally in App.jsx */}
    </>
  )
}

export default HomePage
