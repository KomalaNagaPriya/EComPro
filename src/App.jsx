import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import ProductList from './pages/ProductList'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import RequireAuth from './components/RequireAuth'
import Checkout from './pages/Checkout'
import OrderSummary from './pages/OrderSummary'
import MyOrders from './pages/MyOrders'
import Wishlist from './pages/Wishlist'
import NotFound404 from './pages/404'


export default function App() {
    return (
        <AuthProvider>
            <ScrollToTop />
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<ProductList />} />
                    <Route path="/product/:id" element={<ProductDetail />} />
                    <Route path="/wishlist" element={<RequireAuth><Wishlist /></RequireAuth>} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<RequireAuth><Checkout /></RequireAuth>} />
                    <Route path="/order-summary" element={<RequireAuth><OrderSummary /></RequireAuth>} />
                    <Route path="/orders" element={<RequireAuth><MyOrders /></RequireAuth>} />
                    <Route path="*" element={<NotFound404 />} />
                </Route>
            </Routes>
        </AuthProvider>
    )
}


