import { Outlet, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useAuth } from '../contexts/AuthContext'
import ProfileDropdown from './ProfileDropdown'
import LoginModal from './LoginModal'
import SignupModal from './SignupModal'
import Footer from './Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart, faShoppingCart } from '@fortawesome/free-solid-svg-icons'

export default function Layout() {
    const navigate = useNavigate()
    const user = useSelector(s => s.auth.user)
    const cartCount = Object.values(useSelector(s => s.cart.items)).reduce((acc, it) => acc + it.qty, 0)
    const wishlistCount = Object.keys(useSelector(s => s.wishlist.items)).length
    const {
        showLoginModal,
        showSignupModal,
        openLogin,
        openSignup,
        closeModals,
        switchToSignup,
        switchToLogin
    } = useAuth()

    return (
        <div className="app-wrapper">
            <header>
                <a href="/">EComPro</a>
                <nav className="nav-actions">
                    {/* Cart Icon */}
                    <button
                        className="nav-icon-btn"
                        onClick={() => navigate('/cart')}
                        title="Shopping Cart"
                    >
                        <FontAwesomeIcon icon={faShoppingCart} />
                        {cartCount > 0 && (
                            <span className="nav-badge">{cartCount}</span>
                        )}
                    </button>

                    {/* Wishlist Icon */}
                    <button
                        className="nav-icon-btn"
                        onClick={() => navigate('/wishlist')}
                        title="Wishlist"
                    >
                        <FontAwesomeIcon icon={faHeart} />
                        {wishlistCount > 0 && (
                            <span className="nav-badge">{wishlistCount}</span>
                        )}
                    </button>
                    {user ? (
                        <div className="nav-actions">
                            {/* Profile Dropdown */}
                            <ProfileDropdown />
                        </div>
                    ) : (
                        <div className="nav-actions">
                            <button className="btn" onClick={openLogin}>Login</button>
                            <button className="btn signup-button-margin" onClick={openSignup}>Sign up</button>
                        </div>
                    )}

                </nav>
            </header>
            <div className="container main-content">
                <Outlet />
            </div>
            <Footer />

            {/* Auth Modals */}
            <LoginModal
                isOpen={showLoginModal}
                onClose={closeModals}
                onSwitchToSignup={switchToSignup}
            />
            <SignupModal
                isOpen={showSignupModal}
                onClose={closeModals}
                onSwitchToLogin={switchToLogin}
            />
        </div>
    )
}
