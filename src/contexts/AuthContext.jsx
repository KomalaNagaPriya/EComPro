import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [showLoginModal, setShowLoginModal] = useState(false)
    const [showSignupModal, setShowSignupModal] = useState(false)

    const openLogin = () => {
        setShowSignupModal(false)
        setShowLoginModal(true)
    }

    const openSignup = () => {
        setShowLoginModal(false)
        setShowSignupModal(true)
    }

    const closeModals = () => {
        setShowLoginModal(false)
        setShowSignupModal(false)
    }

    const switchToSignup = () => {
        setShowLoginModal(false)
        setShowSignupModal(true)
    }

    const switchToLogin = () => {
        setShowSignupModal(false)
        setShowLoginModal(true)
    }

    return (
        <AuthContext.Provider value={{
            showLoginModal,
            showSignupModal,
            openLogin,
            openSignup,
            closeModals,
            switchToSignup,
            switchToLogin
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }
    return context
}

