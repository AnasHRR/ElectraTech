import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import './Wishlist.css';
import WishlistCard from './components/WishlistCard';
import RecommendedProducts from './components/RecommendedProducts';
import QuickViewModal from './components/QuickViewModal';

// Initial 12 Mock Wishlist Items (ElectraTech Catalog)
const initialWishlistItems = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max - 256GB Titane Naturel',
    category: 'Smartphones',
    brand: 'Apple',
    price: 14990,
    oldPrice: 15990,
    discount: 6,
    rating: 5,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-08-01'
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra 5G 512GB',
    category: 'Smartphones',
    brand: 'Samsung',
    price: 13990,
    oldPrice: 14990,
    discount: 7,
    rating: 5,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-08-03'
  },
  {
    id: 3,
    name: 'Sony WH-1000XM5 Réduction de Bruit',
    category: 'Audio',
    brand: 'Sony',
    price: 3490,
    oldPrice: 4200,
    discount: 15,
    rating: 4.9,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-08-04'
  },
  {
    id: 4,
    name: 'MacBook Pro 16" M3 Max 32GB RAM 1TB',
    category: 'Laptops',
    brand: 'Apple',
    price: 32000,
    oldPrice: 34500,
    discount: 7,
    rating: 5,
    stock: 'Out of Stock',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-07-28'
  },
  {
    id: 5,
    name: 'ASUS ROG Zephyrus G14 OLED Gaming',
    category: 'Gaming',
    brand: 'Asus',
    price: 18500,
    oldPrice: 20000,
    discount: 8,
    rating: 4.8,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-08-05'
  },
  {
    id: 6,
    name: 'Apple Watch Series 9 GPS + Cellular 45mm',
    category: 'Smartwatches',
    brand: 'Apple',
    price: 5200,
    oldPrice: 5800,
    discount: 10,
    rating: 4.7,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-08-02'
  },
  {
    id: 7,
    name: 'Lenovo ThinkPad X1 Carbon Gen 11 i7',
    category: 'Laptops',
    brand: 'Lenovo',
    price: 21000,
    oldPrice: 23500,
    discount: 10,
    rating: 4.6,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-07-25'
  },
  {
    id: 8,
    name: 'Dell XPS 15 9530 Core i9 32GB RTX 4060',
    category: 'Laptops',
    brand: 'Dell',
    price: 24900,
    oldPrice: 27000,
    discount: 8,
    rating: 4.9,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-07-30'
  },
  {
    id: 9,
    name: 'JBL Boombox 3 Enceinte Portable Bluetooth',
    category: 'Audio',
    brand: 'JBL',
    price: 4600,
    oldPrice: 5100,
    discount: 10,
    rating: 4.8,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-08-06'
  },
  {
    id: 10,
    name: 'Logitech G PRO X 2 LIGHTSPEED Wireless',
    category: 'Gaming',
    brand: 'Logitech',
    price: 2490,
    oldPrice: 2800,
    discount: 11,
    rating: 4.7,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-08-04'
  },
  {
    id: 11,
    name: 'HP Spectre x360 14 OLED Touchscreen',
    category: 'Laptops',
    brand: 'HP',
    price: 16900,
    oldPrice: 18500,
    discount: 9,
    rating: 4.7,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-07-29'
  },
  {
    id: 12,
    name: 'Sony PlayStation 5 Slim Édition Standard',
    category: 'Gaming',
    brand: 'Sony',
    price: 5890,
    oldPrice: 6490,
    discount: 9,
    rating: 5,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-08-07'
  }
];

// Featured Brands List
const featuredBrands = [
  { name: 'Apple', icon: 'bi-apple' },
  { name: 'Samsung', icon: 'bi-phone' },
  { name: 'Sony', icon: 'bi-controller' },
  { name: 'Dell', icon: 'bi-laptop' },
  { name: 'HP', icon: 'bi-display' },
  { name: 'Asus', icon: 'bi-cpu' },
  { name: 'JBL', icon: 'bi-speaker' },
  { name: 'Logitech', icon: 'bi-mouse2' },
  { name: 'Lenovo', icon: 'bi-pc-display' }
];

export default function Wishlist() {
  // Wishlist items state with localStorage integration
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('electratech_wishlist');
      return saved ? JSON.parse(saved) : initialWishlistItems;
    } catch {
      return initialWishlistItems;
    }
  });

  // Sort state
  const [sortBy, setSortBy] = useState('newest');

  // Quick View Modal state
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Toast Notification state
  const [toastMessage, setToastMessage] = useState(null);

  // Save to LocalStorage whenever wishlist changes
  useEffect(() => {
    try {
      localStorage.setItem('electratech_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error('Could not save wishlist to localStorage', e);
    }
  }, [wishlist]);

  // Show auto-dismissing toast message
  const triggerToast = (msg, icon = 'bi-check-circle-fill') => {
    setToastMessage({ msg, icon });
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Remove single product from wishlist
  const handleRemoveProduct = (id) => {
    const itemToRemove = wishlist.find((item) => item.id === id);
    setWishlist((prev) => prev.filter((item) => item.id !== id));
    triggerToast(
      `"${itemToRemove ? itemToRemove.name : 'Produit'}" a été retiré des favoris.`,
      'bi-trash3-fill'
    );
  };

  // Clear all items from wishlist
  const handleClearWishlist = () => {
    if (window.confirm('Voulez-vous vraiment vider toute votre liste de souhaits ?')) {
      setWishlist([]);
      triggerToast('Votre liste de souhaits a été entièrement vidée.', 'bi-trash3-fill');
    }
  };

  // Add item to cart
  const handleAddToCart = (product) => {
    try {
      const savedCart = localStorage.getItem('electratech_cart');
      const cart = savedCart ? JSON.parse(savedCart) : [];
      const existing = cart.find((item) => item.id === product.id);
      const qty = product.quantity || 1;

      if (existing) {
        existing.quantity += qty;
      } else {
        cart.push({ ...product, quantity: qty });
      }

      localStorage.setItem('electratech_cart', JSON.stringify(cart));
      triggerToast(`"${product.name}" a été ajouté à votre panier !`, 'bi-cart-check-fill');
    } catch {
      triggerToast(`"${product.name}" a été ajouté au panier.`, 'bi-cart-check-fill');
    }
  };

  // Move ALL items from wishlist to cart
  const handleMoveAllToCart = () => {
    if (wishlist.length === 0) return;
    
    const availableItems = wishlist.filter(
      (item) => item.stock === 'In Stock' || item.stock === 'En stock'
    );

    if (availableItems.length === 0) {
      triggerToast('Aucun produit disponible en stock à ajouter.', 'bi-exclamation-triangle-fill');
      return;
    }

    try {
      const savedCart = localStorage.getItem('electratech_cart');
      let cart = savedCart ? JSON.parse(savedCart) : [];

      availableItems.forEach((product) => {
        const existing = cart.find((item) => item.id === product.id);
        if (existing) {
          existing.quantity += 1;
        } else {
          cart.push({ ...product, quantity: 1 });
        }
      });

      localStorage.setItem('electratech_cart', JSON.stringify(cart));
      triggerToast(
        `${availableItems.length} produit(s) ont été transférés dans votre panier !`,
        'bi-bag-check-fill'
      );
    } catch (e) {
      triggerToast('Produits transférés au panier avec succès !', 'bi-bag-check-fill');
    }
  };

  // Toggle wishlist item from recommended or quickview
  const handleToggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      handleRemoveProduct(product.id);
    } else {
      setWishlist((prev) => [product, ...prev]);
      triggerToast(`"${product.name}" a été ajouté à vos favoris !`, 'bi-heart-fill');
    }
  };

  // Compare product trigger
  const handleCompareProduct = (product) => {
    triggerToast(`"${product.name}" a été ajouté au comparateur de prix.`, 'bi-arrow-left-right');
  };

  // Reset demo dataset (helper function)
  const handleResetDemoWishlist = () => {
    setWishlist(initialWishlistItems);
    triggerToast('Liste de démonstration réinitialisée (12 produits) !', 'bi-arrow-counterclockwise');
  };

  // Sorted Wishlist Products
  const sortedWishlist = useMemo(() => {
    const list = [...wishlist];
    switch (sortBy) {
      case 'price-low':
        return list.sort((a, b) => a.price - b.price);
      case 'price-high':
        return list.sort((a, b) => b.price - a.price);
      case 'rating':
        return list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      case 'newest':
      default:
        return list.sort(
          (a, b) => new Date(b.dateAdded || '2026-08-01') - new Date(a.dateAdded || '2026-08-01')
        );
    }
  }, [wishlist, sortBy]);

  return (
    <div className="wishlist-page-container">
      {/* ── 1. HERO SECTION ───────────────────────────────────────────────────── */}
      <section className="wishlist-hero-section">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Content */}
            <div className="col-lg-7 col-12">
              {/* Breadcrumb */}
              <nav className="wishlist-breadcrumb" aria-label="breadcrumb">
                <Link to="/">Accueil</Link>
                <span className="separator"><i className="bi bi-chevron-right"></i></span>
                <span className="active-page">Wishlist</span>
              </nav>

              {/* Small Category Badge */}
              <div className="wishlist-hero-badge">
                <i className="bi bi-heart-pulse-fill"></i>
                <span>MA LISTE DE SOUHAITS</span>
              </div>

              {/* Large Title */}
              <h1 className="wishlist-hero-title">
                Vos produits <span>favoris</span>
              </h1>

              {/* Description */}
              <p className="wishlist-hero-description">
                Enregistrez vos produits préférés et retrouvez-les facilement avant votre prochain achat.
              </p>
            </div>

            {/* Right Graphic Illustration */}
            <div className="col-lg-5 col-12 text-center">
              <div className="wishlist-hero-illustration">
                <div className="hero-glass-card">
                  <i className="bi bi-heart-fill main-heart"></i>
                  <span className="mt-2 fw-bold text-white fs-6">ElectraTech</span>
                  <div className="hero-floating-badge badge-top">
                    <i className="bi bi-lightning-charge-fill"></i> Best Tech
                  </div>
                  <div className="hero-floating-badge badge-bottom">
                    <i className="bi bi-star-fill"></i> Premium Selection
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. WISHLIST TOOLBAR ────────────────────────────────────────────────── */}
      <div className="container">
        <div className="wishlist-toolbar-wrapper">
          <div className="wishlist-toolbar-card">
            {/* Count Badge */}
            <div className="wishlist-counter-badge">
              <div className="heart-icon-wrapper">
                <i className="bi bi-heart-fill"></i>
              </div>
              <span>
                {wishlist.length} {wishlist.length <= 1 ? 'Produit enregistré' : 'Produits enregistrés'}
              </span>
            </div>

            {/* Action Controls */}
            <div className="wishlist-toolbar-actions">
              {/* Move All To Cart */}
              <button
                type="button"
                className="btn-et-primary"
                onClick={handleMoveAllToCart}
                disabled={wishlist.length === 0}
              >
                <i className="bi bi-cart-plus-fill"></i>
                <span>Tout ajouter au panier</span>
              </button>

              {/* Clear Wishlist */}
              {wishlist.length > 0 && (
                <button
                  type="button"
                  className="btn-et-outline-danger"
                  onClick={handleClearWishlist}
                >
                  <i className="bi bi-trash3"></i>
                  <span>Vider la liste</span>
                </button>
              )}

              {/* Reset Demo button if list emptied */}
              {wishlist.length < initialWishlistItems.length && (
                <button
                  type="button"
                  className="btn-et-outline-danger"
                  onClick={handleResetDemoWishlist}
                  title="Restaurer les 12 produits démo"
                  style={{ borderColor: '#6c757d', color: '#495057' }}
                >
                  <i className="bi bi-arrow-counterclockwise"></i>
                  <span>Démo (12)</span>
                </button>
              )}

              {/* Sort Dropdown */}
              <div className="et-select-wrapper">
                <select
                  className="et-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Trier la liste de souhaits"
                >
                  <option value="newest">Plus récents</option>
                  <option value="price-low">Prix : Croissant</option>
                  <option value="price-high">Prix : Décroissant</option>
                  <option value="rating">Mieux notés</option>
                </select>
                <i className="bi bi-chevron-down"></i>
              </div>
            </div>
          </div>
        </div>

        {/* ── 3. WISHLIST PRODUCTS GRID ─────────────────────────────────────────── */}
        {sortedWishlist.length > 0 ? (
          <div className="row">
            {sortedWishlist.map((product) => (
              <WishlistCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onRemove={handleRemoveProduct}
                onQuickView={(p) => setQuickViewProduct(p)}
                onCompare={handleCompareProduct}
              />
            ))}
          </div>
        ) : (
          /* ── 4. EMPTY WISHLIST SECTION ──────────────────────────────────────── */
          <div className="empty-wishlist-card">
            <div className="empty-heart-icon-wrapper">
              <i className="bi bi-heartbreak-fill"></i>
            </div>
            <h2 className="empty-wishlist-title">
              Votre liste de souhaits est vide
            </h2>
            <p className="empty-wishlist-text">
              Ajoutez vos produits préférés pour les retrouver rapidement et finaliser vos achats en toute simplicité.
            </p>
            <div className="empty-actions-row">
              <Link to="/boutique" className="btn-et-primary text-decoration-none">
                <i className="bi bi-shop"></i>
                <span>Découvrir la boutique</span>
              </Link>
              <button
                type="button"
                className="btn-et-outline-danger"
                onClick={handleResetDemoWishlist}
              >
                <i className="bi bi-arrow-counterclockwise"></i>
                <span>Charger 12 produits exemple</span>
              </button>
            </div>
          </div>
        )}

        {/* ── 5. RECOMMENDED PRODUCTS ─────────────────────────────────────────── */}
        <RecommendedProducts
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(p) => setQuickViewProduct(p)}
        />

        {/* ── 6. FEATURED BRANDS ───────────────────────────────────────────────── */}
        <section className="brands-section">
          <h3 className="brands-title">Marques de prestige disponibles chez ElectraTech</h3>
          <div className="brands-marquee-container">
            <div className="brands-marquee-track">
              {featuredBrands.concat(featuredBrands).map((brand, idx) => (
                <div key={idx} className="brand-item">
                  <i className={`bi ${brand.icon}`}></i>
                  <span>{brand.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 7. CUSTOMER BENEFITS ────────────────────────────────────────────── */}
        <section className="benefits-section">
          <div className="row g-4">
            <div className="col-lg-3 col-md-6 col-12">
              <div className="benefit-card">
                <div className="benefit-icon-wrapper">
                  <i className="bi bi-truck"></i>
                </div>
                <div>
                  <h4 className="benefit-title">Livraison gratuite</h4>
                  <p className="benefit-desc">
                    Livraison express offerte sur toutes vos commandes au Maroc.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-12">
              <div className="benefit-card">
                <div className="benefit-icon-wrapper">
                  <i className="bi bi-arrow-repeat"></i>
                </div>
                <div>
                  <h4 className="benefit-title">Retour facile</h4>
                  <p className="benefit-desc">
                    Retours et échanges simples sous 30 jours sans justification.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-12">
              <div className="benefit-card">
                <div className="benefit-icon-wrapper">
                  <i className="bi bi-shield-lock-fill"></i>
                </div>
                <div>
                  <h4 className="benefit-title">Paiement sécurisé</h4>
                  <p className="benefit-desc">
                    Transactions 100% sécurisées avec cryptage SSL de pointe.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-12">
              <div className="benefit-card">
                <div className="benefit-icon-wrapper">
                  <i className="bi bi-trophy-fill"></i>
                </div>
                <div>
                  <h4 className="benefit-title">Garantie 1 an</h4>
                  <p className="benefit-desc">
                    Tous nos appareils électroniques disposent d'une garantie officielle.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── 8. TOAST NOTIFICATION ────────────────────────────────────────────── */}
      {toastMessage && (
        <div className="et-toast" role="alert">
          <i className={`bi ${toastMessage.icon}`}></i>
          <span>{toastMessage.msg}</span>
        </div>
      )}

      {/* ── 9. QUICK VIEW MODAL ──────────────────────────────────────────────── */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
          isInWishlist={wishlist.some((item) => item.id === quickViewProduct.id)}
          onToggleWishlist={handleToggleWishlist}
        />
      )}
    </div>
  );
}
