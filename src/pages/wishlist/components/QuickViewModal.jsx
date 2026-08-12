import React, { useState } from 'react';

export default function QuickViewModal({
  product,
  onClose,
  onAddToCart,
  isInWishlist,
  onToggleWishlist
}) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const {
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

  const formatPrice = (val) => {
    if (!val) return '';
    return new Intl.NumberFormat('fr-MA', {
      style: 'decimal',
      maximumFractionDigits: 0
    }).format(val) + ' DH';
  };

  const isAvailable = stock === 'In Stock' || stock === 'En stock';

  const handleQtyChange = (delta) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  return (
    <div className="quickview-overlay" onClick={onClose}>
      <div
        className="quickview-dialog"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button
          type="button"
          className="quickview-close-btn"
          onClick={onClose}
          aria-label="Fermer"
        >
          <i className="bi bi-x-lg"></i>
        </button>

        <div className="quickview-body">
          <div className="row g-4">
            {/* Image Column */}
            <div className="col-lg-6 col-12">
              <div className="quickview-gallery">
                <img
                  src={image}
                  alt={name}
                  className="quickview-main-img"
                  onError={(e) => {
                    e.target.src =
                      'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&q=80&w=400';
                  }}
                />
              </div>
            </div>

            {/* Product Info Column */}
            <div className="col-lg-6 col-12">
              <div className="quickview-badge-row">
                <span className="card-brand">{brand}</span>
                <span className="card-category">• {category}</span>
                {discount > 0 && (
                  <span className="card-discount-badge" style={{ position: 'static' }}>
                    -{discount}%
                  </span>
                )}
              </div>

              <h2 className="quickview-title">{name}</h2>

              {/* Rating */}
              <div className="card-rating-wrapper mb-3">
                <div className="stars-gold">
                  {[...Array(5)].map((_, i) => (
                    <i
                      key={i}
                      className={`bi ${
                        i < Math.floor(rating || 5)
                          ? 'bi-star-fill'
                          : 'bi-star'
                      }`}
                    ></i>
                  ))}
                </div>
                <span className="rating-score">
                  ({rating || 5}.0 - Avis vérifiés)
                </span>
                <span
                  className={`stock-badge ms-3 ${
                    isAvailable ? 'in-stock' : 'out-stock'
                  }`}
                >
                  <i
                    className={`bi ${
                      isAvailable
                        ? 'bi-check-circle-fill'
                        : 'bi-x-circle-fill'
                    }`}
                  ></i>
                  {isAvailable ? 'En stock' : 'Rupture de stock'}
                </span>
              </div>

              {/* Price Box */}
              <div className="quickview-price-box">
                <span className="qv-price">{formatPrice(price * quantity)}</span>
                {oldPrice && (
                  <span className="qv-old-price">
                    {formatPrice(oldPrice * quantity)}
                  </span>
                )}
              </div>

              <p className="quickview-description">
                Profitez des meilleures performances technologiques et d'un design élégant. Produit original avec garantie officielle 1 an et livraison express à domicile partout au Maroc.
              </p>

              {/* Specifications list */}
              <ul className="quickview-specs-list">
                <li>
                  <i className="bi bi-shield-check"></i> Garantie officielle 12 mois
                </li>
                <li>
                  <i className="bi bi-truck"></i> Expédition sous 24-48H
                </li>
                <li>
                  <i className="bi bi-arrow-counterclockwise"></i> Satisfait ou remboursé 30j
                </li>
                <li>
                  <i className="bi bi-award"></i> Produit 100% Authentique
                </li>
              </ul>

              {/* Quantity selector */}
              <div className="quickview-qty-row">
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                  Quantité :
                </span>
                <div className="qty-control">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => handleQtyChange(-1)}
                  >
                    -
                  </button>
                  <span className="qty-val">{quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => handleQtyChange(1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn-et-primary flex-grow-1 justify-content-center"
                  disabled={!isAvailable}
                  onClick={() => {
                    onAddToCart({ ...product, quantity });
                    onClose();
                  }}
                >
                  <i className="bi bi-cart-plus-fill fs-5"></i>
                  <span>Ajouter au panier</span>
                </button>

                <button
                  type="button"
                  className="btn-et-outline-danger"
                  onClick={() => onToggleWishlist(product)}
                  title={
                    isInWishlist
                      ? 'Retirer de la liste'
                      : 'Ajouter à la liste'
                  }
                >
                  <i
                    className={`bi ${
                      isInWishlist ? 'bi-heart-fill' : 'bi-heart'
                    } fs-5`}
                  ></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
