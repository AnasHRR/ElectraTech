import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import "../styles/header.css";
import CartDrawer from "./CartDrawer";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  /* ─── Sticky Navbar Logic ───────────────────────────────────
     When the user scrolls past 80px, the navbar becomes fixed
     at the top with a slide-down animation. Scrolling back to
     the top restores the original relative layout.
  ──────────────────────────────────────────────────────────── */
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      /* Activate sticky when scrolled past 80px */
      if (window.scrollY > 80) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    /* Attach scroll listener */
    window.addEventListener("scroll", handleScroll);

    /* Cleanup on unmount */
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header>
      {/* Top Bar */}

      <div className="top-bar">
        <div>
          <i className="bi bi-truck text-danger"></i>
          <span>Livraison rapide partout au Maroc</span>
        </div>

        <div>
          <i className="bi bi-shield-check text-danger"></i>
          <span>Garantie 12 mois</span>
        </div>

        <div>
          <i className="bi bi-telephone text-danger"></i>
          <span>+212 711979716</span>
        </div>
      </div>

      {/* ─── Spacer ─────────────────────────────────────────────
           When the navbar becomes fixed, it leaves the document
           flow. This spacer fills the gap to prevent content from
           jumping upward. Height matches the navbar (85px).
      ──────────────────────────────────────────────────────── */}
      {isSticky && <div className="navbar-spacer"></div>}

      {/* Navbar — conditionally receives .navbar-fixed */}

      <nav className={`navbar-custom ${isSticky ? "navbar-fixed" : ""}`}>
        <NavLink to="/" className="logo">
          <img src="./images/logo.png" alt="ElectraTech" />
        </NavLink>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <i className={menuOpen ? "bi bi-x-lg" : "bi bi-list"}></i>
        </button>

        <ul className={`menu ${menuOpen ? "active" : ""}`}>
          <li>
            <NavLink to="/">Accueil</NavLink>
          </li>

          <li>
            <NavLink to="/boutique">Boutique</NavLink>
          </li>

          <li>
            <NavLink to="/categorie">Catégories</NavLink>
          </li>

          <li>
            <NavLink to="/promotion">Promotions</NavLink>
          </li>

          <li>
            <NavLink to="/propos">À propos</NavLink>
          </li>

          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>

        <div className="search-box">
          <input type="text" placeholder="Rechercher un produit..." />
          <button>
            <i className="bi bi-search"></i>
          </button>
        </div>
        <div className="nav-icons">
          <NavLink to="/login">
            <i className="bi bi-person"></i>
          </NavLink>

          <NavLink to="/wishlist" className="icon-badge">
            <i className="bi bi-heart"></i>
            <span>0</span>
          </NavLink>

          <button
            className="icon-badge cart-toggle-btn"
            onClick={() => setCartOpen(true)}
            aria-label="Ouvrir le panier"
          >
            <i className="bi bi-cart3"></i>
            <span>2</span>
          </button>
        </div>
      </nav>

      {/* Cart Drawer */}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}

