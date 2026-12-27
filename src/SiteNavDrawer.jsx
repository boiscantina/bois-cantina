import React, { useEffect } from 'react';
import {
  X,
  Beef,
  Utensils,
  Wine,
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

export default function SiteNavDrawer({ isOpen, onClose, onOpenOrderDrawer, onOpenChristmasModal }) {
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
      id: 'navidad',
      title: 'Menú Festivo',
      icon: Utensils,
      badge: 'Especial',
    },
    {
      id: 'burgers',
      title: 'Hamburguesas',
      icon: Beef,
    },
    {
      id: 'menu-del-dia',
      title: 'Menú del Día',
      icon: Utensils,
    },
    {
      id: 'cocteleria',
      title: 'Coctelería de Autor',
      icon: Wine,
    },
    {
      id: 'resenas',
      title: 'Opiniones en Google',
      icon: Star,
      badge: `${SITE_CONFIG.googleRating.score}★`,
    },
    {
      id: 'cumples',
      title: 'Cumpleaños & Grupos',
      icon: PartyPopper,
    },
    {
      id: 'sobre-bois',
      title: 'Sobre BOIS',
      icon: Coffee,
    },
    {
      id: 'horarios-faq',
      title: 'Horarios & Dudas',
      icon: Clock,
    },
  ];

  const handleNavClick = (targetId) => (e) => {
    e.preventDefault();
    onClose();
    if (targetId === 'navidad' && typeof onOpenChristmasModal === 'function') {
      setTimeout(() => onOpenChristmasModal(), 140);
      return;
    }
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

        {/* Cuerpo scrolleable: Secciones minimalistas + Mini Mapa */}
        <nav className="site-nav-body" aria-label="Secciones de la página">
          <ul className="site-nav-list site-nav-list-minimal">
            {navItems.map((item) => {
              const IconComp = item.icon;
              return (
                <li key={item.id} className="site-nav-item">
                  <a
                    href={`#${item.id}`}
                    onClick={handleNavClick(item.id)}
                    className="site-nav-link site-nav-link-minimal"
                  >
                    <IconComp size={17} className="site-nav-minimal-icon" />
                    <span className="site-nav-link-title">{item.title}</span>
                    {item.badge && (
                      <span className="site-nav-minimal-rating">{item.badge}</span>
                    )}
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
