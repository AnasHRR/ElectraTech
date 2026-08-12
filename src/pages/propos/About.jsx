import React, { useEffect, useState, useRef, useCallback } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './About.css';

const useIntersectionObserver = (options = {}) => {
  const [entries, setEntries] = useState([]);
  const [observers] = useState(new Map());

  const observe = useCallback((element, id) => {
    if (!element) return;

    const observer = new IntersectionObserver(
      (observerEntries) => {
        observerEntries.forEach((entry) => {
          if (entry.isIntersecting) {
            setEntries((prev) => [...prev, id]);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, ...options }
    );

    observer.observe(element);
    observers.set(id, observer);
  }, [observers, options]);

  return { entries, observe };
};

const useCounterAnimation = (end, duration = 2000, start = 0, isActive = false) => {
  const [count, setCount] = useState(start);

  useEffect(() => {
    if (!isActive) return;

    let startTime = null;
    const numericEnd = parseFloat(end.toString().replace(/[^0-9.]/g, ''));

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(easeOutQuart * numericEnd));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(numericEnd);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration, start, isActive]);

  return count;
};

// ==========================================
// SECTION 1: HERO SECTION
// ==========================================
const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="hero-section" id="hero">
      {/* Dark Overlay */}
      <div className="hero-overlay"></div>

      {/* Animated Background Particles */}
      <div className="hero-particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className={`particle particle-${i + 1}`}></div>
        ))}
      </div>

      <div className="container h-100 position-relative" style={{ zIndex: 3 }}>
        <div className="row h-100 align-items-center">
          {/* Left Content */}
          <div className="col-lg-6">
            <div className={`hero-content ${loaded ? 'animate-fade-up' : ''}`}>
              {/* Breadcrumb */}
              <nav aria-label="breadcrumb" className="hero-breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <a href="/">Accueil</a>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    À propos
                  </li>
                </ol>
              </nav>

              {/* Small Title */}
              <span className="hero-subtitle">
                <span className="subtitle-line"></span>
                À PROPOS DE NOUS
              </span>

              {/* Large Title */}
              <h1 className="hero-title">
                Electra<span className="text-primary-red">Tech</span>
              </h1>

              {/* Description */}
              <p className="hero-description">
                Votre destination de confiance pour les produits électroniques
                haut de gamme.
              </p>

              {/* CTA Buttons */}
              <div className="hero-buttons">
                <a href="/shop" className="btn btn-primary-red btn-lg">
                  <i className="bi bi-shop me-2"></i>
                  Découvrir notre boutique
                </a>
                <a href="/contact" className="btn btn-outline-light-custom btn-lg">
                  <i className="bi bi-envelope me-2"></i>
                  Nous contacter
                </a>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-lg-6 d-none d-lg-flex justify-content-end align-items-center">
            <div className={`hero-image-wrapper ${loaded ? 'animate-slide-left' : ''}`}>
              <div className="hero-image-container">
                <img
                  src="https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=700&q=80"
                  alt="ElectraTech Premium Electronics"
                  className="hero-image"
                />
                <div className="hero-image-glow"></div>
              </div>
              {/* Floating Badge */}
              <div className="floating-badge floating-badge-1">
                <i className="bi bi-award-fill"></i>
                <span>Premium</span>
              </div>
              <div className="floating-badge floating-badge-2">
                <i className="bi bi-shield-check"></i>
                <span>Certifié</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span>Défiler</span>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 2: WHO WE ARE
// ==========================================
const WhoWeAre = () => {
  const sectionRef = useRef(null);
  const { entries, observe } = useIntersectionObserver();
  const isVisible = entries.includes('who-we-are');

  useEffect(() => {
    if (sectionRef.current) {
      observe(sectionRef.current, 'who-we-are');
    }
  }, [observe]);

  return (
    <section
      className="who-we-are-section section-padding"
      id="who-we-are"
      ref={sectionRef}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-xl-7 text-center">
            <div className={`section-content ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              {/* Section Badge */}
              <span className="section-badge">
                <i className="bi bi-info-circle me-2"></i>
                Qui sommes-nous
              </span>

              {/* Title */}
              <h2 className="section-title">
                QUI SOMMES-<span className="text-primary-red">NOUS</span> ?
              </h2>

              {/* Animated Underline */}
              <div className="animated-underline">
                <span className="underline-bar"></span>
              </div>

              {/* Description */}
              <p className="section-description">
                <strong>ElectraTech</strong> est bien plus qu'une simple boutique en ligne.
                Nous sommes une équipe passionnée de technophiles dédiés à vous offrir les
                meilleurs produits électroniques du marché. Depuis notre création, nous avons
                pour mission de rendre la technologie de pointe accessible à tous, en proposant
                une sélection rigoureuse de produits haut de gamme à des prix compétitifs.
              </p>
              <p className="section-description">
                Notre engagement envers l'excellence se reflète dans chaque aspect de notre
                service : de la sélection minutieuse de nos produits à notre support client
                disponible 24/7. Chez ElectraTech, nous croyons que la technologie doit
                enrichir votre quotidien, et nous travaillons chaque jour pour transformer
                cette vision en réalité.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 3: OUR STORY
// ==========================================
const OurStory = () => {
  const sectionRef = useRef(null);
  const { entries, observe } = useIntersectionObserver();
  const isVisible = entries.includes('our-story');

  useEffect(() => {
    if (sectionRef.current) {
      observe(sectionRef.current, 'our-story');
    }
  }, [observe]);

  const checklistItems = [
    { icon: 'bi-calendar-check', text: 'Depuis 2025' },
    { icon: 'bi-box-seam', text: 'Plus de 1000 produits' },
    { icon: 'bi-people', text: 'Des milliers de clients satisfaits' },
    { icon: 'bi-headset', text: 'Support 24/7' },
  ];

  return (
    <section
      className="our-story-section section-padding bg-light-custom"
      id="our-story"
      ref={sectionRef}
    >
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Left - Image */}
          <div className="col-lg-6">
            <div className={`story-image-wrapper ${isVisible ? 'animate-slide-right' : 'opacity-0'}`}>
              <div className="story-image-container">
                <img
                  src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&q=80"
                  alt="Notre Histoire ElectraTech"
                  className="story-image"
                />
                <div className="story-image-overlay"></div>
              </div>
              {/* Experience Badge */}
              <div className="experience-badge">
                <span className="exp-number">2025</span>
                <span className="exp-text">Année de création</span>
              </div>
              {/* Decorative Elements */}
              <div className="story-decoration story-decoration-1"></div>
              <div className="story-decoration story-decoration-2"></div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="col-lg-6">
            <div className={`story-content ${isVisible ? 'animate-slide-left' : 'opacity-0'}`}>
              <span className="section-badge">
                <i className="bi bi-book me-2"></i>
                Notre parcours
              </span>

              <h2 className="section-title text-start">
                NOTRE <span className="text-primary-red">HISTOIRE</span>
              </h2>

              <div className="animated-underline text-start">
                <span className="underline-bar"></span>
              </div>

              <p className="story-text">
                Fondée en 2025, ElectraTech est née de la passion d'un groupe d'entrepreneurs
                tech-savvy qui souhaitaient révolutionner le commerce électronique en Algérie
                et au-delà. Notre vision était simple : créer une plateforme où chaque client
                peut trouver les dernières innovations technologiques avec un service
                irréprochable.
              </p>

              <p className="story-text">
                Aujourd'hui, nous sommes fiers d'être devenus une référence dans la vente
                en ligne de produits électroniques, en servant des milliers de clients
                satisfaits avec une gamme de plus de 1000 produits soigneusement sélectionnés.
              </p>

              {/* Checklist */}
              <div className="story-checklist">
                {checklistItems.map((item, index) => (
                  <div
                    key={index}
                    className="checklist-item"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="checklist-icon">
                      <i className={`bi ${item.icon}`}></i>
                    </div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 4: STATISTICS
// ==========================================
const StatCard = ({ icon, end, suffix, label, delay, isActive }) => {
  const count = useCounterAnimation(end, 2500, 0, isActive);

  return (
    <div className="col-6 col-lg-3" style={{ animationDelay: `${delay}s` }}>
      <div className={`stat-card ${isActive ? 'animate-zoom-in' : 'opacity-0'}`}
        style={{ animationDelay: `${delay}s` }}>
        <div className="stat-icon-wrapper">
          <i className={`bi ${icon}`}></i>
        </div>
        <div className="stat-number">
          {count}
          <span className="stat-suffix">{suffix}</span>
        </div>
        <p className="stat-label">{label}</p>
        <div className="stat-bar">
          <div className="stat-bar-fill" style={{ animationDelay: `${delay + 0.5}s` }}></div>
        </div>
      </div>
    </div>
  );
};

const Statistics = () => {
  const sectionRef = useRef(null);
  const { entries, observe } = useIntersectionObserver();
  const isVisible = entries.includes('statistics');

  useEffect(() => {
    if (sectionRef.current) {
      observe(sectionRef.current, 'statistics');
    }
  }, [observe]);

  const stats = [
    { icon: 'bi-people-fill', end: 5000, suffix: '+', label: 'Clients satisfaits', delay: 0 },
    { icon: 'bi-box-seam-fill', end: 1200, suffix: '+', label: 'Produits disponibles', delay: 0.15 },
    { icon: 'bi-cart-check-fill', end: 500, suffix: '+', label: 'Commandes par jour', delay: 0.3 },
    { icon: 'bi-star-fill', end: 4.9, suffix: '/5', label: 'Note moyenne', delay: 0.45 },
  ];

  return (
    <section
      className="statistics-section section-padding"
      id="statistics"
      ref={sectionRef}
    >
      <div className="statistics-overlay"></div>
      <div className="container position-relative" style={{ zIndex: 2 }}>
        {/* Section Header */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-6 text-center">
            <span className="section-badge section-badge-light">
              <i className="bi bi-graph-up-arrow me-2"></i>
              Nos chiffres
            </span>
            <h2 className="section-title text-white">
              NOS <span className="text-primary-red">CHIFFRES</span> PARLENT
            </h2>
            <div className="animated-underline">
              <span className="underline-bar"></span>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              icon={stat.icon}
              end={stat.end}
              suffix={stat.suffix}
              label={stat.label}
              delay={stat.delay}
              isActive={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 5: WHY CHOOSE US
// ==========================================
const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const { entries, observe } = useIntersectionObserver();
  const isVisible = entries.includes('why-choose');

  useEffect(() => {
    if (sectionRef.current) {
      observe(sectionRef.current, 'why-choose');
    }
  }, [observe]);

  const features = [
    {
      icon: 'bi-tag-fill',
      title: 'Meilleurs Prix',
      description: 'Des prix compétitifs et imbattables sur tous nos produits électroniques.',
    },
    {
      icon: 'bi-patch-check-fill',
      title: 'Produits Originaux',
      description: 'Tous nos produits sont 100% authentiques et certifiés par les fabricants.',
    },
    {
      icon: 'bi-shield-lock-fill',
      title: 'Paiement Sécurisé',
      description: 'Vos transactions sont protégées par un cryptage SSL de dernière génération.',
    },
    {
      icon: 'bi-truck',
      title: 'Livraison Rapide',
      description: 'Livraison express partout avec suivi en temps réel de votre colis.',
    },
    {
      icon: 'bi-award-fill',
      title: 'Garantie',
      description: 'Garantie constructeur sur tous nos produits pour votre tranquillité d\'esprit.',
    },
    {
      icon: 'bi-headset',
      title: 'Support 24/7',
      description: 'Notre équipe est disponible jour et nuit pour répondre à vos questions.',
    },
  ];

  return (
    <section
      className="why-choose-section section-padding bg-light-custom"
      id="why-choose"
      ref={sectionRef}
    >
      <div className="container">
        {/* Section Header */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <span className={`section-badge ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <i className="bi bi-check-circle me-2"></i>
              Nos avantages
            </span>
            <h2 className={`section-title ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              POURQUOI CHOISIR{' '}
              <span className="text-primary-red">ELECTRATECH</span> ?
            </h2>
            <div className={`animated-underline ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <span className="underline-bar"></span>
            </div>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="row g-4">
          {features.map((feature, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div
                className={`feature-card ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">
                    <i className={`bi ${feature.icon}`}></i>
                  </div>
                  <div className="feature-icon-bg"></div>
                </div>
                <h4 className="feature-title">{feature.title}</h4>
                <p className="feature-description">{feature.description}</p>
                <div className="feature-arrow">
                  <i className="bi bi-arrow-right"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 6: CATEGORIES
// ==========================================
const Categories = () => {
  const sectionRef = useRef(null);
  const { entries, observe } = useIntersectionObserver();
  const isVisible = entries.includes('categories');

  useEffect(() => {
    if (sectionRef.current) {
      observe(sectionRef.current, 'categories');
    }
  }, [observe]);

  const categories = [
    {
      title: 'Smartphones',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80',
      icon: 'bi-phone',
      count: '250+ produits',
    },
    {
      title: 'Ordinateurs',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80',
      icon: 'bi-laptop',
      count: '180+ produits',
    },
    {
      title: 'Audio',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80',
      icon: 'bi-headphones',
      count: '120+ produits',
    },
    {
      title: 'Montres Connectées',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80',
      icon: 'bi-smartwatch',
      count: '90+ produits',
    },
    {
      title: 'Gaming',
      image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=400&q=80',
      icon: 'bi-controller',
      count: '200+ produits',
    },
    {
      title: 'Accessoires',
      image: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=400&q=80',
      icon: 'bi-usb-drive',
      count: '300+ produits',
    },
    {
      title: 'Appareils Photo',
      image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80',
      icon: 'bi-camera',
      count: '80+ produits',
    },
  ];

  return (
    <section
      className="categories-section section-padding"
      id="categories"
      ref={sectionRef}
    >
      <div className="container">
        {/* Section Header */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <span className={`section-badge ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <i className="bi bi-grid me-2"></i>
              Explorer
            </span>
            <h2 className={`section-title ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              NOS <span className="text-primary-red">CATÉGORIES</span>
            </h2>
            <div className={`animated-underline ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <span className="underline-bar"></span>
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="row g-4">
          {categories.map((category, index) => (
            <div
              className={`${index < 4 ? 'col-6 col-md-4 col-lg-3' : 'col-6 col-md-4'}`}
              key={index}
            >
              <div
                className={`category-card ${isVisible ? 'animate-zoom-in' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="category-image-wrapper">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="category-image"
                  />
                  <div className="category-overlay">
                    <div className="category-icon">
                      <i className={`bi ${category.icon}`}></i>
                    </div>
                  </div>
                </div>
                <div className="category-info">
                  <h5 className="category-title">{category.title}</h5>
                  <span className="category-count">{category.count}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 7: MISSION & VISION
// ==========================================
const MissionVision = () => {
  const sectionRef = useRef(null);
  const { entries, observe } = useIntersectionObserver();
  const isVisible = entries.includes('mission-vision');

  useEffect(() => {
    if (sectionRef.current) {
      observe(sectionRef.current, 'mission-vision');
    }
  }, [observe]);

  return (
    <section
      className="mission-vision-section section-padding bg-light-custom"
      id="mission-vision"
      ref={sectionRef}
    >
      <div className="container">
        {/* Section Header */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <span className={`section-badge ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <i className="bi bi-compass me-2"></i>
              Notre direction
            </span>
            <h2 className={`section-title ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              MISSION & <span className="text-primary-red">VISION</span>
            </h2>
            <div className={`animated-underline ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <span className="underline-bar"></span>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* Mission Card */}
          <div className="col-lg-6">
            <div
              className={`mv-card mission-card ${isVisible ? 'animate-slide-right' : 'opacity-0'}`}
            >
              <div className="mv-card-content">
                <div className="mv-icon">
                  <i className="bi bi-rocket-takeoff-fill"></i>
                </div>
                <h3 className="mv-title">Notre Mission</h3>
                <div className="mv-divider"></div>
                <p className="mv-text">
                  Rendre la technologie de pointe accessible à tous en proposant une
                  expérience d'achat exceptionnelle, des produits authentiques de haute
                  qualité et un service client irréprochable. Nous nous engageons à
                  accompagner chaque client dans son parcours technologique avec passion
                  et expertise.
                </p>
                <div className="mv-highlights">
                  <span className="mv-highlight-item">
                    <i className="bi bi-check2-circle"></i> Accessibilité
                  </span>
                  <span className="mv-highlight-item">
                    <i className="bi bi-check2-circle"></i> Excellence
                  </span>
                  <span className="mv-highlight-item">
                    <i className="bi bi-check2-circle"></i> Innovation
                  </span>
                </div>
              </div>
              <div className="mv-card-decoration"></div>
            </div>
          </div>

          {/* Vision Card */}
          <div className="col-lg-6">
            <div
              className={`mv-card vision-card ${isVisible ? 'animate-slide-left' : 'opacity-0'}`}
            >
              <div className="mv-card-content">
                <div className="mv-icon">
                  <i className="bi bi-eye-fill"></i>
                </div>
                <h3 className="mv-title">Notre Vision</h3>
                <div className="mv-divider"></div>
                <p className="mv-text">
                  Devenir la référence incontournable du commerce électronique tech en
                  Afrique du Nord et au-delà. Nous aspirons à créer un écosystème
                  technologique complet où innovation, confiance et satisfaction client
                  sont au cœur de chaque interaction.
                </p>
                <div className="mv-highlights">
                  <span className="mv-highlight-item">
                    <i className="bi bi-check2-circle"></i> Leadership
                  </span>
                  <span className="mv-highlight-item">
                    <i className="bi bi-check2-circle"></i> Expansion
                  </span>
                  <span className="mv-highlight-item">
                    <i className="bi bi-check2-circle"></i> Impact
                  </span>
                </div>
              </div>
              <div className="mv-card-decoration"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 8: OUR VALUES
// ==========================================
const OurValues = () => {
  const sectionRef = useRef(null);
  const { entries, observe } = useIntersectionObserver();
  const isVisible = entries.includes('our-values');

  useEffect(() => {
    if (sectionRef.current) {
      observe(sectionRef.current, 'our-values');
    }
  }, [observe]);

  const values = [
    {
      icon: 'bi-lightbulb-fill',
      title: 'Innovation',
      description: 'Toujours à la pointe des dernières tendances technologiques.',
    },
    {
      icon: 'bi-gem',
      title: 'Qualité',
      description: 'Des produits rigoureusement sélectionnés pour leur excellence.',
    },
    {
      icon: 'bi-hand-thumbs-up-fill',
      title: 'Confiance',
      description: 'Une relation transparente et honnête avec chaque client.',
    },
    {
      icon: 'bi-bullseye',
      title: 'Engagement',
      description: 'Dévoués à dépasser vos attentes à chaque commande.',
    },
    {
      icon: 'bi-heart-fill',
      title: 'Passion',
      description: 'Animés par l\'amour de la technologie et du service client.',
    },
    {
      icon: 'bi-person-check-fill',
      title: 'Service',
      description: 'Un accompagnement personnalisé pour chaque besoin.',
    },
  ];

  return (
    <section
      className="our-values-section section-padding"
      id="our-values"
      ref={sectionRef}
    >
      <div className="container">
        {/* Section Header */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <span className={`section-badge ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <i className="bi bi-heart me-2"></i>
              Ce qui nous définit
            </span>
            <h2 className={`section-title ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              NOS <span className="text-primary-red">VALEURS</span>
            </h2>
            <div className={`animated-underline ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <span className="underline-bar"></span>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="row g-4">
          {values.map((value, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div
                className={`value-card ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="value-icon-wrapper">
                  <div className="value-icon">
                    <i className={`bi ${value.icon}`}></i>
                  </div>
                </div>
                <h4 className="value-title">{value.title}</h4>
                <p className="value-description">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 9: TEAM
// ==========================================
const Team = () => {
  const sectionRef = useRef(null);
  const { entries, observe } = useIntersectionObserver();
  const isVisible = entries.includes('team');

  useEffect(() => {
    if (sectionRef.current) {
      observe(sectionRef.current, 'team');
    }
  }, [observe]);

  const teamMembers = [
    {
      name: 'Ahmed Benali',
      position: 'CEO & Fondateur',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
      socials: { linkedin: '#', twitter: '#', github: '#' },
    },
    {
      name: 'Sarah Mansouri',
      position: 'Directrice Marketing',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
      socials: { linkedin: '#', twitter: '#', instagram: '#' },
    },
    {
      name: 'Karim Hadj',
      position: 'Lead Développeur',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
      socials: { linkedin: '#', github: '#', twitter: '#' },
    },
    {
      name: 'Lina Cherif',
      position: 'Responsable Service Client',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
      socials: { linkedin: '#', twitter: '#', instagram: '#' },
    },
  ];

  return (
    <section
      className="team-section section-padding bg-light-custom"
      id="team"
      ref={sectionRef}
    >
      <div className="container">
        {/* Section Header */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <span className={`section-badge ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <i className="bi bi-people me-2"></i>
              Les visages derrière ElectraTech
            </span>
            <h2 className={`section-title ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              NOTRE <span className="text-primary-red">ÉQUIPE</span>
            </h2>
            <div className={`animated-underline ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <span className="underline-bar"></span>
            </div>
          </div>
        </div>

        {/* Team Grid */}
        <div className="row g-4">
          {teamMembers.map((member, index) => (
            <div className="col-6 col-lg-3" key={index}>
              <div
                className={`team-card ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="team-image-wrapper">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="team-image"
                  />
                  <div className="team-overlay">
                    <div className="team-socials">
                      {member.socials.linkedin && (
                        <a href={member.socials.linkedin} className="team-social-link" aria-label="LinkedIn">
                          <i className="bi bi-linkedin"></i>
                        </a>
                      )}
                      {member.socials.twitter && (
                        <a href={member.socials.twitter} className="team-social-link" aria-label="Twitter">
                          <i className="bi bi-twitter-x"></i>
                        </a>
                      )}
                      {member.socials.github && (
                        <a href={member.socials.github} className="team-social-link" aria-label="GitHub">
                          <i className="bi bi-github"></i>
                        </a>
                      )}
                      {member.socials.instagram && (
                        <a href={member.socials.instagram} className="team-social-link" aria-label="Instagram">
                          <i className="bi bi-instagram"></i>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className="team-info">
                  <h5 className="team-name">{member.name}</h5>
                  <span className="team-position">{member.position}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 10: BRANDS
// ==========================================
const Brands = () => {
  const sectionRef = useRef(null);
  const { entries, observe } = useIntersectionObserver();
  const isVisible = entries.includes('brands');

  useEffect(() => {
    if (sectionRef.current) {
      observe(sectionRef.current, 'brands');
    }
  }, [observe]);

  const brands = [
    { name: 'Apple', icon: 'bi-apple' },
    { name: 'Samsung', icon: 'bi-phone' },
    { name: 'Sony', icon: 'bi-disc' },
    { name: 'HP', icon: 'bi-printer' },
    { name: 'Dell', icon: 'bi-display' },
    { name: 'Asus', icon: 'bi-motherboard' },
    { name: 'JBL', icon: 'bi-speaker' },
    { name: 'Lenovo', icon: 'bi-laptop' },
    { name: 'Logitech', icon: 'bi-mouse' },
  ];

  // Duplicate brands for seamless scroll
  const duplicatedBrands = [...brands, ...brands];

  return (
    <section
      className="brands-section section-padding"
      id="brands"
      ref={sectionRef}
    >
      <div className="container">
        {/* Section Header */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <span className={`section-badge ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <i className="bi bi-building me-2"></i>
              Nos partenaires
            </span>
            <h2 className={`section-title ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              MARQUES <span className="text-primary-red">PARTENAIRES</span>
            </h2>
            <div className={`animated-underline ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <span className="underline-bar"></span>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Slider */}
      <div className={`brand-slider-wrapper ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
        <div className="brand-slider-gradient brand-slider-gradient-left"></div>
        <div className="brand-slider-gradient brand-slider-gradient-right"></div>

        <div className="brand-slider">
          <div className="brand-slider-track">
            {duplicatedBrands.map((brand, index) => (
              <div className="brand-item" key={index}>
                <div className="brand-card">
                  <i className={`bi ${brand.icon}`}></i>
                  <span className="brand-name">{brand.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 11: TESTIMONIALS
// ==========================================
const Testimonials = () => {
  const sectionRef = useRef(null);
  const { entries, observe } = useIntersectionObserver();
  const isVisible = entries.includes('testimonials');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (sectionRef.current) {
      observe(sectionRef.current, 'testimonials');
    }
  }, [observe]);

  const testimonials = [
    {
      name: 'Mohamed Amine',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
      rating: 5,
      comment:
        'Service exceptionnel ! J\'ai commandé un MacBook Pro et il est arrivé en parfait état en seulement 2 jours. L\'équipe ElectraTech est vraiment professionnelle et à l\'écoute. Je recommande vivement !',
      position: 'Développeur Web',
    },
    {
      name: 'Fatima Zohra',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
      rating: 5,
      comment:
        'Meilleure expérience d\'achat en ligne ! Les prix sont imbattables et la qualité est au rendez-vous. Le support client m\'a aidée à choisir le smartphone parfait pour mes besoins.',
      position: 'Graphiste',
    },
    {
      name: 'Youcef Brahim',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80',
      rating: 5,
      comment:
        'Je suis un client fidèle depuis le lancement d\'ElectraTech. Chaque commande est une expérience premium. La garantie et le SAV sont d\'un niveau exceptionnel. Bravo à toute l\'équipe !',
      position: 'Entrepreneur',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section
      className="testimonials-section section-padding bg-light-custom"
      id="testimonials"
      ref={sectionRef}
    >
      <div className="container">
        {/* Section Header */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <span className={`section-badge ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <i className="bi bi-chat-quote me-2"></i>
              Témoignages
            </span>
            <h2 className={`section-title ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              CE QUE DISENT NOS <span className="text-primary-red">CLIENTS</span>
            </h2>
            <div className={`animated-underline ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <span className="underline-bar"></span>
            </div>
          </div>
        </div>

        {/* Testimonials Slider */}
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className={`testimonials-slider ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <div className="testimonial-cards-wrapper">
                {testimonials.map((testimonial, index) => (
                  <div
                    className={`testimonial-card ${index === activeIndex ? 'active' : ''}`}
                    key={index}
                  >
                    <div className="testimonial-quote-icon">
                      <i className="bi bi-quote"></i>
                    </div>
                    <p className="testimonial-comment">{testimonial.comment}</p>
                    <div className="testimonial-rating">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <i className="bi bi-star-fill" key={i}></i>
                      ))}
                    </div>
                    <div className="testimonial-author">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="testimonial-avatar"
                      />
                      <div className="testimonial-author-info">
                        <h6 className="testimonial-name">{testimonial.name}</h6>
                        <span className="testimonial-position">
                          {testimonial.position}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Slider Dots */}
              <div className="slider-dots">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`slider-dot ${index === activeIndex ? 'active' : ''}`}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Témoignage ${index + 1}`}
                  ></button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 12: FAQ
// ==========================================
const FAQ = () => {
  const sectionRef = useRef(null);
  const { entries, observe } = useIntersectionObserver();
  const isVisible = entries.includes('faq');

  useEffect(() => {
    if (sectionRef.current) {
      observe(sectionRef.current, 'faq');
    }
  }, [observe]);

  const faqs = [
    {
      question: 'Quels sont les délais de livraison ?',
      answer:
        'Nous proposons plusieurs options de livraison. La livraison standard prend entre 3 à 5 jours ouvrables, tandis que la livraison express est disponible en 24 à 48 heures pour les grandes villes. Vous recevrez un numéro de suivi dès l\'expédition de votre commande pour suivre votre colis en temps réel.',
    },
    {
      question: 'Comment suivre ma commande ?',
      answer:
        'Après avoir passé votre commande, vous recevrez un e-mail de confirmation avec un numéro de suivi. Vous pouvez utiliser ce numéro dans la section "Suivi de commande" de notre site web ou directement sur le site de notre partenaire de livraison. Notre équipe support est également disponible 24/7 pour vous aider.',
    },
    {
      question: 'Quels moyens de paiement acceptez-vous ?',
      answer:
        'Nous acceptons plusieurs moyens de paiement pour votre commodité : cartes bancaires (Visa, Mastercard), paiement à la livraison (COD), virement bancaire, et paiement via les portefeuilles électroniques. Tous les paiements en ligne sont sécurisés par un cryptage SSL 256 bits.',
    },
    {
      question: 'Puis-je retourner un produit ?',
      answer:
        'Oui, absolument ! Nous offrons une politique de retour de 14 jours à compter de la date de réception. Le produit doit être dans son emballage d\'origine et en état neuf. Les frais de retour sont à notre charge pour les produits défectueux. Contactez notre service client pour initier une demande de retour.',
    },
  ];

  return (
    <section
      className="faq-section section-padding"
      id="faq"
      ref={sectionRef}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Section Header */}
            <div className="text-center mb-5">
              <span className={`section-badge ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
                <i className="bi bi-question-circle me-2"></i>
                Questions fréquentes
              </span>
              <h2 className={`section-title ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
                <span className="text-primary-red">FAQ</span> - FOIRE AUX QUESTIONS
              </h2>
              <div className={`animated-underline ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
                <span className="underline-bar"></span>
              </div>
            </div>

            {/* Accordion */}
            <div
              className={`accordion faq-accordion ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
              id="faqAccordion"
            >
              {faqs.map((faq, index) => (
                <div className="accordion-item faq-item" key={index}>
                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button ${index !== 0 ? 'collapsed' : ''}`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#faq-${index}`}
                      aria-expanded={index === 0}
                    >
                      <span className="faq-number">0{index + 1}</span>
                      {faq.question}
                    </button>
                  </h2>
                  <div
                    id={`faq-${index}`}
                    className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body faq-body">{faq.answer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SECTION 13: FEATURES (Bottom)
// ==========================================
const Features = () => {
  const sectionRef = useRef(null);
  const { entries, observe } = useIntersectionObserver();
  const isVisible = entries.includes('features');

  useEffect(() => {
    if (sectionRef.current) {
      observe(sectionRef.current, 'features');
    }
  }, [observe]);

  const features = [
    {
      icon: 'bi-truck',
      title: 'Livraison Gratuite',
      description: 'Sur toutes les commandes de plus de 5000 DA',
    },
    {
      icon: 'bi-arrow-counterclockwise',
      title: 'Retour Facile',
      description: 'Retours gratuits sous 14 jours',
    },
    {
      icon: 'bi-shield-check',
      title: 'Paiement Sécurisé',
      description: 'Cryptage SSL pour vos transactions',
    },
    {
      icon: 'bi-patch-check',
      title: 'Garantie 1 An',
      description: 'Garantie constructeur sur tous les produits',
    },
  ];

  return (
    <section
      className="features-bottom-section"
      id="features"
      ref={sectionRef}
    >
      <div className="container">
        <div className="row g-0">
          {features.map((feature, index) => (
            <div className="col-6 col-lg-3" key={index}>
              <div
                className={`bottom-feature-card ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bottom-feature-icon">
                  <i className={`bi ${feature.icon}`}></i>
                </div>
                <h5 className="bottom-feature-title">{feature.title}</h5>
                <p className="bottom-feature-desc">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// CTA SECTION (Bonus)
// ==========================================
const CTASection = () => {
  const sectionRef = useRef(null);
  const { entries, observe } = useIntersectionObserver();
  const isVisible = entries.includes('cta');

  useEffect(() => {
    if (sectionRef.current) {
      observe(sectionRef.current, 'cta');
    }
  }, [observe]);

  return (
    <section
      className="cta-section section-padding"
      id="cta"
      ref={sectionRef}
    >
      <div className="cta-overlay"></div>
      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <div className={`cta-content ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
              <h2 className="cta-title">
                Prêt à découvrir le futur de la <span className="text-primary-red">technologie</span> ?
              </h2>
              <p className="cta-description">
                Rejoignez des milliers de clients satisfaits et explorez notre collection
                premium de produits électroniques.
              </p>
              <div className="cta-buttons">
                <a href="/boutique" className="btn btn-primary-red btn-lg">
                  <i className="bi bi-bag-heart me-2"></i>
                  Explorer la boutique
                </a>
                <a href="/register" className="btn btn-outline-light-custom btn-lg">
                  <i className="bi bi-person-plus me-2"></i>
                  Créer un compte
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// MAIN ABOUT COMPONENT
// ==========================================
const About = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="about-page">
      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: Who We Are */}
      <WhoWeAre />

      {/* Section 3: Our Story */}
      <OurStory />

      {/* Section 4: Statistics */}
      <Statistics />

      {/* Section 5: Why Choose Us */}
      <WhyChooseUs />

      {/* Section 6: Categories */}
      <Categories />

      {/* Section 7: Mission & Vision */}
      <MissionVision />

      {/* Section 8: Our Values */}
      <OurValues />

      {/* Section 9: Team */}
      <Team />

      {/* Section 10: Brands */}
      <Brands />

      {/* Section 11: Testimonials */}
      <Testimonials />

      {/* Section 12: FAQ */}
      <FAQ />

      {/* CTA Section */}
      <CTASection />

      {/* Section 13: Features */}
      <Features />
    </main>
  );
};

export default About;