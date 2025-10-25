import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { loginSuccess } from '../features/auth/authSlice'

export default function SignupModal({ isOpen, onClose, onSwitchToLogin }) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const dispatch = useDispatch()

    // Reset form when modal opens
    useEffect(() => {
        if (isOpen) {
            setUsername('')
            setPassword('')
            setConfirmPassword('')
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
            setError('Please enter a username and password')
            return
        }

        if (username.length < 3) {
            setError('Username must be at least 3 characters')
            return
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters')
            return
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match')
            return
        }

        try {
            const key = 'ecommerce-pro-users'
            const raw = localStorage.getItem(key)
            const users = raw ? JSON.parse(raw) : []

            if (users.find(u => u.username === username)) {
                setError('Username already exists')
                return
            }

            users.push({ username, password })
            localStorage.setItem(key, JSON.stringify(users))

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

                <h2 className="auth-modal-title">Signup</h2>

                <form onSubmit={handleSubmit} className="auth-modal-form">
                    {error && <div className="auth-modal-error">{error}</div>}

                    <input
                        type="text"
                        placeholder="Username (min 3 characters)"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        autoFocus
                    />

                    <input
                        type="password"
                        placeholder="Password (min 6 characters)"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={e => setConfirmPassword(e.target.value)}
                    />

                    <button className="btn btn-primary" type="submit">
                        Create Account
                    </button>
                </form>

                <div className="auth-modal-footer">
                    Already have an account?{' '}
                    <span className="auth-modal-link" onClick={onSwitchToLogin}>
                        Sign in
                    </span>
                </div>
            </div>
        </div>
    )
}

