import { useDispatch, useSelector } from 'react-redux'
import { changeQty, removeFromCart } from '../features/cart/cartSlice'
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faTimes } from '@fortawesome/free-solid-svg-icons'

export default function Cart() {
    const items = useSelector(s => Object.values(s.cart.items))
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const total = items.reduce((acc, it) => acc + it.price * it.qty, 0).toFixed(2)

    if (!items.length) {
        return (
            <div className="empty-state">
                <div className="empty-state-emoji">🛒</div>
                <h2>Your cart is empty</h2>
                <p className="empty-state-message">
                    Add items to your cart to get started
                </p>
                <button className="btn btn-primary" onClick={() => navigate('/')}>
                    Continue Shopping
                </button>
            </div>
        )
    }

    return (
        <>
            <button className="back-btn-primary" onClick={() => navigate('/')}>
                <FontAwesomeIcon icon={faArrowLeft} />
            </button>

            <div className="cart-wrapper">
                <div className="grid cart-grid">
                    {items.map(it => (
                        <div key={it.id} className="card cart-item">
                            <img
                                src={it.image}
                                className="cart-item-image"
                                onClick={() => navigate(`/product/${it.id}`)}
                            />
                            <div className="cart-item-details">
                                <div className="cart-item-title">{it.title}</div>
                                <div>${it.price}</div>
                            </div>

                            {/* 👇 New Quantity Control */}
                            <div className="cart-qty-control">
                                <button
                                    className="btn cart-qty-btn"
                                    onClick={() =>
                                        dispatch(changeQty({ id: it.id, qty: Math.max(1, it.qty - 1) }))
                                    }
                                >
                                    –
                                </button>
                                <span className="cart-qty-display">{it.qty}</span>
                                <button
                                    className="btn cart-qty-btn"
                                    onClick={() =>
                                        dispatch(changeQty({ id: it.id, qty: it.qty + 1 }))
                                    }
                                >
                                    +
                                </button>
                            </div>

                            <button
                                className='remove-btn'
                                onClick={() => dispatch(removeFromCart(it.id))}
                                aria-label={`Remove ${it.title}`}
                                title="Remove"
                            >
                                <FontAwesomeIcon icon={faTimes} />
                            </button>
                        </div>
                    ))}

                    <div className="cart-total">
                        <span className="cart-total-text">
                            Total: ${total}
                        </span>
                        <button
                            className="btn"
                            onClick={() => navigate('/checkout')}
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}
