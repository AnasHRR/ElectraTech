import { useState, useEffect } from "react";
import "./styles/Acceuile.css";

const slides = [
  {
    id: 1,
    badge: "Nouveauté 2025",
    title: "La Technologie",
    highlight: "portée de main",
    description:
      "Découvrez les meilleurs produits électroniques aux meilleurs prix.",
    bg: "./images/banner.jpg",
  },
  {
    id: 2,
    badge: "Offres Spéciales",
    title: "Des Prix",
    highlight: "imbattables",
    description:
      "Profitez de nos promotions exclusives sur une large gamme de produits.",
    bg: "./images/banner1.jpg",
  },
  {
    id: 3,
    badge: "Livraison Gratuite",
    title: "Commandez",
    highlight: "en toute confiance",
    description: "Livraison rapide partout au Maroc avec garantie 12 mois.",
    bg: "./images/banner2.jpg",
  },
];

const categories = [
  {
    name: "Smartphones",
    image: "./images/catégorie/smartphones.png",
    products: 32,
  },
  {
    name: "Ordinateurs",
    image: "./images/catégorie/laptop.png",
    products: 24,
  },
  {
    name: "Audio",
    image: "./images/catégorie/audio.png",
    products: 45,
  },
  {
    name: "Montres connectées",
    image: "./images/catégorie/tools.png",
    products: 22,
  },
  {
    name: "Gaming",
    image: "./images/categories/gamepad.png",
    products: 29,
  },
  {
    name: "Accessoires",
    image: "./images/categories/accessories.png",
    products: 64,
  },
];

const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    image: "./images/products/iphone.png",
    price: "12 999",
    oldPrice: "14 999",
    discount: "-15%",
  },
  {
    id: 2,
    name: "MacBook Air M3",
    image: "./images/products/macbook.png",
    price: "14 999",
    oldPrice: "16 999",
    discount: "-20%",
  },
  {
    id: 3,
    name: "Sony WH-1000XM5",
    image: "./images/products/headphone.png",
    price: "3 499",
    oldPrice: "3 999",
    discount: "-10%",
  },
  {
    id: 4,
    name: "Apple Watch Series 9",
    image: "./images/products/watch.png",
    price: "4 499",
    oldPrice: "5 999",
    discount: "-25%",
  }
];

export default function Acceuile() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  // ─── Auto scroll every 3 seconds ───────────────────────────────────────────
  useEffect(() => {
    const interval = setInterval(() => {
      goToNext();
    }, 3000);

    return () => clearInterval(interval);
  }, [current]);

  const goToNext = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      setAnimating(false);
    }, 500);
  };

  const goTo = (index) => {
    if (animating || index === current) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(index);
      setAnimating(false);
    }, 500);
  };

  return (
    <>
      {/* HERO */}
      <section
        className="hero"
        style={{ backgroundImage: `url("${slides[current].bg}")` }}
      >
        {/* Dark overlay */}
        <div className="hero-overlay" />

        <div className={`hero-content ${animating ? "slide-out" : "slide-in"}`}>

          <span className="hero-badge">{slides[current].badge}</span>

          <h1>
            {slides[current].title} <br />à{" "}
            <span>{slides[current].highlight}</span>
          </h1>

          <p>{slides[current].description}</p>
        </div>

        {/* ─── Bottom Section (Button + Dots) ─────────────────────────────── */}
        <div className="hero-bottom-area">
          <a href="/boutique" className="hero-btn">
            Découvrir la boutique
            <i className="bi bi-shop ms-2"></i>
          </a>

          <div className="hero-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === current ? "dot-active" : ""}`}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
        </div>

        {/* ─── Arrow Navigation ────────────────────────────────────────────── */}
        <button
          className="hero-arrow hero-arrow-left"
          onClick={() => goTo((current - 1 + slides.length) % slides.length)}
        >
          <i className="bi bi-chevron-left"></i>
        </button>

        <button className="hero-arrow hero-arrow-right" onClick={goToNext}>
          <i className="bi bi-chevron-right"></i>
        </button>

        {/* ─── Progress Bar ────────────────────────────────────────────────── */}
        <div className="hero-progress">
          <div key={current} className="hero-progress-bar" />
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature">
          <i className="bi bi-truck"></i>
          <div>
            <h5>Livraison rapide</h5>
            <span>Partout au Maroc</span>
          </div>
        </div>

        <div className="feature">
          <i className="bi bi-shield-check"></i>
          <div>
            <h5>Garantie 12 mois</h5>
            <span>Sur tous nos produits</span>
          </div>
        </div>

        <div className="feature">
          <i className="bi bi-headset"></i>
          <div>
            <h5>Support 24/7</h5>
            <span>Service client dédié</span>
          </div>
        </div>

        <div className="feature">
          <i className="bi bi-credit-card"></i>
          <div>
            <h5>Paiement sécurisé</h5>
            <span>100% sécurisé</span>
          </div>
        </div>
      </section>
      <section className="categories">
        <div className="categories-header">
          <h2>Catégories populaires</h2>

          <a href="/categorie">
            Voir toutes les catégories
            <i className="bi bi-chevron-right"></i>
          </a>
        </div>

        <div className="categories-grid">
          {categories.map((i, index) => (
            <div className="category-card" key={index}>
              <img src={i.image} alt={i.name} />

              <h4>{i.name}</h4>

              <span>{i.products} produits</span>
            </div>
          ))}
        </div>
      </section>
       <section className="featured-products">

      <div className="featured-left">

        <div className="section-title">
          <h2>Produits vedettes</h2>
        </div>

        <div className="products-grid">

          {products.map((product) => (
            <div className="product-card" key={product.id}>

              <span className="discount">
                {product.discount}
              </span>

              <button className="wishlist">
                <i className="bi bi-heart"></i>
              </button>

              <img src={product.image} alt={product.name} />

              <h5>{product.name}</h5>

              <div className="price">

                <span className="new-price">
                  {product.price} MAD
                </span>

                <span className="old-price">
                  {product.oldPrice}
                </span>

              </div>

              <div className="buttons">

                <button className="cart-btn">
                  Add to Cart
                </button>

                <button className="view-btn">
                  Quick View
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

      <div className="promo-banner">

        <div className="promo-content">

          <span>LIMITED TIME ONLY</span>

          <h1>
            Mega Deals
            <br />
            Up To
            <span> 50% OFF</span>
          </h1>

          <a href="/promotion">
            Shop Now
            <i className="bi bi-arrow-right"></i>
          </a>

        </div>

        <img
          src="./images/banner-headphone.png"
          alt=""
        />

      </div>

    </section>
    </>
  );
}