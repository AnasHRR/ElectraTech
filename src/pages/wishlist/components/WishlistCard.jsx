import React from 'react';

/**
 * WishlistCard Component
 * Represents a single product card inside the Wishlist Grid.
 * 
 * Props:
 * - product: Product object data
 * - onAddToCart: Function triggered when "Ajouter au panier" is clicked
 * - onRemove: Function triggered when "Supprimer" or Heart is clicked
 * - onQuickView: Function triggered when "Aperçu rapide" is clicked
 * - onCompare: Function triggered when "Comparer" is clicked
 */
export default function WishlistCard({
  product,
  onAddToCart,
  onRemove,
  onQuickView,
  onCompare
}) {
  const {
    id,
    name,
    category,
    brand,
    price,
    oldPrice,
    discount,
    rating,
    stock,
    image
  } = product;

  // Format currency in Moroccan Dirham (DH)
  const formatPrice = (val) => {
    if (!val) return '';
    return new Intl.NumberFormat('fr-MA', {
      style: 'decimal',
      maximumFractionDigits: 0
    }).format(val) + ' DH';
  };

  const isAvailable = stock === 'In Stock' || stock === 'En stock';

  return (
    <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6 col-12 product-card-col">
      <div className="et-product-card">
        {/* Discount Badge */}
        {discount > 0 && (
          <div className="card-discount-badge">
            -{discount}%
          </div>
        )}

        {/* Active Heart Toggle Button */}
        <button
          type="button"
          className="card-wishlist-heart-btn"
          onClick={() => onRemove(id)}
          title="Retirer de la liste de souhaits"
          aria-label="Retirer des favoris"
        >
          <i className="bi bi-heart-fill"></i>
        </button>

        {/* Image Container */}
        <div className="card-img-container" onClick={() => onQuickView(product)} style={{ cursor: 'pointer' }}>
          <img
            src={image}
            alt={name}
            loading="lazy"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&q=80&w=400';
            }}
          />
        </div>

        {/* Card Body */}
        <div className="card-body-content">
          {/* Category & Brand */}
          <div className="card-meta-tags">
            <span className="card-category">{category}</span>
            <span className="card-brand">{brand}</span>
          </div>

          {/* Product Name */}
          <h3
            className="card-title"
            onClick={() => onQuickView(product)}
            style={{ cursor: 'pointer' }}
            title={name}
          >
            {name}
          </h3>

          {/* Rating */}
          <div className="card-rating-wrapper">
            <div className="stars-gold">
              {[...Array(5)].map((_, i) => (
                <i
                  key={i}
                  className={`bi ${
                    i < Math.floor(rating || 5)
                      ? 'bi-star-fill'
                      : i < rating
                      ? 'bi-star-half'
                      : 'bi-star'
                  }`}
                ></i>
              ))}
            </div>
            <span className="rating-score">
              ({rating || 5}.0)
            </span>
          </div>

          {/* Price & Stock */}
          <div className="card-price-row">
            <div>
              <span className="current-price">{formatPrice(price)}</span>
              {oldPrice && (
                <span className="old-price">{formatPrice(oldPrice)}</span>
              )}
            </div>
            <span
              className={`stock-badge ${
                isAvailable ? 'in-stock' : 'out-stock'
              }`}
            >
              <i className={`bi ${isAvailable ? 'bi-check-circle-fill' : 'bi-x-circle-fill'}`}></i>
              {isAvailable ? 'En stock' : 'Rupture'}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="card-actions-wrapper">
            <button
              type="button"
              className="btn-add-cart"
              onClick={() => onAddToCart(product)}
              disabled={!isAvailable}
              title={isAvailable ? 'Ajouter au panier' : 'Produit indisponible'}
            >
              <i className="bi bi-cart-plus"></i>
              <span>{isAvailable ? 'Ajouter' : 'Épuisé'}</span>
            </button>

            <button
              type="button"
              className="btn-icon-action"
              onClick={() => onQuickView(product)}
              title="Aperçu rapide"
              aria-label="Aperçu rapide"
            >
              <i className="bi bi-eye"></i>
            </button>

            <button
              type="button"
              className="btn-icon-action"
              onClick={() => onCompare(product)}
              title="Comparer le produit"
              aria-label="Comparer"
            >
              <i className="bi bi-arrow-left-right"></i>
            </button>

            <button
              type="button"
              className="btn-icon-action remove-btn"
              onClick={() => onRemove(id)}
              title="Supprimer de la liste"
              aria-label="Supprimer"
            >
              <i className="bi bi-trash3"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
