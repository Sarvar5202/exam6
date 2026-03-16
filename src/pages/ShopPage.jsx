import { useState, useMemo } from 'react'
import Sidebar from '../components/home/Sidebar'
import ProductGrid from '../components/home/ProductGrid'
import { useProducts } from '../hooks/useProducts'

export default function ShopPage() {
  const [category, setCategory] = useState(null)
  const [priceRange, setPriceRange] = useState(null)
  const [size, setSize] = useState(null)

  const { products, count, loading } = useProducts()

  const filtered = useMemo(() => {
    let list = [...products]
    if (category) list = list.filter(p => p.category === category)
    if (priceRange) list = list.filter(p => p.price >= priceRange.min && p.price <= priceRange.max)
    if (size) list = list.filter(p => p.size?.toLowerCase() === size)
    return list
  }, [products, category, priceRange, size])

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-black text-gray-800 mb-6">Shop</h1>
      <div className="flex gap-8">
        <div className="hidden md:block w-56 shrink-0">
          <Sidebar
            activeCategory={category}
            onCategory={setCategory}
            onPrice={setPriceRange}
            onSize={setSize}
          />
        </div>
        <div className="flex-1 min-w-0">
          <ProductGrid products={filtered} loading={loading} count={count} />
        </div>
      </div>
    </div>
  )
}
