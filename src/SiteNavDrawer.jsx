import React, { useEffect } from 'react';
import {
  X,
  Beef,
  Utensils,
  Star,
  PartyPopper,
  Coffee,
  Clock,
  MapPin,
  MessageCircle,
  Instagram,
  ChevronRight,
  ExternalLink,
  ShoppingBag,
  Navigation,
} from 'lucide-react';
import { SITE_CONFIG, getBoisLiveStatus, getWhatsAppUrl } from './config';
import { trackEvent, trackWhatsAppLead } from './analytics';

export default function SiteNavDrawer({ isOpen, onClose, onOpenOrderDrawer }) {
  const liveStatus = getBoisLiveStatus();
  const whatsappUrl = getWhatsAppUrl();
  const igBurgers =
    SITE_CONFIG.instagram?.accounts?.[0]?.url || 'https://www.instagram.com/boisburgers/';
  const igCantina =
    SITE_CONFIG.instagram?.accounts?.[1]?.url || 'https://www.instagram.com/boiscantina/';

  // Bloquear scroll de la página y cerrar con tecla Escape
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen, onClose]);

  const navItems = [
    {
      id: 'burgers',
      title: 'Hamburguesas',
      subtitle: 'Armá tu pedido · 12 opciones con papas',
      icon: Beef,
      badge: '12 Variedades',
    },
    {
      id: 'menu-del-dia',
      title: 'Menú del Día',
      subtitle: 'Lun a Vie desde 11 hs · Salón $18.500 / Take Away $13.500',
      icon: Utensils,
      badge: 'Lun a Vie',
    },
    {
      id: 'resenas',
      title: 'Reseñas en Google',
      subtitle: `${SITE_CONFIG.googleRating.score}★ (+${SITE_CONFIG.googleRating.reviewsCount} reseñas verificadas)`,
      icon: Star,
      badge: `${SITE_CONFIG.googleRating.score}★`,
    },
    {
      id: 'cumples',
      title: 'Cumpleaños & Grupos',
      subtitle: 'Reservas de mesas, salón & deck',
      icon: PartyPopper,
    },
    {
      id: 'sobre-bois',
      title: 'Sobre BOIS',
      subtitle: 'Café Fruto Negro, cantina & barcito',
      icon: Coffee,
    },
    {
      id: 'horarios-faq',
      title: 'Horarios & Dudas',
      subtitle: 'Turnos de salón, delivery y preguntas',
      icon: Clock,
    },
    {
      id: 'ubicacion',
      title: 'Ubicación & Mapa',
      subtitle: 'Tucumán 2900 (esq. Castelli 2000)',
      icon: MapPin,
    },
  ];

  const handleNavClick = (targetId) => (e) => {
    e.preventDefault();
    onClose();
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 140);
  };

  if (!isOpen) return null;

  return (
    <div
      className="site-nav-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación principal"
    >
      <aside
        className="site-nav-drawer site-nav-drawer-dark"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Encabezado Editorial BOIS */}
        <div className="site-nav-header">
          <div className="site-nav-brand">
            <img
              src={SITE_CONFIG.logos.monogramCream}
              alt="BS Monograma BOIS"
              className="site-nav-logo-img"
            />
            <div>
              <span className="site-nav-title">BOIS</span>
              <span className="site-nav-sub">{SITE_CONFIG.brandSub}</span>
            </div>
          </div>
          <button
            type="button"
            className="site-nav-close-btn"
            onClick={onClose}
            aria-label="Cerrar menú"
          >
            <X size={20} />
          </button>
        </div>

        {/* Estado en vivo real */}
        <div className={`site-nav-status-banner ${liveStatus.isOpen ? 'is-open' : 'is-closed'}`}>
          <span className="status-dot" />
          <span className="site-nav-status-text">
            <strong>{liveStatus.isOpen ? 'Abierto ahora' : 'Cerrado ahora'}</strong> · {liveStatus.detail}
          </span>
        </div>

        {/* Cuerpo scrolleable: Secciones + Mini Mapa */}
        <nav className="site-nav-body" aria-label="Secciones de la página">
          <ul className="site-nav-list">
            {navItems.map((item) => {
              const IconComp = item.icon;
              return (
                <li key={item.id} className="site-nav-item">
                  <a
                    href={`#${item.id}`}
                    onClick={handleNavClick(item.id)}
                    className="site-nav-link"
                  >
                    <div className="site-nav-link-icon-wrap">
                      <IconComp size={17} />
                    </div>
                    <div className="site-nav-link-info">
                      <div className="site-nav-link-title-row">
                        <span className="site-nav-link-title">{item.title}</span>
                        {item.badge && (
                          <span className="site-nav-link-badge">{item.badge}</span>
                        )}
                      </div>
                      <span className="site-nav-link-sub">{item.subtitle}</span>
                    </div>
                    <ChevronRight size={15} className="site-nav-chevron" />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mini Mapa interactivo en escala de grises */}
          <div className="site-nav-minimap-card">
            <iframe
              title="Mini mapa de BOIS en Tucumán 2900 esquina Castelli 2000"
              src={SITE_CONFIG.introSection.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="site-nav-minimap-iframe"
            />
            <div className="site-nav-minimap-bar">
              <div className="site-nav-minimap-addr">
                <MapPin size={13} />
                <span>Tucumán 2900 (esq. Castelli)</span>
              </div>
              <a
                href={SITE_CONFIG.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-nav-minimap-cta"
                onClick={() => trackEvent('click_como_llegar', { location: 'nav_drawer' })}
              >
                <span>Cómo llegar</span>
                <Navigation size={11} />
              </a>
            </div>
          </div>
        </nav>

        {/* Footer del menú con acciones rápidas */}
        <div className="site-nav-footer">
          <div className="site-nav-cta-row">
            {onOpenOrderDrawer && (
              <button
                type="button"
                className="site-nav-order-btn"
                onClick={() => {
                  onClose();
                  setTimeout(() => onOpenOrderDrawer(), 120);
                }}
              >
                <ShoppingBag size={16} />
                <span>Armar pedido</span>
              </button>
            )}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-nav-wa-btn"
              onClick={() => trackWhatsAppLead('nav_drawer')}
            >
              <MessageCircle size={16} />
              <span>Consultas &amp; Reservas</span>
            </a>
          </div>

          <div className="site-nav-socials-links">
            <a
              href={igBurgers}
              target="_blank"
              rel="noopener noreferrer"
              className="site-nav-social-pill"
              title="Instagram de Hamburguesas"
              onClick={() =>
                trackEvent('click_instagram', { account: '@boisburgers', location: 'nav_drawer' })
              }
            >
              <Instagram size={14} />
              <span>@boisburgers</span>
              <ExternalLink size={11} />
            </a>
            <a
              href={igCantina}
              target="_blank"
              rel="noopener noreferrer"
              className="site-nav-social-pill"
              title="Instagram de Cantina & Café"
              onClick={() =>
                trackEvent('click_instagram', { account: '@boiscantina', location: 'nav_drawer' })
              }
            >
              <Instagram size={14} />
              <span>@boiscantina</span>
              <ExternalLink size={11} />
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
