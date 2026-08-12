import React, { useRef } from 'react';

// Recommended mock products dataset (6 products)
const recommendedData = [
  {
    id: 101,
    name: 'AirPods Pro (2ᵉ génération) MagSafe',
    category: 'Audio',
    brand: 'Apple',
    price: 2890,
    oldPrice: 3200,
    discount: 10,
    rating: 5,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 102,
    name: 'Samsung Odyssey G7 Gaming 32" 240Hz',
    category: 'Moniteurs',
    brand: 'Samsung',
    price: 6490,
    oldPrice: 7200,
    discount: 10,
    rating: 4.8,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 103,
    name: 'Logitech MX Master 3S Wireless',
    category: 'Accessoires',
    brand: 'Logitech',
    price: 1190,
    oldPrice: null,
    discount: 0,
    rating: 5,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 104,
    name: 'JBL Charge 5 Enceinte Bluetooth',
    category: 'Audio',
    brand: 'JBL',
    price: 1790,
    oldPrice: 1990,
    discount: 10,
    rating: 4.7,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 105,
    name: 'Asus ROG Ally Z1 Extreme 512GB',
    category: 'Gaming',
    brand: 'Asus',
    price: 7990,
    oldPrice: 8900,
    discount: 11,
    rating: 4.9,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 106,
    name: 'iPad Air 11" M2 128GB Wi-Fi',
    category: 'Tablettes',
    brand: 'Apple',
    price: 7490,
    oldPrice: null,
    discount: 0,
    rating: 5,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=400'
  }
];

export default function RecommendedProducts({ onAddToCart, onToggleWishlist, onQuickView }) {
  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const formatPrice = (val) => {
    if (!val) return '';
    return new Intl.NumberFormat('fr-MA', {
      style: 'decimal',
      maximumFractionDigits: 0
    }).format(val) + ' DH';
  };

  return (
    <section className="recommended-section">
      <div className="section-header-row">
        <div>
          <span className="section-subtitle">Recommandations</span>
          <h2 className="section-main-title">Vous pourriez aussi aimer</h2>
        </div>
        <div className="slider-nav-btns">
          <button
            type="button"
            className="btn-slider-arrow"
            onClick={() => handleScroll('left')}
            title="Précédent"
            aria-label="Précédent"
          >
            <i className="bi bi-chevron-left"></i>
          </button>
          <button
            type="button"
            className="btn-slider-arrow"
            onClick={() => handleScroll('right')}
            title="Suivant"
            aria-label="Suivant"
          >
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>
      </div>

      {/* Horizontal Slider Track */}
      <div className="recommended-slider-track" ref={scrollRef}>
        {recommendedData.map((item) => (
          <div key={item.id} className="recommended-slider-item">
            <div className="et-product-card">
              {item.discount > 0 && (
                <div className="card-discount-badge">-{item.discount}%</div>
              )}
              
              <button
                type="button"
                className="card-wishlist-heart-btn"
                onClick={() => onToggleWishlist(item)}
                title="Ajouter aux favoris"
                style={{ color: '#adb5bd' }}
              >
                <i className="bi bi-heart"></i>
              </button>

              <div
                className="card-img-container"
                onClick={() => onQuickView(item)}
                style={{ cursor: 'pointer' }}
              >
                <img src={item.image} alt={item.name} loading="lazy" />
              </div>

              <div className="card-body-content">
                <div className="card-meta-tags">
                  <span className="card-category">{item.category}</span>
                  <span className="card-brand">{item.brand}</span>
                </div>

                <h3
                  className="card-title"
                  onClick={() => onQuickView(item)}
                  style={{ cursor: 'pointer' }}
                >
                  {item.name}
                </h3>

                <div className="card-rating-wrapper">
                  <div className="stars-gold">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                  </div>
                  <span className="rating-score">({item.rating})</span>
                </div>

                <div className="card-price-row">
                  <div>
                    <span className="current-price">{formatPrice(item.price)}</span>
                    {item.oldPrice && (
                      <span className="old-price">{formatPrice(item.oldPrice)}</span>
                    )}
                  </div>
                </div>

                <div className="card-actions-wrapper">
                  <button
                    type="button"
                    className="btn-add-cart"
                    onClick={() => onAddToCart(item)}
                  >
                    <i className="bi bi-cart-plus"></i>
                    <span>Ajouter</span>
                  </button>
                  <button
                    type="button"
                    className="btn-icon-action"
                    onClick={() => onQuickView(item)}
                    title="Aperçu rapide"
                  >
                    <i className="bi bi-eye"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
