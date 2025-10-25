import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
    name: 'cart',
    initialState: { items: {} },
    reducers: {
        setItems: (state, action) => {
            // Replace entire cart payload. Accepts either object {id: item} or array of items.
            const payload = action.payload || {}
            if (Array.isArray(payload)) {
                // convert array -> object
                state.items = payload.reduce((acc, it) => {
                    acc[it.id] = it
                    return acc
                }, {})
            } else {
                state.items = payload
            }
        },
        addToCart: (state, action) => {
            const p = action.payload
            state.items[p.id] = state.items[p.id]
                ? { ...state.items[p.id], qty: state.items[p.id].qty + 1 }
                : { ...p, qty: 1 }
        },
        removeFromCart: (state, action) => {
            delete state.items[action.payload]
        },
        changeQty: (state, action) => {
            const { id, qty } = action.payload
            if (state.items[id]) state.items[id].qty = Math.max(1, qty)
        },
        clearCart: (state) => {
            state.items = {}
        }
    }
})

export const { setItems, addToCart, removeFromCart, changeQty, clearCart } = cartSlice.actions
export default cartSlice.reducer


