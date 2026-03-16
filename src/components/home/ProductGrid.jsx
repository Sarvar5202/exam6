import { useState, useMemo } from 'react'
import ProductCard from '../product/ProductCard'
import Pagination from '../shared/Pagination'
import { CardSkeleton } from '../shared/Skeleton'

const TABS = ['All Plants', 'New Arrivals', 'Sale']
const PER_PAGE = 9

export default function ProductGrid({ products, loading, count }) {
  const [tab, setTab] = useState('All Plants')
  const [page, setPage] = useState(1)
  const [sort, setSort] = useState('default')

  const filtered = useMemo(() => {
    let list = [...products]
    if (tab === 'New Arrivals') list = list.slice(0, Math.ceil(list.length / 2))
    if (tab === 'Sale') list = list.filter(p => p.discount > 0)
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'rank') list.sort((a, b) => (b.rank || 0) - (a.rank || 0))
    return list
  }, [products, tab, sort])

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const handleTab = (t) => { setTab(t); setPage(1) }
  const handlePage = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-4 md:mb-6">
        <div className="flex gap-0">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => handleTab(t)}
              className={`pb-2 px-2 md:px-3 text-xs md:text-sm font-semibold border-b-2 transition-colors ${
                tab === t ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-primary'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2 text-sm text-gray-500">
          <span className="text-xs">Sort by:</span>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="border border-gray-200 rounded px-2 py-1 text-xs outline-none focus:border-primary bg-white"
          >
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name A–Z</option>
            <option value="rank">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {loading
          ? Array(PER_PAGE).fill(0).map((_, i) => <CardSkeleton key={i} />)
          : paginated.length > 0
            ? paginated.map(p => <ProductCard key={p._id} product={p} />)
            : (
              <div className="col-span-2 md:col-span-3 py-16 text-center text-gray-400">
                <p className="text-sm">No products found</p>
              </div>
            )
        }
      </div>

      {!loading && (
        <Pagination
          page={page}
          total={filtered.length}
          perPage={PER_PAGE}
          onChange={handlePage}
        />
      )}
    </div>
  )
}
