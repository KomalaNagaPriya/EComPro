import { useState, useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../features/auth/authSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBox, faRightFromBracket } from '@fortawesome/free-solid-svg-icons'

export default function ProfileDropdown() {
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef(null)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const user = useSelector(s => s.auth.user)

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    const handleLogout = () => {
        dispatch(logout())
        setIsOpen(false)
        navigate('/')
    }

    const handleNavigation = (path) => {
        navigate(path)
        setIsOpen(false)
    }

    return (
        <div ref={dropdownRef} className="profile-dropdown">
            <button
                className={`profile-dropdown-button ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                title="Profile Menu"
            >
                <div className="profile-avatar">
                    {user?.username?.charAt(0).toUpperCase()}
                </div>
            </button>

            {isOpen && (
                <div className="profile-dropdown-menu">
                    {/* User Info Header */}
                    <div className="dropdown-header">
                        <div className="dropdown-header-name">
                            {user?.username.toUpperCase()}
                        </div>
                        {/* <div className="dropdown-header-subtitle">
                            Welcome back!
                        </div> */}
                    </div>

                    {/* Menu Items */}
                    <div className="dropdown-menu">
                        {/* My Orders */}
                        <button
                            onClick={() => handleNavigation('/orders')}
                            className="dropdown-item"
                        >
                            <div className="dropdown-item-icon">
                                <FontAwesomeIcon icon={faBox} className="dropdown-icon" />
                                <span>My Orders</span>
                            </div>
                        </button>

                        {/* Divider */}
                        <div className="dropdown-divider" />

                        {/* Logout */}
                        <button
                            onClick={handleLogout}
                            className="dropdown-item dropdown-item-logout"
                        >
                            <div className="dropdown-item-icon">
                                <FontAwesomeIcon icon={faRightFromBracket} className="dropdown-icon" />
                                <span>Logout</span>
                            </div>
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
