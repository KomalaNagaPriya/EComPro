import { useLocation, Link } from 'react-router-dom'

export default function OrderSummary() {
    const { state } = useLocation()
    const order = state?.order
    if (!order) return <p>No order to show.</p>

    return (
        <div className="card order-summary-container">
            <h2>Thank you! Your order was placed.</h2>
            <p>Order ID: <strong>{order.id}</strong></p>
            <p>Placed at: {new Date(order.placedAt).toLocaleString()}</p>
            <h3 className="order-summary-section">Items</h3>
            <div className="order-summary-items">
                {order.items.map(it => (
                    <div key={it.id} className="checkout-summary-item">
                        <span>{it.title} × {it.qty}</span>
                        <span>${(it.price * it.qty).toFixed(2)}</span>
                    </div>
                ))}
            </div>
            <h3 className="order-summary-section">Totals</h3>
            <div className="order-summary-totals">
                <div className="checkout-summary-item">
                    <span>Subtotal</span>
                    <span>${order.totals.subtotal.toFixed(2)}</span>
                </div>
                <div className="checkout-summary-item">
                    <span>Shipping</span>
                    <span>${order.totals.shipping.toFixed(2)}</span>
                </div>
                <div className="checkout-summary-total">
                    <span>Total</span>
                    <span>${order.totals.total.toFixed(2)}</span>
                </div>
            </div>
            <Link to="/" className="btn order-summary-link">Continue shopping</Link>
        </div>
    )
}

