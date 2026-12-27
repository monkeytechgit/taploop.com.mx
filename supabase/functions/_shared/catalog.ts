// Catálogo de la tienda TapLoop con los precios e IDs de Stripe.
// Es la única fuente de verdad para cobrar: el navegador solo envía qué producto,
// cuántas piezas y los datos de personalización.

export type CardProductId = 'pvc' | 'metal';
export type ProductId = CardProductId | 'google';
export type CardTier = 'single' | 'multi' | 'bulk';

interface CardProduct {
  id: CardProductId;
  name: string;
  stripeProductId: string;
  compareAt: number;
  tiers: Record<CardTier, { price: number; stripePriceId: string }>;
}

interface GoogleTier {
  id: 'g_1' | 'g_2_4' | 'g_5_9' | 'g_10';
  min: number;
  price: number;
  compareAt: number;
}

interface GoogleProduct {
  id: 'google';
  name: string;
  stripeProductId: string;
  // Precio por tarjeta según el total de tarjetas de Google en el pedido (de mayor a menor mínimo).
  // Se cobra con price_data en Stripe, así que no requiere un Price por rango.
  tiers: GoogleTier[];
}

export const CARD_PRODUCTS: Record<CardProductId, CardProduct> = {
  pvc: {
    id: 'pvc',
    name: 'Tarjeta NFC de PVC',
    stripeProductId: 'prod_V5husXEJstRstm',
    compareAt: 1149,
    tiers: {
      single: { price: 799, stripePriceId: 'price_1Ua6cX8jI41ivumOZCjzysBC' },
      multi: { price: 649, stripePriceId: 'price_1Ua6cj8jI41ivumOCc50Slkl' },
      bulk: { price: 549, stripePriceId: 'price_1Ua6cv8jI41ivumObFJuiutb' },
    },
  },
  metal: {
    id: 'metal',
    name: 'Tarjeta NFC metálica',
    stripeProductId: 'prod_V5hvqp3gTdRYP4',
    compareAt: 1599,
    tiers: {
      single: { price: 1099, stripePriceId: 'price_1Ua6Zu8jI41ivumOmjJ3IHc5' },
      multi: { price: 849, stripePriceId: 'price_1Ua6aC8jI41ivumOWH86iioI' },
      bulk: { price: 749, stripePriceId: 'price_1Ua6aQ8jI41ivumOlpUBgaWv' },
    },
  },
};

export const GOOGLE_PRODUCT: GoogleProduct = {
  id: 'google',
  name: 'Tarjeta NFC para reseñas de Google',
  stripeProductId: 'prod_V8Lw75ldJOXvZw',
  tiers: [
    { id: 'g_10', min: 10, price: 200, compareAt: 549 },
    { id: 'g_5_9', min: 5, price: 260, compareAt: 549 },
    { id: 'g_2_4', min: 2, price: 374, compareAt: 549 },
    { id: 'g_1', min: 1, price: 549, compareAt: 899 },
  ],
};

export const MAX_GOOGLE_CARDS = 100;

export const googleTier = (totalCards: number): GoogleTier => (
  GOOGLE_PRODUCT.tiers.find((tier) => totalCards >= tier.min) ?? GOOGLE_PRODUCT.tiers[GOOGLE_PRODUCT.tiers.length - 1]
);

// Tarjetas de presentación: el precio por pieza depende del total de esa tarjeta en el pedido.
// 5 o más piezas usan el precio bulk; 10 o más también se pueden comprar en línea
// (la cotización de equipo es opcional).
export const MAX_CARDS_PER_PRODUCT = 100;

export const cardTier = (totalQty: number): CardTier => {
  if (totalQty >= 5) return 'bulk';
  if (totalQty >= 2) return 'multi';
  return 'single';
};

export const MAX_FILE_BYTES = 10 * 1024 * 1024;
export const FILES_BUCKET = 'order-files';
