import WhyChooseSection from '../components/WhyChooseSection'
import VisualTrustSection from '../components/VisualTrustSection'
import CorePillars from '../components/CorePillars'
import CraftsmanshipHighlight from '../components/CraftsmanshipHighlight'
import SocialProofSection from '../components/SocialProofSection'
import CtaSection from '../components/CtaSection'

function WhyUsPage() {
  return (
    <div className="bg-white">
      <WhyChooseSection />
      <VisualTrustSection />
      <CorePillars />
      <CraftsmanshipHighlight />
      <SocialProofSection />
      <CtaSection />
    </div>
  )
}

export default WhyUsPage
