import { useState, useEffect } from 'react'
import { getProducts, getProduct } from '../api/products'

export function useProducts(params) {
  const [products, setProducts] = useState([])
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const key = JSON.stringify(params)

  useEffect(() => {
    setLoading(true)
    setError(null)
    getProducts(params)
      .then((res) => {
        setProducts(res.data.products || res.data)
        setCount(res.data.count || 0)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [key])

  return { products, count, loading, error }
}

export function useProduct(id) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError(null)
    getProduct(id)
      .then((res) => setProduct(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  return { product, loading, error }
}
