import ContactHero from '../components/ContactHero'
import QuickActions from '../components/QuickActions'
import StoreDetailsMap from '../components/StoreDetailsMap'
import StoreExperience from '../components/StoreExperience'
import ContactForm from '../components/ContactForm'
import ContactCta from '../components/ContactCta'

function ContactPage() {
  return (
    <div className="bg-white">
      <ContactHero />
      <QuickActions />
      <StoreDetailsMap />
      <StoreExperience />
      <ContactForm />
      <ContactCta />
    </div>
  )
}

export default ContactPage
