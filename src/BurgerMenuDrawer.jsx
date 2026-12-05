import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  Flame,
  Check,
  Truck,
  Store,
  MapPin,
  Banknote,
  Landmark,
  ChevronDown,
} from 'lucide-react';
import { SITE_CONFIG } from './config';
import { trackEvent } from './analytics';

// Helper para armar la descripción dinámica poniendo los medallones al final
function formatBurgerIngredients(burger, size = 'doble') {
  const cleanBase = (burger.ingredientsSuffix || '').trim().replace(/\.$/, '');
  const capitalized = cleanBase.charAt(0).toUpperCase() + cleanBase.slice(1);

  if (burger.id === 'rookie') {
    return `${capitalized} · 1 medallón de pollo crispy crocante.`;
  }

  const numWord =
    size === 'triple'
      ? '3 medallones de carne fresca'
      : size === 'doble'
      ? '2 medallones de carne fresca'
      : '1 medallón de carne fresca';

  if (burger.id === 'onion-bs') {
    const verb = size === 'simple' ? 'smasheado' : 'smasheados';
    return `Cebolla a la plancha (estilo Oklahoma) y queso cheddar fundido · ${numWord} ${verb}.`;
  }

  return `${capitalized} · ${numWord}.`;
}

export default function BurgerMenuDrawer({
  isOpen,
  onClose,
  cart,
  setCart,
  selectedBurgerIdToFocus = null,
  initialStep = 'catalog',
}) {
  // Paso actual dentro del drawer: 'catalog' (elegir burgers) o 'checkout' (confirmar entrega/pago)
  const [step, setStep] = useState('catalog');
  // Estado para el tamaño seleccionado por cada burger en el catálogo
  const [selectedSizes, setSelectedSizes] = useState({});
  // Modalidad: 'delivery' o 'pickup' (pasar a retirar)
  const [orderType, setOrderType] = useState('delivery');
  // Dirección para delivery
  const [deliveryAddress, setDeliveryAddress] = useState('');
  // Forma de pago: 'efectivo' o 'transferencia'
  const [paymentMethod, setPaymentMethod] = useState('efectivo');
  // Nota general (ej. sin TACC, etc.)
  const [generalNote, setGeneralNote] = useState('');
  // Feedback visual momentáneo al agregar
  const [addedAnimationId, setAddedAnimationId] = useState(null);
  const [activeBurgerId, setActiveBurgerId] = useState(null);
  const [selectedExtras, setSelectedExtras] = useState({});
  const [openExtrasMap, setOpenExtrasMap] = useState({});
  const [openCartExtrasMap, setOpenCartExtrasMap] = useState({});
  const allExtras = SITE_CONFIG.burgerExtras || [];

  // Promo exclusiva del día en Argentina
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

  const addPromoToCart = (promo) => {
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

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.key === itemKey);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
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

    setAddedAnimationId(promo.id);
    setTimeout(() => {
      setAddedAnimationId(null);
    }, 1100);
  };

  // Inicializar tamaños por defecto
  useEffect(() => {
    const initialSizes = {};
    SITE_CONFIG.allBurgers.forEach((b) => {
      initialSizes[b.id] = b.defaultSize || Object.keys(b.prices)[0];
    });
    setSelectedSizes(initialSizes);
  }, []);

  // Sincronizar el paso inicial y la burger enfocada al abrir el drawer
  useEffect(() => {
    if (isOpen) {
      setActiveBurgerId(selectedBurgerIdToFocus || null);
      if (initialStep === 'checkout' && cart.length > 0 && !selectedBurgerIdToFocus) {
        setStep('checkout');
      } else {
        setStep('catalog');
      }
    }
  }, [isOpen, initialStep, selectedBurgerIdToFocus]);

  // Si vacían el carrito estando en checkout, volver automáticamente a la carta
  useEffect(() => {
    if (step === 'checkout' && cart.length === 0) {
      setStep('catalog');
    }
  }, [cart.length, step]);

  // Bloquear scroll de la página cuando el drawer está abierto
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

  // Si abrieron el drawer para una burger específica, hacer scroll hasta ella
  useEffect(() => {
    if (isOpen && step === 'catalog' && selectedBurgerIdToFocus) {
      setTimeout(() => {
        const el = document.getElementById(`drawer-burger-${selectedBurgerIdToFocus}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 150);
    }
  }, [isOpen, step, selectedBurgerIdToFocus]);

  const handleSizeChange = (burgerId, size) => {
    setActiveBurgerId(burgerId);
    setSelectedSizes((prev) => ({
      ...prev,
      [burgerId]: size,
    }));
  };

  const toggleBurgerExtra = (burgerId, extraId) => {
    setActiveBurgerId(burgerId);
    setSelectedExtras((prev) => {
      const current = prev[burgerId] || [];
      const exists = current.includes(extraId);
      return {
        ...prev,
        [burgerId]: exists ? current.filter((id) => id !== extraId) : [...current, extraId],
      };
    });
  };

  const toggleCartItemExtra = (itemKey, extra) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.key !== itemKey) return item;
        const currentExtras = item.extras || [];
        const basePrice = item.basePrice ?? item.price - currentExtras.reduce((s, e) => s + e.price, 0);
        const exists = currentExtras.some((e) => e.id === extra.id);
        const nextExtras = exists
          ? currentExtras.filter((e) => e.id !== extra.id)
          : [...currentExtras, extra];
        const nextExtrasTotal = nextExtras.reduce((s, e) => s + e.price, 0);
        return {
          ...item,
          basePrice,
          extras: nextExtras,
          price: basePrice + nextExtrasTotal,
        };
      })
    );
  };

  const togglePromoBurgerExtra = (itemKey, burgerIdx, extra) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.key !== itemKey) return item;
        const currentPromoExtras = item.promoExtras ? item.promoExtras.map((arr) => [...arr]) : [[], []];
        const currentTotalExtras = currentPromoExtras.flat().reduce((s, e) => s + e.price, 0);
        const basePrice = item.basePrice ?? item.price - currentTotalExtras;
        const targetList = currentPromoExtras[burgerIdx] || [];
        const exists = targetList.some((e) => e.id === extra.id);
        currentPromoExtras[burgerIdx] = exists
          ? targetList.filter((e) => e.id !== extra.id)
          : [...targetList, extra];
        const nextTotalExtras = currentPromoExtras.flat().reduce((s, e) => s + e.price, 0);
        return {
          ...item,
          basePrice,
          promoExtras: currentPromoExtras,
          price: basePrice + nextTotalExtras,
        };
      })
    );
  };

  const addToCart = (burger) => {
    setActiveBurgerId(burger.id);
    const size = selectedSizes[burger.id] || burger.defaultSize || Object.keys(burger.prices)[0];
    const basePrice = burger.prices[size];
    const chosenExtraIds = [...(selectedExtras[burger.id] || [])].sort();
    const chosenExtras = allExtras.filter((e) => chosenExtraIds.includes(e.id));
    const extrasTotal = chosenExtras.reduce((s, e) => s + e.price, 0);
    const price = basePrice + extrasTotal;
    const itemKey = chosenExtraIds.length > 0
      ? `${burger.id}_${size}_${chosenExtraIds.join('-')}`
      : `${burger.id}_${size}`;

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

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.key === itemKey);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [
        ...prev,
        {
          key: itemKey,
          burgerId: burger.id,
          name: burger.name,
          size,
          basePrice,
          extras: chosenExtras,
          price,
          quantity: 1,
          image: burger.image,
          note: '',
        },
      ];
    });

    // Feedback visual
    setAddedAnimationId(burger.id);
    setTimeout(() => {
      setAddedAnimationId(null);
    }, 1100);
  };

  const updateQuantity = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.key === key) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const updateItemNote = (key, note) => {
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, note } : item))
    );
  };

  // Totales
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Link formateado para WhatsApp con modalidad, dirección y forma de pago
  const buildWhatsAppUrl = () => {
    if (cart.length === 0) return '#';
    let msg = 'Hola chicos! 🍔 Armé mi pedido desde la web:\n\n';

    cart.forEach((item) => {
      const sizeLabel = item.size.charAt(0).toUpperCase() + item.size.slice(1);
      const itemIcon = item.isPromo ? '🔥' : '🍔';
      msg += `${itemIcon} ${item.quantity}x ${item.name} (${sizeLabel}) — $${(item.price * item.quantity).toLocaleString('es-AR')}\n`;
      if (item.isPromo && item.promoExtras) {
        item.promoExtras.forEach((bExtras, bIdx) => {
          if (bExtras && bExtras.length > 0) {
            const bLabel = (item.promoBurgers && item.promoBurgers[bIdx]) || `Burger #${bIdx + 1}`;
            msg += `   ↳ Extras ${bLabel}: ${bExtras.map((e) => `+ ${e.name} ($${e.price.toLocaleString('es-AR')})`).join(', ')}\n`;
          }
        });
      } else if (item.extras && item.extras.length > 0) {
        msg += `   ↳ Extras: ${item.extras.map((e) => `+ ${e.name} ($${e.price.toLocaleString('es-AR')})`).join(', ')}\n`;
      }
      if (item.note && item.note.trim()) {
        msg += `   ↳ Aclaración: ${item.note.trim()}\n`;
      }
    });

    msg += `\n💰 *Total: $${totalPrice.toLocaleString('es-AR')}*\n`;
    msg += `🍟 _(Todas las burgers incluyen papas fritas)_\n\n`;

    if (orderType === 'delivery') {
      msg += `🛵 *Modalidad: DELIVERY*\n`;
      if (deliveryAddress && deliveryAddress.trim()) {
        msg += `📍 *Dirección de entrega*: ${deliveryAddress.trim()}\n`;
      } else {
        msg += `📍 *Dirección de entrega*: (Te paso la dirección a continuación)\n`;
      }
    } else {
      msg += `🛍️ *Modalidad: PASAR A RETIRAR (Take Away)*\n`;
      msg += `📍 *Retiro por el local*: Tucumán 2900 (esquina Castelli 2000)\n`;
    }

    msg +=
      paymentMethod === 'efectivo'
        ? `💵 *Forma de pago*: Efectivo\n`
        : `📲 *Forma de pago*: Transferencia\n`;

    if (generalNote && generalNote.trim()) {
      msg += `📝 *Nota adicional*: ${generalNote.trim()}\n`;
    }

    msg += `\n¿Me confirman cuánto demora? ¡Gracias!`;

    const phone = SITE_CONFIG.contact.whatsappPhone || '5492234251674';
    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  };

  if (!isOpen) return null;

  return (
    <div className="drawer-overlay" onClick={onClose} aria-modal="true" role="dialog">
      <div
        className="drawer-panel"
        onClick={(e) => e.stopPropagation()}
        aria-label="Menú y Carrito de Smash Burgers"
      >
        {/* CABECERA DEL MENÚ LATERAL (SE ADAPTA AL PASO 1 O PASO 2) */}
        <header className="drawer-header">
          <div className="drawer-header-info">
            {step === 'checkout' ? (
              <>
                <button
                  type="button"
                  className="btn-drawer-back"
                  onClick={() => setStep('catalog')}
                >
                  <ArrowLeft size={14} />
                  <span>Seguir agregando burgers</span>
                </button>
                <h2 className="drawer-title">Confirmá tu pedido</h2>
                <p className="drawer-subtitle">
                  Elegí entrega, forma de pago y envialo por WhatsApp
                </p>
              </>
            ) : (
              <>
                <span className="drawer-badge">
                  <Flame size={13} />
                  <span>Carta Oficial · Todas con fritas</span>
                </span>
                <h2 className="drawer-title">Armá tu pedido</h2>
                <p className="drawer-subtitle">
                  Elegí las burgers que quieras y tocá Continuar al terminar
                </p>
              </>
            )}
          </div>
          <button
            type="button"
            className="btn-drawer-close"
            onClick={onClose}
            aria-label="Cerrar menú"
          >
            <X size={20} />
          </button>
        </header>

        {/* PASO 1: CARTA COMPLETA SIN OBSTRUCCIONES */}
        {step === 'catalog' ? (
          <>
            <div className="drawer-body">
              <div className="drawer-info-pill">
                <span className="drawer-info-dot" />
                <span>
                  Disponible <strong>medallón veggie</strong> y <strong>pan sin TACC</strong>. Aclaralo en el siguiente paso.
                </span>
              </div>

              {todayPromos.length > 0 && (
                <div className="drawer-daily-promo-box">
                  <div className="drawer-daily-promo-head">
                    <span>🔥 PROMO DE HOY · {todayDayLabel.toUpperCase()}</span>
                    <small>2 Dobles con papas</small>
                  </div>
                  {todayPromos.map((promo) => {
                    const isPromoAdded = addedAnimationId === promo.id;
                    return (
                      <div key={promo.id} className="drawer-daily-promo-row">
                        <div className="drawer-daily-promo-text">
                          <strong>{promo.name}</strong>
                          <span>
                            {promo.regularPrice && (
                              <s>${promo.regularPrice.toLocaleString('es-AR')}</s>
                            )}{' '}
                            <b>${promo.price.toLocaleString('es-AR')}</b>
                          </span>
                        </div>
                        <button
                          type="button"
                          className={`btn-drawer-promo-add ${isPromoAdded ? 'is-added' : ''}`}
                          onClick={() => addPromoToCart(promo)}
                        >
                          {isPromoAdded ? (
                            <>
                              <Check size={14} />
                              <span>¡Sumada!</span>
                            </>
                          ) : (
                            <>
                              <Plus size={14} />
                              <span>Agregar</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="drawer-burgers-list">
                {SITE_CONFIG.allBurgers.map((burger) => {
                  const currentSize =
                    selectedSizes[burger.id] ||
                    burger.defaultSize ||
                    Object.keys(burger.prices)[0];
                  const basePrice = burger.prices[currentSize] || Object.values(burger.prices)[0];
                  const burgerExtraIds = selectedExtras[burger.id] || [];
                  const extrasTotal = allExtras
                    .filter((e) => burgerExtraIds.includes(e.id))
                    .reduce((s, e) => s + e.price, 0);
                  const currentPrice = basePrice + extrasTotal;
                  const isAdded = addedAnimationId === burger.id;

                  return (
                    <article
                      key={burger.id}
                      id={`drawer-burger-${burger.id}`}
                      className={`drawer-burger-card ${activeBurgerId === burger.id ? 'is-focused' : ''}`}
                      onClick={() => setActiveBurgerId(burger.id)}
                    >
                      <div className="drawer-burger-img-box">
                        <img
                          src={burger.image}
                          alt={burger.name}
                          loading="lazy"
                          className="drawer-burger-img"
                        />
                        {burger.isNew && (
                          <span className="drawer-new-badge">★ NUEVA</span>
                        )}
                      </div>

                      <div className="drawer-burger-details">
                        <div className="drawer-burger-top">
                          <h3 className="drawer-burger-name">{burger.name}</h3>
                          <span className="drawer-burger-price">
                            ${currentPrice.toLocaleString('es-AR')}
                          </span>
                        </div>

                        <p className="drawer-burger-desc">
                          {formatBurgerIngredients(burger, currentSize)}
                        </p>

                        <div className="drawer-size-selector">
                          <span className="drawer-size-label">Tamaño:</span>
                          <div className="drawer-size-pills">
                            {Object.entries(burger.prices).map(([sizeKey, sizePrice]) => {
                              const isActive = currentSize === sizeKey;
                              return (
                                <button
                                  key={sizeKey}
                                  type="button"
                                  className={`drawer-size-pill ${isActive ? 'is-active' : ''}`}
                                  onClick={() => handleSizeChange(burger.id, sizeKey)}
                                >
                                  <span className="size-name">
                                    {sizeKey.charAt(0).toUpperCase() + sizeKey.slice(1)}
                                  </span>
                                  <span className="size-price">
                                    ${sizePrice.toLocaleString('es-AR')}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {allExtras.length > 0 && (
                          <div className="drawer-extras-wrap">
                            {burger.recommendedExtraTip && (
                              <button
                                type="button"
                                className={`drawer-extras-tip ${burgerExtraIds.includes(burger.recommendedExtra) ? 'is-active' : ''}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleBurgerExtra(burger.id, burger.recommendedExtra);
                                }}
                              >
                                ★ {burger.recommendedExtraTip}
                              </button>
                            )}
                            <button
                              type="button"
                              className={`btn-drawer-extras-toggle ${openExtrasMap[burger.id] ? 'is-open' : ''} ${burgerExtraIds.length > 0 ? 'has-selected' : ''}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveBurgerId(burger.id);
                                setOpenExtrasMap((prev) => ({
                                  ...prev,
                                  [burger.id]: !prev[burger.id],
                                }));
                              }}
                              aria-expanded={!!openExtrasMap[burger.id]}
                            >
                              <span className="extras-toggle-label">
                                <Plus size={13} />
                                {burgerExtraIds.length > 0
                                  ? `Extras (${burgerExtraIds.length}) · +$${extrasTotal.toLocaleString('es-AR')}`
                                  : 'Añadir extra'}
                              </span>
                              <ChevronDown size={14} className="extras-toggle-chevron" />
                            </button>

                            {openExtrasMap[burger.id] && (
                              <div className="drawer-extras-grid">
                                {allExtras.map((extra) => {
                                  const isOn = burgerExtraIds.includes(extra.id);
                                  return (
                                    <button
                                      key={extra.id}
                                      type="button"
                                      className={`drawer-extra-chip ${isOn ? 'is-active' : ''}`}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleBurgerExtra(burger.id, extra.id);
                                      }}
                                    >
                                      <span>{isOn ? '✓' : '+'} {extra.name}</span>
                                      <span className="extra-chip-price">
                                        ${extra.price.toLocaleString('es-AR')}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        )}

                        <button
                          type="button"
                          className={`btn-drawer-add ${isAdded ? 'is-added' : ''}`}
                          onClick={() => addToCart(burger)}
                        >
                          {isAdded ? (
                            <>
                              <Check size={16} />
                              <span>¡Agregada al pedido!</span>
                            </>
                          ) : (
                            <>
                              <Plus size={16} />
                              <span>
                                Agregar {currentSize.charAt(0).toUpperCase() + currentSize.slice(1)} · ${currentPrice.toLocaleString('es-AR')}
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* PIE COMPACTO EN PASO 1: NO TAPA LA CARTA */}
            <footer className="drawer-footer drawer-footer-compact">
              {cart.length > 0 ? (
                <button
                  type="button"
                  className="btn-drawer-continue-step"
                  onClick={() => setStep('checkout')}
                >
                  <div className="btn-continue-left">
                    <span className="btn-continue-count">{totalItems}</span>
                    <div className="btn-checkout-text">
                      <span className="checkout-main">Continuar pedido</span>
                      <span className="checkout-total">
                        Elegir entrega y pago · ${totalPrice.toLocaleString('es-AR')}
                      </span>
                    </div>
                  </div>
                  <ArrowRight size={20} className="arrow-icon" />
                </button>
              ) : (
                <div className="drawer-empty-cart">
                  <ShoppingBag size={22} className="empty-icon" />
                  <span>Tocá <strong>+ Agregar</strong> en la burger que te guste para armar tu pedido.</span>
                </div>
              )}
            </footer>
          </>
        ) : (
          /* PASO 2: CONFIRMAR PEDIDO (RESUMEN + DELIVERY/RETIRO + PAGO + WHATSAPP) */
          <>
            <div className="drawer-body drawer-checkout-body">
              {/* 1. Resumen de burgers */}
              <div className="drawer-checkout-section">
                <h3 className="drawer-checkout-section-title">
                  Tu pedido ({totalItems} {totalItems === 1 ? 'burger' : 'burgers'})
                </h3>
                <div className="drawer-cart-items-list">
                  {cart.map((item) => (
                    <div key={item.key} className="drawer-cart-item">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="drawer-cart-item-img"
                      />
                      <div className="drawer-cart-item-info">
                        <div className="drawer-cart-item-head">
                          <span className="cart-item-name">{item.name}</span>
                          <span className="cart-item-price">
                            ${(item.price * item.quantity).toLocaleString('es-AR')}
                          </span>
                        </div>
                        <span className="cart-item-size">
                          Tamaño: {item.size.charAt(0).toUpperCase() + item.size.slice(1)} · Con papas
                        </span>
                        {allExtras.length > 0 && (() => {
                          const itemExtrasList = item.isPromo
                            ? (item.promoExtras || [[], []]).flat()
                            : (item.extras || []);
                          const itemExtrasCount = itemExtrasList.length;
                          const itemExtrasSum = itemExtrasList.reduce((s, e) => s + e.price, 0);
                          const isCartExtrasOpen = !!openCartExtrasMap[item.key];

                          return (
                            <div className="cart-extras-accordion">
                              <button
                                type="button"
                                className={`btn-drawer-extras-toggle is-compact ${isCartExtrasOpen ? 'is-open' : ''} ${itemExtrasCount > 0 ? 'has-selected' : ''}`}
                                onClick={() =>
                                  setOpenCartExtrasMap((prev) => ({
                                    ...prev,
                                    [item.key]: !prev[item.key],
                                  }))
                                }
                                aria-expanded={isCartExtrasOpen}
                              >
                                <span className="extras-toggle-label">
                                  <Plus size={12} />
                                  {itemExtrasCount > 0
                                    ? `Extras (${itemExtrasCount}) · +$${itemExtrasSum.toLocaleString('es-AR')}`
                                    : 'Añadir extra'}
                                </span>
                                <ChevronDown size={13} className="extras-toggle-chevron" />
                              </button>

                              {isCartExtrasOpen && (
                                item.isPromo ? (
                                  <div className="cart-promo-extras-wrap" aria-label="Sumar extras a cada burger de la promo">
                                    {(item.promoBurgers || ['Burger #1', 'Burger #2']).map((burgerLabel, bIdx) => {
                                      const bExtras = (item.promoExtras && item.promoExtras[bIdx]) || [];
                                      return (
                                        <div key={bIdx} className="cart-promo-extra-group">
                                          <span className="cart-promo-extra-label">
                                            Extras {burgerLabel}:
                                          </span>
                                          <div className="cart-item-extras-row">
                                            {allExtras.map((extra) => {
                                              const isOn = bExtras.some((e) => e.id === extra.id);
                                              return (
                                                <button
                                                  key={extra.id}
                                                  type="button"
                                                  className={`drawer-extra-chip is-compact ${isOn ? 'is-active' : ''}`}
                                                  onClick={() => togglePromoBurgerExtra(item.key, bIdx, extra)}
                                                >
                                                  <span>{isOn ? '✓' : '+'} {extra.name}</span>
                                                  <span className="extra-chip-price">
                                                    ${extra.price.toLocaleString('es-AR')}
                                                  </span>
                                                </button>
                                              );
                                            })}
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                ) : (
                                  <div className="cart-item-extras-row" aria-label="Sumar extras a esta burger">
                                    {allExtras.map((extra) => {
                                      const isOn = (item.extras || []).some((e) => e.id === extra.id);
                                      return (
                                        <button
                                          key={extra.id}
                                          type="button"
                                          className={`drawer-extra-chip is-compact ${isOn ? 'is-active' : ''}`}
                                          onClick={() => toggleCartItemExtra(item.key, extra)}
                                        >
                                          <span>{isOn ? '✓' : '+'} {extra.name}</span>
                                          <span className="extra-chip-price">
                                            ${extra.price.toLocaleString('es-AR')}
                                          </span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                )
                              )}
                            </div>
                          );
                        })()}
                        <input
                          type="text"
                          placeholder="Aclaración (ej: sin cebolla, pan sin TACC...)"
                          value={item.note || ''}
                          onChange={(e) => updateItemNote(item.key, e.target.value)}
                          className="cart-item-note-input"
                        />
                      </div>

                      <div className="drawer-cart-item-controls">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          className="btn-qty"
                          aria-label="Restar una unidad"
                        >
                          {item.quantity === 1 ? <Trash2 size={14} /> : <Minus size={14} />}
                        </button>
                        <span className="qty-number">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          className="btn-qty"
                          aria-label="Sumar una unidad"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Modalidad: Delivery o Pasar a retirar */}
              <div className="drawer-checkout-section">
                <h3 className="drawer-checkout-section-title">¿Cómo lo recibís?</h3>
                <div className="drawer-order-type-box">
                  <div className="drawer-order-type-tabs" role="radiogroup" aria-label="Modalidad del pedido">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={orderType === 'delivery'}
                      className={`drawer-order-type-btn ${orderType === 'delivery' ? 'is-active' : ''}`}
                      onClick={() => setOrderType('delivery')}
                    >
                      <Truck size={15} />
                      <span>Delivery</span>
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={orderType === 'pickup'}
                      className={`drawer-order-type-btn ${orderType === 'pickup' ? 'is-active' : ''}`}
                      onClick={() => setOrderType('pickup')}
                    >
                      <Store size={15} />
                      <span>Pasar a retirar</span>
                    </button>
                  </div>

                  {orderType === 'delivery' ? (
                    <div className="drawer-address-input-wrapper">
                      <MapPin size={15} className="drawer-address-icon" />
                      <input
                        type="text"
                        placeholder="Dirección de entrega (calle, nro, piso/depto)..."
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        className="drawer-address-input"
                        aria-label="Dirección de entrega"
                      />
                    </div>
                  ) : (
                    <div className="drawer-pickup-location-info">
                      <MapPin size={14} className="drawer-pickup-icon" />
                      <span>Retiro por el local: <strong>Tucumán 2900 (esquina Castelli 2000)</strong></span>
                    </div>
                  )}
                </div>
              </div>

              {/* 3. Forma de pago */}
              <div className="drawer-checkout-section">
                <h3 className="drawer-checkout-section-title">¿Cómo vas a abonar?</h3>
                <div className="drawer-order-type-box">
                  <div className="drawer-order-type-tabs" role="radiogroup" aria-label="Forma de pago">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={paymentMethod === 'efectivo'}
                      className={`drawer-order-type-btn ${paymentMethod === 'efectivo' ? 'is-active' : ''}`}
                      onClick={() => setPaymentMethod('efectivo')}
                    >
                      <Banknote size={15} />
                      <span>Efectivo</span>
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={paymentMethod === 'transferencia'}
                      className={`drawer-order-type-btn ${paymentMethod === 'transferencia' ? 'is-active' : ''}`}
                      onClick={() => setPaymentMethod('transferencia')}
                    >
                      <Landmark size={15} />
                      <span>Transferencia</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 4. Aclaración general */}
              <div className="drawer-checkout-section">
                <label htmlFor="general-note" className="drawer-checkout-section-title">
                  Nota adicional para la cocina (opcional)
                </label>
                <input
                  id="general-note"
                  type="text"
                  placeholder="Ej: salsas aparte, sin hielo, timbre roto..."
                  value={generalNote}
                  onChange={(e) => setGeneralNote(e.target.value)}
                  className="general-note-input"
                />
              </div>
            </div>

            {/* PIE EN PASO 2: BOTÓN FINAL ENVIAR A WHATSAPP */}
            <footer className="drawer-footer drawer-footer-compact">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-drawer-whatsapp-checkout"
                onClick={() => {
                  const purchaseItems = cart.map((item) => ({
                    item_id: item.burgerId,
                    item_name: item.name,
                    item_variant: item.size,
                    price: item.price,
                    quantity: item.quantity,
                  }));

                  trackEvent('purchase', {
                    transaction_id: `BOIS-${Date.now()}`,
                    currency: 'ARS',
                    value: totalPrice,
                    items_count: totalItems,
                    order_type: orderType,
                    payment_method: paymentMethod,
                    items: purchaseItems,
                  });
                }}
              >
                <MessageCircle size={22} className="wa-icon" />
                <div className="btn-checkout-text">
                  <span className="checkout-main">Enviar pedido por WhatsApp</span>
                  <span className="checkout-total">Total: ${totalPrice.toLocaleString('es-AR')}</span>
                </div>
                <ArrowRight size={20} className="arrow-icon" />
              </a>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
