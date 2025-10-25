import { createSlice } from '@reduxjs/toolkit'

// Very basic auth: stores a user object after "login". No backend.
const authSlice = createSlice({
    name: 'auth',
    initialState: { user: null },
    reducers: {
        loginSuccess: (state, action) => {
            state.user = action.payload // { username }
        },
        logout: (state) => {
            state.user = null
            // 🔥 Notify other tabs
            localStorage.setItem('app-logout', Date.now())
        },
    }
})

export const { loginSuccess, logout } = authSlice.actions
export default authSlice.reducer


