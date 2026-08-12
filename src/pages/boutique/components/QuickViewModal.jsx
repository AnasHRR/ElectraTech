import React, { useState } from 'react';

const QuickViewModal = ({ product, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const isAvailable = product.stock !== 'Out of Stock';

  const formatPrice = (val) => {
    if (!val) return '';
    return val.toLocaleString('fr-MA') + ' MAD';
  };

  const handleAddToCart = () => {
    if (!isAvailable) return;
    try {
      const saved = localStorage.getItem('electratech_cart');
      let cart = saved ? JSON.parse(saved) : [];
      const existing = cart.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        cart.push({ ...product, quantity });
      }
      localStorage.setItem('electratech_cart', JSON.stringify(cart));
      setAdded(true);
      setTimeout(() => {
        setAdded(false);
        onClose();
      }, 1200);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      {/* Modal Backdrop */}
      <div
        className="modal-backdrop fade show"
        style={{ zIndex: 1040, backgroundColor: 'rgba(17, 17, 17, 0.7)', backdropFilter: 'blur(8px)' }}
        onClick={onClose}
      ></div>

      {/* Modal Dialog */}
      <div
        className="modal fade show d-block p-0"
        tabIndex="-1"
        style={{ zIndex: 1050 }}
        aria-modal="true"
        role="dialog"
      >
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
          <div className="modal-content premium-modal animate-zoom">
            <div className="modal-header">
              <button
                type="button"
                className="btn-close shadow-none"
                onClick={onClose}
                aria-label="Fermer"
              ></button>
            </div>
            <div className="modal-body">
              <div className="row g-4 align-items-center">
                {/* Image Column */}
                <div className="col-12 col-md-6 text-center modal-img-container">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="img-fluid"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&q=80&w=400';
                    }}
                  />
                </div>

                {/* Info Column */}
                <div className="col-12 col-md-6">
                  <div className="product-category-brand mb-2">
                    <span className="product-category">{product.category}</span>
                    <span className="product-brand-tag">{product.brand}</span>
                  </div>

                  <h3 className="modal-product-title">{product.name}</h3>

                  <div className="product-rating mb-3">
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
                    <span className="rating-score">
                      ({product.rating || 5}.0 - 150 avis vérifiés)
                    </span>
                    <span
                      className={`badge-stock ms-2 ${
                        isAvailable ? 'in-stock' : 'out-stock'
                      }`}
                    >
                      {isAvailable ? 'En stock' : 'Rupture de stock'}
                    </span>
                  </div>

                  <div className="d-flex align-items-baseline gap-2 mb-3">
                    <h2 className="product-price mb-0 text-danger fw-extrabold fs-2">
                      {formatPrice(product.price * quantity)}
                    </h2>
                    {product.oldPrice && (
                      <span className="product-old-price fs-6">
                        {formatPrice(product.oldPrice * quantity)}
                      </span>
                    )}
                  </div>

                  <p className="text-muted mb-4 small leading-relaxed">
                    Découvrez une technologie de pointe avec le {product.name}. Conçu pour vous offrir une expérience utilisateur exceptionnelle avec des performances de premier ordre, une autonomie remarquable et une garantie officielle 12 mois.
                  </p>

                  {/* Quantity Controller & Add to Cart */}
                  <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center gap-3 mb-4">
                    <div className="input-group" style={{ maxWidth: '130px' }}>
                      <button
                        className="btn btn-outline-secondary font-bold"
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      >
                        -
                      </button>
                      <input
                        type="text"
                        className="form-control text-center fw-bold"
                        value={quantity}
                        readOnly
                      />
                      <button
                        className="btn btn-outline-secondary font-bold"
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="btn btn-primary-custom flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                      onClick={handleAddToCart}
                      disabled={!isAvailable}
                    >
                      <i className={`bi ${added ? 'bi-check-lg' : 'bi-cart-plus'} fs-5`}></i>
                      <span>{added ? 'Produit ajouté !' : isAvailable ? 'Ajouter au panier' : 'Rupture de stock'}</span>
                    </button>
                  </div>

                  {/* Trust Badges */}
                  <div className="d-flex flex-wrap gap-3 text-muted small fw-bold pt-2 border-top">
                    <span>
                      <i className="bi bi-truck text-danger me-1"></i> Livraison Express 24/48H
                    </span>
                    <span>
                      <i className="bi bi-shield-check text-danger me-1"></i> Garantie Officielle 1 An
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QuickViewModal;
