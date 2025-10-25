import { configureStore } from '@reduxjs/toolkit'
import productsReducer from '../features/products/productsSlice'
import cartReducer from '../features/cart/cartSlice'
import authReducer from '../features/auth/authSlice'
import wishlistReducer from '../features/wishlist/wishlistSlice'
import reviewsReducer from '../features/reviews/reviewsSlice'

function loadState() {
    try {
        const raw = localStorage.getItem('ecommerce-pro-state')
        return raw ? JSON.parse(raw) : undefined
    } catch { return undefined }
}

function saveState(state) {
    try {
        const minimal = {
            cart: state.cart,
            auth: state.auth,
            wishlist: state.wishlist,
            reviews: state.reviews,
        }
        localStorage.setItem('ecommerce-pro-state', JSON.stringify(minimal))
    } catch { }
}

const preloaded = loadState()

export const store = configureStore({
    reducer: {
        products: productsReducer,
        cart: cartReducer,
        auth: authReducer,
        wishlist: wishlistReducer,
        reviews: reviewsReducer,
    },
    preloadedState: preloaded,
})

store.subscribe(() => {
    saveState(store.getState())
})



