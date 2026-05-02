import ReviewsHero from '../components/ReviewsHero'
import FeaturedReviews from '../components/FeaturedReviews'
import InstagramReels from '../components/InstagramReels'
import ReviewGallery from '../components/ReviewGallery'
import AllReviewsList from '../components/AllReviewsList'
import ReviewForm from '../components/ReviewForm'
import ReviewsCta from '../components/ReviewsCta'

function ReviewsPage() {
  return (
    <div className="bg-white">
      <ReviewsHero />
      <FeaturedReviews />
      <InstagramReels />
      <ReviewGallery />
      <AllReviewsList />
      <ReviewForm />
      <ReviewsCta />
    </div>
  )
}

export default ReviewsPage
