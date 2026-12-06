import { CartItem } from '../../../types';

export interface RawProductSource {
  id?: number | string;
  productId?: number | string;
  code?: string;
  productCode?: string;
  sku?: string;
  name?: string;
  productName?: string;
  price?: number | string;
  quantity?: number;
  image?: string;
  imageUrl?: string;
  images?: Array<{ id?: number | string; imageUrl?: string }>;
  description?: string;
  shortDescription?: string;
  longDescription?: string;
  currency?: string;
  format?: string;
  productFormat?: string;
  productType?: 'PHYSICAL' | 'DIGITAL';
}

/**
 * Normaliza cualquier producto proveniente de /sales o de /catalog
 * a una estructura CartItem unificada, consistente y predecible.
 *
 * En EternalLegacyQR, todo pedido contempla la entrega de un QR físico
 * conmemorativo (productType: 'PHYSICAL').
 */
export function normalizeToCartItem(
  raw: RawProductSource,
  fallbackImage?: string,
  quantity = 1
): CartItem {
  if (!raw) {
    throw new Error('Producto no válido para agregar al carrito.');
  }

  // 1. Obtener ID numérico real de PostgreSQL
  let numericId: number | undefined;
  if (typeof raw.productId === 'number') {
    numericId = raw.productId;
  } else if (typeof raw.id === 'number') {
    numericId = raw.id;
  } else if (typeof raw.id === 'string') {
    const cleaned = raw.id.replace('catalog-', '');
    const parsed = parseInt(cleaned, 10);
    if (!isNaN(parsed)) numericId = parsed;
  }

  // 2. Extraer imagen principal
  let image = fallbackImage || raw.imageUrl || raw.image;
  if (!image && Array.isArray(raw.images) && raw.images.length > 0) {
    image = raw.images[0]?.imageUrl;
  }

  // 3. Extraer código y SKU
  const productCode = raw.productCode || raw.code || (numericId ? `PROD-${numericId}` : '');
  const sku = raw.sku || productCode;

  // 4. Nombre
  const name = raw.productName || raw.name || 'Producto EternalLegacy';

  // 5. Precio
  const price = typeof raw.price === 'number' ? raw.price : Number(raw.price) || 0;

  // 6. Descripción
  const description =
    raw.shortDescription ||
    raw.description ||
    raw.longDescription ||
    '';

  // 7. Formato
  const format = raw.format || raw.productFormat || undefined;

  // 8. Moneda
  const currency = raw.currency || 'USD';

  return {
    id: `catalog-${numericId ?? raw.id ?? Date.now()}`,
    productId: numericId,
    productCode,
    sku,
    name,
    price,
    quantity: Math.max(1, quantity),
    image: image || '',
    description,
    format,
    currency,
    productType: 'PHYSICAL', // Regla comercial: Siempre contempla QR físico
  };
}

export default normalizeToCartItem;

