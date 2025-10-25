import { useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { useNavigate } from 'react-router-dom'
import ReviewModal from '../components/ReviewModal'

export default function MyOrders() {
    const user = useSelector(s => s.auth.user)
    const navigate = useNavigate()
    const [reviewModal, setReviewModal] = useState({ isOpen: false, product: null })
    const list = useMemo(() => {
        try {
            const raw = localStorage.getItem('ecommerce-pro-orders')
            const all = raw ? JSON.parse(raw) : []
            return all.filter(r => r.user === (user?.username || 'guest')).map(r => r.order).reverse()
        } catch { return [] }
    }, [user])

    if (!list.length) {
        return (
            <div className="empty-state">
                <div className="empty-state-emoji">📦</div>
                <h2>No orders yet</h2>
                <p className="empty-state-message">
                    Place an order to see your orders
                </p>
                <button className="btn btn-primary" onClick={() => navigate('/')}>Continue Shopping</button>
            </div>
        )
    }





    return (
        <div className="orders-container">
            <button className="back-btn-primary " onClick={() => navigate('/')}>
                <FontAwesomeIcon icon={faArrowLeft} />
            </button>
            <div className="grid orders-grid">
                {list.map(order => (
                    <div key={order.id} className="card">
                        <div className="orders-item-header">
                            <div><strong>Order #{order.id}</strong></div>
                            <div>{new Date(order.placedAt).toLocaleString()}</div>
                        </div>

                        <div className="dropdown-divider" />
                        <div className="orders-item-list">
                            {order.items.map(it => (
                                <div key={it.id} className="orders-item-product">
                                    <img
                                        src={it.image}
                                        alt={it.title}
                                        onClick={() => navigate(`/product/${it.id}`)}
                                        className="orders-item-image"
                                    />
                                    <div className="orders-item-details">
                                        <span
                                            className="orders-item-title"
                                        >
                                            {it.title}
                                        </span>
                                        <span>Quantity : {it.qty}</span>
                                        <span>${(it.price * it.qty).toFixed(2)}</span>
                                        <div className="dropdown-divider" />
                                        <span
                                            className="orders-item-review-link"
                                            onClick={() => setReviewModal({
                                                isOpen: true,
                                                product: it
                                            })}
                                        >
                                            Add a review
                                        </span>
                                    </div>

                                </div>
                            ))}
                        </div>
                        <div className="dropdown-divider" />
                        <div className="orders-item-total">
                            <span>Total</span>
                            <span>${order.totals.total.toFixed(2)}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Review Modal */}
            <ReviewModal
                isOpen={reviewModal.isOpen}
                onClose={() => setReviewModal({ isOpen: false, product: null })}
                productId={reviewModal.product?.id}
                productTitle={reviewModal.product?.title}
                productImage={reviewModal.product?.image}
            />
        </div>
    )
}

