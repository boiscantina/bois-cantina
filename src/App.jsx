import React, { useState, useEffect, useRef } from 'react';
import {
  MessageCircle,
  Instagram,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  Utensils,
  Star,
  Navigation,
  Flame,
  Tv,
  Truck,
  Wine,
  Coffee,
  HelpCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ThumbsUp,
  Edit3,
  ShoppingBag,
  ArrowRight,
  Beef,
  Wheat,
  Leaf,
  BadgePercent,
  Menu,
  X,
  Plus,
  Minus,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl, getBoisLiveStatus } from './config';
import BurgerMenuDrawer from './BurgerMenuDrawer';
import SiteNavDrawer from './SiteNavDrawer';
import { trackEvent, trackWhatsAppLead } from './analytics';

function FriesIcon({ size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 11l2 10h10l2-10H5z" />
      <path d="M7 11V4a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v7" />
      <path d="M11 11V2a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v9" />
      <path d="M15 11V5a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v6" />
    </svg>
  );
}

function BurgerSizeIcon({ size }) {
  const count = size === 'triple' ? 3 : size === 'doble' ? 2 : 1;

  if (count === 1) {
    return (
      <svg viewBox="0 0 32 30" width="24" height="22" className="burger-size-svg" aria-hidden="true">
        <path d="M6 13 C6 7.8 10.4 5.2 16 5.2 C21.6 5.2 26 7.8 26 13 Z" fill="#E8A94B" stroke="#7C4A15" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="12" cy="8.8" r="0.9" fill="#FFF7DF" />
        <circle cx="16.2" cy="7.7" r="0.9" fill="#FFF7DF" />
        <circle cx="20.2" cy="9.1" r="0.9" fill="#FFF7DF" />
        <path d="M6 14.3 L11 16.5 L16 14.3 L21 16.5 L26 14.3" fill="none" stroke="#FACC15" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="4.8" y="15.8" width="22.4" height="4.4" rx="2.2" fill="#6B3419" stroke="#3E1B0A" strokeWidth="1.3" />
        <path d="M6.2 21.8 H25.8 V23.8 C25.8 25.4 24.4 26.6 22.8 26.6 H9.2 C7.6 26.6 6.2 25.4 6.2 23.8 Z" fill="#E8A94B" stroke="#7C4A15" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }

  if (count === 2) {
    return (
      <svg viewBox="0 0 32 30" width="24" height="22" className="burger-size-svg" aria-hidden="true">
        <path d="M6 10.6 C6 5.8 10.4 3.4 16 3.4 C21.6 3.4 26 5.8 26 10.6 Z" fill="#E8A94B" stroke="#7C4A15" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="12" cy="6.8" r="0.9" fill="#FFF7DF" />
        <circle cx="16.2" cy="5.8" r="0.9" fill="#FFF7DF" />
        <circle cx="20.2" cy="7.1" r="0.9" fill="#FFF7DF" />
        <rect x="4.8" y="11.8" width="22.4" height="3.7" rx="1.85" fill="#6B3419" stroke="#3E1B0A" strokeWidth="1.25" />
        <path d="M6 16.4 L11 18.2 L16 16.4 L21 18.2 L26 16.4" fill="none" stroke="#FACC15" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="4.8" y="17.6" width="22.4" height="3.7" rx="1.85" fill="#6B3419" stroke="#3E1B0A" strokeWidth="1.25" />
        <path d="M6.2 22.8 H25.8 V24.6 C25.8 26.1 24.4 27.3 22.8 27.3 H9.2 C7.6 27.3 6.2 26.1 6.2 24.6 Z" fill="#E8A94B" stroke="#7C4A15" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 30" width="24" height="22" className="burger-size-svg" aria-hidden="true">
      <path d="M6 8.4 C6 4.2 10.4 2.1 16 2.1 C21.6 2.1 26 4.2 26 8.4 Z" fill="#E8A94B" stroke="#7C4A15" strokeWidth="1.45" strokeLinejoin="round" />
      <circle cx="12" cy="5.2" r="0.85" fill="#FFF7DF" />
      <circle cx="16.2" cy="4.4" r="0.85" fill="#FFF7DF" />
      <circle cx="20.2" cy="5.4" r="0.85" fill="#FFF7DF" />
      <rect x="4.8" y="9.5" width="22.4" height="3.1" rx="1.55" fill="#6B3419" stroke="#3E1B0A" strokeWidth="1.15" />
      <path d="M6 13.3 L11 14.7 L16 13.3 L21 14.7 L26 13.3" fill="none" stroke="#FACC15" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="4.8" y="14.3" width="22.4" height="3.1" rx="1.55" fill="#6B3419" stroke="#3E1B0A" strokeWidth="1.15" />
      <path d="M6 18.1 L11 19.5 L16 18.1 L21 19.5 L26 18.1" fill="none" stroke="#FACC15" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="4.8" y="19.1" width="22.4" height="3.1" rx="1.55" fill="#6B3419" stroke="#3E1B0A" strokeWidth="1.15" />
      <path d="M6.2 23.6 H25.8 V25.3 C25.8 26.7 24.4 27.9 22.8 27.9 H9.2 C7.6 27.9 6.2 26.7 6.2 25.3 Z" fill="#E8A94B" stroke="#7C4A15" strokeWidth="1.45" strokeLinejoin="round" />
    </svg>
  );
}

function renderRichText(text) {
  if (!text || typeof text !== 'string') return text;
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="text-highlight">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderSpecIcon(icon) {
  switch (icon) {
    case 'beef':
      return <Beef size={18} />;
    case 'wheat':
      return <Wheat size={18} />;
    case 'fries':
      return <FriesIcon size={18} />;
    case 'leaf':
      return <Leaf size={18} />;
    case 'badge':
      return <BadgePercent size={18} />;
    default:
      return <Sparkles size={18} />;
  }
}

export default function App() {
  const mainWhatsAppUrl = getWhatsAppUrl();
  const [liveStatus, setLiveStatus] = useState(() => getBoisLiveStatus());
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [expandedReviewIds, setExpandedReviewIds] = useState({});
  const [isSiteNavOpen, setIsSiteNavOpen] = useState(false);
  const [isBurgerDrawerOpen, setIsBurgerDrawerOpen] = useState(false);
  const [drawerInitialStep, setDrawerInitialStep] = useState('catalog');
  const [isBurgersVisible, setIsBurgersVisible] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [burgerCart, setBurgerCart] = useState([]);
  const [selectedBurgerSizes, setSelectedBurgerSizes] = useState(() => {
    const initial = {};
    SITE_CONFIG.allBurgers.forEach((b) => {
      initial[b.id] = b.defaultSize || Object.keys(b.prices)[0];
    });
    return initial;
  });
  const [drawerFocusBurgerId, setDrawerFocusBurgerId] = useState(null);
  const [helpfulCounts, setHelpfulCounts] = useState(() =>
    SITE_CONFIG.reviews.reduce((acc, r) => ({ ...acc, [r.id]: r.helpfulCount || 4 }), {})
  );
  const [userLikedReviews, setUserLikedReviews] = useState({});
  const [activeInlineBurgerId, setActiveInlineBurgerId] = useState(null);
  const reviewsTrackRef = useRef(null);
  const burgerCarouselRef = useRef(null);
  const burgersSectionRef = useRef(null);

  // Detectar si el usuario está viendo la sección de burgers para ocultar/mostrar el botón flotante
  useEffect(() => {
    const el = burgersSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsBurgersVisible(entry.isIntersecting),
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleInlineSizeChange = (burgerId, size) => {
    setActiveInlineBurgerId(burgerId);
    setSelectedBurgerSizes((prev) => ({ ...prev, [burgerId]: size }));
  };

  const addBurgerInline = (burger) => {
    setActiveInlineBurgerId(burger.id);
    const size = selectedBurgerSizes[burger.id] || burger.defaultSize || Object.keys(burger.prices)[0];
    const price = burger.prices[size];
    const itemKey = `${burger.id}_${size}`;

    trackEvent('add_to_cart', {
      currency: 'ARS',
      value: price,
      items: [
        {
          item_id: burger.id,
          item_name: burger.name,
          item_variant: size,
          price,
          quantity: 1,
        },
      ],
    });

    setBurgerCart((prev) => {
      const idx = prev.findIndex((i) => i.key === itemKey);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
        return updated;
      }
      return [
        ...prev,
        {
          key: itemKey,
          burgerId: burger.id,
          name: burger.name,
          size,
          basePrice: price,
          extras: [],
          price,
          quantity: 1,
          image: burger.image,
          note: '',
        },
      ];
    });
  };

  const updateBurgerInlineQty = (itemKey, delta) => {
    setBurgerCart((prev) =>
      prev
        .map((item) => {
          if (item.key !== itemKey) return item;
          const nextQty = item.quantity + delta;
          return nextQty > 0 ? { ...item, quantity: nextQty } : null;
        })
        .filter(Boolean)
    );
  };

  // Promo del día automática según el día de la semana en Argentina
  const argDayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const todayArgDayIndex = (() => {
    try {
      const arStr = new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' });
      return new Date(arStr).getDay();
    } catch {
      return new Date().getDay();
    }
  })();
  const todayDayLabel = argDayNames[todayArgDayIndex];
  const todayPromos = (SITE_CONFIG.dailyBurgerPromos && SITE_CONFIG.dailyBurgerPromos[todayArgDayIndex]) || [];

  const addPromoInline = (promo) => {
    const itemKey = promo.id;
    trackEvent('add_to_cart', {
      currency: 'ARS',
      value: promo.price,
      items: [
        {
          item_id: promo.id,
          item_name: `Promo: ${promo.name}`,
          item_variant: promo.subtitle,
          price: promo.price,
          quantity: 1,
        },
      ],
    });

    setBurgerCart((prev) => {
      const idx = prev.findIndex((i) => i.key === itemKey);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
        return updated;
      }
      return [
        ...prev,
        {
          key: itemKey,
          burgerId: promo.id,
          name: `Promo: ${promo.name}`,
          size: '2 dobles',
          basePrice: promo.price,
          extras: [],
          promoBurgers: promo.burgers || ['Burger #1', 'Burger #2'],
          promoExtras: [[], []],
          price: promo.price,
          quantity: 1,
          image: promo.images[0],
          note: '',
          isPromo: true,
        },
      ];
    });
  };

  const scrollBurgerCarousel = (direction) => {
    if (burgerCarouselRef.current) {
      const card = burgerCarouselRef.current.querySelector('.burger-carousel-card');
      const step = card ? (card.offsetWidth + 18) : (burgerCarouselRef.current.clientWidth * 0.85);
      burgerCarouselRef.current.scrollBy({
        left: direction === 'left' ? -step : step,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveStatus(getBoisLiveStatus());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const venueGallery = SITE_CONFIG.reservationTip.gallery || [];

  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % venueGallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev - 1 + venueGallery.length) % venueGallery.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIdx, venueGallery.length]);

  const allReviews = SITE_CONFIG.reviews;

  // Sincronizar el dot activo con el scroll del usuario (touch o botones)
  const handleReviewsScroll = () => {
    const track = reviewsTrackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll('.review-card-modern');
    if (!cards.length) return;
    const trackCenter = track.scrollLeft + track.offsetWidth / 2;
    let closestIdx = 0;
    let minDistance = Infinity;

    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(trackCenter - cardCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    setActiveReviewIdx(closestIdx);
  };

  const scrollToReview = (idx) => {
    const track = reviewsTrackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll('.review-card-modern');
    if (cards[idx]) {
      cards[idx].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      setActiveReviewIdx(idx);
    }
  };

  const slideReviews = (direction) => {
    const nextIdx = Math.max(
      0,
      Math.min(allReviews.length - 1, activeReviewIdx + direction)
    );
    scrollToReview(nextIdx);
  };

  const toggleReviewText = (id) => {
    setExpandedReviewIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleHelpful = (reviewId) => {
    setUserLikedReviews((prev) => {
      const alreadyLiked = !!prev[reviewId];
      const nextLiked = !alreadyLiked;
      setHelpfulCounts((cPrev) => ({
        ...cPrev,
        [reviewId]: (cPrev[reviewId] || 0) + (nextLiked ? 1 : -1),
      }));
      return { ...prev, [reviewId]: nextLiked };
    });
  };

  const scrollToSection = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="page-wrapper">
      {/* Top Minimal Header con Logo Oficial BS, Estado en Vivo y Conversión */}
      <header className="top-bar">
        <div className="container top-bar-inner">
          <a href="#" className="brand-logo" aria-label={SITE_CONFIG.brandName}>
            <img
              src={SITE_CONFIG.logos.monogramBlue}
              alt="BS Monograma BOIS"
              className="navbar-logo-img"
            />
          </a>

          <div className="top-bar-actions">
            <a
              href={mainWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-header-wa"
              onClick={() => trackWhatsAppLead('header')}
            >
              <MessageCircle size={15} />
              <span>{SITE_CONFIG.contact.ctaHeaderText}</span>
            </a>

            <button
              type="button"
              className="btn-header-menu-toggle"
              onClick={() => {
                trackEvent('open_menu_navegacion');
                setIsSiteNavOpen(true);
              }}
              aria-label="Abrir menú de navegación"
              aria-expanded={isSiteNavOpen}
            >
              <Menu size={18} />
              <span className="hide-mobile">Menú</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* HERO SECTION CON FOTO DE FONDO, TARJETA CENTRADA Y ESTADO EN VIVO */}
        <section
          id="inicio"
          className="hero-section"
          aria-label="Presentación principal de BOIS"
          style={{
            '--hero-bg': `url('${SITE_CONFIG.heroBackgroundImage}')`,
          }}
        >
          <div className="hero-overlay" />

          <div className="container hero-content">
            <div className="hero-direct">
              <h1 className="hero-title">
                <span className="hero-title-main">
                  <span className="hero-title-line">¿Te tienta probar</span>
                  <span className="hero-title-line">las mejores <em>burgers</em></span>
                  <span className="hero-title-line">de Mar del Plata?</span>
                </span>
              </h1>

              {/* Insignia de Reputación 4.9★ entre el título y el CTA principal */}
              <a
                href="#resenas"
                onClick={scrollToSection('resenas')}
                className="hero-rating-pill"
                title={`Calificación ${SITE_CONFIG.googleRating.score}★ basada en +${SITE_CONFIG.googleRating.reviewsCount} reseñas en Google Maps`}
              >
                <div className="stars-inline" aria-label="5 estrellas">
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                </div>
                <strong>{SITE_CONFIG.googleRating.score}</strong>
                <span>({SITE_CONFIG.googleRating.reviewsCount} reseñas en Google)</span>
              </a>

              {/* CTA Principal (Abre el menú lateral para armar pedido) */}
              <div className="hero-actions">
                <button
                  type="button"
                  className="btn-whatsapp-hero"
                  onClick={() => {
                    trackEvent('open_carta_burgers', { source: 'hero' });
                    setDrawerFocusBurgerId(null);
                    setDrawerInitialStep('catalog');
                    setIsBurgerDrawerOpen(true);
                  }}
                >
                  <ShoppingBag size={21} className="wa-icon" />
                  <span>Ver la carta y pedir</span>
                  <ArrowRight size={18} className="arrow-icon" />
                </button>
              </div>
            </div>
          </div>

          {/* Al pie del Hero (cerca del margen inferior): Estado dinámico en tiempo real + Dirección con GPS directo */}
          <div className="container hero-bottom-bar">
            <a
              href="#horarios-faq"
              onClick={scrollToSection('horarios-faq')}
              className={`hero-open-pill ${liveStatus.isOpen ? 'is-open' : 'is-closed'}`}
              title="Estado en tiempo real según el horario actual en Mar del Plata. Tocá para ver todos los horarios."
            >
              <span className="status-dot" />
              <span>
                <strong>{liveStatus.label}</strong> · {liveStatus.detail}
              </span>
            </a>

            <a
              href={SITE_CONFIG.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="location-badge"
              title="Tocá para abrir indicaciones GPS en Google Maps o Waze"
            >
              <MapPin size={14} />
              <span>{SITE_CONFIG.addressShort}</span>
              <ArrowUpRight size={13} className="gps-arrow" />
            </a>
          </div>
        </section>

        {/* 2. SECCIÓN BURGERS: FORMATO CATÁLOGO DELIVERY TIPO PEDIDOSYA */}
        <section
          id="burgers"
          ref={burgersSectionRef}
          className="burgers-section"
          aria-label="Armá tu pedido desde acá"
        >
          <div className="container">
            <div className="burgers-delivery-top-split">
              {/* IZQUIERDA: TÍTULO, DESCRIPCIÓN Y DIFERENCIALES */}
              <div className="burgers-delivery-intro-col">
                <span className="section-eyebrow">
                  <Sparkles size={14} /> {SITE_CONFIG.burgersSection.eyebrow}
                </span>
                <h2 className="section-title burgers-split-title">
                  {SITE_CONFIG.burgersSection.title.split('\n').map((line, i) => (
                    <span key={i} className="hero-title-line">
                      {line}
                    </span>
                  ))}
                </h2>
                <p className="section-description burgers-delivery-lead">
                  {renderRichText(SITE_CONFIG.burgersSection.description)}
                </p>

                <div className="burgers-specs-marquee" aria-label="Diferenciales de nuestras hamburguesas">
                  <div className="burgers-specs-pills">
                    {SITE_CONFIG.burgersSection.specs.map((spec, idx) => (
                      <div key={`spec-a-${idx}`} className={`burger-spec-pill spec-${spec.icon}`}>
                        <span className="burger-spec-pill-icon" aria-hidden="true">
                          {renderSpecIcon(spec.icon)}
                        </span>
                        <span>{spec.text}</span>
                      </div>
                    ))}
                    {SITE_CONFIG.burgersSection.specs.map((spec, idx) => (
                      <div
                        key={`spec-b-${idx}`}
                        className={`burger-spec-pill is-marquee-dup spec-${spec.icon}`}
                        aria-hidden="true"
                      >
                        <span className="burger-spec-pill-icon" aria-hidden="true">
                          {renderSpecIcon(spec.icon)}
                        </span>
                        <span>{spec.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* DERECHA: TARJETA EN VIVO "MI PEDIDO" ESTILO PEDIDOSYA */}
              <aside className="inline-order-card" aria-label="Estado de tu pedido">
                <div className="inline-order-card-head">
                  <h3 className="inline-order-title">Mi pedido</h3>
                  {burgerCart.length > 0 && (
                    <span className="inline-order-count-pill">
                      {burgerCart.reduce((s, i) => s + i.quantity, 0)}{' '}
                      {burgerCart.reduce((s, i) => s + i.quantity, 0) === 1 ? 'burger' : 'burgers'}
                    </span>
                  )}
                </div>

                {burgerCart.length === 0 ? (
                  <div className="inline-order-empty">
                    <div className="inline-order-bag-badge" aria-hidden="true">
                      <ShoppingBag size={30} />
                    </div>
                    <strong>Tu pedido está vacío</strong>
                    <span>Todas incluyen papas · Tocá + Agregar abajo</span>
                  </div>
                ) : (
                  <div className="inline-order-filled">
                    <ul className="inline-order-items-list">
                      {burgerCart.map((item) => (
                        <li key={item.key} className="inline-order-item-row">
                          <div className="inline-order-item-text">
                            <strong>
                              {item.quantity}x {item.name}
                            </strong>
                            <span>
                              {item.size.charAt(0).toUpperCase() + item.size.slice(1)} · $
                              {(item.price * item.quantity).toLocaleString('es-AR')}
                            </span>
                            {item.isPromo && item.promoExtras ? (
                              item.promoExtras.map((bExtras, bIdx) =>
                                bExtras.length > 0 ? (
                                  <span key={bIdx} className="inline-order-item-extras">
                                    {(item.promoBurgers && item.promoBurgers[bIdx]) || `Burger #${bIdx + 1}`}: +{' '}
                                    {bExtras.map((e) => e.name).join(', ')}
                                  </span>
                                ) : null
                              )
                            ) : (
                              item.extras && item.extras.length > 0 && (
                                <span className="inline-order-item-extras">
                                  + {item.extras.map((e) => e.name).join(', ')}
                                </span>
                              )
                            )}
                          </div>
                          <div className="inline-order-mini-stepper">
                            <button
                              type="button"
                              onClick={() => updateBurgerInlineQty(item.key, -1)}
                              aria-label={`Quitar una ${item.name}`}
                            >
                              <Minus size={12} />
                            </button>
                            <button
                              type="button"
                              onClick={() => updateBurgerInlineQty(item.key, 1)}
                              aria-label={`Sumar una ${item.name}`}
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <div className="inline-order-footer">
                      <div className="inline-order-total-row">
                        <span>Total</span>
                        <strong>
                          ${burgerCart.reduce((s, i) => s + i.price * i.quantity, 0).toLocaleString('es-AR')}
                        </strong>
                      </div>
                      <button
                        type="button"
                        className="btn-inline-order-checkout"
                        onClick={() => {
                          trackEvent('open_carta_burgers', { source: 'tarjeta_mi_pedido' });
                          setDrawerFocusBurgerId(null);
                          setDrawerInitialStep('checkout');
                          setIsBurgerDrawerOpen(true);
                        }}
                      >
                        <span>Finalizar pedido</span>
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </aside>
            </div>

            {/* PROMO EXCLUSIVA DEL DÍA (CAMBIA AUTOMÁTICAMENTE CADA DÍA EN ARGENTINA) */}
            {todayPromos.length > 0 && (
              <div className="daily-promo-banner-wrap" aria-label={`Promo exclusiva de hoy ${todayDayLabel}`}>
                <div className="daily-promo-header-row">
                  <span className="daily-promo-pill">
                    🔥 PROMO DE HOY · {todayDayLabel.toUpperCase()}
                  </span>
                  <span className="daily-promo-caption">
                    Cambia todos los días · 2 Dobles con papas incluidas
                  </span>
                </div>

                <div className={`daily-promo-cards-grid ${todayPromos.length > 1 ? 'has-two' : ''}`}>
                  {todayPromos.map((promo) => {
                    const promoInCart = burgerCart.find((i) => i.key === promo.id);
                    const savings = promo.regularPrice ? promo.regularPrice - promo.price : 0;

                    return (
                      <article
                        key={promo.id}
                        className={`daily-promo-card ${promoInCart ? 'is-in-cart' : ''}`}
                      >
                        <div className="daily-promo-thumbs" aria-hidden="true">
                          <img src={promo.images[0]} alt="" loading="lazy" className="daily-promo-thumb-img" />
                          <img src={promo.images[1]} alt="" loading="lazy" className="daily-promo-thumb-img is-second" />
                        </div>

                        <div className="daily-promo-info">
                          <div className="daily-promo-title-row">
                            <h3 className="daily-promo-title">{promo.name}</h3>
                            {savings > 0 && (
                              <span className="daily-promo-save-badge">
                                Ahorrás ${savings.toLocaleString('es-AR')}
                              </span>
                            )}
                          </div>
                          <p className="daily-promo-sub">{promo.subtitle}</p>
                        </div>

                        <div className="daily-promo-cta">
                          <div className="daily-promo-prices">
                            {promo.regularPrice && (
                              <span className="daily-promo-old-price">
                                ${promo.regularPrice.toLocaleString('es-AR')}
                              </span>
                            )}
                            <strong className="daily-promo-now-price">
                              ${promo.price.toLocaleString('es-AR')}
                            </strong>
                          </div>

                          {promoInCart ? (
                            <div className="delivery-qty-stepper daily-promo-stepper">
                              <button
                                type="button"
                                className="btn-stepper"
                                onClick={() => updateBurgerInlineQty(promo.id, -1)}
                                aria-label="Quitar promo"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="stepper-count">
                                {promoInCart.quantity} · ${(promoInCart.price * promoInCart.quantity).toLocaleString('es-AR')}
                              </span>
                              <button
                                type="button"
                                className="btn-stepper is-plus"
                                onClick={() => addPromoInline(promo)}
                                aria-label="Sumar otra promo"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              className="btn-daily-promo-add"
                              onClick={() => addPromoInline(promo)}
                            >
                              <Plus size={15} />
                              <span>Agregar Promo</span>
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Carrusel horizontal de 3 tarjetas completas + asomo de la 4ta con flechas sobre las tarjetas */}
            <div className="burgers-delivery-slider-wrap">
              <button
                type="button"
                className="burgers-slider-peek-btn is-prev"
                onClick={() => scrollBurgerCarousel('left')}
                aria-label="Ver hamburguesas anteriores"
                title="Ver anteriores"
              >
                <ChevronLeft size={22} />
              </button>

              <div className="burgers-delivery-slider" ref={burgerCarouselRef}>
              {SITE_CONFIG.allBurgers.map((burger) => {
                const sizes = Object.keys(burger.prices);
                const activeSize = selectedBurgerSizes[burger.id] || sizes[0];
                const activePrice = burger.prices[activeSize];
                const itemKey = `${burger.id}_${activeSize}`;
                const cartItem = burgerCart.find((i) => i.key === itemKey);

                return (
                  <article
                    key={burger.id}
                    className={`burger-delivery-card burger-carousel-card ${cartItem ? 'is-in-cart' : ''} ${activeInlineBurgerId === burger.id ? 'is-selected' : ''}`}
                    onClick={() => setActiveInlineBurgerId(burger.id)}
                  >
                    <button
                      type="button"
                      className="burger-delivery-thumb"
                      onClick={() => {
                        trackEvent('open_carta_burgers', {
                          source: 'foto_producto',
                          burger_name: burger.name,
                        });
                        setDrawerFocusBurgerId(burger.id);
                        setDrawerInitialStep('catalog');
                        setIsBurgerDrawerOpen(true);
                      }}
                      aria-label={`Ver detalles de ${burger.name}`}
                    >
                      <img
                        src={burger.image}
                        alt={burger.name}
                        loading="lazy"
                        className="burger-delivery-img"
                      />
                      {burger.badge && (
                        <span className={`burger-delivery-badge-overlay ${burger.isNew ? 'is-new-badge' : ''}`}>
                          {burger.badge}
                        </span>
                      )}
                    </button>

                    <div className="burger-delivery-info">
                      <div className="burger-delivery-head-row">
                        <h3 className="burger-delivery-title">{burger.name}</h3>
                        <button
                          type="button"
                          className="btn-burger-ingredients"
                          onClick={() => {
                            trackEvent('open_carta_burgers', {
                              source: 'ver_ingredientes',
                              burger_name: burger.name,
                            });
                            setDrawerFocusBurgerId(burger.id);
                            setDrawerInitialStep('catalog');
                            setIsBurgerDrawerOpen(true);
                          }}
                        >
                          <span>Ver ingredientes</span>
                          <ChevronRight size={13} />
                        </button>
                      </div>

                      {sizes.length > 1 ? (
                        <div className="burger-delivery-sizes" role="radiogroup" aria-label={`Tamaño de ${burger.name}`}>
                          {sizes.map((sz) => {
                            const label = sz.charAt(0).toUpperCase() + sz.slice(1);
                            const pattiesCount = sz === 'triple' ? 3 : sz === 'doble' ? 2 : 1;
                            return (
                              <button
                                key={sz}
                                type="button"
                                role="radio"
                                aria-checked={activeSize === sz}
                                aria-label={`${label} (${pattiesCount} ${pattiesCount === 1 ? 'medallón' : 'medallones'})`}
                                title={label}
                                className={`btn-delivery-size btn-delivery-size-icon ${activeSize === sz ? 'is-active' : ''}`}
                                onClick={() => handleInlineSizeChange(burger.id, sz)}
                              >
                                <BurgerSizeIcon size={sz} />
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <span className="burger-delivery-single-size">Tamaño único · Con papas</span>
                      )}

                      <div className="burger-delivery-bottom">
                        {cartItem ? (
                          <div className="delivery-qty-stepper" aria-label={`Cantidad de ${burger.name} ${activeSize}`}>
                            <button
                              type="button"
                              className="btn-stepper"
                              onClick={() => updateBurgerInlineQty(itemKey, -1)}
                              aria-label="Quitar uno"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="stepper-count">
                              {cartItem.quantity} · ${(cartItem.price * cartItem.quantity).toLocaleString('es-AR')}
                            </span>
                            <button
                              type="button"
                              className="btn-stepper is-plus"
                              onClick={() => addBurgerInline(burger)}
                              aria-label="Sumar uno"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="btn-delivery-add"
                            onClick={() => addBurgerInline(burger)}
                          >
                            <Plus size={14} />
                            <span>Agregar · ${activePrice.toLocaleString('es-AR')}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
              </div>
              <button
                type="button"
                className="burgers-slider-peek-btn"
                onClick={() => scrollBurgerCarousel('right')}
                aria-label="Deslizar para ver más hamburguesas"
                title="Ver más hamburguesas"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>
        </section>

        {/* 2B. MENÚ DEL DÍA / MENÚ EJECUTIVO (LUNES A VIERNES DESDE LAS 11 HS) */}
        <section
          id="menu-del-dia"
          className="daily-menu-section"
          aria-label="Menú del Día y Menú Ejecutivo en Mar del Plata"
        >
          <div className="container">
            <div className="daily-menu-card">
              <div className="daily-menu-top">
                <div className="daily-menu-intro">
                  <span className="section-eyebrow">
                    <Clock size={14} /> {SITE_CONFIG.dailyMenuSection.eyebrow}
                  </span>
                  <h2 className="section-title daily-menu-title">
                    {SITE_CONFIG.dailyMenuSection.title}
                  </h2>
                  <p className="section-description daily-menu-desc">
                    {renderRichText(SITE_CONFIG.dailyMenuSection.description)}
                  </p>
                </div>

                {/* Fotos reales de platos del mediodía */}
                <div className="daily-menu-photos-grid" role="list" aria-label="Ejemplos de platos del menú del día">
                  {SITE_CONFIG.dailyMenuSection.photos.map((photo, idx) => (
                    <figure key={idx} className="daily-menu-photo-card" role="listitem">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="daily-menu-photo-img"
                      />
                      <figcaption className="daily-menu-photo-caption">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              {/* 2 Tarjetas de Precio: Salón ($18.500) y Take Away ($13.500) */}
              <div className="daily-menu-options-grid">
                {SITE_CONFIG.dailyMenuSection.options.map((opt) => (
                  <div
                    key={opt.id}
                    className={`daily-menu-option-card ${opt.id === 'salon' ? 'is-featured' : ''}`}
                  >
                    <div className="daily-menu-option-head">
                      <div>
                        <span className="daily-menu-option-badge">{opt.badge}</span>
                        <h3 className="daily-menu-option-title">{opt.title}</h3>
                      </div>
                      <div className="daily-menu-price-box">
                        <span className="daily-menu-price-value">
                          ${opt.price.toLocaleString('es-AR')}
                        </span>
                      </div>
                    </div>
                    <ul className="daily-menu-includes-list">
                      {opt.includes.map((line, i) => (
                        <li key={i}>
                          <CheckCircle2 size={15} />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* CTA directo para consultar el plato del día */}
              <div className="daily-menu-cta-bar">
                <p className="daily-menu-cta-hint">
                  <Sparkles size={15} />
                  <span>Cada día cambiamos la propuesta · Consultá el plato de hoy y reservalo sin esperas</span>
                </p>
                <a
                  href={getWhatsAppUrl(SITE_CONFIG.dailyMenuSection.ctaPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-daily-menu-wa"
                  onClick={() => trackWhatsAppLead('menu_ejecutivo')}
                >
                  <MessageCircle size={18} />
                  <span>{SITE_CONFIG.dailyMenuSection.ctaText}</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PRUEBA SOCIAL ELEVADA: GOOGLE MAPS REVIEWS (4.9★ · +271 OPINIONES) */}
        <section id="resenas" className="reviews-section" aria-label="Reseñas reales en Google Maps">
          <div className="container">
            {/* Header Principal con Insignia Oficial de Google y Calificación 4.9 */}
            <div className="reviews-header-layout">
              <div className="reviews-header-main">
                <div className="reviews-eyebrow-row">
                  <span className="google-badge-pill">
                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className="google-icon-svg">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    <span>Google Reviews Verificadas</span>
                  </span>
                  <span className="google-verified-live-tag">
                    <span className="live-dot" /> 100% Auténticas
                  </span>
                </div>

                <h2 className="reviews-section-title">
                  Gracias a quienes nos eligen y se toman un minuto para dejar una buena reseña
                </h2>
                <p className="reviews-section-subtitle">
                  {renderRichText(
                    'Salir a comer afuera hoy es una **inversión**, y nadie quiere clavarse. Por eso **cuidamos cada detalle** — en la comida, el ambiente y cómo te recibimos — para que **quieras volver**.'
                  )}
                </p>
              </div>

              {/* Tarjeta de Calificación 4.9★ con CTAs directos */}
              <div className="reviews-score-hero-card">
                <div className="reviews-score-top">
                  <div className="reviews-score-number-wrap">
                    <span className="reviews-big-score">{SITE_CONFIG.googleRating.score}</span>
                    <div className="reviews-stars-vertical">
                      <div className="stars-row-google" aria-label="5 de 5 estrellas">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={17} fill="#FBBC04" color="#FBBC04" />
                        ))}
                      </div>
                      <span className="reviews-count-caption">
                        <strong>+{SITE_CONFIG.googleRating.reviewsCount} opiniones</strong> en Google Maps
                      </span>
                    </div>
                  </div>
                </div>

                <div className="reviews-score-actions">
                  <a
                    href={SITE_CONFIG.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-google-action btn-google-view"
                    title="Ver perfil oficial de BOIS en Google Maps"
                    onClick={() => trackEvent('click_ver_en_maps')}
                  >
                    <span>Ver en Maps</span>
                    <ArrowUpRight size={14} />
                  </a>

                  <a
                    href={SITE_CONFIG.googleRating.writeReviewUrl || "https://g.page/r/CU6jp6tPXN98EBM/review"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-google-action btn-google-write"
                    title="Escribir una reseña sobre tu experiencia en BOIS"
                    onClick={() => trackEvent('click_dejar_resena')}
                  >
                    <Edit3 size={13} />
                    <span>Dejar reseña</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Barra de Controles: Toggle Carrusel/Cuadrícula + Contador + Flechas */}
            <div className="reviews-view-controls">
              <div className="reviews-mode-toggle" role="tablist" aria-label="Modo de visualización">
                <button
                  type="button"
                  role="tab"
                  aria-selected={!showAllReviews}
                  className={`btn-mode-tab ${!showAllReviews ? 'is-active' : ''}`}
                  onClick={() => setShowAllReviews(false)}
                >
                  Destacadas
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={showAllReviews}
                  className={`btn-mode-tab ${showAllReviews ? 'is-active' : ''}`}
                  onClick={() => setShowAllReviews(true)}
                >
                  Ver en Cuadrícula
                </button>
              </div>

              {!showAllReviews && (
                <div className="reviews-nav-cluster">
                  <span className="reviews-counter-pill">
                    <strong>{String(activeReviewIdx + 1).padStart(2, '0')}</strong> / {String(allReviews.length).padStart(2, '0')}
                  </span>

                  <div className="reviews-slider-arrows" aria-label="Navegar reseñas">
                    <button
                      type="button"
                      className="btn-review-nav"
                      onClick={() => slideReviews(-1)}
                      disabled={activeReviewIdx === 0}
                      aria-label="Reseña anterior"
                    >
                      <ChevronLeft size={19} />
                    </button>
                    <button
                      type="button"
                      className="btn-review-nav"
                      onClick={() => slideReviews(1)}
                      disabled={activeReviewIdx === allReviews.length - 1}
                      aria-label="Siguiente reseña"
                    >
                      <ChevronRight size={19} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Contenedor: Carrusel deslizable o Cuadrícula */}
            <div
              ref={reviewsTrackRef}
              onScroll={!showAllReviews ? handleReviewsScroll : undefined}
              className={showAllReviews ? 'reviews-grid-view' : 'reviews-carousel-view'}
            >
              {allReviews.map((rev, idx) => {
                const isLong = rev.text.length > 200;
                const isExpanded = showAllReviews || !!expandedReviewIds[rev.id];
                const isActive = !showAllReviews && idx === activeReviewIdx;
                const isLiked = !!userLikedReviews[rev.id];
                const count = helpfulCounts[rev.id] || rev.helpfulCount || 4;

                return (
                  <article
                    key={rev.id}
                    className={`review-card-modern ${isActive ? 'is-focused' : ''}`}
                  >
                    {/* Header de la Tarjeta (Foto Real, Datos de Local Guide, Menú ⋮ y Google G) */}
                    <div className="review-card-head">
                      <div className="review-author-block">
                        <div className="review-avatar-frame">
                          {rev.avatarImg ? (
                            <img
                              src={rev.avatarImg}
                              alt={`Foto de perfil de ${rev.author} en Google Maps`}
                              className="review-avatar-img"
                              loading="lazy"
                            />
                          ) : (
                            <div
                              className="review-avatar-fallback"
                              style={{
                                backgroundColor: rev.avatarBg || '#1A4861',
                                color: rev.avatarColor || '#FCFBE4',
                              }}
                            >
                              {rev.initials}
                            </div>
                          )}

                          {rev.isLocalGuide && (
                            <span className="local-guide-pin-badge" title="Local Guide de Google Maps">
                              ★
                            </span>
                          )}
                        </div>

                        <div className="review-meta-text">
                          <strong className="review-author-title">{rev.author}</strong>
                          <span className="review-author-subtitle">
                            {rev.subtitle}
                          </span>
                        </div>
                      </div>

                      <div className="review-head-icons">
                        <div className="review-google-badge" title="Reseña verificada en Google Maps">
                          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                          </svg>
                        </div>
                        <span className="review-dots-action" aria-hidden="true">⋮</span>
                      </div>
                    </div>

                    {/* Fila de Calificación: 5 Estrellas Google */}
                    <div className="review-rating-bar">
                      <div className="review-stars-google" aria-label="5 de 5 estrellas">
                        {Array.from({ length: rev.rating }).map((_, sIdx) => (
                          <Star key={sIdx} size={15} fill="#FBBC04" color="#FBBC04" />
                        ))}
                      </div>
                    </div>

                    {/* Píldora de Frase Destacada */}
                    {rev.tag && (
                      <div className="review-tag-wrapper">
                        <span className="review-quote-tag">{rev.tag}</span>
                      </div>
                    )}

                    {/* Cuerpo de la reseña con formato limpio y legible */}
                    <div className="review-text-container">
                      {rev.paragraphs && rev.paragraphs.length > 1 ? (
                        <div className={`review-quote-paragraphs ${!isExpanded && isLong ? 'is-clamped' : ''}`}>
                          {rev.paragraphs.map((p, pIdx) => (
                            <p key={pIdx} className="review-p-line">{p}</p>
                          ))}
                        </div>
                      ) : (
                        <p className={`review-quote-body ${!isExpanded && isLong ? 'is-clamped' : ''}`}>
                          “{rev.text}”
                        </p>
                      )}

                      {isLong && !showAllReviews && (
                        <button
                          type="button"
                          className="btn-read-more-clean"
                          onClick={() => toggleReviewText(rev.id)}
                        >
                          {isExpanded ? 'Mostrar menos' : 'Más'}
                        </button>
                      )}
                    </div>

                    {/* Footer de la tarjeta: Verificado + Botón Interactivo de "Útil" */}
                    <div className="review-card-verified-footer">
                      <span className="verified-badge-pill">
                        <CheckCircle2 size={13} />
                        <span>Publicado en Google</span>
                      </span>

                      <button
                        type="button"
                        className={`btn-helpful-vote ${isLiked ? 'is-liked' : ''}`}
                        onClick={() => toggleHelpful(rev.id)}
                        title="Votar reseña como útil"
                        aria-pressed={isLiked}
                      >
                        <ThumbsUp size={12} className="vote-thumb-icon" />
                        <span>Útil · {count}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Paginación con Dots Interactivos para el modo Carrusel */}
            {!showAllReviews && (
              <div className="reviews-carousel-dots" aria-label="Seleccionar reseña">
                {allReviews.map((rev, idx) => (
                  <button
                    key={rev.id}
                    type="button"
                    className={`carousel-dot-btn ${idx === activeReviewIdx ? 'is-active' : ''}`}
                    onClick={() => scrollToReview(idx)}
                    aria-label={`Ir a la reseña de ${rev.author}`}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 4. BANNER DE CUMPLEAÑOS, GRUPOS Y GALERÍA DEL LUGAR */}
        <section id="cumples" className="quick-order-section" aria-label="Reservas de cumpleaños, grupos y galería del lugar">
          <div className="container">
            <div className="quick-order-banner has-gallery">
              <div className="quick-order-top-row">
                <div className="quick-order-text">
                  <img
                    src={SITE_CONFIG.logos.monogramCream}
                    alt="BS"
                    className="banner-mini-logo"
                  />
                  <div>
                    <strong>{SITE_CONFIG.reservationTip.title}</strong>
                    <span>{renderRichText(SITE_CONFIG.reservationTip.subtitle)}</span>
                  </div>
                </div>
                <div className="quick-order-buttons">
                  <a
                    href={getWhatsAppUrl(SITE_CONFIG.reservationTip.ctaPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp-inline"
                    onClick={() => trackWhatsAppLead('cumples_reserva')}
                  >
                    <MessageCircle size={18} />
                    <span>{SITE_CONFIG.reservationTip.ctaText}</span>
                  </a>
                </div>
              </div>

              {venueGallery.length > 0 && (
                <div className="cumples-gallery-wrap">
                  <div className="cumples-gallery-grid" role="list" aria-label="Fotos de BOIS Café y Cantina">
                    {venueGallery.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        role="listitem"
                        className="cumples-gallery-card"
                        onClick={() => {
                          trackEvent('open_venue_photo', { caption: item.caption });
                          setLightboxIdx(idx);
                        }}
                        aria-label={`Ampliar foto: ${item.caption}`}
                      >
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading="lazy"
                          className="cumples-gallery-img"
                          style={{ objectPosition: item.objectPosition || 'center center' }}
                        />
                        <div className="cumples-gallery-overlay">
                          <span className="cumples-gallery-caption">{item.caption}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 5. EXPERIENCIA Y AMBIENTACIÓN: SOBRE BOIS */}
        <section id="sobre-bois" className="about-section" aria-label="Sobre BOIS Café y Cantina">
          <div className="container">
            <div className="about-card">
              <div className="about-text-col">
                <div className="about-brand-badge">
                  <img
                    src={SITE_CONFIG.logos.fullCream}
                    alt="BOIS café & cantina"
                    className="about-logo-cream"
                  />
                  <span className="section-eyebrow about-eyebrow">
                    <MapPin size={14} /> {SITE_CONFIG.about.eyebrow}
                  </span>
                </div>

                <h2 className="about-title">{SITE_CONFIG.about.title}</h2>
                {SITE_CONFIG.about.intro && (
                  <p className="about-intro">{renderRichText(SITE_CONFIG.about.intro)}</p>
                )}
                <ul className="about-moments-list">
                  {SITE_CONFIG.about.moments.map((moment, idx) => (
                    <li key={idx} className="about-moment-row">
                      <span className="about-moment-icon" aria-hidden="true">
                        {moment.icon === 'coffee' && <Coffee size={19} />}
                        {moment.icon === 'utensils' && <Utensils size={19} />}
                        {moment.icon === 'wine' && <Wine size={19} />}
                      </span>
                      <p className="about-paragraph">{renderRichText(moment.text)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CIERRE LOGÍSTICO Y DUDAS: HORARIOS EN VIVO & PREGUNTAS FRECUENTES DESPLEGABLES */}
        <section id="horarios-faq" className="schedule-faq-section" aria-label="Horarios de atención y preguntas frecuentes">
          <div className="container">
            <div className="schedule-faq-grid">
              {/* Tarjeta de Horarios del Local y Delivery en 2 columnas con resaltado de HOY */}
              <div className="schedule-box">
                <div className="schedule-box-header">
                  <span className="section-eyebrow">
                    <Clock size={14} /> Nuestros Horarios
                  </span>
                  <div className={`live-status-pill-lg ${liveStatus.isOpen ? 'is-open' : 'is-closed'}`}>
                    <span className="status-dot" />
                    <strong>{liveStatus.label}</strong>
                    <span className="live-status-sep">·</span>
                    <span className="live-status-detail-inline">{liveStatus.detail}</span>
                  </div>
                </div>

                <h2 className="schedule-box-title">Salón, Deck Exterior &amp; Delivery</h2>

                <div className="schedule-columns-grid">
                  {/* Columna 1: Salón & Take Away */}
                  <div className="schedule-panel">
                    <div className="schedule-panel-head">
                      <div className="schedule-panel-title-wrap">
                        <span className="schedule-panel-icon" aria-hidden="true">
                          <Utensils size={16} />
                        </span>
                        <h3>Salón &amp; Take Away</h3>
                      </div>
                    </div>

                    <div className="schedule-rows-stack">
                      {SITE_CONFIG.schedule.salon.map((row, idx) => {
                        const isToday =
                          (idx === 0 && liveStatus.day >= 1 && liveStatus.day <= 5) ||
                          (idx === 1 && liveStatus.day === 6) ||
                          (idx === 2 && liveStatus.day === 0);

                        return (
                          <div
                            key={idx}
                            className={`schedule-row-card ${isToday ? 'is-today' : ''}`}
                          >
                            <div className="schedule-row-day">
                              <span>{row.days}</span>
                              {isToday && <span className="schedule-today-badge">HOY</span>}
                            </div>
                            <strong className="schedule-row-hours">{row.hours}</strong>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Columna 2: Delivery */}
                  <div className="schedule-panel schedule-panel-delivery">
                    <div className="schedule-panel-head">
                      <div className="schedule-panel-title-wrap">
                        <span className="schedule-panel-icon is-delivery" aria-hidden="true">
                          <Truck size={16} />
                        </span>
                        <h3>Delivery</h3>
                      </div>
                      <span className={`delivery-mini-badge ${liveStatus.isDeliveryOpen ? 'is-open' : ''}`}>
                        {liveStatus.deliveryLabel}
                      </span>
                    </div>

                    <div className="schedule-rows-stack">
                      {SITE_CONFIG.schedule.delivery.map((row, idx) => {
                        const isActiveShift =
                          (idx === 0 && liveStatus.activeDeliveryShift === 'midday') ||
                          (idx === 1 && liveStatus.activeDeliveryShift === 'night');

                        return (
                          <div
                            key={idx}
                            className={`schedule-row-card ${isActiveShift ? 'is-today' : ''}`}
                          >
                            <div className="schedule-row-day">
                              <span>{row.days}</span>
                              {isActiveShift && (
                                <span className="schedule-today-badge is-live">AHORA</span>
                              )}
                            </div>
                            <strong className="schedule-row-hours">{row.hours}</strong>
                          </div>
                        );
                      })}
                    </div>

                    <p className="schedule-delivery-note">
                      Envíos en la zona · Pedís directo por WhatsApp sin intermediarios.
                    </p>
                  </div>
                </div>

                {/* Pie compacto con CTA directo de WhatsApp */}
                <div className="schedule-footer-bar">
                  <div className="schedule-footer-address">
                    <Clock size={16} />
                    <div>
                      <strong>¿Querés reservar mesa o hacer un pedido?</strong>
                      <span>Te respondemos directo por WhatsApp en el momento</span>
                    </div>
                  </div>
                  <a
                    href={getWhatsAppUrl('Hola chicos! 👋 Vi los horarios en la web y les quería consultar por una reserva o pedido.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="schedule-footer-wa-btn"
                    onClick={() => trackWhatsAppLead('horarios')}
                  >
                    <MessageCircle size={16} />
                    <span>Escribinos por acá</span>
                  </a>
                </div>
              </div>

              {/* Preguntas Frecuentes Desplegables (Acordeón semántico <details> sincronizado con Schema FAQPage) */}
              <div className="faq-box">
                <span className="section-eyebrow">
                  <HelpCircle size={14} /> Preguntas Frecuentes
                </span>
                <h2 className="schedule-box-title">Dudas rápidas</h2>
                <p className="schedule-box-detail">Tocá cualquier pregunta para ver la respuesta</p>
                <div className="faq-list">
                  {SITE_CONFIG.faqs.map((item, idx) => (
                    <details key={idx} className="faq-item">
                      <summary className="faq-question">
                        <span>{item.q}</span>
                        <span className="faq-icon-wrap" aria-hidden="true">
                          <ChevronDown size={18} />
                        </span>
                      </summary>
                      <div className="faq-answer">
                        <p>{item.a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. MAPA GOOGLE FULL-WIDTH */}
        <section id="ubicacion" className="fullwidth-map-section" aria-label="Ubicación de BOIS en Google Maps">
          <div className="container">
            <div className="section-header map-section-header">
              <span className="section-eyebrow">
                <MapPin size={14} /> Ubicación
              </span>
              <h2 className="section-title">{SITE_CONFIG.introSection.title}</h2>
              <p className="section-description">{renderRichText(SITE_CONFIG.introSection.lead)}</p>
            </div>
          </div>

          {/* Mapa 100% full-width de Google Maps en escala de grises */}
          <div className="fullwidth-map-container">
            <iframe
              title="Ubicación de BOIS Cantina en Google Maps"
              src={SITE_CONFIG.introSection.mapEmbedUrl}
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="fullwidth-map-iframe"
            />
            <div className="fullwidth-map-bar">
              <div className="container fullwidth-map-bar-inner">
                <div className="fullwidth-map-info">
                  <span className="map-badge-pin">
                    <MapPin size={16} />
                    <strong>Tucumán 2900 (esq. Castelli 2000)</strong>
                  </span>
                  <span className="map-badge-hint">{SITE_CONFIG.city}</span>
                </div>
                <a
                  href={SITE_CONFIG.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-open-maps"
                  onClick={() => trackEvent('click_como_llegar', { location: 'mapa' })}
                >
                  <span>Cómo llegar en Google Maps</span>
                  <Navigation size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER EDITORIAL EN 3 COLUMNAS */}
      <footer className="site-footer site-footer-editorial">
        <div className="container footer-inner">
          <div className="footer-editorial-grid">
            {/* Columna 1: Marca y reputación */}
            <div className="footer-col footer-col-brand">
              <img
                src={SITE_CONFIG.logos.fullCream}
                alt="BOIS café, cantina & hamburguesería"
                className="footer-editorial-logo"
              />
              <strong className="footer-editorial-brandline">
                {SITE_CONFIG.brandName} · {SITE_CONFIG.brandSub}
              </strong>
              <p className="footer-editorial-tagline">
                Tu punto de encuentro en Mar del Plata, de la mañana a la noche.
              </p>
              <a
                href="#resenas"
                onClick={scrollToSection('resenas')}
                className="footer-rating-badge"
              >
                <Star size={14} fill="#F59E0B" color="#F59E0B" />
                <span>
                  <strong>{SITE_CONFIG.googleRating.score}</strong> (+{SITE_CONFIG.googleRating.reviewsCount} reseñas en Google)
                </span>
              </a>
            </div>

            {/* Columna 2: Navegación rápida */}
            <nav className="footer-col footer-col-nav" aria-label="Enlaces del pie de página">
              <h3 className="footer-col-heading">Explorar</h3>
              <ul className="footer-nav-list">
                <li>
                  <a href="#burgers" onClick={scrollToSection('burgers')}>
                    Hamburguesas
                  </a>
                </li>
                <li>
                  <a href="#menu-del-dia" onClick={scrollToSection('menu-del-dia')}>
                    Menú del Día
                  </a>
                </li>
                <li>
                  <a href="#cumples" onClick={scrollToSection('cumples')}>
                    Cumpleaños &amp; Grupos
                  </a>
                </li>
                <li>
                  <a href="#horarios-faq" onClick={scrollToSection('horarios-faq')}>
                    Horarios &amp; Dudas
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('click_como_llegar', { location: 'footer' })}
                  >
                    Cómo llegar <ArrowUpRight size={13} />
                  </a>
                </li>
              </ul>
            </nav>

            {/* Columna 3: Comunidad & Contacto */}
            <div className="footer-col footer-col-social">
              <h3 className="footer-col-heading">Seguinos &amp; Escribinos</h3>
              <p className="footer-social-subtitle">
                {SITE_CONFIG.instagram.sectionSubtitle}
              </p>
              <div className="footer-social-stack">
                <div className="footer-ig-pair">
                  {SITE_CONFIG.instagram.accounts.map((acc) => (
                    <a
                      key={acc.handle}
                      href={acc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-footer-editorial-ig"
                      onClick={() =>
                        trackEvent('click_instagram', { account: acc.handle, location: 'footer' })
                      }
                    >
                      <Instagram size={15} />
                      <span>{acc.handle}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
                <a
                  href={mainWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-footer-editorial-wa"
                  onClick={() => trackWhatsAppLead('footer')}
                >
                  <MessageCircle size={16} />
                  <span>Consultas &amp; Reservas</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          <div className="footer-legal-bar">
            <span className="footer-copyright">
              © {new Date().getFullYear()} {SITE_CONFIG.brandName} · {SITE_CONFIG.city}
            </span>
            <span className="footer-credits-inline">
              Comunicación digital y estrategia web por{' '}
              <a
                href="https://api.whatsapp.com/send?phone=5492236369800&text=%C2%A1Hola%20VREAL!%20Vi%20la%20web%20de%20BOIS%20y%20me%20gustar%C3%ADa%20consultar%20por%20comunicaci%C3%B3n%20digital%20y%20estrategia%20web."
                target="_blank"
                rel="noopener noreferrer"
                className="footer-credits-link"
              >
                VREAL
              </a>
            </span>
          </div>
        </div>
      </footer>

      {/* PASTILLA FLOTANTE DEL PEDIDO (APARECE EN MOBILE Y ESCRITORIO AL AGREGAR BURGERS) */}
      {burgerCart.length > 0 && !isBurgerDrawerOpen && (
        <button
          type="button"
          className="floating-cart-pill"
          onClick={() => {
            setDrawerFocusBurgerId(null);
            setDrawerInitialStep('checkout');
            setIsBurgerDrawerOpen(true);
          }}
          aria-label="Ver mi pedido acumulado"
        >
          <div className="floating-cart-badge">
            <ShoppingBag size={18} />
            <span>{burgerCart.reduce((s, i) => s + i.quantity, 0)}</span>
          </div>
          <span className="floating-cart-text">Ver mi pedido</span>
          <span className="floating-cart-price">
            ${burgerCart.reduce((s, i) => s + i.price * i.quantity, 0).toLocaleString('es-AR')}
          </span>
        </button>
      )}

      {/* MENÚ DE NAVEGACIÓN DE SECCIONES (DRAWER OFF-CANVAS HAMBURGUESA) */}
      <SiteNavDrawer
        isOpen={isSiteNavOpen}
        onClose={() => setIsSiteNavOpen(false)}
        onOpenOrderDrawer={() => {
          trackEvent('open_carta_burgers', { source: 'nav_drawer' });
          setDrawerFocusBurgerId(null);
          setDrawerInitialStep('catalog');
          setIsBurgerDrawerOpen(true);
        }}
      />

      {/* MENÚ LATERAL DE BURGERS (DRAWER OFF-CANVAS DESDE LA DERECHA) */}
      <BurgerMenuDrawer
        isOpen={isBurgerDrawerOpen}
        onClose={() => setIsBurgerDrawerOpen(false)}
        cart={burgerCart}
        setCart={setBurgerCart}
        selectedBurgerIdToFocus={drawerFocusBurgerId}
        initialStep={drawerInitialStep}
      />

      {/* LIGHTBOX DE GALERÍA DEL LUGAR */}
      {lightboxIdx !== null && venueGallery[lightboxIdx] && (
        <div
          className="venue-lightbox-backdrop"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada de BOIS"
        >
          <button
            type="button"
            className="venue-lightbox-close"
            onClick={() => setLightboxIdx(null)}
            aria-label="Cerrar foto"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            className="venue-lightbox-nav prev"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + venueGallery.length) % venueGallery.length);
            }}
            aria-label="Foto anterior"
          >
            <ChevronLeft size={26} />
          </button>

          <figure
            className="venue-lightbox-figure"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={venueGallery[lightboxIdx].src}
              alt={venueGallery[lightboxIdx].alt}
              className="venue-lightbox-img"
            />
            <figcaption className="venue-lightbox-caption">
              <span>{venueGallery[lightboxIdx].caption}</span>
              <span className="venue-lightbox-counter">
                {lightboxIdx + 1} / {venueGallery.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="venue-lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % venueGallery.length);
            }}
            aria-label="Siguiente foto"
          >
            <ChevronRight size={26} />
          </button>
        </div>
      )}
    </div>
  );
}
