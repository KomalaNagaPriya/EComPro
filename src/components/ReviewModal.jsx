import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addReview } from '../features/reviews/reviewsSlice'

export default function ReviewModal({ isOpen, onClose, productId, productTitle, productImage }) {
    const dispatch = useDispatch()
    const user = useSelector(s => s.auth.user)
    const reviews = useSelector(s => s.reviews.reviews[productId] || [])
    const [formData, setFormData] = useState({
        rating: 5,
        title: '',
        comment: ''
    })

    const userReview = reviews.find(r => r.userId === user?.username)
    const hasUserReviewed = !!userReview

    useEffect(() => {
        if (!isOpen) {
            setFormData({ rating: 5, title: '', comment: '' })
        }
    }, [isOpen])

    if (!isOpen || !productId) return null

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!user || hasUserReviewed) return

        const review = {
            userId: user.username,
            userName: user.username,
            rating: formData.rating,
            title: formData.title,
            comment: formData.comment
        }

        dispatch(addReview({ productId, review }))
        setFormData({ rating: 5, title: '', comment: '' })
        onClose()
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Write a Review</h2>

                </div>

                <div className="review-modal-product">
                    <img src={productImage} alt={productTitle} className="review-modal-image" />
                    <div className="review-modal-title">{productTitle}</div>
                </div>

                {hasUserReviewed ? (
                    <div className="review-modal-message">
                        <p>You have already reviewed this product.</p>
                        <button className="btn" onClick={onClose}>Close</button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="modal-form">
                        <div className="reviews-form-field">
                            <label className="reviews-form-label">
                                Rating
                            </label>
                            <div className="reviews-form-rating">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                                        className={`reviews-form-star-button ${star <= formData.rating ? 'rating-star-gold' : 'rating-star-gray'}`}
                                    >
                                        ★
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="reviews-form-field">
                            <textarea
                                placeholder="Write your review..."
                                value={formData.comment}
                                onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
                                required
                                rows={4}
                                className="reviews-form-textarea"
                            />
                        </div>

                        <div className="reviews-form-buttons">
                            <button type="submit" className="btn btn-primary">
                                Submit Review
                            </button>
                            <button
                                type="button"
                                className="btn"
                                onClick={onClose}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    )
}

