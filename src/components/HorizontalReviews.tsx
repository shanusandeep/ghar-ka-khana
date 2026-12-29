import { useState, useEffect, useRef } from 'react'
import { Star } from 'lucide-react'
import { reviewsApi, Review } from '@/services/api'
import { format } from 'date-fns'
import { useNavigate } from 'react-router-dom'
import ImageModal from '@/components/ImageModal'
import ReviewPopup from '@/components/ReviewPopup'

const HorizontalReviews = () => {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isScrolling, setIsScrolling] = useState(false)
  const [modalImage, setModalImage] = useState<{ url: string; name: string; ingredients?: string[]; price?: string; note?: string } | null>(null)
  const [reviewPopup, setReviewPopup] = useState<Review | null>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    loadReviews()
  }, [])

  useEffect(() => {
    if (reviews.length > 0) {
      return startAutoScroll()
    }
  }, [reviews])

  const startAutoScroll = () => {
    const container = scrollContainerRef.current
    if (!container) return

    // Detect if device is mobile/touch
    const isMobile = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    
    // Don't start auto-scroll on mobile devices
    if (isMobile) {
      return () => {
        // Cleanup function for mobile (no-op)
      }
    }

    let scrollAmount = 0
    const scrollSpeed = 1 // pixels per frame
    const scrollInterval = 30 // milliseconds

    const scroll = () => {
      if (container && !isScrolling) {
        scrollAmount += scrollSpeed
        container.scrollLeft = scrollAmount

        // Reset scroll when reaching the end
        if (scrollAmount >= container.scrollWidth - container.clientWidth) {
          scrollAmount = 0
        }
      }
    }

    const intervalId = setInterval(scroll, scrollInterval)

    // Pause scrolling on hover (desktop)
    const handleMouseEnter = () => setIsScrolling(true)
    const handleMouseLeave = () => setIsScrolling(false)

    container.addEventListener('mouseenter', handleMouseEnter)
    container.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      clearInterval(intervalId)
      container.removeEventListener('mouseenter', handleMouseEnter)
      container.removeEventListener('mouseleave', handleMouseLeave)
    }
  }

  const loadReviews = async () => {
    try {
      setLoading(true)
      const data = await reviewsApi.getApproved()
      setReviews(data.slice(0, 10)) // Show only first 10 reviews
    } catch (err) {
      console.error('Error loading reviews:', err)
      setError('Failed to load reviews')
    } finally {
      setLoading(false)
    }
  }

  const renderStars = (rating?: number) => {
    if (!rating) return null
    
    return (
      <div className="flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-5 h-5 ${
              star <= rating
                ? 'text-haldi fill-current'
                : 'text-white/30'
            }`}
          />
        ))}
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM dd')
    } catch {
      return dateString
    }
  }

  const getItemImage = (item: any) => {
    if (item?.image_url) return item.image_url
    
    // Fallback to category-based image mapping
    const categoryName = item?.menu_categories?.name?.toLowerCase() || ''
    const itemName = item?.name?.toLowerCase().replace(/[^a-z0-9]+/g, "").trim() || ''
    
    const itemImageMap: { [key: string]: { [key: string]: string } } = {
      "main course": {
        "dalfry": "/food_pics/main_course/dal-fry.png",
        "dalmakhni": "/food_pics/main_course/dal-makhni.png",
        "matarpaneer": "/food_pics/main_course/matar-paneer.png",
        "paneerbhurji": "/food_pics/main_course/paneer-bhurji.png",
        "malaikofta": "/food_pics/main_course/malai-kofta.png",
        "mixveg": "/food_pics/main_course/mix-veg.png",
        "baiganbharta": "/food_pics/main_course/baigan-bharta.png",
        "eggbhurji": "/food_pics/main_course/egg-bhurji.png",
        "eggcurry": "/food_pics/main_course/egg-curry.png",
        "kadhi": "/food_pics/main_course/kadhi.png",
        "kaalachana": "/food_pics/main_course/kaala-chana.png",
        "aloomatar": "/food_pics/main_course/aloo-matar.png",
        "palakpaneer": "/food_pics/main_course/palak-paneer.png",
        "paneerbuttermasala": "/food_pics/main_course/paneer-butter-masala.png",
        "rajma": "/food_pics/main_course/Rajma.png",
        "bhindifry": "/food_pics/main_course/bhindi-fry.png",
        "kadhaichicken": "/food_pics/main_course/kadhai-chicken.png",
        "acharichicken": "/food_pics/main_course/achari-chicken.png",
        "aloogobhimasala": "/food_pics/main_course/aloo-gobhi-masala.png",
        "bharvakarela": "/food_pics/main_course/bharva-karela.png",
        "baigankalonji": "/food_pics/main_course/baigan-kalonji.png",
        "chickenchilli": "/food_pics/main_course/chicken-chilli.png",
        "vegnoodles": "/food_pics/main_course/veg-noodles.png",
        "littichokha": "/food_pics/main_course/Litti Chokha.png",
        "navratankorma": "/food_pics/main_course/Navratan Korma.png"
      },
      "starter items": {
        "chholebhature": "/food_pics/starter/chhole-bhature.png",
        "gobimanchurian": "/food_pics/starter/gobi-manchurian.png",
        "vegnoodles": "/food_pics/starter/veg-noodles.png",
        "vegkaatiroll": "/food_pics/starter/veg-kaati-roll.png",
        "eggkaatiroll": "/food_pics/starter/egg-kaati-roll.png",
        "chickenkaatiroll": "/food_pics/starter/chicken-kaati-roll.png",
        "moongdalpakoda": "/food_pics/starter/moong-dal-pakoda.png",
        "moongdalkachori": "/food_pics/starter/moong-dal-kachori.png",
        "dahivada": "/food_pics/starter/dahi-vada.png",
        "cajunpotatoes": "/food_pics/starter/cajun-potatoes.png",
        "malaisoyachaap": "/food_pics/starter/malai-soya-chaap.png",
        "palakonionpakoda": "/food_pics/starter/palak-onion-pakoda.png",
        "pinwheelrolls": "/food_pics/starter/pinwheel-rolls.png",
        "vegcutlet": "/food_pics/starter/veg-cutlet.png",
        "vegpuff": "/food_pics/starter/veg-puff.png",
        "vegsliders": "/food_pics/starter/veg-sliders.png",
        "vadapav": "/food_pics/starter/vada-pav.png",
        "babycornchilli": "/food_pics/starter/babycorn-chilli.png",
        "sevkhamni": "/food_pics/starter/Sev Khamni.png"
      },
      "breads": {
        "roti": "/food_pics/breads/roti.png",
        "naan": "/food_pics/breads/naan.png",
        "alooparatha": "/food_pics/breads/aloo-paratha.png",
        "paneerparatha": "/food_pics/breads/paneer-paratha.png",
        "gobhiparatha": "/food_pics/breads/gobhi-paratha.png",
        "onionparatha": "/food_pics/breads/onion-paratha.png",
        "sattuparatha": "/food_pics/breads/sattu-paratha.png",
        "thepla": "/food_pics/breads/thepla.png",
        "poori": "/food_pics/breads/poori.png",
        "bhatura": "/food_pics/breads/bhatura.png",
        "baati": "/food_pics/breads/Baati.png",
        "litti": "/food_pics/breads/Litti.png"
      },
      "rice": {
        "chickenbiryani": "/food_pics/rice/chicken-biryani.png",
        "vegbiryani": "/food_pics/rice/veg-biryani.png",
        "kathalbiryani": "/food_pics/rice/kathal-biryani.png",
        "chickenfriedrice": "/food_pics/rice/chicken-fried-rice.png",
        "eggfriedrice": "/food_pics/rice/egg-fried-rice.png",
        "vegfriedrice": "/food_pics/rice/veg-fried-rice.png",
        "navratanpulav": "/food_pics/rice/navratan-pulav.png",
        "tavapulav": "/food_pics/rice/tava-pulav.png"
      },
      "dessert": {
        "rasmalai": "/food_pics/desert/rasmalai.png",
        "gajarkahalwa": "/food_pics/desert/gajar-ka-halwa.png",
        "kalakand": "/food_pics/desert/kalakand.png",
        "gulabjamun": "/food_pics/desert/gulab-jamun.png",
        "gulabjamunshots": "/food_pics/desert/gulab-jamun-shots.png",
        "moongdalhalwa": "/food_pics/desert/moong-dal-halwa.png",
        "fruitcustard": "/food_pics/desert/fruit-custard.png",
        "baklava": "/food_pics/desert/baklava.png",
        "paan": "/food_pics/desert/paan.png"
      }
    }
    
    return itemImageMap[categoryName]?.[itemName] || "/images/image-coming-soon.png"
  }

  const handleItemClick = (item: any) => {
    const imageUrl = getItemImage(item)
    const ingredients = item.ingredients ? item.ingredients.split(',').map((i: string) => i.trim()) : []
    
    // Format price information
    let price = ''
    if (item.price_per_piece && item.pieces_per_plate) {
      price = `$${item.price_per_piece} per piece`
      if (item.price_per_plate) {
        price += ` / $${item.price_per_plate} per plate`
      }
    } else {
      const prices: string[] = []
      if (item.price_per_plate) prices.push(`$${item.price_per_plate}`)
      if (item.price_half_tray) prices.push(`$${item.price_half_tray}`)
      if (item.price_full_tray) prices.push(`$${item.price_full_tray}`)
      if (prices.length > 0) {
        price = prices.join(' / ')
      }
    }

    setModalImage({
      url: imageUrl,
      name: item.name,
      ingredients: ingredients.length > 0 ? ingredients : undefined,
      price: price || undefined,
      note: item.note || undefined
    })
  }

  const closeModal = () => {
    setModalImage(null)
  }

  const openReviewPopup = (review: Review) => {
    setReviewPopup(review)
  }

  const closeReviewPopup = () => {
    setReviewPopup(null)
  }

  if (loading) {
    return (
      <section className="bg-ink py-16 md:py-24" aria-hidden="true">
        <div className="container h-72">
          <div className="h-16 w-2/3 animate-pulse rounded-lg bg-white/10" />
        </div>
      </section>
    )
  }

  if (error || reviews.length === 0) {
    return null // Don't show anything if no reviews
  }

  return (
    <section className="bg-ink py-16 text-white md:py-24" aria-labelledby="reviews-heading">
      <div className="container flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h2 id="reviews-heading" className="poster text-6xl md:text-8xl">
          What our customers say
        </h2>
        <button onClick={() => navigate("/reviews")} className="text-link focus-ring py-2 text-xl">
          View all reviews
        </button>
      </div>

      <div
        ref={scrollContainerRef}
        className="scrollbar-hide mt-10 flex gap-10 overflow-x-auto px-5 pb-2 md:gap-14 md:px-10"
      >
        {reviews.map((review) => (
          <article key={review.id} className="flex w-[80vw] max-w-[25rem] flex-shrink-0 flex-col">
            {renderStars(review.rating)}
            <button
              onClick={() => openReviewPopup(review)}
              className="focus-ring mt-4 text-left text-2xl font-medium leading-snug hover:underline decoration-1 underline-offset-4"
            >
              {review.review_text.length > 120
                ? `${review.review_text.substring(0, 120)}...`
                : review.review_text}
            </button>
            <p className="mt-5 text-lg">
              <span className="font-bold">{review.full_name}</span>
              <span className="ml-3 text-white/70">{formatDate(review.created_at)}</span>
            </p>
            {review.review_menu_items && review.review_menu_items.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                {review.review_menu_items.slice(0, 2).map((reviewMenuItem) => {
                  const item = reviewMenuItem.menu_items
                  return (
                    <button
                      key={reviewMenuItem.id}
                      onClick={() => handleItemClick(item)}
                      className="focus-ring flex items-center gap-2 text-base hover:underline underline-offset-4"
                    >
                      <img
                        src={getItemImage(item)}
                        alt=""
                        className="h-9 w-9 rounded-md object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/images/image-coming-soon.png"
                        }}
                      />
                      {item.name}
                    </button>
                  )
                })}
                {review.review_menu_items.length > 2 && (
                  <span className="text-base text-white/70">+{review.review_menu_items.length - 2} more</span>
                )}
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Image Modal */}
      {modalImage && (
        <ImageModal
          isOpen={!!modalImage}
          imageUrl={modalImage.url}
          imageName={modalImage.name}
          ingredients={modalImage.ingredients}
          price={modalImage.price}
          note={modalImage.note}
          onClose={closeModal}
        />
      )}

      {/* Review Popup */}
      <ReviewPopup
        isOpen={!!reviewPopup}
        review={reviewPopup}
        onClose={closeReviewPopup}
      />
    </section>
  )
}

export default HorizontalReviews
