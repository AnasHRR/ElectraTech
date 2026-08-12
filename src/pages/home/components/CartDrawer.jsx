import { useState } from "react";
import "../styles/CartDrawer.css";

/* ─── Demo Cart Data ────────────────────────────────────────── */
const initialCartItems = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    category: "Smartphones",
    image: "./images/products/iphone.png",
    price: 12999,
    oldPrice: 14999,
    qty: 1,
  },
  {
    id: 2,
    name: "Sony WH-1000XM5",
    category: "Audio",
    image: "./images/products/headphone.png",
    price: 3499,
    oldPrice: 3999,
    qty: 2,
  },
];

const FREE_SHIPPING_THRESHOLD = 20000; // 20,000 MAD

/* ─── Format price with spaces ──────────────────────────────── */
function formatPrice(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/* ═══════════════════════════════════════════════════════════════
   CART DRAWER COMPONENT
═══════════════════════════════════════════════════════════════ */

export default function CartDrawer({ isOpen, onClose }) {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [coupon, setCoupon] = useState("");
  const [removingId, setRemovingId] = useState(null);

  /* ─── Computed values ─────────────────────────────────────── */
  const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const savings = cartItems.reduce(
    (sum, item) => sum + (item.oldPrice - item.price) * item.qty,
    0
  );
  const shippingFree = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingProgress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;

  /* ─── Handlers ────────────────────────────────────────────── */

  const updateQty = (id, delta) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      setRemovingId(null);
    }, 350);
  };

  const handleCoupon = () => {
    if (coupon.trim()) {
      alert(`Code promo "${coupon}" appliqué !`);
      setCoupon("");
    }
  };

  /* ─── Render ──────────────────────────────────────────────── */
  return (
    <>
      {/* Backdrop Overlay */}
      <div
        className={`cart-overlay ${isOpen ? "active" : ""}`}
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className={`cart-drawer ${isOpen ? "active" : ""}`}>
        {/* ── Header ─────────────────────────────────────────── */}
        <div className="cart-drawer-header">
          <div className="cart-drawer-title">
            <i className="bi bi-bag-check"></i>
            <h3>Mon Panier</h3>
            <span className="cart-count-badge">{totalItems}</span>
          </div>
          <button
            className="cart-drawer-close"
            onClick={onClose}
            aria-label="Fermer le panier"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        {cartItems.length > 0 ? (
          <>
            {/* ── Shipping Progress ────────────────────────────── */}
            <div className="cart-shipping-progress">
              <div className={`shipping-text ${shippingFree ? "complete" : ""}`}>
                <i className={`bi ${shippingFree ? "bi-check-circle-fill" : "bi-truck"}`}></i>
                {shippingFree ? (
                  <span>Félicitations ! Vous bénéficiez de la <strong>livraison gratuite</strong></span>
                ) : (
                  <span>
                    Plus que <strong>{formatPrice(remaining)} MAD</strong> pour la livraison gratuite
                  </span>
                )}
              </div>
              <div className="shipping-bar">
                <div
                  className={`shipping-bar-fill ${shippingFree ? "complete" : ""}`}
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            {/* ── Cart Items ───────────────────────────────────── */}
            <div className="cart-drawer-items">
              {cartItems.map((item) => (
                <div
                  className={`cart-item ${removingId === item.id ? "removing" : ""}`}
                  key={item.id}
                >
                  {/* Image */}
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  {/* Details */}
                  <div className="cart-item-details">
                    <div className="cart-item-top">
                      <div>
                        <p className="cart-item-name">{item.name}</p>
                        <span className="cart-item-category">{item.category}</span>
                      </div>
                      <button
                        className="cart-item-remove"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Supprimer ${item.name}`}
                      >
                        <i className="bi bi-trash3"></i>
                      </button>
                    </div>

                    <div className="cart-item-bottom">
                      {/* Quantity */}
                      <div className="cart-qty-control">
                        <button
                          className="cart-qty-btn"
                          onClick={() => updateQty(item.id, -1)}
                          aria-label="Diminuer la quantité"
                        >
                          −
                        </button>
                        <span className="cart-qty-value">{item.qty}</span>
                        <button
                          className="cart-qty-btn"
                          onClick={() => updateQty(item.id, 1)}
                          aria-label="Augmenter la quantité"
                        >
                          +
                        </button>
                      </div>

                      {/* Price */}
                      <div className="cart-item-price">
                        {formatPrice(item.price * item.qty)} MAD
                        {item.oldPrice > item.price && (
                          <span>{formatPrice(item.oldPrice * item.qty)} MAD</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Coupon ───────────────────────────────────────── */}
            <div className="cart-coupon">
              <div className="cart-coupon-input">
                <input
                  type="text"
                  placeholder="Code promo..."
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleCoupon()}
                />
                <button className="cart-coupon-btn" onClick={handleCoupon}>
                  Appliquer
                </button>
              </div>
            </div>

            {/* ── Footer / Summary ─────────────────────────────── */}
            <div className="cart-drawer-footer">
              <div className="cart-summary">
                <div className="cart-summary-row">
                  <span>Sous-total</span>
                  <span>{formatPrice(subtotal)} MAD</span>
                </div>

                {savings > 0 && (
                  <div className="cart-summary-row">
                    <span>Économies</span>
                    <span style={{ color: "#16a34a", fontWeight: 600 }}>
                      −{formatPrice(savings)} MAD
                    </span>
                  </div>
                )}

                <div className="cart-summary-row">
                  <span>Livraison</span>
                  {shippingFree ? (
                    <span className="free-tag">Gratuite</span>
                  ) : (
                    <span>Calculée à la caisse</span>
                  )}
                </div>

                <div className="cart-summary-row total">
                  <span>Total</span>
                  <span className="cart-total-price">
                    {formatPrice(subtotal)} MAD
                  </span>
                </div>
              </div>

              <div className="cart-actions">
                <button className="cart-checkout-btn">
                  <i className="bi bi-lock-fill"></i>
                  Passer la commande
                  <i className="bi bi-arrow-right"></i>
                </button>

                <button className="cart-continue-btn" onClick={onClose}>
                  <i className="bi bi-arrow-left"></i>
                  Continuer mes achats
                </button>
              </div>

              <div className="cart-secure">
                <i className="bi bi-shield-lock-fill"></i>
                <span>Paiement 100% sécurisé — SSL</span>
              </div>
            </div>
          </>
        ) : (
          /* ── Empty Cart State ──────────────────────────────── */
          <div className="cart-empty">
            <div className="cart-empty-icon">
              <i className="bi bi-cart-x"></i>
            </div>
            <h4>Votre panier est vide</h4>
            <p>
              Parcourez notre boutique et découvrez
              <br />
              nos produits électroniques premium.
            </p>
            <button className="cart-empty-btn" onClick={onClose}>
              <i className="bi bi-shop"></i>
              Découvrir la boutique
            </button>
          </div>
        )}
      </div>
    </>
  );
}
