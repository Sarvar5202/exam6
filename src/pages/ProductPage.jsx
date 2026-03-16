import { useState, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useProduct, useProducts, useReviews } from '../hooks/useProducts'
import { DetailSkeleton } from '../components/shared/Skeleton'
import Stars from '../components/shared/Stars'
import ProductCard from '../components/product/ProductCard'
import Pagination from '../components/shared/Pagination'
import FacebookIcon from '../assets/icons/facebook.svg'
import TwitterIcon from '../assets/icons/twitter.svg'
import LinkedinIcon from '../assets/icons/linkedin.svg'
import MailIcon from '../assets/icons/mail.svg'
import ArrowLeftIcon from '../assets/icons/arrow-left.svg'
import HeartIcon from '../assets/icons/heart.svg'
import StarIcon from '../assets/icons/star.svg'
import CartIcon from '../assets/icons/cart.svg'

const SIZES = ['S', 'M', 'L', 'XL']
const REVIEWS_PER_PAGE = 3

function MobileImageSwiper({ images, imgIndex, setImgIndex, wished, setWished, navigate }) {
  const touchStartX = useRef(null)
  const touchEndX = useRef(null)
  const MIN_SWIPE = 50

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].clientX
  }

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].clientX
    const diff = touchStartX.current - touchEndX.current
    if (Math.abs(diff) > MIN_SWIPE) {
      if (diff > 0) {
        setImgIndex(i => (i + 1) % images.length)
      } else {
        setImgIndex(i => (i - 1 + images.length) % images.length)
      }
    }
  }

  return (
    <div className="relative bg-[#F5F5F5]">
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 z-10 w-9 h-9 bg-white rounded-full shadow flex items-center justify-center"
      >
        <img src={ArrowLeftIcon} alt="back" width={16} height={16} />
      </button>
      <button
        onClick={() => setWished(w => !w)}
        className="absolute top-4 right-4 z-10 w-9 h-9 bg-white rounded-full shadow flex items-center justify-center"
      >
        <img
          src={HeartIcon}
          alt="wishlist"
          width={16}
          height={16}
          style={{ filter: wished ? 'none' : 'grayscale(1) opacity(0.35)' }}
        />
      </button>

      <div
        className="w-full overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-300"
          style={{ transform: `translateX(-${imgIndex * 100}%)` }}
        >
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              className="w-full h-72 object-contain px-8 py-6 shrink-0"
              style={{ minWidth: '100%' }}
            />
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-2 pb-4">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setImgIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === imgIndex ? 'w-5 bg-primary' : 'w-1.5 bg-gray-300'}`}
          />
        ))}
      </div>
    </div>
  )
}

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { product, loading, error } = useProduct(id)
  const { products } = useProducts()
  const { reviews } = useReviews(id)

  const [qty, setQty] = useState(1)
  const [size, setSize] = useState('S')
  const [tab, setTab] = useState('description')
  const [wished, setWished] = useState(false)
  const [imgIndex, setImgIndex] = useState(0)
  const [reviewPage, setReviewPage] = useState(1)
  const [added, setAdded] = useState(false)

  if (loading) return <DetailSkeleton />
  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-gray-400">
        <p className="text-lg font-semibold mb-4">Product not found</p>
        <Link to="/" className="text-primary hover:underline text-sm">← Back to Home</Link>
      </div>
    )
  }

  const pics = product.pictures || []
  const images = pics.length >= 4 ? pics : [...pics, ...Array(4 - pics.length).fill(pics[0] || '')]

  const discountedPrice = product.discount
    ? (product.price * (1 - product.discount / 100)).toFixed(2)
    : null

  const related = products.filter(p => p._id !== id && p.category === product.category).slice(0, 5)
  const pagedReviews = reviews.slice((reviewPage - 1) * REVIEWS_PER_PAGE, reviewPage * REVIEWS_PER_PAGE)

  const handleAddCart = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <>
      <div className="hidden md:block max-w-7xl mx-auto px-4 py-8">
        <nav className="text-xs text-gray-400 mb-7 flex items-center gap-1.5">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-gray-700 font-medium">{product.name}</span>
        </nav>

        <div className="flex gap-10">
          <div className="w-5/12 flex gap-4">
            <div className="flex flex-col gap-5">
              {images.slice(0, 4).map((img, i) => (
                <button
                  key={i}
                  onClick={() => setImgIndex(i)}
                  className={`w-[90px] h-[90px] rounded-xl overflow-hidden border-2 bg-[#F5F5F5] shrink-0 transition-all duration-200 hover:border-primary ${i === imgIndex ? 'border-primary' : 'border-gray-200'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-contain p-1" />
                </button>
              ))}
            </div>

            <div className="flex-1 bg-[#F5F5F5] rounded-2xl overflow-hidden flex items-end justify-center relative" style={{ minHeight: 420 }}>
              <img
                key={imgIndex}
                src={images[imgIndex]}
                alt={product.name}
                className="w-full h-full object-contain px-6 pt-6 pb-0 opacity-0 transition-opacity duration-300"
                onLoad={e => e.currentTarget.classList.remove('opacity-0')}
              />
            </div>
          </div>

          <div className="flex-1">
            <h1 className="text-2xl font-black text-gray-900 mb-2 leading-tight">{product.name}</h1>

            <div className="flex items-center gap-3 mb-1">
              {discountedPrice ? (
                <>
                  <span className="text-2xl font-black text-primary">${discountedPrice}</span>
                  <span className="text-base text-gray-400 line-through">${product.price.toFixed(2)}</span>
                  <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">{product.discount}% OFF</span>
                </>
              ) : (
                <span className="text-2xl font-black text-primary">${product.price.toFixed(2)}</span>
              )}
            </div>

            <div className="flex items-center gap-3 mb-3">
              <Stars rating={product.rank || 4} />
              <span className="text-sm text-gray-400">{reviews.length} Customer Reviews</span>
            </div>

            <p className="text-sm font-semibold text-gray-700 mb-1">Short Description:</p>
            <p className="text-sm text-gray-500 leading-relaxed mb-5 line-clamp-3">{product.description}</p>

            <div className="mb-5">
              <p className="text-sm font-bold text-gray-700 mb-2">Size:</p>
              <div className="flex gap-2">
                {SIZES.map(s => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`w-9 h-9 rounded-full text-sm font-bold border-2 transition-all duration-200 ${size === s ? 'bg-primary text-white border-primary' : 'border-gray-200 text-gray-600 hover:border-primary'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center hover:bg-primary-dark transition-colors"
                >
                  −
                </button>
                <span className="w-6 text-center font-bold text-sm">{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="w-9 h-9 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center hover:bg-primary-dark transition-colors"
                >
                  +
                </button>
              </div>

              <button className="bg-primary text-white font-bold py-2.5 px-8 rounded-full hover:bg-primary-dark transition-all duration-200 hover:shadow-md text-sm">
                BUY NOW
              </button>

              <button
                onClick={handleAddCart}
                className={`border-2 font-bold py-2.5 px-5 rounded-full transition-all duration-200 text-sm ${added ? 'border-primary bg-primary text-white' : 'border-gray-200 text-gray-600 hover:border-primary hover:text-primary'}`}
              >
                {added ? '✓ Added' : 'ADD TO CART'}
              </button>

              <button
                onClick={() => setWished(w => !w)}
                className={`w-10 h-10 flex items-center justify-center border-2 rounded-full transition-colors ${wished ? 'border-primary' : 'border-gray-200 hover:border-primary'}`}
              >
                <img
                  src={HeartIcon}
                  alt=""
                  width={17}
                  height={17}
                  style={{ filter: wished ? 'none' : 'grayscale(1) opacity(0.35)' }}
                />
              </button>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-1.5 text-sm">
              <p className="text-gray-500"><span className="font-semibold text-gray-700 mr-1">SKU:</span>{product._id?.slice(-12).toUpperCase()}</p>
              <p className="text-gray-500"><span className="font-semibold text-gray-700 mr-1">Categories:</span>{product.category}</p>
              <p className="text-gray-500"><span className="font-semibold text-gray-700 mr-1">Tags:</span>Home, Garden, Plants</p>
              <div className="flex items-center gap-3 pt-1">
                <span className="font-semibold text-gray-700">Share this products:</span>
                {[
                  { src: FacebookIcon, alt: 'facebook' },
                  { src: TwitterIcon, alt: 'twitter' },
                  { src: LinkedinIcon, alt: 'linkedin' },
                  { src: MailIcon, alt: 'mail' },
                ].map(icon => (
                  <img
                    key={icon.alt}
                    src={icon.src}
                    alt={icon.alt}
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                    style={{ width: 20, height: 20, minWidth: 20, objectFit: 'contain', display: 'block' }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <div className="flex gap-6 border-b border-gray-100 mb-7">
            {[
              { key: 'description', label: 'Product Description' },
              { key: 'reviews', label: `Reviews (${reviews.length})` },
            ].map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`pb-3 text-sm font-bold border-b-2 transition-colors ${tab === t.key ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-primary'}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === 'description' ? (
            <div className="max-w-3xl text-sm text-gray-500 leading-relaxed space-y-4">
              <p>{product.description}</p>
              <p>The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground. The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground.</p>
              <h4 className="font-bold text-gray-700 text-base">Blooming</h4>
              <p>The benefits of having plants are endless. In addition to providing air filtering ability, they help improve your mood, reduce stress and provide better sleep.</p>
              <h4 className="font-bold text-gray-700 text-base">Living Room</h4>
              <p>The benefits of houseplants are endless. In addition to cleaning this air of harmful toxins, they can help to improve your mood, reduce stress and provide you with better sleep.</p>
              <h4 className="font-bold text-gray-700 text-base">Office</h4>
              <p>The ceramic cylinder comes with a wooden stand to help elevate your plants off the ground. The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground, combining adorning adj planting.</p>
            </div>
          ) : (
            <div className="max-w-2xl">
              {reviews.length === 0 ? (
                <p className="text-sm text-gray-400 py-8">No reviews yet.</p>
              ) : (
                pagedReviews.map(r => (
                  <div key={r._id || r.id} className="flex gap-4 py-5 border-b border-gray-50">
                    <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-primary font-extrabold shrink-0 text-sm">
                      {(r.name || r.user || 'U')[0]}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-bold text-sm text-gray-800">{r.name || r.user || 'User'}</p>
                        <p className="text-xs text-gray-400">{r.date || r.createdAt?.slice(0, 10) || ''}</p>
                      </div>
                      <Stars rating={r.rating || r.stars || 5} size={13} />
                      <p className="text-sm text-gray-500 mt-2 leading-relaxed">{r.text || r.comment || r.body || ''}</p>
                    </div>
                  </div>
                ))
              )}
              {reviews.length > REVIEWS_PER_PAGE && (
                <Pagination page={reviewPage} total={reviews.length} perPage={REVIEWS_PER_PAGE} onChange={setReviewPage} />
              )}
            </div>
          )}
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-black text-gray-800 mb-6">Related Products</h2>
            <div className="grid grid-cols-5 gap-4">
              {related.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          </div>
        )}
      </div>

      <div className="md:hidden min-h-screen bg-white">
        <MobileImageSwiper
          images={images}
          imgIndex={imgIndex}
          setImgIndex={setImgIndex}
          wished={wished}
          setWished={setWished}
          navigate={navigate}
        />

        <div className="px-4 pt-5 pb-32">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h1 className="text-xl font-black text-gray-900 flex-1 leading-tight">{product.name}</h1>
            <div className="flex items-center gap-1 bg-[#FFFBF0] border border-[#FBAD19] rounded-full px-2.5 py-1 shrink-0">
              <img src={StarIcon} alt="" width={12} height={12} />
              <span className="text-xs font-bold text-gray-700">{(product.rank || 4.8).toFixed(1)}</span>
              <span className="text-xs text-gray-400">({reviews.length})</span>
            </div>
          </div>

          <p className="text-sm text-gray-500 leading-relaxed mb-5">{product.description}</p>

          <div className="mb-5">
            <p className="text-sm font-bold text-gray-700 mb-2">Size:</p>
            <div className="flex gap-2">
              {SIZES.map(s => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`w-9 h-9 rounded-full text-sm font-bold border-2 transition-all ${size === s ? 'bg-primary text-white border-primary' : 'border-gray-200 text-gray-600 hover:border-primary'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 text-sm border-t border-gray-100 pt-4">
            <p className="text-gray-500"><span className="font-semibold text-gray-700 mr-1">SKU:</span>{product._id?.slice(-12).toUpperCase()}</p>
            <p className="text-gray-500"><span className="font-semibold text-gray-700 mr-1">Categories:</span>{product.category}</p>
            <p className="text-gray-500"><span className="font-semibold text-gray-700 mr-1">Tags:</span>Home, Garden, Plants</p>
          </div>
        </div>

        <div className="fixed bottom-14 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3 z-40 flex items-center gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setQty(q => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-full bg-primary text-white font-bold flex items-center justify-center hover:bg-primary-dark transition-colors"
            >
              −
            </button>
            <span className="w-4 text-center text-sm font-bold">{qty}</span>
            <button
              onClick={() => setQty(q => q + 1)}
              className="w-8 h-8 rounded-full bg-primary text-white font-bold flex items-center justify-center hover:bg-primary-dark transition-colors"
            >
              +
            </button>
          </div>

          <button className="flex-1 bg-primary text-white font-bold py-3 rounded-full hover:bg-primary-dark transition-all text-sm">
            Buy Now
          </button>

          <button
            onClick={handleAddCart}
            className={`w-12 h-12 flex items-center justify-center rounded-full border-2 transition-all ${added ? 'border-primary bg-primary' : 'border-gray-200 hover:border-primary'}`}
          >
            <img
              src={CartIcon}
              alt="cart"
              width={18}
              height={18}
              style={{ filter: added ? 'brightness(0) invert(1)' : 'none' }}
            />
          </button>

          <div className="shrink-0 text-right">
            {discountedPrice ? (
              <div>
                <p className="text-primary font-black text-base">${discountedPrice}</p>
                <p className="text-gray-400 text-xs line-through">${product.price.toFixed(2)}</p>
              </div>
            ) : (
              <p className="text-primary font-black text-lg">${product.price.toFixed(2)}</p>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
