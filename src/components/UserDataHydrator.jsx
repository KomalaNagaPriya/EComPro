// components/UserDataHydrator.jsx
import { useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setItems as setCartItems, clearCart } from '../features/cart/cartSlice'
import { setItems as setWishlistItems, clearWishlist } from '../features/wishlist/wishlistSlice'

/**
 * Keys convention:
 *  - guest:  ecommerce-cart-guest  / ecommerce-wishlist-guest
 *  - user:   ecommerce-cart-<username> / ecommerce-wishlist-<username>
 *
 * Behavior:
 *  - On auth.user change: load per-user keys and dispatch setItems()
 *  - Optionally merge guest cart into user cart on login
 *  - Persist per-user keys whenever cart/wishlist or user changes
 *  - Listen to storage events to sync across tabs
 */

export default function UserDataHydrator({ mergeGuestOnLogin = true }) {
    const dispatch = useDispatch()
    const user = useSelector((s) => s.auth.user)
    const cart = useSelector((s) => s.cart.items)
    const wishlist = useSelector((s) => s.wishlist.items)

    // keep a ref to last user to detect login transitions
    const prevUserRef = useRef(user)

    // Helper to build keys
    const cartKeyFor = (u) => (u?.username ? `ecommerce-cart-${u.username}` : 'ecommerce-cart-guest')
    const wishlistKeyFor = (u) => (u?.username ? `ecommerce-wishlist-${u.username}` : 'ecommerce-wishlist-guest')

    // Hydrate whenever user changes
    useEffect(() => {
        const prevUser = prevUserRef.current
        const isLogin = !prevUser && user // null -> user
        prevUserRef.current = user

        try {
            // If login and merge is enabled => merge guest into user
            if (isLogin && mergeGuestOnLogin) {
                const guestCart = JSON.parse(localStorage.getItem(cartKeyFor(null)) || '{}')
                const userCartKey = cartKeyFor(user)
                const savedUserCart = JSON.parse(localStorage.getItem(userCartKey) || '{}')

                // merge logic: combine objects and sum qty where ids match
                const merged = { ...(savedUserCart || {}) }
                Object.values(guestCart).forEach((g) => {
                    const id = g.id
                    if (!merged[id]) merged[id] = g
                    else merged[id].qty = (merged[id].qty || 0) + (g.qty || 0)
                })

                // persist merged result and remove guest
                localStorage.setItem(userCartKey, JSON.stringify(merged))
                localStorage.removeItem(cartKeyFor(null))

                // hydrate redux with merged cart
                dispatch(setCartItems(merged))
            } else {
                // normal hydrate: load correct keys for current user (or guest)
                const storedCart = JSON.parse(localStorage.getItem(cartKeyFor(user)) || '{}')
                const storedWishlist = JSON.parse(localStorage.getItem(wishlistKeyFor(user)) || '{}')

                dispatch(setCartItems(storedCart))
                dispatch(setWishlistItems(storedWishlist))
            }

            // When user logs out, ensure redux cleared if no stored cart
            if (!user) {
                // ensure guest state exists (but we set whatever is in storage)
                // if not present, clear to ensure empty UI
                const hasGuestCart = !!localStorage.getItem(cartKeyFor(null))
                const hasGuestWishlist = !!localStorage.getItem(wishlistKeyFor(null))
                if (!hasGuestCart) dispatch(clearCart())
                if (!hasGuestWishlist) dispatch(clearWishlist())
            }
        } catch (e) {
            console.error('UserDataHydrator: hydrate failed', e)
            // ensure we don't leave stale data
            dispatch(clearCart())
            dispatch(clearWishlist())
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user, dispatch]) // run when user changes

    // Persist per-user cart/wishlist whenever they change or user changes
    useEffect(() => {
        try {
            const cartKey = cartKeyFor(user)
            const wishlistKey = wishlistKeyFor(user)
            localStorage.setItem(cartKey, JSON.stringify(cart || {}))
            localStorage.setItem(wishlistKey, JSON.stringify(wishlist || {}))
        } catch (e) {
            console.error('UserDataHydrator: persist failed', e)
        }
    }, [cart, wishlist, user])

    // Cross-tab sync: respond to other tabs writing cart/wishlist or logout signal
    useEffect(() => {
        const onStorage = (e) => {
            if (!e.key) return

            if (e.key === 'app-logout') {
                // another tab logged out: clear in-memory state
                dispatch(clearCart())
                dispatch(clearWishlist())
                return
            }

            // if relevant cart/wishlist keys changed, re-hydrate for current user
            const relevant =
                e.key === cartKeyFor(user) ||
                e.key === wishlistKeyFor(user) ||
                e.key === cartKeyFor(null) ||
                e.key === wishlistKeyFor(null)

            if (relevant) {
                try {
                    const storedCart = JSON.parse(localStorage.getItem(cartKeyFor(user)) || '{}')
                    const storedWishlist = JSON.parse(localStorage.getItem(wishlistKeyFor(user)) || '{}')
                    dispatch(setCartItems(storedCart))
                    dispatch(setWishlistItems(storedWishlist))
                } catch (err) {
                    console.error('UserDataHydrator storage sync failed', err)
                }
            }
        }

        window.addEventListener('storage', onStorage)
        return () => window.removeEventListener('storage', onStorage)
    }, [dispatch, user])

    return null
}
