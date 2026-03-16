import { useState, useMemo } from 'react'
import HeroBanner from '../components/home/HeroBanner'
import Sidebar from '../components/home/Sidebar'
import ProductGrid from '../components/home/ProductGrid'
import BlogSection from '../components/home/BlogSection'
import { useProducts } from '../hooks/useProducts'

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
          <img src="/icons/search.png" alt="" width={16} height={16} style={{ opacity: 0.4 }} />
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

        {}
        <div className="hidden md:grid grid-cols-2 gap-5 mt-10">
          {}
          <div className="rounded-2xl overflow-hidden bg-[#eaf6ed] flex items-center justify-between px-8 py-6 gap-4">
            <div>
              <p className="text-xs font-bold text-gray-500 tracking-widest mb-1 uppercase">Summer Sale</p>
              <h3 className="font-black text-2xl text-gray-800 leading-tight mb-1">
                SUMMER <span className="text-primary">CACTUS</span><br />&amp; SUCCULENTS
              </h3>
              <p className="text-sm text-gray-500 mb-4 max-w-[180px]">
                We are an online plant shop offering a wide range of cheap and trendy plants.
              </p>
              <button className="bg-primary text-white text-xs font-bold px-5 py-2 rounded-full hover:bg-primary-dark transition-colors">
                Find Now →
              </button>
            </div>
            <img
              src="/images/summer_cactus.png"
              alt="Summer Cactus"
              className="object-contain shrink-0"
              style={{ height: 160, width: 160 }}
            />
          </div>

          {}
          <div className="rounded-2xl overflow-hidden bg-[#f0f9f2] flex items-center justify-between px-8 py-6 gap-4">
            <div>
              <p className="text-xs font-bold text-gray-500 tracking-widest mb-1 uppercase">Styling Trends</p>
              <h3 className="font-black text-2xl text-gray-800 leading-tight mb-1">
                STYLING TREND<br /><span className="text-primary">MUCH MORE</span>
              </h3>
              <p className="text-sm text-gray-500 mb-4 max-w-[180px]">
                We are an online plant shop offering a wide range of cheap and trendy plants.
              </p>
              <button className="bg-primary text-white text-xs font-bold px-5 py-2 rounded-full hover:bg-primary-dark transition-colors">
                Find Now →
              </button>
            </div>
            <img
              src="/images/styling_much_more.png"
              alt="Styling Trend Much More"
              className="object-contain shrink-0"
              style={{ height: 160, width: 160 }}
            />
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
