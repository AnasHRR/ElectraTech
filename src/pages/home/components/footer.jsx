import { Link } from "react-router-dom";
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="row gy-5">

          {/* Logo */}

          <div className="col-lg-3 col-md-6">

            <img
              src="./images/logo_white.png"
              alt="ElectraTech"
              className="footer-logo"
            />

            <p className="footer-text">
              Votre destination de confiance pour de l'électronique
              haut de gamme et des offres exceptionnelles.
            </p>

            <a
              href="https://electratech.ma"
              className="footer-link"
            >
              <i className="bi bi-globe"></i> electratech.ma
            </a>

            <div className="social-icons">

              <a href="#"><i className="bi bi-facebook"></i></a>

              <a href="#"><i className="bi bi-instagram"></i></a>

              <a href="#"><i className="bi bi-tiktok"></i></a>

              <a href="#"><i className="bi bi-twitter-x"></i></a>

              <a href="#"><i className="bi bi-youtube"></i></a>

            </div>

          </div>

          {/* Quick Links */}

          <div className="col-lg-2 col-md-6">

            <h5>Quick Links</h5>

            <Link to="/">Accueil <i class="bi bi-arrow-right-short"></i></Link>

            <Link to="/boutique">Produits <i class="bi bi-arrow-right-short"></i></Link>

            <Link to="/categorie">Catégories <i class="bi bi-arrow-right-short"></i></Link>

            <Link to="/promotion">Offres <i class="bi bi-arrow-right-short"></i></Link>

            <Link to="/about">À propos <i class="bi bi-arrow-right-short"></i></Link>

            <Link to="/contact">Contact <i class="bi bi-arrow-right-short"></i></Link>

          </div>

          {/* Customer Service */}

          <div className="col-lg-2 col-md-6">

            <h5>Customer Service</h5>

            <a href="#">Mon Compte <i class="bi bi-arrow-right-short"></i></a>

            <a href="#">Suivi de commande <i class="bi bi-arrow-right-short"></i></a>

            <a href="#">Retours <i class="bi bi-arrow-right-short"></i></a>

            <a href="#">Livraison <i class="bi bi-arrow-right-short"></i></a>

            <a href="#">Conditions <i class="bi bi-arrow-right-short"></i></a>

            <a href="#">Politique de confidentialité <i class="bi bi-arrow-right-short"></i></a>

          </div>

          {/* Contact */}

          <div className="col-lg-3 col-md-6">

            <h5>Contact Information</h5>

            <p><i className="bi bi-telephone-fill"></i> +212 711 97 97 16</p>

            <p><i className="bi bi-envelope-fill"></i> electra1ech@gmail.com</p>

            <p><i className="bi bi-geo-alt-fill"></i> Fès, Maroc</p>

            <p>
              <i className="bi bi-clock-fill"></i>
              Lun - Sam : 09:00 - 20:00
            </p>

          </div>

          {/* Payment */}

          <div className="col-lg-2 col-md-6">

            <h5>We Accept</h5>

            <div className="payments">

              <img src="./images/methodpay/498440.webp" alt="" />

              {/* <img src="./images/payments/mastercard.png" alt="" />

              <img src="./images/payments/paypal.png" alt="" />

              <img src="./images/payments/applepay.png" alt="" /> */}

            </div>

            <h6 className="mt-4">Download App</h6>

            <img
              src="./images/stores/play.png"
              className="store-btn"
              alt=""
            />

            <img
              src="./images/app-store.png"
              className="store-btn mt-2"
              alt=""
            />

          </div>

        </div>

        <hr />

        <div className="footer-bottom">

          <p>
            © 2025 ElectraTech. All Rights Reserved.
          </p>

          <div>

            <a href="#">Privacy Policy</a>

            <a href="#">Terms & Conditions</a>

            <a href="#">Sitemap</a>

          </div>

        </div>

      </div>

    </footer>
  );
}