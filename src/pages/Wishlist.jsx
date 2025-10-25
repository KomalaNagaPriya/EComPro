
import { useSelector, useDispatch } from 'react-redux'
import { removeFromWishlist, clearWishlist } from '../features/wishlist/wishlistSlice'
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

export default function Wishlist() {
    const items = useSelector(s => Object.values(s.wishlist.items))
    const user = useSelector(s => s.auth.user)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { openLogin } = useAuth()
    const [showModal, setShowModal] = useState(false)

    const handleRemoveFromWishlist = (productId) => {
        dispatch(removeFromWishlist(productId))
    }

    const handleClearAll = () => {
        dispatch(clearWishlist())
        setShowModal(false)
    }

    if (!user) {
        return (
            <div className="empty-state">
                <h2>Please login to access your wishlist</h2>
                <button className="btn btn-primary" onClick={openLogin}>
                    Login
                </button>
            </div>
        )
    }

    if (!items.length) {
        return (
            <div className="empty-state">
                <div className="empty-state-emoji">💔</div>
                <h2>Your wishlist is empty</h2>
                <p className="empty-state-message">
                    Save items you love for later by clicking the heart icon
                </p>
                <button className="btn btn-primary" onClick={() => navigate('/')}>
                    Continue Shopping
                </button>
            </div>
        )
    }

    return (
        <div>

            {/* Back Button */}

            <button className="back-btn-primary" onClick={() => navigate('/')}>
                <FontAwesomeIcon icon={faArrowLeft} />
            </button>
            <div className="wishlist-container">
                {/* Header */}
                <div className="wishlist-header">
                    <h1>My Wishlist ({items.length})</h1>
                    <button className="btn" onClick={() => setShowModal(true)}>
                        Clear All
                    </button>
                </div>

                {/* Wishlist Items */}
                <div className="grid wishlist-grid">
                    {items.map(item => (
                        <div key={item.id} className="card">
                            <div className="wishlist-item-image-container">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    onClick={() => navigate(`/product/${item.id}`)}
                                    className="wishlist-item-image"
                                />
                                <button
                                    className="btn wishlist-remove-btn"
                                    onClick={() => handleRemoveFromWishlist(item.id)}
                                    title="Remove from wishlist"
                                >
                                    ❤️
                                </button>
                            </div>

                            <h3 className="wishlist-item-title">{item.title}</h3>
                            <div className="wishlist-item-footer">
                                <span className="wishlist-item-price">${item.price}</span>
                                <span className="wishlist-item-category">
                                    {item.category}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {showModal && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <h2 className="modal-title">Clear Wishlist?</h2>
                            <p className="modal-message">
                                Are you sure you want to remove all items from your wishlist?
                            </p>
                            <div className="modal-actions">
                                <button
                                    className="btn modal-btn-secondary"
                                    onClick={handleClearAll}
                                >
                                    Yes, Clear All
                                </button>
                                <button
                                    className="btn modal-btn-cancel"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

        </div>
    )
}
