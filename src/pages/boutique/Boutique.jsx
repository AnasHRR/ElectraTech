import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import './Boutique.css';
import SidebarFilter from './components/SidebarFilter';
import ProductCard from './components/ProductCard';
import QuickViewModal from './components/QuickViewModal';

// Mock Products Catalog (ElectraTech)
const mockProducts = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max - 256GB Titanium',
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
    name: 'Samsung Galaxy S24 Ultra - AI Enabled 512GB',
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
    name: 'Sony WH-1000XM5 Noise Cancelling Wireless',
    category: 'Audio',
    brand: 'Sony',
    price: 3490,
    oldPrice: 4200,
    discount: 15,
    rating: 4,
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
    name: 'ASUS ROG Zephyrus G14 OLED Gaming Laptop',
    category: 'Gaming',
    brand: 'Asus',
    price: 18500,
    oldPrice: 20000,
    discount: 7,
    rating: 4.8,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-08-05'
  },
  {
    id: 6,
    name: 'Apple Watch Series 9 GPS + Cellular 45mm',
    category: 'Smart Watches',
    brand: 'Apple',
    price: 5200,
    oldPrice: 5800,
    discount: 10,
    rating: 5,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-08-02'
  },
  {
    id: 7,
    name: 'Lenovo ThinkPad X1 Carbon Gen 11 i7 16GB',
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
    name: 'Xiaomi 13 Pro 5G Leica Camera 256GB',
    category: 'Smartphones',
    brand: 'Xiaomi',
    price: 9500,
    oldPrice: 10500,
    discount: 9,
    rating: 4.7,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351cb31b?auto=format&fit=crop&q=80&w=400',
    dateAdded: '2026-07-29'
  }
];

const brandsList = [
  { name: 'Apple', icon: 'bi-apple' },
  { name: 'Samsung', icon: 'bi-phone' },
  { name: 'Sony', icon: 'bi-controller' },
  { name: 'Dell', icon: 'bi-laptop' },
  { name: 'HP', icon: 'bi-display' },
  { name: 'Lenovo', icon: 'bi-pc-display' },
  { name: 'Asus', icon: 'bi-cpu' },
  { name: 'Logitech', icon: 'bi-mouse2' },
  { name: 'JBL', icon: 'bi-speaker' }
];

const Boutique = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sortOption, setSortOption] = useState('Plus récents');
  const [viewMode, setViewMode] = useState('grid');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(35000);
  const [minRating, setMinRating] = useState(0);
  const [stockFilter, setStockFilter] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Category Toggle Handler
  const handleCategoryChange = (catId, checked) => {
    if (checked) {
      setSelectedCategories((prev) => [...prev, catId]);
    } else {
      setSelectedCategories((prev) => prev.filter((c) => c !== catId));
    }
  };

  // Brand Toggle Handler
  const handleBrandChange = (brandId, checked) => {
    if (checked) {
      setSelectedBrands((prev) => [...prev, brandId]);
    } else {
      setSelectedBrands((prev) => prev.filter((b) => b !== brandId));
    }
  };

  // Reset Filters Handler
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMaxPrice(35000);
    setMinRating(0);
    setStockFilter('all');
    setSortOption('Plus récents');
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return mockProducts.filter((product) => {
      // Search
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesCategory = product.category.toLowerCase().includes(query);
        const matchesBrand = product.brand.toLowerCase().includes(query);
        if (!matchesName && !matchesCategory && !matchesBrand) return false;
      }

      // Categories
      if (selectedCategories.length > 0) {
        if (!selectedCategories.includes(product.category)) return false;
      }

      // Brands
      if (selectedBrands.length > 0) {
        if (!selectedBrands.includes(product.brand)) return false;
      }

      // Price
      if (product.price > maxPrice) return false;

      // Rating
      if (minRating > 0 && (product.rating || 5) < minRating) return false;

      // Stock
      if (stockFilter === 'instock' && product.stock === 'Out of Stock') return false;

      return true;
    }).sort((a, b) => {
      switch (sortOption) {
        case 'Prix : croissant':
          return a.price - b.price;
        case 'Prix : décroissant':
          return b.price - a.price;
        case 'Mieux notés':
        case 'Popularité':
          return (b.rating || 0) - (a.rating || 0);
        case 'Plus récents':
        default:
          return new Date(b.dateAdded || '2026-08-01') - new Date(a.dateAdded || '2026-08-01');
      }
    });
  }, [searchQuery, selectedCategories, selectedBrands, maxPrice, minRating, stockFilter, sortOption]);

  return (
    <div className="boutique-page">
      {/* ── 1. HERO SHOP SECTION ────────────────────────────────────────────── */}
      <div className="container">
        <section className="boutique-hero animate-fade-up">
          <div className="row align-items-center px-3 px-md-4 px-lg-5">
            <div className="col-lg-6 z-2 text-center text-lg-start">
              {/* Breadcrumb */}
              <nav className="breadcrumb d-flex justify-content-center justify-content-lg-start" aria-label="breadcrumb">
                <Link to="/">Accueil</Link>
                <span className="mx-1">&gt;</span>
                <span className="text-white fw-semibold">Boutique</span>
              </nav>

              {/* Subtitle Badge */}
              <div className="boutique-hero-subtitle">
                <i className="bi bi-lightning-charge-fill"></i> NOS PRODUITS PREMIUM
              </div>

              {/* Large Title */}
              <h1 className="boutique-hero-title">
                Découvrez les meilleures <span>technologies</span>
              </h1>

              {/* Description */}
              <p className="boutique-hero-desc mx-auto mx-lg-0">
                Trouvez les derniers smartphones, ordinateurs portables, accessoires et matériel gaming avec des prix exclusifs et une livraison rapide partout au Maroc.
              </p>

              {/* Hero Search Box */}
              <div className="hero-search-box mx-auto mx-lg-0">
                <i className="bi bi-search me-2 text-muted"></i>
                <input
                  type="text"
                  placeholder="Rechercher un modèle, une marque..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="button" className="btn-primary-custom">
                  Explorer
                </button>
              </div>

              {/* Quick Category Pills */}
              <div className="hero-category-pills">
                {['Tous', 'Smartphones', 'Laptops', 'Audio', 'Gaming'].map((cat) => {
                  const isActive = (cat === 'Tous' && selectedCategories.length === 0) || selectedCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      className={`hero-pill ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        if (cat === 'Tous') {
                          setSelectedCategories([]);
                        } else {
                          setSelectedCategories([cat]);
                        }
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hero Image Graphic */}
            <div className="col-lg-6 hero-img-container text-center mt-4 mt-lg-0">
              <img
                src="https://images.unsplash.com/photo-1550009158-9ebf6e17a0ea?auto=format&fit=crop&q=80&w=800"
                alt="Produits High Tech ElectraTech"
                className="img-fluid boutique-hero-img"
              />
              <div className="hero-floating-glass-card d-none d-sm-flex">
                <i className="bi bi-shield-check"></i>
                <div className="text-start">
                  <div className="fw-bold text-white fs-6">Produits 100% Authentiques</div>
                  <div className="text-muted small">Garantie constructeur 12 mois</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── MAIN CONTENT AREA ────────────────────────────────────────────────── */}
      <div className="container mt-4 mt-lg-5">
        <div className="row">
          {/* ── 3. LEFT SIDEBAR FILTER ───────────────────────────────────────── */}
          <div className="col-lg-3">
            <SidebarFilter
              isOpen={isSidebarOpen}
              onClose={() => setIsSidebarOpen(false)}
              selectedCategories={selectedCategories}
              onCategoryChange={handleCategoryChange}
              selectedBrands={selectedBrands}
              onBrandChange={handleBrandChange}
              priceRange={maxPrice}
              onPriceChange={setMaxPrice}
              selectedRating={minRating}
              onRatingChange={setMinRating}
              stockFilter={stockFilter}
              onStockChange={setStockFilter}
              onReset={handleResetFilters}
            />
          </div>

          {/* MAIN PRODUCTS GRID & TOOLBAR */}
          <div className="col-lg-9 boutique-main-content">
            {/* Filter Toggle Button for Tablet & Mobile */}
            <div className="d-lg-none mb-3">
              <button
                type="button"
                className="btn btn-dark w-100 d-flex align-items-center justify-content-center gap-2 py-2.5 rounded-pill shadow-sm"
                onClick={() => setIsSidebarOpen(true)}
              >
                <i className="bi bi-funnel-fill text-danger"></i>
                <span className="fw-bold">Filtrer les produits</span>
                {selectedCategories.length + selectedBrands.length > 0 && (
                  <span className="badge bg-danger rounded-pill">
                    {selectedCategories.length + selectedBrands.length}
                  </span>
                )}
              </button>
            </div>

            {/* ── 2. SHOP TOOLBAR ────────────────────────────────────────────── */}
            <div className="shop-toolbar animate-fade-left d-flex flex-column flex-sm-row flex-wrap justify-content-between align-items-sm-center gap-3">
              <div className="toolbar-counter text-center text-sm-start">
                <span className="count-badge">{filteredProducts.length}</span>
                <span>{filteredProducts.length <= 1 ? 'produit trouvé' : 'produits trouvés'}</span>
              </div>

              <div className="d-flex flex-column flex-sm-row align-items-center gap-3 toolbar-controls w-100 w-sm-auto">
                {/* Sort Dropdown */}
                <div className="toolbar-select-wrapper w-100 w-sm-auto">
                  <select
                    className="toolbar-select"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    aria-label="Trier les produits"
                  >
                    <option value="Plus récents">Plus récents</option>
                    <option value="Popularité">Popularité</option>
                    <option value="Prix : croissant">Prix : croissant</option>
                    <option value="Prix : décroissant">Prix : décroissant</option>
                    <option value="Mieux notés">Mieux notés</option>
                  </select>
                  <i className="bi bi-chevron-down"></i>
                </div>

                {/* View Mode Toggle */}
                <div className="view-buttons d-flex gap-2">
                  <button
                    type="button"
                    className={`btn ${viewMode === 'grid' ? 'active' : ''}`}
                    onClick={() => setViewMode('grid')}
                    title="Affichage en grille"
                    aria-label="Grille"
                  >
                    <i className="bi bi-grid-fill"></i>
                  </button>
                  <button
                    type="button"
                    className={`btn ${viewMode === 'list' ? 'active' : ''}`}
                    onClick={() => setViewMode('list')}
                    title="Affichage en liste"
                    aria-label="Liste"
                  >
                    <i className="bi bi-list-ul"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* ── 4. PRODUCTS GRID / LIST ────────────────────────────────────── */}
            {filteredProducts.length > 0 ? (
              <div className="row g-3 g-md-4 product-grid-row">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className={`product-grid-col ${
                      viewMode === 'list'
                        ? 'col-12'
                        : 'col-12 col-sm-6 col-md-4 col-lg-4 col-xl-3'
                    }`}
                    style={{ animationDelay: `${(index % 4 + 1) * 0.08}s` }}
                  >
                    <ProductCard
                      product={product}
                      onView={setSelectedProduct}
                      viewMode={viewMode}
                    />
                  </div>
                ))}
              </div>
            ) : (
              /* No Products Found State */
              <div className="text-center py-5 bg-white rounded-4 shadow-sm border border-light">
                <i className="bi bi-search fs-1 text-danger mb-3 d-block"></i>
                <h4 className="fw-bold text-dark">Aucun produit ne correspond à vos critères</h4>
                <p className="text-muted mb-4">Essayer de modifier vos filtres ou de réinitialiser la recherche.</p>
                <button
                  type="button"
                  className="btn btn-outline-danger rounded-pill px-4 py-2 fw-bold"
                  onClick={handleResetFilters}
                >
                  <i className="bi bi-arrow-counterclockwise me-1"></i> Réinitialiser les filtres
                </button>
              </div>
            )}

            {/* ── 5. PAGINATION ─────────────────────────────────────────────── */}
            <div className="d-flex justify-content-center mt-4 mt-lg-5">
              <ul className="pagination custom-pagination flex-wrap justify-content-center">
                <li className="page-item disabled">
                  <span className="page-link">
                    <i className="bi bi-chevron-left me-1"></i>
                    <span className="d-none d-sm-inline">Précédent</span>
                  </span>
                </li>
                <li className="page-item active" aria-current="page">
                  <span className="page-link">1</span>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#!">2</a>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#!">3</a>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#!">
                    <span className="d-none d-sm-inline me-1">Suivant</span>
                    <i className="bi bi-chevron-right"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ── 6. FEATURED BRANDS MARQUEE ───────────────────────────────────────── */}
      <div className="container">
        <section className="brands-section animate-fade-up">
          <h3 className="brands-title">Marques officielles disponibles chez ElectraTech</h3>
          <div className="brands-marquee-container">
            <div className="brands-marquee-track">
              {brandsList.concat(brandsList).map((brand, i) => (
                <div key={i} className="brand-item">
                  <i className={`bi ${brand.icon}`}></i>
                  <span>{brand.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── 7. SPECIAL OFFER BANNER ──────────────────────────────────────────── */}
      <div className="container">
        <section className="special-offer-banner animate-fade-right">
          <div className="special-offer-content text-center text-md-start">
            <div className="special-offer-badge">
              <i className="bi bi-fire"></i> OFFRE LIMITÉE
            </div>
            <h2 className="special-offer-title">Jusqu'à 50% de Réduction</h2>
            <p className="special-offer-desc">
              Équipez-vous avec le meilleur matériel high-tech et gaming. Profitez de ventes flash exclusives valables jusqu'à épuisement des stocks !
            </p>
            <button
              type="button"
              className="btn btn-light rounded-pill px-4 py-3 fw-bold text-dark shadow-lg d-inline-flex align-items-center gap-2"
            >
              <span>Acheter Maintenant</span>
              <i className="bi bi-arrow-right-short fs-4"></i>
            </button>
          </div>
          <img
            src="https://images.unsplash.com/photo-1600003014608-c29668d5eb28?auto=format&fit=crop&q=80&w=600"
            alt="Offre Spéciale ElectraTech"
            className="special-offer-img"
          />
        </section>
      </div>

      {/* ── 8. CUSTOMER BENEFITS ────────────────────────────────────────────── */}
      <div className="container mt-5">
        <div className="row g-3 g-md-4">
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="benefit-card animate-zoom">
              <div className="benefit-icon-wrapper">
                <i className="bi bi-truck"></i>
              </div>
              <div>
                <h4 className="benefit-title">Livraison Gratuite</h4>
                <p className="benefit-desc">Sur toutes les commandes &gt; 500 MAD</p>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="benefit-card animate-zoom">
              <div className="benefit-icon-wrapper">
                <i className="bi bi-arrow-return-left"></i>
              </div>
              <div>
                <h4 className="benefit-title">Retours Faciles</h4>
                <p className="benefit-desc">30 jours pour changer d'avis sans frais</p>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="benefit-card animate-zoom">
              <div className="benefit-icon-wrapper">
                <i className="bi bi-shield-check"></i>
              </div>
              <div>
                <h4 className="benefit-title">Paiement Sécurisé</h4>
                <p className="benefit-desc">100% protégé avec cryptage SSL</p>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="benefit-card animate-zoom">
              <div className="benefit-icon-wrapper">
                <i className="bi bi-award"></i>
              </div>
              <div>
                <h4 className="benefit-title">Garantie 1 An</h4>
                <p className="benefit-desc">Support technique dédié & garantie officielle</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 9. QUICK VIEW MODAL RENDERING ───────────────────────────────────── */}
      {selectedProduct && (
        <QuickViewModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default Boutique;
