// Helper liviano para enviar eventos de clics e interacciones a Google Analytics 4 (G-MKD913NKDE), GTM y Meta Pixel (1168857825919367)
function isInternalNoTrack() {
  try {
    if (typeof window === 'undefined') return true;
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') return true;
    return window.__BOIS_NO_TRACK__ === true || window.localStorage.getItem('bois_no_track') === '1';
  } catch {
    return false;
  }
}

function forwardToMetaPixel(eventName, params = {}) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;

  const firstItem = Array.isArray(params.items) && params.items.length > 0 ? params.items[0] : null;
  const totalItemsQty = Array.isArray(params.items)
    ? params.items.reduce((sum, i) => sum + (Number(i.quantity) || 1), 0)
    : undefined;

  switch (eventName) {
    case 'open_carta_burgers':
      window.fbq('track', 'ViewContent', {
        content_name: 'Carta de Burgers BOIS',
        content_category: 'Burgers',
        source: params.source || 'web',
      });
      break;

    case 'add_to_cart':
      window.fbq('track', 'AddToCart', {
        currency: params.currency || 'ARS',
        value: Number(params.value) || 0,
        content_name: firstItem?.item_name || 'Burger BOIS',
        content_ids: firstItem?.item_id ? [String(firstItem.item_id)] : undefined,
        content_type: 'product',
      });
      break;

    case 'begin_checkout':
      window.fbq('track', 'InitiateCheckout', {
        currency: params.currency || 'ARS',
        value: Number(params.value) || 0,
        num_items: totalItemsQty || Number(params.items_count) || 1,
        content_type: 'product',
      });
      break;

    case 'purchase':
      window.fbq('track', 'Purchase', {
        currency: params.currency || 'ARS',
        value: Number(params.value) || 0,
        num_items: totalItemsQty || Number(params.items_count) || 1,
        content_type: 'product',
      });
      break;

    case 'generate_lead':
      window.fbq('track', 'Lead', {
        content_name: params.lead_source || 'whatsapp',
      });
      window.fbq('track', 'Contact', {
        content_name: params.lead_source || 'whatsapp',
      });
      break;

    case 'click_como_llegar':
      window.fbq('track', 'FindLocation', {
        content_name: params.location || 'mapa',
      });
      break;

    default:
      break;
  }
}

export function trackEvent(eventName, params = {}) {
  try {
    if (typeof window === 'undefined' || isInternalNoTrack()) return;

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        transport_type: 'beacon',
        ...params,
      });
    } else {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: eventName,
        ...params,
      });
    }

    forwardToMetaPixel(eventName, params);
  } catch {
    // Nunca romper la navegación si el usuario tiene bloqueador de anuncios
  }
}

// Dispara el evento oficial de Google Ads / GA4 (generate_lead) y Meta Pixel (Lead + Contact)
export function trackWhatsAppLead(location) {
  trackEvent('generate_lead', {
    method: 'whatsapp',
    lead_source: location,
  });
}
