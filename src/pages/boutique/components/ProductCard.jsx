import React, { useState } from 'react';

const ProductCard = ({ product, onView, viewMode = 'grid' }) => {
  const [isWishlist, setIsWishlist] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlist(!isWishlist);

    try {
      const saved = localStorage.getItem('electratech_wishlist');
      let wishlist = saved ? JSON.parse(saved) : [];
      if (!isWishlist) {
        if (!wishlist.some((item) => item.id === product.id)) {
          wishlist.push(product);
        }
      } else {
        wishlist = wishlist.filter((item) => item.id !== product.id);
      }
      localStorage.setItem('electratech_wishlist', JSON.stringify(wishlist));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stock === 'Out of Stock') return;

    try {
      const saved = localStorage.getItem('electratech_cart');
      let cart = saved ? JSON.parse(saved) : [];
      const existing = cart.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ ...product, quantity: 1 });
      }
      localStorage.setItem('electratech_cart', JSON.stringify(cart));
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const formatPrice = (val) => {
    if (!val) return '';
    return val.toLocaleString('fr-MA') + ' MAD';
  };

  const isAvailable = product.stock !== 'Out of Stock';

  // Render Horizontal List View
  if (viewMode === 'list') {
    return (
      <div className="product-card list-view-card">
        {/* Discount & Stock Badges */}
        <div className="product-badges">
          {product.discount > 0 && (
            <span className="badge-discount">-{product.discount}%</span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          className={`btn-wishlist ${isWishlist ? 'active' : ''}`}
          onClick={handleWishlist}
          title="Ajouter aux favoris"
          aria-label="Wishlist"
        >
          <i className={`bi ${isWishlist ? 'bi-heart-fill' : 'bi-heart'}`}></i>
        </button>

        {/* Product Image */}
        <div className="product-image-wrapper" onClick={() => onView(product)}>
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
            loading="lazy"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&q=80&w=400';
            }}
          />
        </div>

        {/* Info Column */}
        <div className="product-info-wrapper">
          <div className="product-category-brand">
            <span className="product-category">{product.category}</span>
            <span className="product-brand-tag">{product.brand}</span>
          </div>

          <h3 className="product-name" onClick={() => onView(product)}>
            {product.name}
          </h3>

          <div className="product-rating">
            {[...Array(5)].map((_, i) => (
              <i
                key={i}
                className={`bi ${
                  i < Math.floor(product.rating || 5)
                    ? 'bi-star-fill'
                    : 'bi-star'
                }`}
              ></i>
            ))}
            <span className="rating-score">({product.rating || 5}.0)</span>
            <span className={`badge-stock ms-3 ${isAvailable ? 'in-stock' : 'out-stock'}`}>
              {isAvailable ? 'En stock' : 'Rupture'}
            </span>
          </div>

          <div className="product-price-wrapper">
            <div>
              <span className="product-price">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <span className="product-old-price">{formatPrice(product.oldPrice)}</span>
              )}
            </div>

            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className="btn-action"
                onClick={() => onView(product)}
                title="Aperçu rapide"
              >
                <i className="bi bi-eye"></i>
              </button>
              <button
                type="button"
                className="btn-add-cart"
                onClick={handleAddToCart}
                disabled={!isAvailable}
              >
                <i className={`bi ${addedToCart ? 'bi-check-lg' : 'bi-cart-plus'}`}></i>
                <span>{addedToCart ? 'Ajouté !' : isAvailable ? 'Ajouter au panier' : 'Épuisé'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Grid View Card (Default)
  return (
    <div className="product-card">
      {/* Badges */}
      <div className="product-badges">
        {product.discount > 0 && (
          <span className="badge-discount">-{product.discount}%</span>
        )}
      </div>

      {/* Wishlist Heart */}
      <button
        type="button"
        className={`btn-wishlist ${isWishlist ? 'active' : ''}`}
        onClick={handleWishlist}
        title="Ajouter aux favoris"
        aria-label="Wishlist"
      >
        <i className={`bi ${isWishlist ? 'bi-heart-fill' : 'bi-heart'}`}></i>
      </button>

      {/* Image Wrapper */}
      <div className="product-image-wrapper" onClick={() => onView(product)}>
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&q=80&w=400';
          }}
        />

        {/* Hover Action Overlay Buttons */}
        <div className="product-actions">
          <button
            type="button"
            className="btn-action"
            onClick={() => onView(product)}
            title="Aperçu rapide"
          >
            <i className="bi bi-eye"></i>
          </button>
          <button
            type="button"
            className="btn-action"
            title="Comparer"
            onClick={(e) => {
              e.stopPropagation();
              alert(`"${product.name}" ajouté au comparateur de prix.`);
            }}
          >
            <i className="bi bi-arrow-left-right"></i>
          </button>
        </div>
      </div>

      {/* Category & Brand */}
      <div className="product-category-brand">
        <span className="product-category">{product.category}</span>
        <span className="product-brand-tag">{product.brand}</span>
      </div>

      {/* Product Name */}
      <h3 className="product-name" onClick={() => onView(product)} title={product.name}>
        {product.name}
      </h3>

      {/* Rating */}
      <div className="product-rating">
        {[...Array(5)].map((_, i) => (
          <i
            key={i}
            className={`bi ${
              i < Math.floor(product.rating || 5) ? 'bi-star-fill' : 'bi-star'
            }`}
          ></i>
        ))}
        <span className="rating-score">({product.rating || 5}.0)</span>
      </div>

      {/* Price & Add To Cart Footer */}
      <div className="product-price-wrapper">
        <div>
          <span className="product-price">{formatPrice(product.price)}</span>
          {product.oldPrice && (
            <div className="product-old-price">{formatPrice(product.oldPrice)}</div>
          )}
        </div>

        <button
          type="button"
          className="btn-add-cart"
          onClick={handleAddToCart}
          disabled={!isAvailable}
          title={isAvailable ? 'Ajouter au panier' : 'Produit en rupture'}
        >
          <i className={`bi ${addedToCart ? 'bi-check-lg' : 'bi-cart-plus'}`}></i>
          <span>{addedToCart ? 'Ajouté !' : isAvailable ? 'Ajouter' : 'Épuisé'}</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
