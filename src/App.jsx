import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import ShopPage from './pages/ShopPage'
import PlantCarePage from './pages/PlantCarePage'
import BlogsPage from './pages/BlogsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="product/:id" element={<ProductPage />} />
          <Route path="shop" element={<ShopPage />} />
          <Route path="plant-care" element={<PlantCarePage />} />
          <Route path="blogs" element={<BlogsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
