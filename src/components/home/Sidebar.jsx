import { useState } from 'react'

const CATEGORIES = [
  { name: 'House Plants', count: 33 },
  { name: 'Potter Plants', count: 12 },
  { name: 'Seeds', count: 65 },
  { name: 'Small Plants', count: 39 },
  { name: 'Big Plants', count: 23 },
  { name: 'Succulents', count: 17 },
  { name: 'Terrariums', count: 19 },
  { name: 'Gardening', count: 13 },
  { name: 'Accessories', count: 18 },
]

const SIZES = [
  { label: 'Small', count: 119 },
  { label: 'Medium', count: 86 },
  { label: 'Large', count: 78 },
]

const MIN_PRICE = 0
const MAX_PRICE = 2000

export default function Sidebar({ activeCategory, onCategory, onPrice, onSize }) {
  const [minVal, setMinVal] = useState(39)
  const [maxVal, setMaxVal] = useState(1230)
  const [activeSize, setActiveSize] = useState(null)

  const minPercent = ((minVal - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100
  const maxPercent = ((maxVal - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100

  const handleMin = (e) => {
    const val = Math.min(+e.target.value, maxVal - 1)
    setMinVal(val)
  }

  const handleMax = (e) => {
    const val = Math.max(+e.target.value, minVal + 1)
    setMaxVal(val)
  }

  const handleFilter = () => onPrice && onPrice({ min: minVal, max: maxVal })

  const handleSize = (s) => {
    const next = activeSize === s ? null : s
    setActiveSize(next)
    onSize && onSize(next)
  }

  return (
    <aside className="w-full">

      {}
      <div className="mb-8">
        <h3 className="text-[15px] font-extrabold text-gray-900 mb-3">Categories</h3>
        <ul className="space-y-0">
          {CATEGORIES.map(cat => {
            const isActive = activeCategory === cat.name
            return (
              <li key={cat.name}>
                <button
                  onClick={() => onCategory && onCategory(isActive ? null : cat.name)}
                  className={`w-full flex items-center justify-between py-[7px] text-sm transition-colors group ${
                    isActive ? 'text-primary font-semibold' : 'text-gray-500 hover:text-primary'
                  }`}
                >
                  <span className={`transition-colors ${isActive ? 'text-primary' : 'text-gray-600 group-hover:text-primary'}`}>
                    {cat.name}
                  </span>
                  <span className={`text-xs tabular-nums ${isActive ? 'text-primary' : 'text-gray-400'}`}>
                    ({cat.count})
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {}
      <div className="mb-8">
        <h3 className="text-[15px] font-extrabold text-gray-900 mb-5">Price Range</h3>

        {}
        <div className="relative h-[18px] mb-3">
          {}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[5px] bg-gray-200 rounded-full" />
          {}
          <div
            className="absolute top-1/2 -translate-y-1/2 h-[5px] rounded-full"
            style={{
              background: '#46A358',
              left: `${minPercent}%`,
              right: `${100 - maxPercent}%`,
            }}
          />
          {}
          <input
            type="range"
            min={MIN_PRICE}
            max={MAX_PRICE}
            value={minVal}
            onChange={handleMin}
            className="absolute w-full h-full opacity-0 cursor-pointer"
            style={{ zIndex: minVal > MAX_PRICE - 100 ? 5 : 3 }}
          />
          {}
          <input
            type="range"
            min={MIN_PRICE}
            max={MAX_PRICE}
            value={maxVal}
            onChange={handleMax}
            className="absolute w-full h-full opacity-0 cursor-pointer"
            style={{ zIndex: 4 }}
          />
          {}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-[15px] h-[15px] rounded-full border-[3px] border-white shadow-md pointer-events-none"
            style={{
              background: '#46A358',
              left: `calc(${minPercent}% - 7.5px)`,
            }}
          />
          {}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-[15px] h-[15px] rounded-full border-[3px] border-white shadow-md pointer-events-none"
            style={{
              background: '#46A358',
              left: `calc(${maxPercent}% - 7.5px)`,
            }}
          />
        </div>

        <p className="text-[13px] text-gray-600 mb-4">
          Price:{' '}
          <span className="font-bold text-gray-800">${minVal}</span>
          {' — '}
          <span className="font-bold text-gray-800">${maxVal}</span>
        </p>

        <button
          onClick={handleFilter}
          className="bg-primary text-white text-[13px] font-bold px-6 py-[7px] rounded-full hover:bg-primary-dark transition-colors"
        >
          Filter
        </button>
      </div>

      {}
      <div className="mb-8">
        <h3 className="text-[15px] font-extrabold text-gray-900 mb-3">Size</h3>
        <ul className="space-y-0">
          {SIZES.map(({ label, count }) => {
            const key = label.toLowerCase()
            const isActive = activeSize === key
            return (
              <li key={label}>
                <button
                  onClick={() => handleSize(key)}
                  className={`w-full flex items-center justify-between py-[7px] text-sm transition-colors group ${
                    isActive ? 'text-primary font-semibold' : 'text-gray-500 hover:text-primary'
                  }`}
                >
                  <span className={`transition-colors ${isActive ? 'text-primary' : 'text-gray-600 group-hover:text-primary'}`}>
                    {label}
                  </span>
                  <span className={`text-xs tabular-nums ${isActive ? 'text-primary' : 'text-gray-400'}`}>
                    ({count})
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {}
      <div
        className="rounded-2xl overflow-hidden text-center pt-6 px-4 pb-0"
        style={{
          background: 'linear-gradient(180deg, #EBF5EC 0%, #C6E8CF 100%)',
        }}
      >
        <p
          className="font-black leading-none mb-1"
          style={{
            fontSize: 28,
            color: '#46A358',
            fontFamily: '"Georgia", "Times New Roman", serif',
            fontStyle: 'italic',
          }}
        >
          Super Sale
        </p>
        <p
          className="font-extrabold tracking-[0.12em] mb-4"
          style={{ fontSize: 11, color: '#2d2d2d' }}
        >
          UP TO 75% OFF
        </p>
        <img
          src="/images/summer_cactus.png"
          alt="Super Sale Plant"
          className="w-full object-contain mx-auto"
          style={{ maxHeight: 170, display: 'block' }}
        />
      </div>

    </aside>
  )
}
