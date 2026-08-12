import React from 'react';

const SidebarFilter = ({
  isOpen,
  onClose,
  selectedCategories = [],
  onCategoryChange,
  selectedBrands = [],
  onBrandChange,
  priceRange = 30000,
  onPriceChange,
  selectedRating = 0,
  onRatingChange,
  stockFilter = 'all',
  onStockChange,
  onReset
}) => {
  const categoriesList = [
    { id: 'Smartphones', name: 'Smartphones', count: 3 },
    { id: 'Laptops', name: 'Laptops', count: 3 },
    { id: 'Audio', name: 'Audio', count: 2 },
    { id: 'Smart Watches', name: 'Smart Watches', count: 1 },
    { id: 'Gaming', name: 'Gaming', count: 2 },
    { id: 'Accessoires', name: 'Accessoires', count: 1 }
  ];

  const brandsList = [
    { id: 'Apple', name: 'Apple' },
    { id: 'Samsung', name: 'Samsung' },
    { id: 'Sony', name: 'Sony' },
    { id: 'Xiaomi', name: 'Xiaomi' },
    { id: 'Lenovo', name: 'Lenovo' },
    { id: 'Asus', name: 'Asus' },
    { id: 'Dell', name: 'Dell' },
    { id: 'HP', name: 'HP' },
    { id: 'JBL', name: 'JBL' },
    { id: 'Logitech', name: 'Logitech' }
  ];

  return (
    <>
      {/* Mobile Drawer Backdrop Overlay */}
      {isOpen && (
        <div
          className="sidebar-backdrop d-lg-none"
          onClick={onClose}
          aria-label="Fermer le menu des filtres"
        ></div>
      )}

      {/* Sidebar Container */}
      <aside className={`sidebar-filter ${isOpen ? 'show' : ''}`}>
        {/* Sidebar Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold mb-0 d-flex align-items-center gap-2">
            <i className="bi bi-funnel-fill text-danger fs-5"></i> Filtres
          </h4>
          <div className="d-flex align-items-center gap-2">
            {onReset && (
              <button
                type="button"
                className="btn btn-outline-danger btn-sm rounded-pill px-3 fw-bold"
                onClick={onReset}
                title="Réinitialiser tous les filtres"
              >
                Réinitialiser
              </button>
            )}
            {/* Close button for Mobile/Tablet */}
            <button
              type="button"
              className="btn btn-light d-lg-none rounded-circle sidebar-close-btn"
              onClick={onClose}
              aria-label="Fermer"
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
        </div>

        <div className="filter-scroll-area">
          {/* 1. Categories Section */}
          <div className="filter-section">
            <h5>Catégories</h5>
            {categoriesList.map((cat) => {
              const isChecked = selectedCategories.includes(cat.id);
              return (
                <div className="form-check" key={cat.id}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id={`cat-${cat.id}`}
                    checked={isChecked}
                    onChange={(e) => onCategoryChange && onCategoryChange(cat.id, e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor={`cat-${cat.id}`}>
                    <span>{cat.name}</span>
                    <span className="count-pill">{cat.count}</span>
                  </label>
                </div>
              );
            })}
          </div>

          {/* 2. Brands Section */}
          <div className="filter-section">
            <h5>Marques</h5>
            {brandsList.map((brand) => {
              const isChecked = selectedBrands.includes(brand.id);
              return (
                <div className="form-check" key={brand.id}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id={`brand-${brand.id}`}
                    checked={isChecked}
                    onChange={(e) => onBrandChange && onBrandChange(brand.id, e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor={`brand-${brand.id}`}>
                    <span>{brand.name}</span>
                  </label>
                </div>
              );
            })}
          </div>

          {/* 3. Price Range Filter */}
          <div className="filter-section">
            <h5>Prix maximum</h5>
            <input
              type="range"
              className="form-range"
              min="1000"
              max="35000"
              step="500"
              id="priceRange"
              value={priceRange}
              onChange={(e) => onPriceChange && onPriceChange(Number(e.target.value))}
            />
            <div className="price-range-badges">
              <span>0 MAD</span>
              <span className="text-danger fw-bold">{priceRange.toLocaleString('fr-MA')} MAD</span>
            </div>
          </div>

          {/* 4. Rating Filter */}
          <div className="filter-section rating-filter">
            <h5>Notes</h5>
            {[5, 4, 3].map((num) => (
              <div className="d-flex align-items-center mb-2" key={num}>
                <input
                  type="radio"
                  name="rating"
                  id={`rating-${num}`}
                  className="d-none"
                  checked={selectedRating === num}
                  onChange={() => onRatingChange && onRatingChange(num)}
                />
                <label htmlFor={`rating-${num}`}>
                  {[...Array(5)].map((_, idx) => (
                    <i
                      key={idx}
                      className={`bi ${idx < num ? 'bi-star-fill' : 'bi-star'}`}
                    ></i>
                  ))}
                  {num < 5 && <span className="ms-2 text-muted">& plus</span>}
                </label>
              </div>
            ))}
          </div>

          {/* 5. Stock Availability */}
          <div className="filter-section mb-0 pb-2">
            <h5>Disponibilité</h5>
            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="radio"
                name="stockStatus"
                id="avail-all"
                checked={stockFilter === 'all'}
                onChange={() => onStockChange && onStockChange('all')}
              />
              <label className="form-check-label" htmlFor="avail-all">
                Tous les produits
              </label>
            </div>
            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="radio"
                name="stockStatus"
                id="avail-instock"
                checked={stockFilter === 'instock'}
                onChange={() => onStockChange && onStockChange('instock')}
              />
              <label className="form-check-label" htmlFor="avail-instock">
                En stock seulement
              </label>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default SidebarFilter;
