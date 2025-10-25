import React from 'react'

export function SkeletonCard() {
  return (
    <div className="card skeleton skeleton-card-opacity">
      <div className="skeleton-image" />
      <div className="skeleton-title" />
      <div className="skeleton-subtitle" />
      <div className="skeleton-button" />
    </div>
  )
}

export function SkeletonProductDetail() {
  return (
    <div className="grid skeleton-product-grid">
      <div>
        <div className="skeleton-product-image skeleton" />
      </div>
      <div>
        <div className="skeleton-product-title skeleton" />
        <div className="skeleton-product-subtitle skeleton" />
        <div className="skeleton-product-description skeleton" />
        <div className="skeleton-product-price skeleton" />
        <div className="skeleton-product-action skeleton" />
      </div>
    </div>
  )
}

export function SkeletonList({ count = 8 }) {
  return (
    <div className="grid skeleton-list-grid">
      {Array.from({ length: count }).map((_, i) => (

        <SkeletonCard key={i} />

      ))}
    </div>
  )
}


