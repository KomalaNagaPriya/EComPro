import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function RequireAuth({ children }) {
    const user = useSelector(s => s.auth.user)
    const navigate = useNavigate()
    const { openLogin } = useAuth()

    useEffect(() => {
        if (!user) {
            // Open login modal instead of redirecting
            openLogin()
            // Navigate to home page
            navigate('/', { replace: true })
        }
    }, [user, openLogin, navigate])

    if (!user) {
        return null // Show nothing while redirecting
    }

    return children
}
