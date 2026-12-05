import { CartItem } from '../../types';

/**
 * Regla comercial obligatoria de EternalLegacyQR:
 * Todos los pedidos contemplan la entrega de un QR físico que se prepara y despacha
 * al domicilio del comprador, incluso cuando se adquieren planes o servicios digitales.
 * Por lo tanto, cualquier pedido con al menos un producto requiere despacho físico.
 */
export const requiresShipping = (items: CartItem[]): boolean => {
  return Array.isArray(items) && items.length > 0;
};

export interface PaymentItemPayload {
  productId: number;
  quantity: number;
}

export interface ShippingPayload {
  recipientName: string;
  addressLine1: string;
  addressLine2?: string;
  commune: string;
  city: string;
  region: string;
  postalCode?: string;
  country: string;
  phone: string;
}

export interface CheckoutFormData {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  recipientSameAsCustomer: boolean;
  recipientName: string;
  addressLine1: string;
  addressLine2?: string;
  commune: string;
  city: string;
  region: string;
  postalCode?: string;
  country: string;
  shippingPhone: string;
}

export interface PaymentRegisterPayload {
  email: string;
  transactionId: string;
  amount: string;
  currency?: string;
  fecha: string;
  items: PaymentItemPayload[];
  customerName?: string;
  customerPhone?: string;
  shipping?: ShippingPayload;
}

export interface PaymentResult {
  success: boolean;
  transactionId: string;
  amount: string;
  orderNumber?: string;
  emailSent?: boolean;
  message?: string;
  responseData: unknown;
}

