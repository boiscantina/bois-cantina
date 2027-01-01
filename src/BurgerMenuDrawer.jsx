import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Flame,
  Check,
  Truck,
  Store,
  MapPin,
  Star,
  Banknote,
  Landmark,
  ChevronDown,
  ZoomIn,
} from 'lucide-react';
import { SITE_CONFIG } from './config';
import { trackEvent } from './analytics';

// Helper para armar la descripción limpia de ingredientes (sin repetir cantidad de medallones)
function formatBurgerIngredients(burger) {
  const cleanBase = (burger.ingredientsSuffix || '').trim().replace(/\.$/, '');
  const capitalized = cleanBase.charAt(0).toUpperCase() + cleanBase.slice(1);

  if (burger.id === 'rookie') {
    return `Pollo crispy crocante, ${cleanBase}.`;
  }

  return `${capitalized}.`;
}

// Placeholder inteligente de aclaración según los ingredientes reales de cada burger
function getBurgerNotePlaceholder(item, matchingBurger) {
  if (item.isPromo) {
    return 'Aclaración (ej: sin cebolla, sin pepino, pan sin TACC...)';
  }
  const ing = (matchingBurger?.ingredientsSuffix || '').toLowerCase();
  const hints = [];
  if (ing.includes('barbacoa')) hints.push('sin salsa barbacoa');
  if (ing.includes('pepino') || ing.includes('pepinillo')) hints.push('sin pepino');
  if (ing.includes('cebolla')) hints.push('sin cebolla');
  hints.push('pan sin TACC');
  if (hints.length === 1) hints.push('medallón veggie');
  return `Aclaración (ej: ${hints.slice(0, 3).join(', ')}...)`;
}

const SECOND_BURGER_PREVIEW_KEY = 'bois_preview_20off_v1';
const SECOND_BURGER_PREVIEW_PCT_KEY = 'bois_preview_20off_pct_v1';

// Calcula el descuento automático en pares sobre el precio base (sin extras).
// Protege margen: elige primero las más baratas; en empate prioriza Cheeseburger, Onion BS, Bacon Jam y Bacon BBQ.
export function calculateSecondBurgerDiscount(cart, cfg) {
  const percent = Number(cfg?.percent) || 0;
  const isActive = Boolean(cfg?.active) && percent > 0;
  const priorityIds = Array.isArray(cfg?.priorityIds) ? cfg.priorityIds : [];

  const units = [];
  cart.forEach((item) => {
    if (item.isPromo) return;
    const base = Number(item.basePrice) || 0;
    const qty = Math.max(0, Number(item.quantity) || 0);
    for (let i = 0; i < qty; i += 1) {
      units.push({
        burgerId: item.burgerId,
        name: item.name,
        size: item.size || '',
        basePrice: base,
      });
    }
  });

  if (!isActive || units.length === 0) {
    return {
      isActive,
      percent,
      individualCount: units.length,
      discountCount: 0,
      discountAmount: 0,
      discountedItems: [],
      needsOneMore: false,
    };
  }

  const discountCount = Math.floor(units.length / 2);
  const needsOneMore = units.length % 2 === 1;

  if (discountCount === 0) {
    return {
      isActive,
      percent,
      individualCount: units.length,
      discountCount: 0,
      discountAmount: 0,
      discountedItems: [],
      needsOneMore,
    };
  }

  const priorityRank = (id) => {
    const idx = priorityIds.indexOf(id);
    return idx === -1 ? 999 : idx;
  };

  const sorted = [...units].sort((a, b) => {
    if (a.basePrice !== b.basePrice) return a.basePrice - b.basePrice;
    return priorityRank(a.burgerId) - priorityRank(b.burgerId);
  });

  const picked = sorted.slice(0, discountCount);
  const groupedMap = new Map();
  let discountAmount = 0;

  picked.forEach((u) => {
    const unitDiscount = Math.round(u.basePrice * (percent / 100));
    discountAmount += unitDiscount;
    const gKey = `${u.burgerId}_${u.size}_${unitDiscount}`;
    if (groupedMap.has(gKey)) {
      const existing = groupedMap.get(gKey);
      existing.count += 1;
      existing.totalDiscount += unitDiscount;
    } else {
      groupedMap.set(gKey, {
        burgerId: u.burgerId,
        name: u.name,
        size: u.size,
        count: 1,
        unitDiscount,
        totalDiscount: unitDiscount,
      });
    }
  });

  return {
    isActive,
    percent,
    individualCount: units.length,
    discountCount,
    discountAmount,
    discountedItems: Array.from(groupedMap.values()),
    needsOneMore,
  };
}

export default function BurgerMenuDrawer({
  isOpen,
  onClose,
  cart,
  setCart,
  selectedBurgerIdToFocus = null,
  initialStep = 'catalog',
  onItemAdded = null,
}) {
  // Paso actual dentro del drawer: 'catalog' (elegir burgers) o 'checkout' (confirmar entrega/pago)
  const [step, setStep] = useState('catalog');
  const drawerBodyRef = useRef(null);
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
  const [openCartExtrasMap, setOpenCartExtrasMap] = useState({});
  const [zoomedBurger, setZoomedBurger] = useState(null);
  const [modalExtras, setModalExtras] = useState([]);
  const [modalQty, setModalQty] = useState(1);
  const [cardDraftQtys, setCardDraftQtys] = useState({});
  const [preview20Off, setPreview20Off] = useState(() => {
    try {
      return localStorage.getItem(SECOND_BURGER_PREVIEW_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [preview20OffPct, setPreview20OffPct] = useState(() => {
    try {
      const p = Number(localStorage.getItem(SECOND_BURGER_PREVIEW_PCT_KEY));
      return [10, 15, 20].includes(p) ? p : null;
    } catch {
      return null;
    }
  });
  const allExtras = SITE_CONFIG.burgerExtras || [];

  useEffect(() => {
    const syncPreview = () => {
      try {
        setPreview20Off(localStorage.getItem(SECOND_BURGER_PREVIEW_KEY) === '1');
        const p = Number(localStorage.getItem(SECOND_BURGER_PREVIEW_PCT_KEY));
        setPreview20OffPct([10, 15, 20].includes(p) ? p : null);
      } catch {
        setPreview20Off(false);
        setPreview20OffPct(null);
      }
    };
    syncPreview();
    window.addEventListener('storage', syncPreview);
    return () => window.removeEventListener('storage', syncPreview);
  }, [isOpen]);

  const getDraftQty = (burgerId) => Math.max(1, cardDraftQtys[burgerId] || 1);

  const changeDraftQty = (burgerId, delta) => {
    setCardDraftQtys((prev) => ({
      ...prev,
      [burgerId]: Math.max(1, (prev[burgerId] || 1) + delta),
    }));
  };

  const openBurgerModal = (burgerObj, fallbackObj = null) => {
    setModalExtras([]);
    setModalQty(1);
    if (burgerObj) {
      setZoomedBurger({
        ...burgerObj,
        description: formatBurgerIngredients(burgerObj),
        isCatalogBurger: true,
      });
    } else if (fallbackObj) {
      setZoomedBurger({
        ...fallbackObj,
        isCatalogBurger: false,
      });
    }
  };

  const toggleModalExtra = (extra) => {
    setModalExtras((prev) => {
      const exists = prev.some((e) => e.id === extra.id);
      return exists ? prev.filter((e) => e.id !== extra.id) : [...prev, extra];
    });
  };

  const addBurgerFromModal = (burger, size, extrasList = [], qty = 1) => {
    setActiveBurgerId(burger.id);
    const addCount = Math.max(1, Number(qty) || 1);
    const basePrice = burger.prices[size];
    const extrasSum = extrasList.reduce((sum, e) => sum + e.price, 0);
    const finalPrice = basePrice + extrasSum;
    const sortedExtraIds = extrasList.map((e) => e.id).sort().join('+');
    const itemKey = sortedExtraIds
      ? `${burger.id}_${size}_${sortedExtraIds}`
      : `${burger.id}_${size}`;

    trackEvent('add_to_cart', {
      currency: 'ARS',
      value: finalPrice * addCount,
      items: [
        {
          item_id: burger.id,
          item_name: burger.name,
          item_variant: size,
          price: finalPrice,
          quantity: addCount,
        },
      ],
    });

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.key === itemKey);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + addCount,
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
          extras: extrasList,
          price: finalPrice,
          quantity: addCount,
          image: burger.image,
          note: '',
        },
      ];
    });

    setAddedAnimationId(burger.id);
    if (onItemAdded) {
      const sizeLabel = size.charAt(0).toUpperCase() + size.slice(1);
      const extrasSuffix =
        extrasList.length > 0
          ? ` (+${extrasList.map((e) => e.name).join(', ')})`
          : '';
      const qtyPrefix = addCount > 1 ? `${addCount}x ` : '';
      onItemAdded(`¡Sumaste ${qtyPrefix}${burger.name} ${sizeLabel}${extrasSuffix}!`);
    }
    setTimeout(() => {
      setAddedAnimationId(null);
    }, 1100);

    setZoomedBurger(null);
    setModalExtras([]);
    setModalQty(1);
  };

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
    const promoDisplayName = promo.messageLabel
      ? `${promo.messageLabel}: ${promo.name}`
      : `Promo: ${promo.name}`;
    trackEvent('add_to_cart', {
      currency: 'ARS',
      value: promo.price,
      items: [
        {
          item_id: promo.id,
          item_name: promoDisplayName,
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
          name: promoDisplayName,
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
    if (onItemAdded) onItemAdded(`¡Sumaste Promo ${promo.name}!`);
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

  // Al pasar a "Confirmá tu pedido" (o al abrir sin burger enfocada), llevar el scroll siempre arriba del todo
  useEffect(() => {
    if (!isOpen) return;
    if (step === 'checkout' || !selectedBurgerIdToFocus) {
      if (drawerBodyRef.current) {
        drawerBodyRef.current.scrollTop = 0;
      }
    }
  }, [isOpen, step, selectedBurgerIdToFocus]);

  // Bloquear scroll de la página cuando el drawer está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          if (zoomedBurger) {
            setZoomedBurger(null);
          } else {
            onClose();
          }
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
      setZoomedBurger(null);
    }
  }, [isOpen, onClose, zoomedBurger]);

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

  const addToCart = (burger, qty = 1) => {
    setActiveBurgerId(burger.id);
    const addCount = Math.max(1, Number(qty) || 1);
    const size = selectedSizes[burger.id] || burger.defaultSize || Object.keys(burger.prices)[0];
    const basePrice = burger.prices[size];
    const price = basePrice;
    const itemKey = `${burger.id}_${size}`;

    trackEvent('add_to_cart', {
      currency: 'ARS',
      value: price * addCount,
      items: [
        {
          item_id: burger.id,
          item_name: burger.name,
          item_variant: size,
          price,
          quantity: addCount,
        },
      ],
    });

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.key === itemKey);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + addCount,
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
          extras: [],
          price,
          quantity: addCount,
          image: burger.image,
          note: '',
        },
      ];
    });

    setCardDraftQtys((prev) => ({
      ...prev,
      [burger.id]: 1,
    }));

    // Feedback visual
    setAddedAnimationId(burger.id);
    if (onItemAdded) {
      const sizeLabel = size.charAt(0).toUpperCase() + size.slice(1);
      const qtyPrefix = addCount > 1 ? `${addCount}x ` : '';
      onItemAdded(`¡Sumaste ${qtyPrefix}${burger.name} ${sizeLabel}!`);
    }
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

  // Totales (1 promo cuenta como 2 burgers reales)
  const totalBurgers = cart.reduce((sum, item) => sum + item.quantity * (item.isPromo ? 2 : 1), 0);
  const totalItems = totalBurgers;
  const hasPromoInCart = cart.some((item) => item.isPromo);
  const rawSecondPromoCfg = SITE_CONFIG.secondBurgerDiscount || { active: false, percent: 20, priorityIds: [] };
  const effectivePercent =
    !rawSecondPromoCfg.active && preview20Off && preview20OffPct
      ? preview20OffPct
      : rawSecondPromoCfg.percent || 20;
  const effectiveSecondPromoCfg = {
    ...rawSecondPromoCfg,
    active: Boolean(rawSecondPromoCfg.active) || preview20Off,
    percent: effectivePercent,
  };
  const subtotalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const secondBurgerPromo = calculateSecondBurgerDiscount(cart, effectiveSecondPromoCfg);
  const secondBurgerDiscountAmount = secondBurgerPromo.discountAmount;
  const totalPrice = Math.max(0, subtotalPrice - secondBurgerDiscountAmount);
  const secondBurgerLabel = `${effectivePercent}% OFF en la 2da burger`;

  // Link formateado para WhatsApp con modalidad, dirección y forma de pago
  const buildWhatsAppUrl = () => {
    if (cart.length === 0) return '#';
    let msg = 'Hola chicos! 🍔 Armé mi pedido desde la web:\n\n';

    cart.forEach((item) => {
      const sizeLabel = item.size.charAt(0).toUpperCase() + item.size.slice(1);
      const itemIcon = item.isPromo ? '🔥' : '🍔';
      const promoConfig = item.isPromo
        ? todayPromos.find((p) => p.id === item.burgerId)
        : null;
      const itemDisplayName =
        promoConfig && promoConfig.messageLabel
          ? `${promoConfig.messageLabel}: ${promoConfig.name}`
          : item.name;
      msg += `${itemIcon} ${item.quantity}x ${itemDisplayName} (${sizeLabel}) — $${(item.price * item.quantity).toLocaleString('es-AR')}\n`;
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

    if (secondBurgerDiscountAmount > 0) {
      msg += `\nSubtotal: $${subtotalPrice.toLocaleString('es-AR')}\n`;
      msg += `🔥 *${secondBurgerLabel}:* -$${secondBurgerDiscountAmount.toLocaleString('es-AR')}\n`;
      secondBurgerPromo.discountedItems.forEach((d) => {
        const dSize = d.size ? ` (${d.size.charAt(0).toUpperCase() + d.size.slice(1)})` : '';
        msg += `   ↳ Aplica en: ${d.count}x ${d.name}${dSize} (-$${d.totalDiscount.toLocaleString('es-AR')})\n`;
      });
      msg += `💰 *Total: $${totalPrice.toLocaleString('es-AR')}*\n`;
    } else {
      msg += `\n💰 *Total: $${totalPrice.toLocaleString('es-AR')}*\n`;
    }
    if (orderType === 'delivery') {
      msg += `_(+ envío según zona)_\n`;
    }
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

    msg +=
      orderType === 'delivery'
        ? `\n¿Me confirman cuánto sale el envío? ¡Gracias!`
        : `\n¿Me confirman cuándo puedo pasar a retirar? ¡Gracias!`;

    const phone = SITE_CONFIG.contact.whatsappPhone || '5492234251674';
    return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(msg)}`;
  };

  if (!isOpen) return null;

  const stepperBar = (
    <div className="drawer-stepper-bar" aria-label="Progreso del pedido">
      <div className="drawer-stepper-labels">
        <span className="drawer-step-pill is-done is-static">
          <span className="drawer-step-num">✓</span>
          <span>Tentación</span>
        </span>
        <button
          type="button"
          className={`drawer-step-pill ${step === 'catalog' ? 'is-current' : 'is-done'}`}
          onClick={() => setStep('catalog')}
        >
          <span className="drawer-step-num">{step === 'checkout' ? '✓' : '2'}</span>
          <span>Elegir</span>
        </button>
        <button
          type="button"
          className={`drawer-step-pill ${step === 'checkout' ? 'is-current' : ''}`}
          onClick={() => {
            if (cart.length > 0) setStep('checkout');
          }}
          disabled={cart.length === 0}
        >
          <span className="drawer-step-num">3</span>
          <span>Confirmar</span>
        </button>
      </div>
      <div className="drawer-stepper-track" aria-hidden="true">
        <div className={`drawer-stepper-fill ${step === 'checkout' ? 'is-step-2' : 'is-step-1'}`} />
      </div>
    </div>
  );

  return (
    <div className="drawer-overlay" onClick={onClose} aria-modal="true" role="dialog">
      <div
        className="drawer-panel"
        onClick={(e) => e.stopPropagation()}
        aria-label="Menú y Carrito de Smash Burgers"
      >
        {/* CABECERA DEL MENÚ LATERAL (SE ADAPTA AL PASO 1 O PASO 2) */}
        <header className="drawer-header">
          <div className="drawer-header-top">
            <div className="drawer-header-brand">
              <img
                src={SITE_CONFIG.logos.monogramBlue}
                alt="BOIS"
                className="drawer-brand-logo"
              />
              <span className="drawer-brand-divider" aria-hidden="true" />
              <div className="drawer-header-meta">
                <span className="drawer-location-kicker">
                  <MapPin size={12} className="drawer-location-pin" aria-hidden="true" />
                  <span>Tucumán esquina Castelli - Mar del Plata</span>
                </span>
                <span className="drawer-rating-detail">
                  <Star size={10} fill="#D97706" color="#D97706" aria-hidden="true" />
                  <strong>{SITE_CONFIG.googleRating.score}</strong>
                  <span>({SITE_CONFIG.googleRating.reviewsCount} opiniones en Google)</span>
                </span>
              </div>
            </div>
            <button
              type="button"
              className="btn-drawer-close"
              onClick={onClose}
              aria-label="Cerrar menú"
            >
              <X size={19} />
            </button>
          </div>

          <div className="drawer-header-info">
            {step === 'checkout' ? (
              <>
                <h2 className="drawer-title">Confirmar tu pedido</h2>
                <p className="drawer-subtitle">
                  Entrega, forma de pago y envío por WhatsApp
                </p>
              </>
            ) : (
              <>
                <h2 className="drawer-title">Armar tu pedido</h2>
                <p className="drawer-subtitle">
                  Todas nuestras burgers salen con papas
                </p>
              </>
            )}
          </div>
        </header>

        {/* PASO 1: CARTA COMPLETA SIN OBSTRUCCIONES */}
        {step === 'catalog' ? (
          <>
            <div key="drawer-body-catalog" ref={drawerBodyRef} className="drawer-body">
              <div className="drawer-info-pill drawer-info-pill-slim">
                <span className="drawer-info-dot" />
                <span>
                  <strong>Medallón veggie</strong> y <strong>pan sin TACC</strong> disponibles (aclaralo al confirmar).
                </span>
              </div>

              {secondBurgerPromo.isActive && (
                <div className="drawer-20off-banner" role="status">
                  <div className="drawer-20off-banner-main">
                    <span className="drawer-20off-pill">{effectiveSecondPromoCfg.percent}% OFF</span>
                    <span>
                      <strong>{secondBurgerLabel}</strong>
                      <small>Se aplica automático al armar tu pedido</small>
                    </span>
                  </div>
                </div>
              )}

              {todayPromos.length > 0 && (
                <div className="drawer-daily-promo-box">
                  <div className="drawer-daily-promo-head">
                    <span>🔥 {todayPromos.length > 1 ? 'PROMOS DE HOY' : 'PROMO DE HOY'} · {todayDayLabel.toUpperCase()}</span>
                    <small>Take Away &amp; Delivery</small>
                  </div>
                  {todayPromos.map((promo) => {
                    const isPromoAdded = addedAnimationId === promo.id;
                    const savings = promo.regularPrice ? promo.regularPrice - promo.price : 0;
                    const badgeLabel =
                      promo.badge ||
                      (savings > 0 ? `Ahorrás ${savings.toLocaleString('es-AR')}` : null);
                    return (
                      <div key={promo.id} className="drawer-daily-promo-row">
                        <div className="drawer-daily-promo-text">
                          <div className="drawer-daily-promo-title-row">
                            <strong>{promo.name}</strong>
                            {badgeLabel && (
                              <span className="drawer-daily-promo-badge">
                                {badgeLabel}
                              </span>
                            )}
                          </div>
                          <span>
                            {promo.regularPrice && (
                              <s>{promo.regularPrice.toLocaleString('es-AR')}</s>
                            )}{' '}
                            <b>{promo.price.toLocaleString('es-AR')}</b>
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
                  const itemKey = `${burger.id}_${currentSize}`;
                  const matchingItemsForSize = cart.filter(
                    (i) => !i.isPromo && i.burgerId === burger.id && i.size === currentSize
                  );
                  const cardQty = matchingItemsForSize.reduce((sum, i) => sum + i.quantity, 0);
                  const cardSubtotal = matchingItemsForSize.reduce(
                    (sum, i) => sum + i.price * i.quantity,
                    0
                  );
                  const itemToDecrement =
                    matchingItemsForSize.find((i) => i.key === itemKey) ||
                    matchingItemsForSize[matchingItemsForSize.length - 1];
                  const draftQty = getDraftQty(burger.id);
                  const draftTotal = (burger.prices[currentSize] || 0) * draftQty;
                  const isAdded = addedAnimationId === burger.id;

                  return (
                    <article
                      key={burger.id}
                      id={`drawer-burger-${burger.id}`}
                      className={`drawer-burger-card drawer-burger-card-2tier ${activeBurgerId === burger.id ? 'is-focused' : ''}`}
                      onClick={() => setActiveBurgerId(burger.id)}
                    >
                      {/* NIVEL 1: Foto + Nombre e Ingredientes en 2 columnas */}
                      <div className="drawer-burger-top-tier">
                        <button
                          type="button"
                          className="drawer-burger-img-box drawer-burger-img-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            openBurgerModal(burger);
                          }}
                          aria-label={`Ver foto grande de ${burger.name}`}
                          title={`Ver foto grande de ${burger.name}`}
                        >
                          <img
                            src={burger.image}
                            alt={burger.name}
                            loading="lazy"
                            className="drawer-burger-img"
                          />
                          <span className="drawer-burger-zoom-badge" aria-hidden="true">
                            <ZoomIn size={12} />
                          </span>
                        </button>

                        <div className="drawer-burger-details">
                          <div className="drawer-burger-top">
                            <h3 className="drawer-burger-name">{burger.name}</h3>
                            {burger.isNew && (
                              <span className="drawer-new-badge drawer-new-badge-corner">★ NUEVA</span>
                            )}
                          </div>

                          <p className="drawer-burger-desc">
                            {formatBurgerIngredients(burger, currentSize)}
                          </p>
                        </div>
                      </div>

                      {/* NIVEL 2: Tamaños en 1 sola fila + Botón Agregar o Stepper en vivo */}
                      <div className="drawer-burger-bottom-tier">
                        <div className="drawer-size-pills drawer-size-pills-row">
                          {Object.entries(burger.prices).map(([sizeKey, sizePrice]) => {
                            const isActive = currentSize === sizeKey;
                            return (
                              <button
                                key={sizeKey}
                                type="button"
                                className={`drawer-size-pill ${isActive ? 'is-active' : ''}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSizeChange(burger.id, sizeKey);
                                }}
                              >
                                <span className="size-name">
                                  {sizeKey.charAt(0).toUpperCase() + sizeKey.slice(1)}
                                </span>
                                <span className="size-price">
                                  {sizePrice.toLocaleString('es-AR')}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <div
                          className="drawer-modal-action-row drawer-card-action-row"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div
                            className="drawer-modal-qty-stepper drawer-card-qty-picker"
                            aria-label={`Cantidad a agregar de ${burger.name} ${currentSize}`}
                          >
                            <button
                              type="button"
                              className="btn-drawer-modal-qty"
                              onClick={() => changeDraftQty(burger.id, -1)}
                              disabled={draftQty <= 1}
                              aria-label="Restar unidad"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="drawer-modal-qty-val">{draftQty}</span>
                            <button
                              type="button"
                              className="btn-drawer-modal-qty"
                              onClick={() => changeDraftQty(burger.id, 1)}
                              aria-label="Sumar unidad"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <button
                            type="button"
                            className={`btn-drawer-modal-add btn-drawer-card-add ${isAdded ? 'is-added' : ''}`}
                            onClick={() => addToCart(burger, draftQty)}
                          >
                            {isAdded ? (
                              <>
                                <Check size={16} />
                                <span>¡Agregada!</span>
                              </>
                            ) : (
                              <>
                                <Plus size={16} />
                                <span>Agregar al pedido</span>
                              </>
                            )}
                          </button>
                        </div>

                        {cardQty > 0 && itemToDecrement && (
                          <div
                            className="drawer-card-in-cart-bar"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span className="drawer-card-in-cart-info">
                              🍔 <strong>{cardQty}</strong> en tu pedido ·{' '}
                              <strong>${cardSubtotal.toLocaleString('es-AR')}</strong>
                            </span>
                            <button
                              type="button"
                              className="btn-drawer-card-remove"
                              onClick={() => updateQuantity(itemToDecrement.key, -1)}
                              aria-label={`Quitar una ${burger.name} ${currentSize}`}
                            >
                              {cardQty === 1 ? <Trash2 size={13} /> : <Minus size={13} />}
                              <span>{cardQty === 1 ? 'Quitar' : 'Quitar 1'}</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* BARRA DE PASOS + PIE COMPACTO EN PASO 1 */}
            {secondBurgerPromo.isActive && cart.length > 0 && (
              secondBurgerDiscountAmount > 0 ? (
                <div className="drawer-savings-bar is-active">
                  <span>
                    🎉 <strong>¡Ahorrás ${secondBurgerDiscountAmount.toLocaleString('es-AR')}!</strong> ({secondBurgerLabel})
                  </span>
                </div>
              ) : secondBurgerPromo.needsOneMore ? (
                <div className="drawer-savings-bar is-nudge">
                  <span>
                    🔥 Sumá <strong>1 burger más</strong> y llevate <strong>{effectiveSecondPromoCfg.percent || 20}% OFF</strong> en la segunda
                  </span>
                </div>
              ) : null
            )}
            {stepperBar}
            <footer className="drawer-footer drawer-footer-compact">
              {cart.length > 0 ? (
                <div className="drawer-footer-split-bar">
                  <div className="drawer-footer-summary">
                    <span className="drawer-footer-count-line">
                      🍔 {totalBurgers} {totalBurgers === 1 ? 'burger' : 'burgers'} con papas
                    </span>
                    <strong className="drawer-footer-total-price">
                      {secondBurgerDiscountAmount > 0 && (
                        <s className="drawer-footer-old-total">
                          ${subtotalPrice.toLocaleString('es-AR')}
                        </s>
                      )}
                      ${totalPrice.toLocaleString('es-AR')}
                    </strong>
                  </div>

                  <button
                    type="button"
                    className="btn-drawer-continue-pill"
                    onClick={() => {
                      trackEvent('begin_checkout', {
                        currency: 'ARS',
                        value: totalPrice,
                        items_count: totalItems,
                      });
                      setStep('checkout');
                    }}
                  >
                    <span>Continuar pedido</span>
                    <ArrowRight size={18} />
                  </button>
                </div>
              ) : (
                <div className="drawer-empty-cart">
                  <ShoppingBag size={22} className="empty-icon" />
                  <span>Tocá <strong>+ Agregar al pedido</strong> en la burger que te guste.</span>
                </div>
              )}
            </footer>
          </>
        ) : (
          /* PASO 2: CONFIRMAR PEDIDO (DELIVERY/RETIRO + PAGO + RESUMEN + WHATSAPP) */
          <>
            <div key="drawer-body-checkout" ref={drawerBodyRef} className="drawer-body drawer-checkout-body">
              {/* 1. Modalidad: Delivery o Pasar a retirar */}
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
                    <>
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
                      <p className="drawer-delivery-fee-note">
                        El envío se calcula según tu zona y te lo confirmamos por WhatsApp · Retiro por el local sin cargo.
                      </p>
                    </>
                  ) : (
                    <div className="drawer-pickup-location-info">
                      <MapPin size={14} className="drawer-pickup-icon" />
                      <span>Retiro por el local: <strong>Tucumán 2900 (esquina Castelli 2000)</strong></span>
                    </div>
                  )}
                </div>
              </div>

              {/* 2. Forma de pago */}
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

              {/* 3. Resumen de burgers */}
              <div className="drawer-checkout-section">
                <div className="drawer-checkout-section-head">
                  <h3 className="drawer-checkout-section-title">
                    Tu pedido ({totalItems} {totalItems === 1 ? 'burger' : 'burgers'})
                  </h3>
                  <button
                    type="button"
                    className="btn-checkout-add-more"
                    onClick={() => setStep('catalog')}
                  >
                    <Plus size={13} />
                    <span>Seguir agregando</span>
                  </button>
                </div>
                <div className="drawer-cart-items-list">
                  {cart.map((item) => {
                    const sizeDisplay = item.size.charAt(0).toUpperCase() + item.size.slice(1);
                    const itemExtrasList = item.isPromo
                      ? (item.promoExtras || [[], []]).flat()
                      : (item.extras || []);
                    const itemExtrasCount = itemExtrasList.length;
                    const itemExtrasSum = itemExtrasList.reduce((s, e) => s + e.price, 0);
                    const isCartExtrasOpen = !!openCartExtrasMap[item.key];
                    const matchingBurger = !item.isPromo
                      ? SITE_CONFIG.allBurgers.find((b) => b.id === item.burgerId)
                      : null;
                    const recommendedExtraObj = matchingBurger?.recommendedExtra
                      ? allExtras.find((e) => e.id === matchingBurger.recommendedExtra)
                      : null;
                    const hasRecommendedExtra = recommendedExtraObj
                      ? (item.extras || []).some((e) => e.id === recommendedExtraObj.id)
                      : false;

                    return (
                      <div key={item.key} className="drawer-cart-item drawer-cart-item-stacked">
                        <div className="drawer-cart-item-top-row">
                          <button
                            type="button"
                            className="drawer-cart-item-img-btn"
                            onClick={() =>
                              openBurgerModal(matchingBurger, {
                                name: item.name,
                                image: item.image,
                                description: 'Incluye papas fritas crocantes.',
                              })
                            }
                            aria-label={`Ver foto grande de ${item.name}`}
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="drawer-cart-item-img"
                            />
                          </button>
                          <div className="drawer-cart-item-title-block">
                            <span className="cart-item-name">
                              {item.name} <span className="cart-item-variant-inline">- {sizeDisplay} con papas</span>
                            </span>
                            <div className="drawer-cart-item-price-qty-row">
                              <span className="cart-item-price">
                                ${(item.price * item.quantity).toLocaleString('es-AR')}
                              </span>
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
                          </div>
                        </div>

                        <div className="drawer-cart-item-actions-body">
                          {matchingBurger?.recommendedExtraTip && recommendedExtraObj && (
                            <button
                              type="button"
                              className={`drawer-extras-tip ${hasRecommendedExtra ? 'is-active' : ''}`}
                              onClick={() => toggleCartItemExtra(item.key, recommendedExtraObj)}
                            >
                              ★ {matchingBurger.recommendedExtraTip}
                            </button>
                          )}

                          {allExtras.length > 0 && (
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
                                    ? `Extras (${itemExtrasCount}) · +${itemExtrasSum.toLocaleString('es-AR')}`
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
                                                    {extra.price.toLocaleString('es-AR')}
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
                                            {extra.price.toLocaleString('es-AR')}
                                          </span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                )
                              )}
                            </div>
                          )}

                          <input
                            type="text"
                            placeholder={getBurgerNotePlaceholder(item, matchingBurger)}
                            value={item.note || ''}
                            onChange={(e) => updateItemNote(item.key, e.target.value)}
                            className="cart-item-note-input"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* RESUMEN DE AHORRO 20% OFF EN LA 2DA BURGER */}
                {secondBurgerPromo.isActive && secondBurgerDiscountAmount > 0 && (
                  <div className="checkout-discount-box">
                    <div className="checkout-discount-row is-sub">
                      <span>Subtotal</span>
                      <span>${subtotalPrice.toLocaleString('es-AR')}</span>
                    </div>
                    <div className="checkout-discount-row is-off">
                      <span className="checkout-discount-label">
                        <span className="drawer-daily-promo-badge">
                          Ahorrás {secondBurgerDiscountAmount.toLocaleString('es-AR')}
                        </span>
                        <strong>{secondBurgerLabel}</strong>
                      </span>
                      <strong>-${secondBurgerDiscountAmount.toLocaleString('es-AR')}</strong>
                    </div>
                    <div className="checkout-discount-items">
                      {secondBurgerPromo.discountedItems
                        .map((d) => {
                          const dSize = d.size ? ` (${d.size.charAt(0).toUpperCase() + d.size.slice(1)})` : '';
                          return `${d.count}x ${d.name}${dSize}: -$${d.totalDiscount.toLocaleString('es-AR')}`;
                        })
                        .join(' · ')}
                    </div>
                  </div>
                )}

                {/* AVISO PARA SUMAR 1 BURGER Y ACTIVAR EL 20% OFF */}
                {secondBurgerPromo.isActive && secondBurgerDiscountAmount === 0 && secondBurgerPromo.needsOneMore && (
                  <div className="checkout-promo-upsell is-20off-nudge">
                    <div className="checkout-promo-upsell-text">
                      <span className="checkout-promo-upsell-kicker">🔥 {secondBurgerLabel}</span>
                      <strong>Sumá 1 burger más y activá el descuento automático</strong>
                    </div>
                    <button
                      type="button"
                      className="btn-checkout-upsell-add"
                      onClick={() => setStep('catalog')}
                    >
                      <Plus size={13} />
                      <span>Elegir</span>
                    </button>
                  </div>
                )}

                {/* TIP INTELIGENTE DE AHORRO CON LA PROMO DE HOY (SI LLEVA 1 BURGER Y SIN PROMO) */}
                {!secondBurgerPromo.isActive && totalItems === 1 && !cart.some((i) => i.isPromo) && todayPromos.length > 0 && (
                  <div className="checkout-promo-upsell">
                    <div className="checkout-promo-upsell-text">
                      <span className="checkout-promo-upsell-kicker">🔥 ¿Sabías? Promo de hoy {todayDayLabel}</span>
                      <strong>
                        {todayPromos[0].name} (2 dobles con papas) por {todayPromos[0].price.toLocaleString('es-AR')}
                      </strong>
                    </div>
                    <button
                      type="button"
                      className="btn-checkout-upsell-add"
                      onClick={() => addPromoToCart(todayPromos[0])}
                    >
                      <Plus size={13} />
                      <span>Sumar promo</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* BARRA DE PASOS + PIE EN PASO 2 */}
            {stepperBar}
            <footer className="drawer-footer drawer-footer-compact">
              <div className="drawer-footer-split-bar">
                <div className="drawer-footer-summary">
                  <span className="drawer-footer-count-line">
                    🍔 {totalBurgers} {totalBurgers === 1 ? 'burger' : 'burgers'} con papas
                  </span>
                  <strong className="drawer-footer-total-price">
                    {secondBurgerDiscountAmount > 0 && (
                      <s className="drawer-footer-old-total">
                        ${subtotalPrice.toLocaleString('es-AR')}
                      </s>
                    )}
                    ${totalPrice.toLocaleString('es-AR')}
                  </strong>
                  <span className="drawer-footer-shipping-note">
                    {secondBurgerDiscountAmount > 0
                      ? `Ahorrás $${secondBurgerDiscountAmount.toLocaleString('es-AR')} · `
                      : ''}
                    {orderType === 'delivery' ? '+ envío según zona' : 'Retiro sin cargo'}
                  </span>
                </div>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-drawer-continue-pill btn-drawer-wa-pill"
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
                  <MessageCircle size={18} />
                  <span>Enviar pedido a BOIS</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </footer>
          </>
        )}
      </div>

      {/* MODAL DE DETALLE, TAMAÑO Y EXTRAS DE BURGER */}
      {zoomedBurger && (() => {
        const modalBurger = zoomedBurger.isCatalogBurger ? zoomedBurger : null;
        const modalSize = modalBurger
          ? selectedSizes[modalBurger.id] ||
            modalBurger.defaultSize ||
            Object.keys(modalBurger.prices)[0]
          : null;
        const modalBasePrice = modalBurger ? modalBurger.prices[modalSize] : 0;
        const modalExtrasSum = modalExtras.reduce((sum, e) => sum + e.price, 0);
        const modalFinalPrice = modalBasePrice + modalExtrasSum;
        const modalBurgerInCartQty = modalBurger
          ? cart
              .filter((i) => !i.isPromo && i.burgerId === modalBurger.id)
              .reduce((sum, i) => sum + i.quantity, 0)
          : 0;

        return (
          <div
            className="drawer-photo-modal-backdrop"
            onClick={(e) => {
              e.stopPropagation();
              setZoomedBurger(null);
              setModalExtras([]);
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`Detalle de ${zoomedBurger.name}`}
          >
            <div
              className="drawer-photo-modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="drawer-photo-modal-close"
                onClick={() => {
                  setZoomedBurger(null);
                  setModalExtras([]);
                }}
                aria-label="Cerrar detalle"
              >
                <X size={20} />
              </button>

              <div className="drawer-photo-modal-media">
                <img
                  src={zoomedBurger.image}
                  alt={zoomedBurger.name}
                  className="drawer-photo-modal-img"
                />
              </div>

              <div className="drawer-photo-modal-caption">
                <div className="drawer-photo-modal-head">
                  <h3>{zoomedBurger.name}</h3>
                  {zoomedBurger.isNew && (
                    <span className="drawer-new-badge">★ NUEVA</span>
                  )}
                </div>
                {zoomedBurger.description && <p>{zoomedBurger.description}</p>}

                {modalBurger && (
                  <div className="drawer-photo-modal-config">
                    {/* Selector de tamaño Simple / Doble / Triple */}
                    <div className="drawer-photo-modal-group">
                      <span className="drawer-photo-modal-label">Elegir tamaño</span>
                      <div className="drawer-size-pills drawer-size-pills-row">
                        {Object.entries(modalBurger.prices).map(([sizeKey, sizePrice]) => {
                          const isActive = modalSize === sizeKey;
                          return (
                            <button
                              key={sizeKey}
                              type="button"
                              className={`drawer-size-pill ${isActive ? 'is-active' : ''}`}
                              onClick={() => handleSizeChange(modalBurger.id, sizeKey)}
                            >
                              <span className="size-name">
                                {sizeKey.charAt(0).toUpperCase() + sizeKey.slice(1)}
                              </span>
                              <span className="size-price">
                                {sizePrice.toLocaleString('es-AR')}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Extras disponibles */}
                    {allExtras.length > 0 && (
                      <div className="drawer-photo-modal-group">
                        <span className="drawer-photo-modal-label">
                          Sumar extras {modalExtras.length > 0 ? `(${modalExtras.length})` : '(opcional)'}
                        </span>
                        <div className="drawer-photo-modal-extras-grid">
                          {allExtras.map((extra) => {
                            const isOn = modalExtras.some((e) => e.id === extra.id);
                            const isRec = modalBurger.recommendedExtra === extra.id;
                            return (
                              <button
                                key={extra.id}
                                type="button"
                                className={`drawer-extra-chip drawer-modal-extra-chip ${isOn ? 'is-active' : ''} ${isRec ? 'is-recommended' : ''}`}
                                onClick={() => toggleModalExtra(extra)}
                              >
                                <span>
                                  {isOn ? '✓' : '+'} {extra.name}
                                  {isRec && <em className="drawer-modal-rec-star"> ★</em>}
                                </span>
                                <span className="extra-chip-price">
                                  {extra.price.toLocaleString('es-AR')}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Cantidad + Botón Agregar al pedido con total en vivo */}
                    <div className="drawer-modal-action-row">
                      <div className="drawer-modal-qty-stepper" aria-label="Cantidad a agregar">
                        <button
                          type="button"
                          className="btn-drawer-modal-qty"
                          onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                          disabled={modalQty <= 1}
                          aria-label="Restar unidad"
                        >
                          <Minus size={15} />
                        </button>
                        <span className="drawer-modal-qty-val">{modalQty}</span>
                        <button
                          type="button"
                          className="btn-drawer-modal-qty"
                          onClick={() => setModalQty((q) => q + 1)}
                          aria-label="Sumar unidad"
                        >
                          <Plus size={15} />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="btn-drawer-modal-add"
                        onClick={() =>
                          addBurgerFromModal(modalBurger, modalSize, modalExtras, modalQty)
                        }
                      >
                        <Plus size={17} />
                        <span>Agregar al pedido</span>
                      </button>
                    </div>

                    {/* Contador en vivo del pedido actual (sincronizado con el carrito) */}
                    {totalBurgers > 0 && (
                      <div className="drawer-modal-cart-status">
                        <span>
                          🍔 <strong>{totalBurgers}</strong>{' '}
                          {totalBurgers === 1 ? 'burger' : 'burgers'} en tu pedido
                          {modalBurgerInCartQty > 0
                            ? ` (${modalBurgerInCartQty} ${modalBurger.name})`
                            : ''}
                        </span>
                        <strong>${totalPrice.toLocaleString('es-AR')}</strong>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
