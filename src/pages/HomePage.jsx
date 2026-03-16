import { useState, useMemo } from 'react'
import HeroBanner from '../components/home/HeroBanner'
import Sidebar from '../components/home/Sidebar'
import ProductGrid from '../components/home/ProductGrid'
import BlogSection from '../components/home/BlogSection'
import { useProducts } from '../hooks/useProducts'
import SummerCactusImg from '../assets/images/summer_cactus.png'
import StylingImg from '../assets/images/styling_much_more.png'
import SearchIcon from '../assets/icons/search.png'

export default function HomePage() {
  const [category, setCategory] = useState(null)
  const [priceRange, setPriceRange] = useState(null)
  const [size, setSize] = useState(null)
  const [mobileSearch, setMobileSearch] = useState('')

  const { products, count, loading } = useProducts()

  const filtered = useMemo(() => {
    let list = [...products]
    if (category) list = list.filter(p => p.category === category)
    if (priceRange) list = list.filter(p => p.price >= priceRange.min && p.price <= priceRange.max)
    if (size) list = list.filter(p => p.size?.toLowerCase() === size)
    if (mobileSearch.trim()) list = list.filter(p => p.name.toLowerCase().includes(mobileSearch.toLowerCase()))
    return list
  }, [products, category, priceRange, size, mobileSearch])

  return (
    <div>
      {}
      <div className="md:hidden px-4 pt-4 pb-2 bg-white">
        <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-full px-4 py-3">
          <img src={SearchIcon} alt="" width={16} height={16} style={{ opacity: 0.4 }} />
          <input
            value={mobileSearch}
            onChange={e => setMobileSearch(e.target.value)}
            placeholder="Find your plants"
            className="flex-1 outline-none text-sm text-gray-600 bg-transparent"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
        <div className="flex flex-col md:flex-row gap-8">

          {}
          <div className="hidden md:block w-56 shrink-0">
            <Sidebar
              activeCategory={category}
              onCategory={setCategory}
              onPrice={setPriceRange}
              onSize={setSize}
            />
          </div>

          {}
          <div className="flex-1 min-w-0">
            <HeroBanner />
            <ProductGrid products={filtered} loading={loading} count={count} />
          </div>
        </div>

        <div className="hidden md:grid grid-cols-2 gap-5 mt-10">
          <div className="rounded-2xl border border-gray-100 bg-white flex items-center overflow-hidden" style={{ minHeight: 220 }}>
            <img
              src={SummerCactusImg}
              alt="Summer Cactus"
              className="object-contain shrink-0"
              style={{ height: 200, width: 200 }}
            />
            <div className="flex-1 flex flex-col items-center text-center px-6 py-6">
              <h3 className="font-black text-xl text-gray-800 leading-tight mb-3">
                SUMMER CACTUS<br />&amp; SUCCULENTS
              </h3>
              <p className="text-sm text-gray-500 mb-5">
                We are an online plant shop offering a wide range of cheap and trendy plants
              </p>
              <button className="bg-primary text-white text-sm font-bold px-6 py-2.5 rounded-md hover:bg-primary-dark transition-colors">
                Find More →
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white flex items-center overflow-hidden" style={{ minHeight: 220 }}>
            <img
              src={StylingImg}
              alt="Styling Trend Much More"
              className="object-contain shrink-0"
              style={{ height: 200, width: 200 }}
            />
            <div className="flex-1 flex flex-col items-center text-center px-6 py-6">
              <h3 className="font-black text-xl text-gray-800 leading-tight mb-3">
                STYLING TRENDS<br />&amp; MUCH MORE
              </h3>
              <p className="text-sm text-gray-500 mb-5">
                We are an online plant shop offering a wide range of cheap and trendy plants
              </p>
              <button className="bg-primary text-white text-sm font-bold px-6 py-2.5 rounded-md hover:bg-primary-dark transition-colors">
                Find More →
              </button>
            </div>
          </div>
        </div>

        {}
        <div className="hidden md:block">
          <BlogSection />
        </div>

        {}
        <div className="hidden md:grid mt-16" style={{ gridTemplateColumns: '1fr 1fr 1fr 1.3fr', gap: 0, borderTop: '1px solid #f0f0f0', paddingTop: 40 }}>

          {}
          {[
            {
              title: 'Garden Care',
              text: 'We are an online plant shop offering a wide range of cheap and trendy plants.',
              icon: '/images/watering_garden.svg',
            },
            {
              title: 'Plant Renovation',
              text: 'We are an online plant shop offering a wide range of cheap and trendy plants.',
              icon: '/images/plant_renovation_icon.svg',
            },
            {
              title: 'Watering Graden',
              text: 'We are an online plant shop offering a wide range of cheap and trendy plants.',
              icon: '/images/watering_garden.svg',
            },
          ].map((item, idx) => (
            <div
              key={item.title}
              style={{
                paddingRight: 32,
                paddingLeft: idx === 0 ? 0 : 32,
                borderRight: '1px solid #f0f0f0',
              }}
            >
              <div style={{ marginBottom: 16 }}>
                <img src={item.icon} alt={item.title} style={{ width: 70, height: 72, objectFit: 'contain' }} />
              </div>
              <h4 style={{ fontWeight: 700, fontSize: 15, color: '#1a1a1a', marginBottom: 8 }}>{item.title}</h4>
              <p style={{ fontSize: 13, color: '#888', lineHeight: 1.65 }}>{item.text}</p>
            </div>
          ))}

          {}
          <div style={{ paddingLeft: 40 }}>
            <h4 style={{ fontWeight: 700, fontSize: 15, color: '#1a1a1a', marginBottom: 12 }}>
              Would you like to join newsletters?
            </h4>
            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <input
                type="email"
                placeholder="enter your email address..."
                style={{
                  flex: 1,
                  border: '1.5px solid #e0e0e0',
                  borderRadius: 6,
                  padding: '9px 14px',
                  fontSize: 13,
                  outline: 'none',
                  color: '#555',
                }}
                onFocus={e => e.target.style.borderColor = '#46A358'}
                onBlur={e => e.target.style.borderColor = '#e0e0e0'}
              />
              <button
                style={{
                  background: '#46A358',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 13,
                  padding: '9px 22px',
                  borderRadius: 6,
                  border: 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#3a9048'}
                onMouseLeave={e => e.currentTarget.style.background = '#46A358'}
              >
                Join
              </button>
            </div>
            <p style={{ fontSize: 12, color: '#999', lineHeight: 1.7 }}>
              We usually post offers and challenges in newsletter. We're your online houseplant destination. We offer a wide range of houseplants and accessories shipped directly from our (green)house to yours!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
