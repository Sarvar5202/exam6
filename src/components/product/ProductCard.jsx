import { useState } from 'react'
import { Link } from 'react-router-dom'
import HeartIcon from '../../assets/icons/heart.svg'

export default function ProductCard({ product }) {
  const [wished, setWished] = useState(false)

  const img = product.pictures?.[0] || ''
  const discountedPrice = product.discount
    ? (product.price * (1 - product.discount / 100)).toFixed(2)
    : null

  return (
    <div className="bg-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md">
      <div className="relative bg-[#F5F5F5] overflow-hidden rounded-xl">
        <Link to={`/product/${product._id}`} className="block">
          <img
            src={img}
            alt={product.name}
            className="w-full h-40 md:h-52 object-contain p-3 md:p-4 transition-transform duration-500 hover:scale-105"
          />
        </Link>

        <button
          onClick={() => setWished(w => !w)}
          className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full shadow flex items-center justify-center transition-transform hover:scale-110"
        >
          <img
            src={HeartIcon}
            alt=""
            width={13}
            height={13}
            style={{ filter: wished ? 'none' : 'grayscale(1) opacity(0.35)' }}
          />
        </button>
      </div>

      <div className="px-2 py-2 md:p-3">
        <Link to={`/product/${product._id}`}>
          <h3 className="text-xs md:text-sm font-semibold text-gray-800 truncate hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-primary font-bold text-xs md:text-sm">
            ${discountedPrice ?? product.price.toFixed(2)}
          </span>
          {discountedPrice && (
            <span className="text-gray-400 text-xs line-through">${product.price.toFixed(2)}</span>
          )}
        </div>
      </div>
    </div>
  )
}
