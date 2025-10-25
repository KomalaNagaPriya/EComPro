import { useEffect, useState, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../features/products/productsSlice'
import { addToCart } from '../features/cart/cartSlice'
import { toggleWishlist } from '../features/wishlist/wishlistSlice'
import { useNavigate } from 'react-router-dom'
import { SkeletonList } from '../components/SkeletonLoader'

import { useDebounce } from '../hooks/useDebounce'
import { ProductRating } from '../components/ProductRating'
import { useAuth } from '../contexts/AuthContext'

export default function ProductList() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { items, status } = useSelector(s => s.products)
    const user = useSelector(s => s.auth.user)
    const wishlistItems = useSelector(s => s.wishlist.items)
    const cartItems = useSelector(s => s.cart.items)
    const { openLogin } = useAuth()
    const [categories, setCategories] = useState([])
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('all')
    const [sort, setSort] = useState('relevance')

    // Modal / toast state for "Added to cart"
    const [showAddedModal, setShowAddedModal] = useState(false)
    const [addedItem, setAddedItem] = useState(null)
    const ADDED_MODAL_TIMEOUT = 3500 // ms

    // Scroll to top button visibility
    const [showScrollButton, setShowScrollButton] = useState(false)

    // Debounce search input
    const debouncedSearch = useDebounce(search, 300)

    // Show scroll button when page is scrolled down
    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setShowScrollButton(true)
            } else {
                setShowScrollButton(false)
            }
        }

        window.addEventListener('scroll', toggleVisibility)

        return () => {
            window.removeEventListener('scroll', toggleVisibility)
        }
    }, [])

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    useEffect(() => {
        if (status === 'idle') dispatch(fetchProducts())
    }, [status, dispatch])

    useEffect(() => {
        fetch('https://fakestoreapi.com/products/categories')
            .then(r => r.json())
            .then(setCategories)
            .catch(() => setCategories([]))
    }, [])

    const visibleItems = useMemo(() => {
        let list = items
        if (debouncedSearch.trim()) {
            const q = debouncedSearch.toLowerCase()
            list = list.filter(p =>
                p.title.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q)
            )
        }
        if (category !== 'all') {
            list = list.filter(p => p.category === category)
        }
        switch (sort) {
            case 'price-asc':
                list = [...list].sort((a, b) => a.price - b.price)
                break
            case 'price-desc':
                list = [...list].sort((a, b) => b.price - a.price)
                break
            default:
                break
        }
        return list
    }, [items, debouncedSearch, category, sort])

    // show the added-to-cart modal
    const showAdded = (product) => {
        setAddedItem(product)
        setShowAddedModal(true)

        setTimeout(() => {
            setShowAddedModal(false)
        }, ADDED_MODAL_TIMEOUT)
    }

    if (status === 'loading') {
        return (
            <>
                <Controls
                    search={search}
                    setSearch={setSearch}
                    category={category}
                    setCategory={setCategory}
                    categories={categories}
                    sort={sort}
                    setSort={setSort}
                />
                <SkeletonList count={8} />
            </>
        )
    }
    if (status === 'failed') {
        return (
            <NetworkErrorFallback
                onRetry={() => dispatch(fetchProducts())}
            />
        )
    }

    return (
        <>
            {/* Scroll to Top Button */}
            {showScrollButton && (
                <button
                    onClick={scrollToTop}
                    className="scroll-to-top-button"
                    aria-label="Scroll to top"
                    title="Back to top"
                >
                    ↑
                </button>
            )}

            <Controls
                search={search}
                setSearch={setSearch}
                category={category}
                setCategory={setCategory}
                categories={categories}
                sort={sort}
                setSort={setSort}
            />

            {/* Search Results Info */}
            {debouncedSearch && (
                <div className="search-info">
                    {visibleItems.length > 0 ? (
                        `Found ${visibleItems.length} product${visibleItems.length !== 1 ? 's' : ''} for "${debouncedSearch}"`
                    ) : (
                        `No products found for "${debouncedSearch}"`
                    )}
                </div>
            )}


            <div className="grid product-list-grid">
                {visibleItems.map(p => {
                    const isInCart = Boolean(cartItems && cartItems[p.id])
                    return (
                        <div key={p.id} className="card product-card">
                            <div onClick={() => navigate(`/product/${p.id}`)} className="product-card-clickable">
                                <img src={p.image} alt={p.title} className="product-card-image" />
                                <h3 className="product-card-title">{p.title}</h3>
                                <ProductRating productId={p.id} size="small" />
                            </div>

                            <button
                                className={`product-card-wishlist-btn ${wishlistItems[p.id] ? 'product-card-wishlist-active' : 'product-card-wishlist-inactive'}`}
                                onClick={(e) => {
                                    e.stopPropagation()
                                    if (!user) {
                                        openLogin()
                                        return
                                    }
                                    dispatch(toggleWishlist(p))
                                }}
                                title={user ? (wishlistItems[p.id] ? 'Remove from wishlist' : 'Add to wishlist') : 'Login to add to wishlist'}
                            >
                                {wishlistItems[p.id] ? '❤️' : '🤍'}
                            </button>

                            <div className="product-card-footer">
                                <span className="product-card-price">${p.price}</span>

                                <div className="product-card-actions">
                                    <button
                                        className={`btn btn-primary product-card-add-btn ${isInCart ? 'product-card-add-disabled' : ''}`}
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            if (isInCart) return
                                            dispatch(addToCart({ ...p, qty: 1 }))
                                            showAdded(p)
                                        }}
                                        disabled={isInCart}
                                        aria-disabled={isInCart}
                                        title={isInCart ? 'Already in cart' : 'Add to cart'}
                                    >
                                        {isInCart ? 'Added ✓' : 'Add'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Added-to-cart modal / toast */}
            {showAddedModal && addedItem && (
                <div className="added-modal" role="status" aria-live="polite">
                    <img src={addedItem.image} alt={addedItem.title} className="added-modal-image" />
                    <div className="added-modal-content">
                        <div className="added-modal-title">{addedItem.title}</div>
                        <div className="added-modal-subtitle">
                            Added to cart • ${addedItem.price}
                        </div>

                        <div className="added-modal-actions">
                            <button
                                onClick={() => navigate('/cart')}
                                className="btn added-modal-btn added-modal-view-cart"
                            >
                                View Cart
                            </button>
                            <button
                                onClick={() => setShowAddedModal(false)}
                                className="btn btn-primary added-modal-btn"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                    <button
                        onClick={() => setShowAddedModal(false)}
                        aria-label="Close"
                        className="added-modal-close"
                    >
                        ×
                    </button>
                </div>
            )}
        </>
    )
}

function Controls({ search, setSearch, category, setCategory, categories, sort, setSort }) {
    const clearSearch = () => setSearch('')

    return (
        <div className="card controls-card">
            <div className="controls-search-wrapper">
                <input
                    placeholder="Search ......"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className={`controls-search-input ${search ? 'controls-search-input-with-clear' : ''}`}
                />
                {search && (
                    <button
                        onClick={clearSearch}
                        className="controls-clear-btn"
                        title="Clear search"
                    >
                        ×
                    </button>
                )}
            </div>
            <select value={category} onChange={e => setCategory(e.target.value)}>
                <option value="all">All categories</option>
                {categories.map(c => (
                    <option key={c} value={c}>{c}</option>
                ))}
            </select>
            <select value={sort} onChange={e => setSort(e.target.value)}>
                <option value="relevance">Relevance</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>

            </select>
        </div>
    )
}

function NetworkErrorFallback({ onRetry }) {
    return (
        <div className="network-error-container">
            <div className="network-error-emoji">🌐</div>
            <h4 className="network-error-title">
                Network Error
            </h4>
            <p className="network-error-message">
                Unable to connect to the server. Please check your internet connection.
            </p>
            <button
                className="btn btn-primary network-retry-btn"
                onClick={onRetry}
            >
                Retry Connection
            </button>
        </div>
    )
}

