import { useSelector } from 'react-redux'

export default function ProductReviews({ productId }) {
    const reviews = useSelector(s => s.reviews.reviews[productId] || [])



    const averageRating = reviews && reviews.length > 0
        ? (reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.length).toFixed(1)
        : 0

    const ratingDistribution = [5, 4, 3, 2, 1].map(star => ({
        star,
        count: reviews ? reviews.filter(r => r.rating === star).length : 0,
        percentage: reviews && reviews.length > 0
            ? (reviews.filter(r => r.rating === star).length / reviews.length * 100).toFixed(0)
            : 0
    }))

    return (
        <div className="reviews-container">
            <h3 className="reviews-title">Customer Reviews</h3>

            {/* Rating Summary */}
            <div className="card reviews-summary-card">
                <div className="reviews-summary-flex">
                    <div className="reviews-average">
                        <div className="reviews-average-number">
                            {averageRating}
                        </div>
                        <div className="reviews-average-stars">
                            {[1, 2, 3, 4, 5].map(star => (
                                <span key={star} className={star <= averageRating ? 'rating-star-gold' : 'rating-star-gray'}>
                                    ★
                                </span>
                            ))}
                        </div>
                        <div className="reviews-average-count">
                            {reviews.length} review{reviews.length !== 1 ? 's' : ''}
                        </div>
                    </div>

                    <div className="reviews-distribution">
                        {ratingDistribution.map(({ star, count, percentage }) => (
                            <div key={star} className="reviews-distribution-row">
                                <span className="reviews-distribution-star">{star}</span>
                                <span className="rating-star-gold">★</span>
                                <div className="reviews-distribution-bar">
                                    <div className="reviews-distribution-fill" style={{ width: `${percentage}%` }} />
                                </div>
                                <span className="reviews-distribution-count">
                                    {count}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Reviews List */}
            <div className="reviews-list">
                {!reviews || reviews.length === 0 ? (
                    <div className="card reviews-empty">
                        <p className="empty-state-message">No reviews yet. Purchase this product to leave a review!</p>
                    </div>
                ) : (
                    reviews
                        .filter(review => review && review.id) // Filter out any invalid reviews
                        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                        .map(review => (
                            <div key={review.id} className="card">
                                <div className="reviews-item-header">
                                    <div>
                                        <div className="reviews-item-username">
                                            {review.userName}
                                        </div>
                                        <div className="reviews-item-rating-row">
                                            <div className="rating-stars">
                                                {[1, 2, 3, 4, 5].map(star => (
                                                    <span key={star} className={star <= review.rating ? 'rating-star-gold' : 'rating-star-gray'}>
                                                        ★
                                                    </span>
                                                ))}
                                            </div>
                                            <span className="reviews-item-date">
                                                {new Date(review.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {review.title && (
                                    <h4 className="reviews-item-title">
                                        {review.title}
                                    </h4>
                                )}

                                <p className="reviews-item-comment">
                                    {review.comment}
                                </p>
                            </div>
                        ))
                )}
            </div>
        </div>
    )
}
