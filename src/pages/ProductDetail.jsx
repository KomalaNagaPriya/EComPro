import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { addToCart } from '../features/cart/cartSlice'
import { toggleWishlist } from '../features/wishlist/wishlistSlice'
import { SkeletonProductDetail } from '../components/SkeletonLoader'
import ProductReviews from '../components/ProductReviews'
import { ProductRating } from '../components/ProductRating'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../contexts/AuthContext'

export default function ProductDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const location = useLocation()
    const product = useSelector(s => s.products.items.find(p => p.id === Number(id)))
    const wishlistItems = useSelector(s => s.wishlist.items)
    const user = useSelector(s => s.auth.user)
    const dispatch = useDispatch()
    const { openLogin } = useAuth()

    if (!product) {
        // Check if products are still loading
        const { status } = useSelector(s => s.products)
        if (status === 'loading') {
            return <SkeletonProductDetail />
        }
        return <p>Product not found.</p>
    }

    return (
        <>
            <button className="back-btn-primary " onClick={() => navigate(-1)}>
                <FontAwesomeIcon icon={faArrowLeft} />
            </button>
            <div className="grid product-detail-grid">
                <div className="product-detail-image-container">
                    <img src={product.image} alt={product.title} className="product-detail-image" />
                    <button
                        className={`product-detail-wishlist-btn ${wishlistItems[product.id] ? 'product-detail-wishlist-active' : 'product-detail-wishlist-inactive'}`}
                        onClick={() => {
                            if (!user) {
                                openLogin()
                                return
                            }
                            dispatch(toggleWishlist(product))
                        }}
                        title={user ? (wishlistItems[product.id] ? 'Remove from wishlist' : 'Add to wishlist') : 'Login to add to wishlist'}
                    >
                        {wishlistItems[product.id] ? '❤️' : '🤍'}
                    </button>
                </div>
                <div>
                    <h1 className="product-detail-title">{product.title}</h1>
                    <div className="product-detail-rating-wrapper">
                        <ProductRating productId={product.id} size="medium" />
                    </div>
                    <p className="product-detail-description">{product.description}</p>
                    <div className="product-detail-category">
                        <span className="product-detail-category-text">
                            {product.category}
                        </span>
                    </div>
                    <div className="product-detail-actions">
                        <span className="product-detail-price">${product.price}</span>

                        <button className="btn btn-primary" onClick={() => { dispatch(addToCart(product)); navigate('/cart') }}>
                            Add to Cart
                        </button>
                    </div>
                    <ProductReviews productId={product.id} />
                </div>


            </div></>
    )
}

