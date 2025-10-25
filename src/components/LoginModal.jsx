import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { loginSuccess } from '../features/auth/authSlice'

export default function LoginModal({ isOpen, onClose, onSwitchToSignup }) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const dispatch = useDispatch()

    // Reset form when modal opens
    useEffect(() => {
        if (isOpen) {
            setUsername('')
            setPassword('')
            setError('')
        }
    }, [isOpen])

    // Close modal on Escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose()
            }
        }
        window.addEventListener('keydown', handleEscape)
        return () => window.removeEventListener('keydown', handleEscape)
    }, [isOpen, onClose])

    function handleSubmit(e) {
        e.preventDefault()
        setError('')

        if (!username.trim() || !password.trim()) {
            setError('Please enter both username and password')
            return
        }

        // Validate against localStorage users
        try {
            const raw = localStorage.getItem('ecommerce-pro-users')
            const users = raw ? JSON.parse(raw) : []
            const user = users.find(u => u.username === username && u.password === password)

            if (!user) {
                setError('Invalid username or password')
                return
            }

            dispatch(loginSuccess({ username }))
            onClose()
        } catch (err) {
            setError('An error occurred. Please try again.')
        }
    }

    if (!isOpen) return null

    return (
        <div className="auth-modal-overlay" onClick={onClose}>
            <div className="auth-modal-content" onClick={(e) => e.stopPropagation()}>
                <button
                    className="auth-modal-close"
                    onClick={onClose}
                    aria-label="Close"
                >
                    ×
                </button>

                <h2 className="auth-modal-title">Login</h2>

                <form onSubmit={handleSubmit} className="auth-modal-form">
                    {error && <div className="auth-modal-error">{error}</div>}

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        autoFocus
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />

                    <button className="btn btn-primary" type="submit">
                        Login
                    </button>
                </form>

                <div className="auth-modal-footer">
                    Don't have an account?{' '}
                    <span className="auth-modal-link" onClick={onSwitchToSignup}>
                        Sign up
                    </span>
                </div>
            </div>
        </div>
    )
}

