import axios from 'axios'

const api = axios.create({
  baseURL: 'https://e-commerce-api-v3.nt.azimumarov.uz/api/v1',
  timeout: 10000,
})

export const getProducts = (params) => api.get('/products', { params })
export const getProduct = (id) => api.get(`/products/${id}`)
export const getCategories = () => api.get('/categories')
export const getProductsByCategory = (category, params) =>
  api.get('/products', { params: { ...params, category } })
export const getReviews = (productId) => api.get(`/reviews/${productId}`)
