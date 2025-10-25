import { createSlice } from '@reduxjs/toolkit'

const reviewsSlice = createSlice({
    name: 'reviews',
    initialState: { 
        reviews: {}
    },
    reducers: {
        addReview: (state, action) => {
            const { productId, review } = action.payload
            if (!state.reviews[productId]) {
                state.reviews[productId] = []
            }
            state.reviews[productId].push({
                id: Date.now(),
                ...review,
                createdAt: new Date().toISOString()
            })
        },
        updateReview: (state, action) => {
            const { productId, reviewId, updatedReview } = action.payload
            if (state.reviews[productId]) {
                const index = state.reviews[productId].findIndex(r => r.id === reviewId)
                if (index !== -1) {
                    state.reviews[productId][index] = {
                        ...state.reviews[productId][index],
                        ...updatedReview,
                        updatedAt: new Date().toISOString()
                    }
                }
            }
        },
        deleteReview: (state, action) => {
            const { productId, reviewId } = action.payload
            if (state.reviews[productId]) {
                state.reviews[productId] = state.reviews[productId].filter(r => r.id !== reviewId)
            }
        },
    }
})

export const { addReview, updateReview, deleteReview } = reviewsSlice.actions
export default reviewsSlice.reducer
