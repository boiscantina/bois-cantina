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
  Eye,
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
      <svg viewBox="0 0 28 28" width="22" height="22" className="burger-size-svg" aria-hidden="true">
        <path d="M5.5 17.5 C5.5 14.2 9.2 12.4 14 12.4 C18.8 12.4 22.5 14.2 22.5 17.5 Z" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        <rect x="3.5" y="19.5" width="21" height="3.2" rx="1.6" fill="currentColor" />
        <path d="M5.5 24.5 H22.5 V25.3 C22.5 26.2 21.7 26.9 20.8 26.9 H7.2 C6.3 26.9 5.5 26.2 5.5 25.3 Z" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      </svg>
    );
  }

  if (count === 2) {
    return (
      <svg viewBox="0 0 28 28" width="22" height="22" className="burger-size-svg" aria-hidden="true">
        <path d="M5.5 12.4 C5.5 9.1 9.2 7.3 14 7.3 C18.8 7.3 22.5 9.1 22.5 12.4 Z" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        <rect x="3.5" y="14.4" width="21" height="3.2" rx="1.6" fill="currentColor" />
        <rect x="3.5" y="19.5" width="21" height="3.2" rx="1.6" fill="currentColor" />
        <path d="M5.5 24.5 H22.5 V25.3 C22.5 26.2 21.7 26.9 20.8 26.9 H7.2 C6.3 26.9 5.5 26.2 5.5 25.3 Z" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 28 28" width="22" height="22" className="burger-size-svg" aria-hidden="true">
      <path d="M5.5 7.3 C5.5 4 9.2 2.2 14 2.2 C18.8 2.2 22.5 4 22.5 7.3 Z" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      <rect x="3.5" y="9.3" width="21" height="3.2" rx="1.6" fill="currentColor" />
      <rect x="3.5" y="14.4" width="21" height="3.2" rx="1.6" fill="currentColor" />
      <rect x="3.5" y="19.5" width="21" height="3.2" rx="1.6" fill="currentColor" />
      <path d="M5.5 24.5 H22.5 V25.3 C22.5 26.2 21.7 26.9 20.8 26.9 H7.2 C6.3 26.9 5.5 26.2 5.5 25.3 Z" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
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
  const [isBurgerDrawerOpen, setIsBurgerDrawerOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    return /^\/pedir\/?$/i.test(window.location.pathname) || window.location.hash === '#pedir';
  });
  const [drawerInitialStep, setDrawerInitialStep] = useState('catalog');
  const [isBurgersVisible, setIsBurgersVisible] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isChristmasModalOpen, setIsChristmasModalOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    return /^\/navidad\/?$/i.test(window.location.pathname) || window.location.hash === '#navidad';
  });
  const [isDailyPromoPopupOpen, setIsDailyPromoPopupOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    return /^\/promo\/?$/i.test(window.location.pathname) || window.location.search.includes('promo=1');
  });
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [lightboxGallery, setLightboxGallery] = useState('venue');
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
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
  const [cartToast, setCartToast] = useState(null);
  const [cartPulse, setCartPulse] = useState(false);
  const [flippedMoments, setFlippedMoments] = useState([false, false, false]);
  const momentRefs = useRef([]);
  const aboutRunwayRef = useRef(null);
  const [flippedMenuOptions, setFlippedMenuOptions] = useState([false, false]);
  const [activeDailyPhotoIdx, setActiveDailyPhotoIdx] = useState(0);
  const dailyMenuCardRefs = useRef([]);
  const dailyMenuRunwayRef = useRef(null);
  const [activeCumplesIdx, setActiveCumplesIdx] = useState(0);
  const [activeCocktailTab, setActiveCocktailTab] = useState('especiales');
  const [activeCocktailPhotoIdx, setActiveCocktailPhotoIdx] = useState(0);
  const [selectedChristmasDishes, setSelectedChristmasDishes] = useState([]);
  const [christmasGuests, setChristmasGuests] = useState(4);
  const [christmasDate, setChristmasDate] = useState('24/12');
  const [burgersScrollPct, setBurgersScrollPct] = useState(0);
  const burgersRunwayRef = useRef(null);
  const burgersStageRef = useRef(null);
  const cumplesRunwayRef = useRef(null);
  const toastTimerRef = useRef(null);
  const pulseTimerRef = useRef(null);
  const reviewsTrackRef = useRef(null);
  const burgerCarouselRef = useRef(null);
  const burgerCarouselRow2Ref = useRef(null);
  const burgersSectionRef = useRef(null);
  const footerRef = useRef(null);

  // Detectar si el usuario está viendo la sección de burgers o el footer
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observers = [];

    if (burgersSectionRef.current) {
      const obsBurgers = new IntersectionObserver(
        ([entry]) => setIsBurgersVisible(entry.isIntersecting),
        { threshold: 0.12 }
      );
      obsBurgers.observe(burgersSectionRef.current);
      observers.push(obsBurgers);
    }

    if (footerRef.current) {
      const obsFooter = new IntersectionObserver(
        ([entry]) => setIsFooterVisible(entry.isIntersecting),
        { threshold: 0.05 }
      );
      obsFooter.observe(footerRef.current);
      observers.push(obsFooter);
    }

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const showCartToast = (label) => {
    setCartToast({ id: Date.now(), label });
    setCartPulse(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    toastTimerRef.current = setTimeout(() => setCartToast(null), 2100);
    pulseTimerRef.current = setTimeout(() => setCartPulse(false), 450);
  };

  const handleInlineSizeChange = (burgerId, size) => {
    setActiveInlineBurgerId(burgerId);
    setSelectedBurgerSizes((prev) => ({ ...prev, [burgerId]: size }));
  };

  const addBurgerInline = (burger) => {
    setActiveInlineBurgerId(burger.id);
    const size = selectedBurgerSizes[burger.id] || burger.defaultSize || Object.keys(burger.prices)[0];
    const price = burger.prices[size];
    const itemKey = `${burger.id}_${size}`;
    const sizeLabel = size.charAt(0).toUpperCase() + size.slice(1);
    showCartToast(`¡Sumaste ${burger.name} ${sizeLabel}!`);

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

  // Contexto horario y Promo del día automática según la hora real en Mar del Plata / Argentina
  const argDayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const argClock = (() => {
    try {
      const arStr = new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' });
      const d = new Date(arStr);
      return { day: d.getDay(), totalMins: d.getHours() * 60 + d.getMinutes() };
    } catch {
      const d = new Date();
      return { day: d.getDay(), totalMins: d.getHours() * 60 + d.getMinutes() };
    }
  })();
  const todayArgDayIndex = argClock.day;
  const todayDayLabel = argDayNames[todayArgDayIndex];
  const todayPromos = (SITE_CONFIG.dailyBurgerPromos && SITE_CONFIG.dailyBurgerPromos[todayArgDayIndex]) || [];
  const isDailyMenuServingNow =
    argClock.day >= 1 && argClock.day <= 6 && argClock.totalMins >= 660 && argClock.totalMins < 930;
  const isDeliveryLiveNow =
    (argClock.day >= 1 && argClock.day <= 6 && argClock.totalMins >= 720 && argClock.totalMins < 930) ||
    (argClock.totalMins >= 1140 && argClock.totalMins < 1410);

  const addPromoInline = (promo) => {
    const itemKey = promo.id;
    showCartToast(`¡Sumaste Promo ${promo.name}!`);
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
    [burgerCarouselRef.current, burgerCarouselRow2Ref.current].forEach((track) => {
      if (!track) return;
      const card = track.querySelector('.burger-carousel-card');
      const step = card ? card.offsetWidth + 16 : track.clientWidth * 0.85;
      track.scrollBy({
        left: direction === 'left' ? -step : step,
        behavior: 'smooth',
      });
    });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveStatus(getBoisLiveStatus());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let rafId = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const y = window.scrollY || window.pageYOffset || 0;
        // Histéresis (72px / 28px) para evitar rebotes del header al hacer scroll táctil en mobile
        setIsHeaderScrolled((prev) => {
          if (!prev && y > 72) return true;
          if (prev && y < 28) return false;
          return prev;
        });
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Animación editorial de entrada (scroll-reveal) para títulos, eyebrows y textos de cada sección
  useEffect(() => {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') return;

    const selectors = [
      'main section:not(.hero-section) .section-eyebrow',
      'main section:not(.hero-section) .section-title',
      'main section:not(.hero-section) .reviews-section-title',
      'main section:not(.hero-section) .reviews-section-subtitle',
      'main section:not(.hero-section) .reviews-score-hero-card',
      'main section:not(.hero-section) .about-title',
      'main section:not(.hero-section) .schedule-box-title',
      'main section:not(.hero-section) .faq-title',
      'main section:not(.hero-section) .map-band-title',
      'main section:not(.hero-section) .section-description',
      'main section:not(.hero-section) .about-intro',
      'main section:not(.hero-section) .schedule-box-detail',
      'main section:not(.hero-section) .quick-order-text strong',
      'main section:not(.hero-section) .quick-order-text span',
      'main section:not(.hero-section) .daily-menu-cta-hook',
      'main section:not(.hero-section) .daily-menu-cta-hint',
    ].join(', ');

    const nodes = Array.from(document.querySelectorAll(selectors));
    if (!nodes.length) return;

    // Agrupamos por sección para escalonar (stagger) eyebrow -> título -> texto
    const sectionCounts = new WeakMap();
    nodes.forEach((el) => {
      const sec = el.closest('section') || document.body;
      const idx = sectionCounts.get(sec) || 0;
      sectionCounts.set(sec, idx + 1);
      el.classList.add('editorial-reveal');
      el.style.setProperty('--reveal-delay', `${Math.min(idx, 4) * 90}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    nodes.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Activar giro 3D y acordeón horizontal con Sticky Scroll Pinning en escritorio (#menu-del-dia, #cumples y #sobre-bois)
  useEffect(() => {
    const dailyPhotoCount = (SITE_CONFIG.dailyMenuSection.photos || []).length;
    const galleryCount = (SITE_CONFIG.reservationTip.gallery || []).length;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setFlippedMoments([true, true, true]);
      setFlippedMenuOptions([true, true]);
      setActiveDailyPhotoIdx(0);
      setActiveCumplesIdx(0);
      return;
    }

    let rafId = null;
    const updateFlipsFromScroll = () => {
      rafId = null;
      const vh = window.innerHeight || 800;
      const isDesktop = window.innerWidth > 860;

      // 1. Menú del Día (acordeón de 3 fotos + 2 tarjetas En Salón y Take Away)
      if (isDesktop && dailyMenuRunwayRef.current) {
        const rect = dailyMenuRunwayRef.current.getBoundingClientRect();
        const scrollableDist = Math.max(1, rect.height - vh);
        const scrolled = -rect.top;
        const progress = scrolled / scrollableDist;
        if (dailyPhotoCount > 0) {
          const clamped = Math.max(0, Math.min(0.999, progress));
          const nextPhotoIdx = Math.min(dailyPhotoCount - 1, Math.floor(clamped * dailyPhotoCount));
          setActiveDailyPhotoIdx((prev) => (prev === nextPhotoIdx ? prev : nextPhotoIdx));
        }
        const nextMenu = [progress >= 0.25, progress >= 0.62];
        setFlippedMenuOptions((prev) =>
          prev[0] === nextMenu[0] && prev[1] === nextMenu[1] ? prev : nextMenu
        );
      } else {
        const nextMenu = [0, 1].map((idx) => {
          const el = dailyMenuCardRefs.current[idx];
          if (!el) return false;
          const rect = el.getBoundingClientRect();
          const cardCenter = rect.top + rect.height * 0.45;
          return cardCenter < vh * 0.65;
        });
        setFlippedMenuOptions((prev) =>
          prev[0] === nextMenu[0] && prev[1] === nextMenu[1] ? prev : nextMenu
        );
      }

      // 2. Cumpleaños & Galería: acordeón horizontal guiado por scroll en escritorio
      if (galleryCount > 0 && isDesktop && cumplesRunwayRef.current) {
        const rect = cumplesRunwayRef.current.getBoundingClientRect();
        const scrollableDist = Math.max(1, rect.height - vh);
        const scrolled = -rect.top;
        const clamped = Math.max(0, Math.min(0.999, scrolled / scrollableDist));
        const nextIdx = Math.min(galleryCount - 1, Math.floor(clamped * galleryCount));
        setActiveCumplesIdx((prev) => (prev === nextIdx ? prev : nextIdx));
      }

      // 3. Sobre BOIS (3 tarjetas: Mañana, Mediodía, Noche)
      if (isDesktop && aboutRunwayRef.current) {
        const rect = aboutRunwayRef.current.getBoundingClientRect();
        const scrollableDist = Math.max(1, rect.height - vh);
        // scrolled = 0 justo cuando la sección queda fija (sticky) en pantalla completa
        const scrolled = -rect.top;
        const progress = scrolled / scrollableDist;
        const next = [
          progress >= 0.16,
          progress >= 0.44,
          progress >= 0.72,
        ];
        setFlippedMoments((prev) =>
          prev[0] === next[0] && prev[1] === next[1] && prev[2] === next[2] ? prev : next
        );
      } else {
        // En celular (apiladas): cada tarjeta gira al llegar al centro de la pantalla
        const next = [0, 1, 2].map((idx) => {
          const el = momentRefs.current[idx];
          if (!el) return false;
          const rect = el.getBoundingClientRect();
          const cardCenter = rect.top + rect.height * 0.45;
          return cardCenter < vh * 0.65;
        });
        setFlippedMoments((prev) =>
          prev[0] === next[0] && prev[1] === next[1] && prev[2] === next[2] ? prev : next
        );
      }
    };

    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateFlipsFromScroll);
      }
    };

    updateFlipsFromScroll();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.history?.replaceState) return;
    const search = window.location.search || '';
    if (isBurgerDrawerOpen && !/^\/pedir\/?$/i.test(window.location.pathname)) {
      window.history.replaceState(null, '', `/pedir${search}`);
    } else if (!isBurgerDrawerOpen && /^\/pedir\/?$/i.test(window.location.pathname)) {
      window.history.replaceState(null, '', `/${search}`);
    }
  }, [isBurgerDrawerOpen]);

  // Enlaces directos con barra (/burgers, /menu-del-dia, /cocteleria, /resenas, /cumples, /sobre-bois, /horarios, /dudas, /ubicacion)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const slug = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    const sectionRouteMap = {
      burgers: 'burgers',
      hamburguesas: 'burgers',
      'menu-del-dia': 'menu-del-dia',
      menu: 'menu-del-dia',
      cocteleria: 'cocteleria',
      barra: 'cocteleria',
      tragos: 'cocteleria',
      resenas: 'resenas',
      cumples: 'cumples',
      cumpleanos: 'cumples',
      reservas: 'cumples',
      'sobre-bois': 'sobre-bois',
      nosotros: 'sobre-bois',
      horarios: 'horarios-faq',
      dudas: 'dudas-rapidas',
      faq: 'dudas-rapidas',
      ubicacion: 'ubicacion',
      mapa: 'ubicacion',
    };

    const targetId = sectionRouteMap[slug];
    if (!targetId) return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      const search = window.location.search || '';
      if (isChristmasModalOpen && !/^\/navidad\/?$/i.test(window.location.pathname)) {
        window.history.replaceState(null, '', `/navidad${search}`);
      } else if (!isChristmasModalOpen && /^\/navidad\/?$/i.test(window.location.pathname)) {
        window.history.replaceState(null, '', `/${search}`);
      }
    }

    if (!isChristmasModalOpen) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsChristmasModalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isChristmasModalOpen]);

  // Pop-up automático con la Promo del Día (una vez por sesión, solo en la home)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (todayPromos.length === 0) return;
    if (isDailyPromoPopupOpen) return;
    if (isBurgerDrawerOpen || isChristmasModalOpen) return;

    const path = window.location.pathname.replace(/\/+$/, '');
    if (path && path !== '') return;

    try {
      if (window.sessionStorage.getItem('bois_daily_promo_popup_seen') === '1') return;
    } catch {
      // ignore storage errors
    }

    const timer = setTimeout(() => {
      try {
        window.sessionStorage.setItem('bois_daily_promo_popup_seen', '1');
      } catch {
        // ignore storage errors
      }
      setIsDailyPromoPopupOpen(true);
    }, 2200);

    return () => clearTimeout(timer);
  }, [todayPromos.length, isBurgerDrawerOpen, isChristmasModalOpen, isDailyPromoPopupOpen]);

  // Cerrar Pop-up de Promo del Día con Escape y bloquear scroll mientras esté abierto
  useEffect(() => {
    if (!isDailyPromoPopupOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setIsDailyPromoPopupOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isDailyPromoPopupOpen]);

  const dailyMenuPhotos = SITE_CONFIG.dailyMenuSection.photos || [];
  const cocktailPhotos = SITE_CONFIG.cocktailsSection?.photos || [];
  const venueGallery = SITE_CONFIG.reservationTip.gallery || [];
  const activeLightboxItems =
    lightboxGallery === 'dailyMenu'
      ? dailyMenuPhotos
      : lightboxGallery === 'cocktails'
      ? cocktailPhotos
      : venueGallery;

  useEffect(() => {
    if (lightboxIdx === null || activeLightboxItems.length === 0) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % activeLightboxItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev - 1 + activeLightboxItems.length) % activeLightboxItems.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIdx, activeLightboxItems.length]);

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
      {/* Top Minimal Header: transparente minimalista sobre el Hero, sólido al deslizar */}
      <header className={`top-bar ${isHeaderScrolled ? 'is-scrolled' : 'is-over-hero'}`}>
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
                  <span className="hero-title-line">La cantina con</span>
                  <span className="hero-title-line">las mejores <em>burgers</em></span>
                  <span className="hero-title-line">de Mar del Plata</span>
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
                  <span>Armar pedido</span>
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
              </div>
            </div>

            {/* PROMO EXCLUSIVA DEL DÍA (CAMBIA AUTOMÁTICAMENTE CADA DÍA EN ARGENTINA) */}
            {todayPromos.length > 0 && (
              <div className="daily-promo-banner-wrap" aria-label={`Promo exclusiva de hoy ${todayDayLabel}`}>
                <div className="daily-promo-header-row">
                  <span className="daily-promo-pill">
                    🔥 {todayPromos.length > 1 ? 'PROMOS DE HOY' : 'PROMO DE HOY'} · {todayDayLabel.toUpperCase()}
                  </span>
                  <span className="daily-promo-caption">
                    Válido en Take Away &amp; Delivery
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
                                Ahorrás {savings.toLocaleString('es-AR')}
                              </span>
                            )}
                          </div>
                          <p className="daily-promo-sub">{promo.subtitle}</p>
                        </div>

                        <div className="daily-promo-cta">
                          <div className="daily-promo-prices">
                            {promo.regularPrice && (
                              <span className="daily-promo-old-price">
                                {promo.regularPrice.toLocaleString('es-AR')}
                              </span>
                            )}
                            <strong className="daily-promo-now-price">
                              {promo.price.toLocaleString('es-AR')}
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
                                {promoInCart.quantity} · <span className="price-editorial">{(promoInCart.price * promoInCart.quantity).toLocaleString('es-AR')}</span>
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

            {/* TARJETA DESTACADA DE LANZAMIENTO: BURGER NUEVA (TASTY BITES) */}
            {(() => {
              const newBurger = SITE_CONFIG.allBurgers.find((b) => b.isNew);
              if (!newBurger) return null;
              const sizes = Object.keys(newBurger.prices);
              const activeSize = selectedBurgerSizes[newBurger.id] || newBurger.defaultSize || sizes[0];
              const activePrice = newBurger.prices[activeSize];
              const itemKey = `${newBurger.id}_${activeSize}`;
              const cartItem = burgerCart.find((i) => i.key === itemKey);

              return (
                <article
                  className={`new-burger-spotlight-card ${cartItem ? 'is-in-cart' : ''}`}
                  aria-label={`Nuevo lanzamiento: ${newBurger.name}`}
                >
                  <button
                    type="button"
                    className="new-burger-spotlight-media"
                    onClick={() => {
                      trackEvent('open_carta_burgers', {
                        source: 'spotlight_nueva',
                        burger_name: newBurger.name,
                      });
                      setDrawerFocusBurgerId(newBurger.id);
                      setDrawerInitialStep('catalog');
                      setIsBurgerDrawerOpen(true);
                    }}
                    aria-label={`Ver detalle de ${newBurger.name}`}
                  >
                    <img
                      src={newBurger.image}
                      alt={`Burger ${newBurger.name} con papas fritas`}
                      loading="lazy"
                      className="new-burger-spotlight-img"
                    />
                    <span className="burger-photo-eye-pill" aria-hidden="true" title="Ver ingredientes">
                      <Eye size={15} />
                    </span>
                  </button>

                  <div className="new-burger-spotlight-body">
                    <div className="new-burger-spotlight-top">
                      <span className="new-burger-kicker">
                        ★ NUEVO LANZAMIENTO · Ahumada y cremosa
                      </span>
                      <h3 className="new-burger-spotlight-title">{newBurger.name}</h3>
                      <p className="new-burger-spotlight-desc">
                        {newBurger.ingredientsSuffix.charAt(0).toUpperCase() + newBurger.ingredientsSuffix.slice(1)} Sale con papas fritas crocantes.
                      </p>
                      {newBurger.recommendedExtraTip && (
                        <span className="new-burger-extra-tip">
                          <Sparkles size={13} /> {newBurger.recommendedExtraTip}
                        </span>
                      )}
                    </div>

                    <div className="new-burger-spotlight-controls">
                      <div className="new-burger-sizes-row" role="radiogroup" aria-label={`Tamaño de ${newBurger.name}`}>
                        {sizes.map((sz) => {
                          const label = sz.charAt(0).toUpperCase() + sz.slice(1);
                          const isActive = activeSize === sz;
                          return (
                            <button
                              key={sz}
                              type="button"
                              role="radio"
                              aria-checked={isActive}
                              className={`new-burger-size-btn ${isActive ? 'is-active' : ''}`}
                              onClick={() => handleInlineSizeChange(newBurger.id, sz)}
                            >
                              <BurgerSizeIcon size={sz} />
                              <span className="new-burger-size-meta">
                                <strong>{label}</strong>
                                <span className="price-editorial">
                                  {newBurger.prices[sz].toLocaleString('es-AR')}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="new-burger-cta-wrap">
                        {cartItem ? (
                          <div className="delivery-qty-stepper new-burger-stepper" aria-label={`Cantidad de ${newBurger.name} ${activeSize}`}>
                            <button
                              type="button"
                              className="btn-stepper"
                              onClick={() => updateBurgerInlineQty(itemKey, -1)}
                              aria-label="Quitar uno"
                            >
                              <Minus size={15} />
                            </button>
                            <span className="stepper-count">
                              {cartItem.quantity} · <span className="price-editorial">{(cartItem.price * cartItem.quantity).toLocaleString('es-AR')}</span>
                            </span>
                            <button
                              type="button"
                              className="btn-stepper is-plus"
                              onClick={() => addBurgerInline(newBurger)}
                              aria-label="Sumar uno"
                            >
                              <Plus size={15} />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="btn-delivery-add new-burger-add-btn"
                            onClick={() => addBurgerInline(newBurger)}
                          >
                            <Plus size={16} />
                            <span>
                              Agregar {newBurger.name} · <span className="price-editorial">{activePrice.toLocaleString('es-AR')}</span>
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })()}

            {/* Grilla completa de todas las burgers visibles (5 columnas en escritorio, 2 en celular) */}
            {(() => {
              const regularBurgers = SITE_CONFIG.allBurgers.filter((b) => !b.isNew);

              const renderBurgerCard = (burger) => {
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
                      <span className="burger-photo-eye-pill" aria-hidden="true" title="Ver ingredientes">
                        <Eye size={14} />
                      </span>
                    </button>

                    <div className="burger-delivery-info">
                      <div className="burger-delivery-title-line">
                        <h3 className="burger-delivery-title">{burger.name}</h3>
                        {burger.badge && (
                          <span className={`burger-delivery-subtitle-light ${burger.isNew ? 'is-new-subtitle' : ''}`}>
                            {burger.badge}
                          </span>
                        )}
                      </div>

                      <div className="burger-delivery-meta-row">
                        {sizes.length > 1 ? (
                          <div className="burger-delivery-sizes burger-sizes-inline" role="radiogroup" aria-label={`Tamaño de ${burger.name}`}>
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
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleInlineSizeChange(burger.id, sz);
                                  }}
                                >
                                  <BurgerSizeIcon size={sz} />
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <span className="burger-delivery-single-size">Único</span>
                        )}
                      </div>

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
                              {cartItem.quantity} · <span className="price-editorial">{(cartItem.price * cartItem.quantity).toLocaleString('es-AR')}</span>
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
                            <span>
                              Agregar · <span className="price-editorial">{activePrice.toLocaleString('es-AR')}</span>
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              };

              return (
                <div className="burgers-full-grid-block">
                  <div className="burgers-full-grid-head">
                    <span className="burgers-carousel-kicker">HAMBURGUESAS</span>
                  </div>
                  <div className="burgers-grid-5col">
                    {regularBurgers.map(renderBurgerCard)}
                  </div>
                </div>
              );
            })()}
          </div>
        </section>

        {/* 2B. MENÚ DEL DÍA / MENÚ EJECUTIVO (REDISEÑO EDITORIAL 2 COLUMNAS · STICKY 100VH) */}
        <section
          id="menu-del-dia"
          ref={dailyMenuRunwayRef}
          className="daily-menu-section daily-menu-sticky-runway"
          aria-label="Menú del Día y Menú Ejecutivo en Mar del Plata"
        >
          <div className="daily-menu-sticky-stage">
            <div className="container">
              <div className="daily-menu-card daily-menu-editorial-layout">
                {/* Cabecera limpia y centrada */}
                <div className="daily-menu-intro">
                  <div className="section-eyebrow-live-row">
                    <span className="section-eyebrow">
                      <Clock size={14} /> {SITE_CONFIG.dailyMenuSection.eyebrow}
                    </span>
                  </div>
                  <h2 className="section-title daily-menu-title">
                    {SITE_CONFIG.dailyMenuSection.title}
                  </h2>
                  <p className="section-description daily-menu-desc">
                    {renderRichText(SITE_CONFIG.dailyMenuSection.description)}
                  </p>
                </div>

                {/* Cuerpo editorial en 2 columnas: Fotos + CTA a la izquierda | Tarjetas 3D a la derecha */}
                <div className="daily-menu-bento-grid">
                  {/* Columna izquierda: Acordeón grande de fotos limpias + barra CTA liviana */}
                  <div className="daily-menu-visual-col">
                    <div className="daily-menu-photos-grid daily-menu-accordion-row" role="list" aria-label="Ejemplos de platos del menú del día">
                      {dailyMenuPhotos.map((photo, idx) => {
                        const isActive = activeDailyPhotoIdx === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            role="listitem"
                            className={`daily-menu-photo-card daily-menu-accordion-panel ${isActive ? 'is-active' : ''}`}
                            onMouseEnter={() => setActiveDailyPhotoIdx(idx)}
                            onClick={() => {
                              trackEvent('open_daily_menu_photo', { caption: photo.caption });
                              setActiveDailyPhotoIdx(idx);
                              setLightboxGallery('dailyMenu');
                              setLightboxIdx(idx);
                            }}
                            aria-label={`Ampliar foto: ${photo.caption}`}
                          >
                            <img
                              src={photo.src}
                              alt={photo.alt}
                              loading="lazy"
                              className="daily-menu-photo-img"
                            />
                          </button>
                        );
                      })}
                    </div>

                    <div className="daily-menu-cta-bar daily-menu-cta-editorial">
                      <div className="daily-menu-cta-copy">
                        <strong className="daily-menu-cta-hook">
                          ¿Todavía no sabés qué comer hoy?
                        </strong>
                        <p className="daily-menu-cta-hint">
                          Hasta agotar stock — si venís más tarde, escribinos igual y te lo reservamos.
                        </p>
                      </div>
                      <a
                        href={getWhatsAppUrl(SITE_CONFIG.dailyMenuSection.ctaPrompt)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-daily-menu-wa"
                        onClick={() => trackWhatsAppLead('menu_ejecutivo')}
                      >
                        <MessageCircle size={17} />
                        <span>Preguntar qué hay hoy</span>
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>

                  {/* Columna derecha: 2 Tarjetas 3D apiladas (En Salón y Take Away) */}
                  <div className="daily-menu-options-grid daily-menu-options-stack">
                    {SITE_CONFIG.dailyMenuSection.options.map((opt, idx) => {
                      const isSalon = opt.id === 'salon';
                      const isFlipped = !!flippedMenuOptions[idx];

                      return (
                        <div
                          key={opt.id}
                          ref={(el) => {
                            dailyMenuCardRefs.current[idx] = el;
                          }}
                          className={`daily-flip-card ${isFlipped ? 'is-flipped' : ''}`}
                          onClick={() =>
                            setFlippedMenuOptions((prev) => {
                              const next = [...prev];
                              next[idx] = !next[idx];
                              return next;
                            })
                          }
                          title="Tocar para girar la tarjeta"
                        >
                          <div className="daily-flip-inner">
                            {/* FRENTE: Modalidad + ícono centrado antes del giro */}
                            <div className={`daily-flip-face daily-flip-front ${isSalon ? 'is-featured' : ''}`}>
                              <div className="daily-flip-front-row">
                                <span className="daily-flip-icon-circle" aria-hidden="true">
                                  {isSalon ? <Utensils size={24} /> : <ShoppingBag size={24} />}
                                </span>
                                <div className="daily-flip-front-text">
                                  <span className="daily-flip-front-badge">{opt.badge}</span>
                                  <h3 className="daily-flip-front-title">{opt.title}</h3>
                                  <span className="daily-flip-front-sub">
                                    {isSalon
                                      ? 'Almorzar con buena compañía en nuestra esquina'
                                      : 'Retiro en el salón de Tucumán esq. Castelli'}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* DORSO: Precio e incluidos revelados al scrollear */}
                            <div
                              className={`daily-flip-face daily-flip-back daily-menu-option-card ${
                                isSalon ? 'is-featured' : ''
                              }`}
                            >
                              <div className="daily-menu-option-head">
                                <div>
                                  <span className="daily-menu-option-badge">{opt.badge}</span>
                                  <h3 className="daily-menu-option-title">{opt.title}</h3>
                                </div>
                                <div className="daily-menu-price-box">
                                  <span className="daily-menu-price-value">
                                    {opt.price.toLocaleString('es-AR')}
                                  </span>
                                </div>
                              </div>
                              <ul className="daily-menu-includes-list">
                                {opt.includes.map((line, i) => (
                                  <li key={i}>
                                    <CheckCircle2 size={14} />
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Indicador sutil de scroll-reveal en escritorio */}
                <div className="daily-scroll-hint" aria-hidden="true">
                  <span>
                    {flippedMenuOptions.every(Boolean)
                      ? 'Seguir bajando para descubrir nuestra barra y coctelería ↓'
                      : 'Deslizar despacio para recorrer los platos y precios ↓'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2C. COCTELERÍA DE AUTOR & BARRA DE CANTINA */}
        {SITE_CONFIG.cocktailsSection && (() => {
          const cs = SITE_CONFIG.cocktailsSection;
          const currentCategory =
            cs.categories.find((c) => c.id === activeCocktailTab) || cs.categories[0];

          return (
            <section
              id="cocteleria"
              className="cocktails-section"
              aria-label="Coctelería de autor, aperitivos y barra de BOIS en Mar del Plata"
            >
              <div className="container">
                <div className="cocktails-header">
                  <span className="section-eyebrow cocktails-eyebrow">
                    <Wine size={14} /> {cs.eyebrow}
                  </span>
                  <h2 className="section-title cocktails-title">{cs.title}</h2>
                  <p className="section-description cocktails-desc">
                    {renderRichText(cs.description)}
                  </p>
                </div>

                <div className="cocktails-bento-grid">
                  {/* Columna izquierda: Díptico vertical limpio de las 2 copas (ampliables en lightbox) */}
                  <div className="cocktails-visual-col">
                    <div
                      className="cocktails-diptych-grid"
                      role="list"
                      aria-label="Fotos de coctelería y barra de BOIS"
                    >
                      {cocktailPhotos.map((photo, idx) => (
                        <button
                          key={idx}
                          type="button"
                          role="listitem"
                          className={`cocktails-diptych-card ${idx === 1 ? 'is-offset' : ''}`}
                          onClick={() => {
                            trackEvent('open_cocktail_photo', { caption: photo.caption });
                            setLightboxGallery('cocktails');
                            setLightboxIdx(idx);
                          }}
                          aria-label={`Ampliar foto: ${photo.caption}`}
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            className="cocktails-photo-img"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Columna derecha: Carta nocturna interactiva por categoría + Promos + CTA */}
                  <div className="cocktails-menu-card">
                    <div className="cocktails-tabs" role="tablist" aria-label="Categorías de tragos">
                      {cs.categories.map((cat) => {
                        const isSelected = cat.id === currentCategory.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            className={`cocktails-tab-btn ${isSelected ? 'is-active' : ''}`}
                            onClick={() => setActiveCocktailTab(cat.id)}
                          >
                            {cat.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="cocktails-category-head">
                      <h3 className="cocktails-category-title">{currentCategory.label}</h3>
                      <span className="cocktails-category-sub">{currentCategory.subtitle}</span>
                    </div>

                    <ul className="cocktails-drinks-grid" aria-label={`Tragos ${currentCategory.label}`}>
                      {currentCategory.drinks.map((drink, i) => (
                        <li key={i} className="cocktails-drink-item">
                          <span className="cocktails-drink-dot" aria-hidden="true" />
                          <span>{drink}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="cocktails-highlights-row" aria-label="Beneficios de barra">
                      {cs.highlights.map((tag, i) => (
                        <span key={i} className="cocktails-highlight-pill">
                          <Sparkles size={12} /> {tag}
                        </span>
                      ))}
                    </div>

                    <div className="cocktails-cta-row">
                      <a
                        href={getWhatsAppUrl(cs.ctaPrompt)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-cocktails-wa"
                        onClick={() => trackWhatsAppLead('cocteleria')}
                      >
                        <MessageCircle size={17} />
                        <span>{cs.ctaText}</span>
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })()}

        {/* 3. PRUEBA SOCIAL EDITORIAL: GOOGLE MAPS REVIEWS (4.9★ · +297 OPINIONES) */}
        <section id="resenas" className="reviews-section reviews-section-editorial" aria-label="Reseñas reales en Google Maps">
          <div className="container">
            {/* Header Principal Limpio + Bloque 4.9★ */}
            <div className="reviews-header-layout reviews-header-editorial">
              <div className="reviews-header-main">
                <div className="reviews-eyebrow-row">
                  <span className="google-badge-pill">
                    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" className="google-icon-svg">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    <span>Google Maps</span>
                  </span>
                </div>

                <h2 className="reviews-section-title">
                  Lo que dicen quienes ya vinieron
                </h2>
                <p className="reviews-section-subtitle">
                  {renderRichText(
                    'Ya seas **local o turista** — sea **el gustito que te vas a dar esta semana** o para **resolver sin cocinar** — sabemos que salir a comer es un mimo que tiene que valer la pena. **Cuidamos cada detalle** en la comida, el ambiente y la atención para que **siempre quieras volver**. ¡Gracias por recomendarnos!'
                  )}
                </p>

                {/* 3 micro-etiquetas de consenso de las reseñas reales */}
                <div className="reviews-consensus-chips" aria-label="Lo que más destacan las reseñas">
                  <span className="reviews-consensus-chip">🍔 Burgers &amp; papas crocantes</span>
                  <span className="reviews-consensus-chip">✨ Atención cercana</span>
                  <span className="reviews-consensus-chip">🎶 Salón íntimo</span>
                </div>
              </div>

              {/* Bloque Editorial 4.9★ con acciones limpias */}
              <div className="reviews-score-hero-card reviews-score-editorial">
                <div className="reviews-score-top">
                  <div className="reviews-score-number-wrap">
                    <span className="reviews-big-score">{SITE_CONFIG.googleRating.score}</span>
                    <div className="reviews-stars-vertical">
                      <div className="stars-row-google" aria-label="5 de 5 estrellas">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={16} fill="#FBBC04" color="#FBBC04" />
                        ))}
                      </div>
                      <span className="reviews-count-caption">
                        <strong>+{SITE_CONFIG.googleRating.reviewsCount} reseñas</strong> en Google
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

            {/* Carrusel Editorial con flechas discretas en PC y swipe natural en celular */}
            <div className="reviews-editorial-slider-wrap">
              <button
                type="button"
                className="btn-review-nav-float is-prev"
                onClick={() => slideReviews(-1)}
                disabled={activeReviewIdx === 0}
                aria-label="Reseña anterior"
              >
                <ChevronLeft size={19} />
              </button>

              <div
                ref={reviewsTrackRef}
                onScroll={handleReviewsScroll}
                className="reviews-carousel-view reviews-editorial-track"
              >
                {allReviews.map((rev) => {
                  const isLong = rev.text.length > 210;
                  const isExpanded = !!expandedReviewIds[rev.id];

                  return (
                    <article
                      key={rev.id}
                      className="review-card-modern review-card-editorial"
                    >
                      {/* Arriba: 5 Estrellas + Tag destacado sutil */}
                      <div className="review-editorial-top">
                        <div className="review-stars-google" aria-label="5 de 5 estrellas">
                          {Array.from({ length: rev.rating }).map((_, sIdx) => (
                            <Star key={sIdx} size={14} fill="#FBBC04" color="#FBBC04" />
                          ))}
                        </div>
                        {rev.tag && (
                          <span className="review-editorial-tag">{rev.tag}</span>
                        )}
                      </div>

                      {/* Centro: Cita limpia y súper legible */}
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

                        {isLong && (
                          <button
                            type="button"
                            className="btn-read-more-clean"
                            onClick={() => toggleReviewText(rev.id)}
                          >
                            {isExpanded ? 'Leer menos' : 'Leer más'}
                          </button>
                        )}
                      </div>

                      {/* Pie: Autor + Mini Google G */}
                      <div className="review-editorial-footer">
                        <div className="review-author-block">
                          <div className="review-avatar-frame">
                            {rev.avatarImg ? (
                              <img
                                src={rev.avatarImg}
                                alt={`Foto de perfil de ${rev.author}`}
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
                          </div>

                          <div className="review-meta-text">
                            <strong className="review-author-title">{rev.author}</strong>
                            <span className="review-author-subtitle">{rev.subtitle}</span>
                          </div>
                        </div>

                        <div className="review-google-badge" title="Reseña en Google Maps">
                          <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                          </svg>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <button
                type="button"
                className="btn-review-nav-float is-next"
                onClick={() => slideReviews(1)}
                disabled={activeReviewIdx === allReviews.length - 1}
                aria-label="Siguiente reseña"
              >
                <ChevronRight size={19} />
              </button>
            </div>

            {/* Dots minimalistas + enlace sutil a Google Maps */}
            <div className="reviews-editorial-bottom">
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
              <a
                href={SITE_CONFIG.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="reviews-all-maps-link"
                onClick={() => trackEvent('click_ver_en_maps')}
              >
                <span>Leer todas las reseñas en Google Maps</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* 4. BANNER DE CUMPLEAÑOS Y GRUPOS */}
        <section
          id="cumples"
          className="quick-order-section"
          aria-label="Reservas de cumpleaños y grupos"
        >
          <div className="container">
            <div className="quick-order-banner">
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
            </div>
          </div>
        </section>

        {/* 5. EXPERIENCIA Y AMBIENTACIÓN: SOBRE BOIS (STICKY SCROLL PINNING + 3D FLIP) */}
        <section
          id="sobre-bois"
          ref={aboutRunwayRef}
          className="about-section about-sticky-runway"
          aria-label="Sobre BOIS Café y Cantina"
        >
          <div className="about-sticky-stage">
            <div className="container">
              <div className="about-card">
                <div className="about-text-col about-editorial-col">
                  <span className="section-eyebrow about-eyebrow">
                    <MapPin size={14} /> {SITE_CONFIG.about.eyebrow}
                  </span>

                  <h2 className="about-title">{SITE_CONFIG.about.title}</h2>
                  {SITE_CONFIG.about.intro && (
                    <p className="about-intro">{renderRichText(SITE_CONFIG.about.intro)}</p>
                  )}

                  <div
                    className="about-flip-grid"
                    role="list"
                    aria-label="Los 3 momentos del día en BOIS"
                  >
                  {SITE_CONFIG.about.moments.map((moment, idx) => {
                    const meta =
                      moment.icon === 'coffee'
                        ? { label: 'Mañana', sub: 'Desde las 8 hs · Cafetería' }
                        : moment.icon === 'utensils'
                        ? { label: 'Mediodía', sub: 'Desde las 11 hs · Cocina & Menú' }
                        : { label: 'Noche', sub: 'Desde las 19 hs · Cantina & Bar' };
                    const isFlipped = !!flippedMoments[idx];

                    return (
                      <div
                        key={idx}
                        ref={(el) => {
                          momentRefs.current[idx] = el;
                        }}
                        data-moment-idx={idx}
                        role="listitem"
                        className={`about-flip-card ${isFlipped ? 'is-flipped' : ''}`}
                        onClick={() =>
                          setFlippedMoments((prev) => {
                            const next = [...prev];
                            next[idx] = !next[idx];
                            return next;
                          })
                        }
                        title="Tocar para girar la tarjeta"
                      >
                        <div className="about-flip-inner">
                          {/* FRENTE: Ícono minimalista + Momento del día */}
                          <div className="about-flip-face about-flip-front">
                            <span className="about-flip-icon-circle" aria-hidden="true">
                              {moment.icon === 'coffee' && <Coffee size={32} />}
                              {moment.icon === 'utensils' && <Utensils size={32} />}
                              {moment.icon === 'wine' && <Wine size={32} />}
                            </span>
                            <h3 className="about-flip-front-title">{meta.label}</h3>
                            <span className="about-flip-front-sub">{meta.sub}</span>
                          </div>

                          {/* DORSO: Historia revelada al scrollear */}
                          <div className="about-flip-face about-flip-back">
                            <div className="about-flip-back-head">
                              <span className="about-flip-mini-icon" aria-hidden="true">
                                {moment.icon === 'coffee' && <Coffee size={17} />}
                                {moment.icon === 'utensils' && <Utensils size={17} />}
                                {moment.icon === 'wine' && <Wine size={17} />}
                              </span>
                              <div>
                                <strong>{meta.label}</strong>
                                <span>{meta.sub}</span>
                              </div>
                            </div>
                            <p className="about-flip-back-text">{renderRichText(moment.text)}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  </div>

                  {/* Indicador sutil de progreso del scroll-reveal en escritorio */}
                  <div className="about-scroll-hint" aria-hidden="true">
                    <span>
                      {flippedMoments.every(Boolean)
                        ? 'Seguir bajando para ver horarios y ubicación ↓'
                        : 'Deslizar despacio para descubrir cada momento del día ↓'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6A. HORARIOS DE ATENCIÓN (SECCIÓN INDEPENDIENTE) */}
        <section id="horarios-faq" className="schedule-faq-section" aria-label="Horarios de atención">
          <div className="container">
            <div className="schedule-box">
              <div className="schedule-box-header">
                <span className="section-eyebrow">
                  <Clock size={14} /> Nuestros Horarios
                </span>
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
          </div>
        </section>

        {/* 6B. DUDAS RÁPIDAS / PREGUNTAS FRECUENTES (SECCIÓN INDEPENDIENTE) */}
        <section id="dudas-rapidas" className="faq-standalone-section" aria-label="Dudas rápidas y preguntas frecuentes">
          <div className="container">
            <div className="faq-box">
              <h2 className="schedule-box-title">Dudas rápidas</h2>
              <p className="schedule-box-detail">Tocar cualquier pregunta para ver la respuesta</p>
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
        </section>

        {/* 7. MAPA GOOGLE FULL-WIDTH */}
        <section id="ubicacion" className="fullwidth-map-section" aria-label="Ubicación de BOIS en Google Maps">
          <div className="container">
            <div className="section-header map-section-header">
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
      <footer ref={footerRef} className="site-footer site-footer-editorial">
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
              <span className="footer-legal-sep" aria-hidden="true">·</span>
              <button
                type="button"
                className="footer-privacy-trigger"
                onClick={() => setIsPrivacyOpen(true)}
              >
                Privacidad
              </button>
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

      {/* TOAST SUTIL DE CONFIRMACIÓN AL AGREGAR UNA BURGER O PROMO */}
      {cartToast && (
        <div key={cartToast.id} className="cart-toast-pill" role="status" aria-live="polite">
          <span className="cart-toast-check" aria-hidden="true">✓</span>
          <span>{cartToast.label}</span>
        </div>
      )}

      {/* PASTILLA FLOTANTE DEL PEDIDO CON PERSONALIDAD VIVA (1 PROMO = 2 BURGERS) */}
      {!isBurgerDrawerOpen && (burgerCart.length > 0 || isHeaderScrolled) && (() => {
        const totalQty = burgerCart.reduce((s, i) => s + i.quantity * (i.isPromo ? 2 : 1), 0);
        const totalAmt = burgerCart.reduce((s, i) => s + i.price * i.quantity, 0);
        const pillMessage =
          totalQty === 0
            ? '¿Te tienta una burger?'
            : totalQty === 1
            ? 'Arrancamos muy bien'
            : totalQty === 2
            ? '¿Para compartir o puro bajón?'
            : 'Planes que sí';

        const pillSub =
          totalQty === 0
            ? 'Todas salen con papas fritas'
            : `${totalQty} ${totalQty === 1 ? 'burger' : 'burgers'} con papas · Confirmar`;

        return (
          <button
            type="button"
            className={`floating-cart-pill ${totalQty === 0 ? 'is-empty' : 'has-items'} ${cartPulse ? 'is-pulsing' : ''} ${isFooterVisible ? 'is-hidden-footer' : ''}`}
            onClick={() => {
              setDrawerFocusBurgerId(null);
              setDrawerInitialStep(totalQty > 0 ? 'checkout' : 'catalog');
              setIsBurgerDrawerOpen(true);
            }}
            aria-label={totalQty > 0 ? `${pillMessage} — Ver mi pedido` : '¿Te tienta una burger?'}
          >
            <div className="floating-cart-left">
              <div className="floating-cart-icon-wrap" aria-hidden="true">
                <ShoppingBag size={18} />
                {totalQty > 0 && (
                  <span className="floating-cart-count">{totalQty}</span>
                )}
              </div>
              <div className="floating-cart-copy">
                <span className="floating-cart-text">{pillMessage}</span>
                <span className="floating-cart-sub">{pillSub}</span>
              </div>
            </div>
            <span className="floating-cart-cta-chip">
              <span className="floating-cart-price-val">
                {totalQty > 0 ? `$${totalAmt.toLocaleString('es-AR')}` : 'Elegir'}
              </span>
              <ArrowRight size={14} className="floating-cart-arrow" />
            </span>
          </button>
        );
      })()}

      {/* STICKER DIE-CUT SILUETA DE ARBOLITO + CINTA MESA NAVIDEÑA */}
      {SITE_CONFIG.christmasMenu?.showFloatingSticker && !isBurgerDrawerOpen && !isChristmasModalOpen && (
        <button
          key={isHeaderScrolled ? 'xmas-sticker-scrolled' : 'xmas-sticker-hero'}
          type="button"
          className={`floating-christmas-sticker ${isFooterVisible ? 'is-hidden-footer' : ''}`}
          onClick={() => {
            trackEvent('open_menu_navidad');
            setIsChristmasModalOpen(true);
          }}
          aria-label="Mesa Navideña — Disfrutá de nuestra comida en tu mesa navideña"
          title="Disfrutá de nuestra comida en tu mesa navideña"
        >
          <svg
            viewBox="-8 -8 104 102"
            width="102"
            height="98"
            className="christmas-tree-svg"
            aria-hidden="true"
          >
            {/* Contorno blanco die-cut siguiendo exactamente la silueta del arbolito */}
            <g
              fill="#FFFFFF"
              stroke="#FFFFFF"
              strokeWidth="10"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <path d="M44 4 L46.8 11.2 L54.4 11.6 L48.4 16.4 L50.4 23.8 L44 19.6 L37.6 23.8 L39.6 16.4 L33.6 11.6 L41.2 11.2 Z" />
              <path d="M44 20 L62 42 C63 43.3 62.1 45 60.5 45 L27.5 45 C25.9 45 25 43.3 26 42 Z" />
              <path d="M44 33 L68 58 C69 59.3 68.1 61 66.5 61 L21.5 61 C19.9 61 19 59.3 20 58 Z" />
              <path d="M44 47 L74 73 C75.2 74.1 74.4 76 72.8 76 L15.2 76 C13.6 76 12.8 74.1 14 73 Z" />
              <rect x="38.5" y="75" width="11" height="9" rx="2.5" />
            </g>

            {/* Ilustración del arbolito encima del contorno blanco */}
            <path
              d="M44 4 L46.8 11.2 L54.4 11.6 L48.4 16.4 L50.4 23.8 L44 19.6 L37.6 23.8 L39.6 16.4 L33.6 11.6 L41.2 11.2 Z"
              fill="#E8B949"
            />
            <path
              d="M44 20 L62 42 C63 43.3 62.1 45 60.5 45 L27.5 45 C25.9 45 25 43.3 26 42 Z"
              fill="#1D5A4B"
            />
            <path
              d="M44 33 L68 58 C69 59.3 68.1 61 66.5 61 L21.5 61 C19.9 61 19 59.3 20 58 Z"
              fill="#15473B"
            />
            <path
              d="M44 47 L74 73 C75.2 74.1 74.4 76 72.8 76 L15.2 76 C13.6 76 12.8 74.1 14 73 Z"
              fill="#0F372E"
            />
            <rect x="38.5" y="75" width="11" height="9" rx="2.5" fill="#8A5A3B" />
            <circle cx="38" cy="37" r="2.6" fill="#F3DFB0" />
            <circle cx="51" cy="40" r="2.2" fill="#D9534F" />
            <circle cx="32" cy="53" r="2.6" fill="#D9534F" />
            <circle cx="45" cy="52" r="2.8" fill="#F3DFB0" />
            <circle cx="57" cy="56" r="2.3" fill="#F3DFB0" />
            <circle cx="27" cy="68" r="2.6" fill="#F3DFB0" />
            <circle cx="42" cy="67" r="2.5" fill="#D9534F" />
            <circle cx="58" cy="69" r="2.8" fill="#F3DFB0" />
          </svg>
          <span className="christmas-sticker-ribbon">
            MESA NAVIDEÑA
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
        onOpenChristmasModal={() => {
          trackEvent('open_menu_navidad', { source: 'nav_drawer' });
          setIsChristmasModalOpen(true);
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
        onItemAdded={showCartToast}
      />

      {/* MODAL DE MESA NAVIDEÑA BOIS */}
      {isChristmasModalOpen && SITE_CONFIG.christmasMenu && (() => {
        const xmas = SITE_CONFIG.christmasMenu;
        const toggleChristmasDish = (dishName) => {
          setSelectedChristmasDishes((prev) =>
            prev.includes(dishName)
              ? prev.filter((d) => d !== dishName)
              : [...prev, dishName]
          );
        };

        const allDishNames = xmas.dishes.map((d) => d.name);
        const allSelected =
          allDishNames.length > 0 && selectedChristmasDishes.length === allDishNames.length;

        const toggleAllChristmasDishes = () => {
          setSelectedChristmasDishes(allSelected ? [] : allDishNames);
        };

        const buildChristmasWhatsAppUrl = () => {
          const dateLabel = christmasDate === '31/12' ? '31/12 (Año Nuevo)' : '24/12 (Navidad)';
          if (selectedChristmasDishes.length > 0) {
            const listText = selectedChristmasDishes.map((d) => `• ${d}`).join('\n');
            return getWhatsAppUrl(
              `Hola BOIS! 🎄 Quiero encargar el Menú Festivo para llevar:\n\n📅 *Retiro:* ${dateLabel}, de 12 a 16 hs en el local\n👥 *Para ${christmasGuests} personas*\n\n🍽️ *Platos:*\n${listText}\n\n¿Me pasan precios y disponibilidad?`
            );
          }
          return getWhatsAppUrl(
            `Hola BOIS! 🎄 Quiero consultar precios del Menú Festivo para llevar (${dateLabel}, ${christmasGuests} personas · retiro de 12 a 16 hs en el local).`
          );
        };

        return (
          <div
            className="christmas-modal-backdrop"
            onClick={() => setIsChristmasModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="christmas-modal-title"
          >
            <div
              className="christmas-modal-card christmas-modal-v2 christmas-modal-flyer"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Cabecera estilo flyer Menú Festivo */}
              <div className="christmas-modal-header">
                <div className="christmas-modal-header-text">
                  <h2 id="christmas-modal-title" className="christmas-modal-title">
                    Menú Festivo
                  </h2>
                  <span className="christmas-modal-eyebrow">PARA LLEVAR</span>
                  <p className="christmas-modal-flyer-sub">{xmas.title}</p>
                </div>
                <button
                  type="button"
                  className="christmas-modal-close"
                  onClick={() => setIsChristmasModalOpen(false)}
                  aria-label="Cerrar menú festivo"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="christmas-modal-body">
                {/* Datos clave del flyer: plazo de pedidos + retiro 24 y 31 de 12 a 16hs */}
                <div className="christmas-pickup-banner christmas-pickup-banner-stacked" role="note">
                  <div className="christmas-pickup-line">
                    <Clock size={17} className="christmas-pickup-icon" aria-hidden="true" />
                    <strong>{xmas.orderDeadline || 'Pedidos hasta 48 hs antes de cada fiesta'}</strong>
                  </div>
                  <div className="christmas-pickup-line">
                    <MapPin size={17} className="christmas-pickup-icon" aria-hidden="true" />
                    <strong>{xmas.pickupNotice}</strong>
                  </div>
                </div>

                {/* Paso 1: Fecha de retiro (24 o 31) */}
                <div className="christmas-step-block">
                  <div className="christmas-step-head">
                    <span className="christmas-step-label">1. Fecha de retiro (12 a 16 hs)</span>
                  </div>
                  <div className="christmas-guests-tabs christmas-date-tabs" role="radiogroup" aria-label="Fecha de retiro">
                    {[
                      { id: '24/12', label: '24 de dic', sub: 'Navidad' },
                      { id: '31/12', label: '31 de dic', sub: 'Año Nuevo' },
                    ].map((opt) => {
                      const isActive = christmasDate === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={isActive}
                          className={`christmas-guest-btn ${isActive ? 'is-active' : ''}`}
                          onClick={() => setChristmasDate(opt.id)}
                        >
                          <strong>{opt.label}</strong>
                          <span>{opt.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Paso 2: Cantidad de personas */}
                <div className="christmas-step-block">
                  <div className="christmas-step-head">
                    <span className="christmas-step-label">2. Cantidad de personas</span>
                  </div>
                  <div className="christmas-guests-tabs" role="radiogroup" aria-label="Cantidad de personas">
                    {[2, 4, 6].map((count) => {
                      const isActive = christmasGuests === count;
                      return (
                        <button
                          key={count}
                          type="button"
                          role="radio"
                          aria-checked={isActive}
                          className={`christmas-guest-btn ${isActive ? 'is-active' : ''}`}
                          onClick={() => setChristmasGuests(count)}
                        >
                          <strong>{count}</strong>
                          <span>personas</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Paso 3: Selección de platos */}
                <div className="christmas-step-block">
                  <div className="christmas-step-head">
                    <span className="christmas-step-label">3. Platos para encargar</span>
                    <button
                      type="button"
                      className="christmas-select-all-btn"
                      onClick={toggleAllChristmasDishes}
                    >
                      {allSelected ? 'Quitar todos' : 'Seleccionar todos'}
                    </button>
                  </div>

                  <div className="christmas-dishes-grid christmas-modal-grid" role="list" aria-label="Platos del Menú de Navidad">
                    {xmas.dishes.map((dish) => {
                      const isSelected = selectedChristmasDishes.includes(dish.name);
                      return (
                        <button
                          key={dish.id}
                          type="button"
                          role="listitem"
                          aria-pressed={isSelected}
                          className={`christmas-dish-card ${isSelected ? 'is-selected' : ''}`}
                          onClick={() => toggleChristmasDish(dish.name)}
                        >
                          <div className="christmas-dish-head">
                            <h3 className="christmas-dish-name">{dish.name}</h3>
                            <span className={`christmas-dish-check ${isSelected ? 'is-on' : ''}`} aria-hidden="true">
                              {isSelected ? <CheckCircle2 size={16} /> : <Plus size={14} />}
                            </span>
                          </div>
                          {dish.detail && (
                            <p className="christmas-dish-detail">{dish.detail}</p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Pie de acción limpio estilo flyer (logo BOIS + resumen + CTA) */}
              <div className="christmas-modal-footer">
                <div className="christmas-footer-brand">
                  <img
                    src={SITE_CONFIG.logos.monogramCream}
                    alt="BOIS"
                    className="christmas-footer-logo"
                  />
                  <div className="christmas-footer-summary">
                    <strong>Mesa para {christmasGuests} · {christmasDate}</strong>
                    <span>
                      {selectedChristmasDishes.length > 0
                        ? `${selectedChristmasDishes.length} ${selectedChristmasDishes.length === 1 ? 'plato elegido' : 'platos elegidos'}`
                        : 'Consulta general de precios'}
                    </span>
                  </div>
                </div>
                <a
                  href={buildChristmasWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-christmas-wa"
                  onClick={() => trackWhatsAppLead('menu_navidad')}
                >
                  <MessageCircle size={18} />
                  <span>
                    {selectedChristmasDishes.length > 0
                      ? 'Encargar por WhatsApp'
                      : 'Consultas & reservas'}
                  </span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        );
      })()}

      {/* MODAL DE POLÍTICA DE PRIVACIDAD Y COOKIES (GOOGLE ADS / META / LEY 25.326) */}
      {isPrivacyOpen && (
        <div
          className="privacy-modal-backdrop"
          onClick={() => setIsPrivacyOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
        >
          <div
            className="privacy-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="privacy-modal-header">
              <div>
                <span className="privacy-modal-eyebrow">BOIS · Mar del Plata</span>
                <h2 id="privacy-modal-title" className="privacy-modal-title">
                  Política de Privacidad y Cookies
                </h2>
              </div>
              <button
                type="button"
                className="privacy-modal-close"
                onClick={() => setIsPrivacyOpen(false)}
                aria-label="Cerrar política de privacidad"
              >
                <X size={19} />
              </button>
            </div>

            <div className="privacy-modal-body">
              <p>
                En <strong>BOIS Café &amp; Cantina</strong> (Castelli 2011 esq. Tucumán, Mar del Plata, Buenos Aires, Argentina) respetamos tu privacidad conforme a la Ley N.º 25.326 de Protección de Datos Personales.
              </p>

              <h3>1. Pedidos, consultas y reservas</h3>
              <p>
                Este sitio no solicita registro ni procesa pagos con tarjeta. Cuando armás un pedido o consultás por disponibilidad, el mensaje se envía voluntariamente a nuestro WhatsApp oficial para coordinar la entrega o reserva.
              </p>

              <h3>2. Medición, cookies y publicidad</h3>
              <p>
                Utilizamos cookies y herramientas de análisis y medición publicitaria (como Google Analytics, Google Ads, Meta Pixel y métricas propias anónimas) para entender qué platos interesan más, medir el rendimiento de nuestras campañas y mejorar la experiencia en la web.
              </p>

              <h3>3. Control del usuario y contacto</h3>
              <p>
                Podés desactivar o eliminar las cookies en cualquier momento desde la configuración de tu navegador. Ante cualquier duda sobre tus datos, podés escribirnos directamente por WhatsApp o visitarnos en nuestra esquina.
              </p>
            </div>

            <div className="privacy-modal-footer">
              <button
                type="button"
                className="btn-privacy-ok"
                onClick={() => setIsPrivacyOpen(false)}
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POP-UP MODAL: PROMO DEL DÍA */}
      {isDailyPromoPopupOpen && todayPromos.length > 0 && (
        <div
          className="daily-promo-popup-backdrop"
          onClick={() => setIsDailyPromoPopupOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="daily-promo-popup-title"
        >
          <div
            className={`daily-promo-popup-card ${todayPromos.length > 1 ? 'has-multiple' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="daily-promo-popup-close"
              onClick={() => setIsDailyPromoPopupOpen(false)}
              aria-label="Cerrar promo del día"
            >
              <X size={18} />
            </button>

            {/* Variante 1 promo (Lunes a Viernes y Domingos) */}
            {todayPromos.length === 1 && (() => {
              const p = todayPromos[0];
              const sameImg = p.images[0] === p.images[1];
              const savings = p.regularPrice ? p.regularPrice - p.price : 0;

              return (
                <>
                  <div className={`daily-promo-popup-media ${sameImg ? 'is-single' : 'is-split'}`}>
                    <img src={p.images[0]} alt={p.name} className="daily-promo-popup-img" />
                    {!sameImg && (
                      <img src={p.images[1]} alt={p.name} className="daily-promo-popup-img" />
                    )}
                    <span className="daily-promo-popup-eyebrow">
                      🔥 PROMO DE HOY · {todayDayLabel.toUpperCase()}
                    </span>
                  </div>

                  <div className="daily-promo-popup-body">
                    <h2 id="daily-promo-popup-title" className="daily-promo-popup-title">
                      {p.name}
                    </h2>
                    <p className="daily-promo-popup-sub">
                      {p.subtitle} · Válido en Take Away &amp; Delivery
                    </p>

                    <div className="daily-promo-popup-price-row">
                      {p.regularPrice && (
                        <span className="daily-promo-popup-old">
                          {p.regularPrice.toLocaleString('es-AR')}
                        </span>
                      )}
                      <strong className="daily-promo-popup-now">
                        {p.price.toLocaleString('es-AR')}
                      </strong>
                      {savings > 0 && (
                        <span className="daily-promo-popup-save-inline">
                          Ahorrás {savings.toLocaleString('es-AR')}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      className="btn-daily-promo-popup-cta"
                      onClick={() => {
                        addPromoInline(p);
                        setIsDailyPromoPopupOpen(false);
                        setDrawerFocusBurgerId(null);
                        setDrawerInitialStep('checkout');
                        setIsBurgerDrawerOpen(true);
                      }}
                    >
                      <ShoppingBag size={17} />
                      <span>Agregar promo al pedido</span>
                      <ArrowRight size={16} />
                    </button>

                    <button
                      type="button"
                      className="btn-daily-promo-popup-dismiss"
                      onClick={() => setIsDailyPromoPopupOpen(false)}
                    >
                      Seguir viendo la web
                    </button>
                  </div>
                </>
              );
            })()}

            {/* Variante 2 promos (Sábados) */}
            {todayPromos.length > 1 && (
              <div className="daily-promo-popup-body is-multi">
                <span className="daily-promo-popup-eyebrow is-inline">
                  🔥 PROMOS DE HOY · {todayDayLabel.toUpperCase()}
                </span>
                <h2 id="daily-promo-popup-title" className="daily-promo-popup-title">
                  Elegir promo del día
                </h2>
                <p className="daily-promo-popup-sub">
                  2 Dobles con papas fritas · Take Away &amp; Delivery
                </p>

                <div className="daily-promo-popup-multi-list">
                  {todayPromos.map((p) => {
                    const savings = p.regularPrice ? p.regularPrice - p.price : 0;
                    return (
                      <div key={p.id} className="daily-promo-popup-multi-item">
                        <div className="daily-promo-popup-multi-thumbs" aria-hidden="true">
                          <img src={p.images[0]} alt="" />
                          <img src={p.images[1]} alt="" />
                        </div>
                        <div className="daily-promo-popup-multi-info">
                          <strong>{p.name}</strong>
                          <div className="daily-promo-popup-multi-prices">
                            {p.regularPrice && (
                              <s>{p.regularPrice.toLocaleString('es-AR')}</s>
                            )}
                            <span>{p.price.toLocaleString('es-AR')}</span>
                            {savings > 0 && (
                              <em>−{savings.toLocaleString('es-AR')}</em>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn-daily-promo-popup-mini"
                          onClick={() => {
                            addPromoInline(p);
                            setIsDailyPromoPopupOpen(false);
                            setDrawerFocusBurgerId(null);
                            setDrawerInitialStep('checkout');
                            setIsBurgerDrawerOpen(true);
                          }}
                        >
                          <Plus size={15} />
                          <span>Pedir</span>
                        </button>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="btn-daily-promo-popup-dismiss"
                  onClick={() => setIsDailyPromoPopupOpen(false)}
                >
                  Seguir viendo la web
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* LIGHTBOX DE GALERÍA (MENÚ DEL DÍA Y FOTOS DEL LUGAR) */}
      {lightboxIdx !== null && activeLightboxItems[lightboxIdx] && (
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
              setLightboxIdx((lightboxIdx - 1 + activeLightboxItems.length) % activeLightboxItems.length);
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
              src={activeLightboxItems[lightboxIdx].src}
              alt={activeLightboxItems[lightboxIdx].alt}
              className="venue-lightbox-img"
            />
            <figcaption className="venue-lightbox-caption">
              <span>{activeLightboxItems[lightboxIdx].caption}</span>
              <span className="venue-lightbox-counter">
                {lightboxIdx + 1} / {activeLightboxItems.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="venue-lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % activeLightboxItems.length);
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
