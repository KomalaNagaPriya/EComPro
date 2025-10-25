import React, { useMemo } from 'react'
import { useSelector } from 'react-redux'

const EMPTY_ARRAY = Object.freeze([]) // stable empty array reference

export function ProductRating({ productId, showCount = true, size = 'medium' }) {
    // selectors that return stable references
    const product = useSelector(state => state.products.items.find(p => p.id === productId))
    const reviews = useSelector(state => state.reviews.reviews[productId] ?? EMPTY_ARRAY)

    // compute rating data and memoize so it only recalculates when product or reviews change
    const { averageRating, reviewCount, source } = useMemo(() => {
        // If product has built-in rating from API, use that
        if (product?.rating?.rate) {
            const avg = Number(parseFloat(product.rating.rate).toFixed(1))
            return {
                averageRating: avg,
                reviewCount: product.rating.count || 0,
                source: 'api'
            }
        }

        // Fall back to user reviews
        if (reviews.length > 0) {
            const avg = Number((reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.length).toFixed(1))
            return {
                averageRating: avg,
                reviewCount: reviews.length,
                source: 'reviews'
            }
        }

        return {
            averageRating: 0,
            reviewCount: 0,
            source: 'none'
        }
    }, [product, reviews])

    const sizeClasses = {
        small: 'rating-container-small',
        medium: 'rating-container-medium',
        large: 'rating-container-large'
    }

    const starSizeClasses = {
        small: 'rating-star-small',
        medium: 'rating-star-medium',
        large: 'rating-star-large'
    }

    if (source === 'none') {
        return (
            <div className={`rating-container ${sizeClasses[size]}`}>
                <span className={starSizeClasses[size]}>★</span>
                <span>No rating</span>
            </div>
        )
    }

    return (
        <div className={`rating-container ${sizeClasses[size]}`}>
            <div className="rating-stars">
                {[1, 2, 3, 4, 5].map(star => (
                    <span
                        key={star}
                        className={`${starSizeClasses[size]} ${star <= averageRating ? 'rating-star-gold' : 'rating-star-gray'}`}
                    >
                        ★
                    </span>
                ))}
            </div>
            <span className="rating-value">
                {averageRating.toFixed(1)}
            </span>
            {showCount && (
                <span className={`rating-count ${sizeClasses[size]}`}>
                    ({reviewCount})
                </span>
            )}
        </div>
    )
}

export function StarRating({ rating, size = 'medium', interactive = false, onRatingChange }) {
    const starSizeClasses = {
        small: 'rating-star-small',
        medium: 'rating-star-medium',
        large: 'rating-star-large'
    }

    return (
        <div className="rating-stars">
            {[1, 2, 3, 4, 5].map(star => (
                <span
                    key={star}
                    className={`${starSizeClasses[size]} ${star <= rating ? 'rating-star-gold' : 'rating-star-gray'} ${interactive ? 'rating-star-interactive' : ''}`}
                    onClick={interactive ? () => onRatingChange(star) : undefined}
                >
                    ★
                </span>
            ))}
        </div>
    )
}
