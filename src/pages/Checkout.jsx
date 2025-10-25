import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { clearCart } from '../features/cart/cartSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft} from '@fortawesome/free-solid-svg-icons'

export default function Checkout() {
    const items = useSelector(s => Object.values(s.cart.items))
    const user = useSelector(s => s.auth.user)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [form, setForm] = useState({
        fullName: user?.username || '',
        address: '',
        city: '',
        payment: 'cod',
        cardLast4: '',
    })

    const subtotal = items.reduce((acc, it) => acc + it.price * it.qty, 0)
    const shipping = items.length ? 4.99 : 0
    const total = (subtotal + shipping).toFixed(2)

    function update(k, v) { setForm(prev => ({ ...prev, [k]: v })) }

    function handleSubmit(e) {
        e.preventDefault()
        const order = {
            id: Date.now(),
            items,
            totals: { subtotal: Number(subtotal.toFixed(2)), shipping, total: Number(total) },
            shipping: { fullName: form.fullName, address: form.address, city: form.city },
            payment: { method: form.payment, last4: form.cardLast4 },
            placedAt: new Date().toISOString(),
        }
        // save order history to localStorage
        try {
            const key = 'ecommerce-pro-orders'
            const raw = localStorage.getItem(key)
            const list = raw ? JSON.parse(raw) : []
            list.push({ user: user?.username || 'guest', order })
            localStorage.setItem(key, JSON.stringify(list))
        } catch { }
        dispatch(clearCart())
        navigate('/order-summary', { state: { order }, replace: true })
    }

    if (!items.length) return <p>Your cart is empty.</p>

    return (
        <>
        <button className="back-btn-primary" onClick={() => navigate('/')}>
            <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <div className="grid checkout-grid">
            <form onSubmit={handleSubmit} className="card checkout-form">
                <h2>Checkout</h2>
                <input placeholder="Full name" value={form.fullName} onChange={e => update('fullName', e.target.value)} required />
                <input placeholder="Address" value={form.address} onChange={e => update('address', e.target.value)} required />
                <input placeholder="City" value={form.city} onChange={e => update('city', e.target.value)} required />
                
                <div className="checkout-payment-row" >
                    <span>select Payment method</span>
                    <select value={form.payment} onChange={e => update('payment', e.target.value)}>
                    <option value="cod">Cash on Delivery</option>
                        <option value="card">Card</option>
               
                    </select>
                    {form.payment === 'card' && (
                        <input placeholder="Card last 4" value={form.cardLast4} onChange={e => update('cardLast4', e.target.value)} pattern="^[0-9]{4}$" title="4 digits" required />
                    )}
                </div>
                <button className="btn" type="submit">Place order</button>
            </form>
            <div className="card">
                <h3>Order summary</h3>
                <div className="checkout-summary-list">
                    {items.map(it => (
                        <div key={it.id} className="checkout-summary-item">
                            <span>{it.title} × {it.qty}</span>
                            <span>${(it.price * it.qty).toFixed(2)}</span>
                        </div>
                    ))}
                    <hr />
                    <div className="checkout-summary-item">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="checkout-summary-item">
                        <span>Shipping</span>
                        <span>${shipping.toFixed(2)}</span>
                    </div>
                    <div className="checkout-summary-total">
                        <span>Total</span>
                        <span>${total}</span>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

