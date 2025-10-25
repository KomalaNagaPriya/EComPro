import { createSlice } from '@reduxjs/toolkit'

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState: { items: {} },
    reducers: {
        setItems: (state, action) => {
            const payload = action.payload || {}
            if (Array.isArray(payload)) {
                state.items = payload.reduce((acc, it) => {
                    acc[it.id] = it
                    return acc
                }, {})
            } else {
                state.items = payload
            }
        },
        toggleWishlist: (state, action) => {
            const product = action.payload
            const productId = product.id

            if (state.items[productId]) {
                // Remove from wishlist
                delete state.items[productId]
            } else {
                // Add to wishlist
                state.items[productId] = {
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    category: product.category,
                    addedAt: new Date().toISOString()
                }
            }
        },
        removeFromWishlist: (state, action) => {
            delete state.items[action.payload]
        },
        clearWishlist: (state) => {
            state.items = {}
        }
    }
})

export const { setItems, toggleWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
