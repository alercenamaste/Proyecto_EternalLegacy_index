import { CartItem } from '../../types';

// Los productos ahora se obtienen dinámicamente desde el catálogo de PostgreSQL.
export const initialItems: CartItem[] = [];

export const PAYPAL_CLIENT_ID =
  'ARAKDx6oVWIhR_giMnvPuOIL02NRxOuWVTWPJ3H4Q7VkwTies6c2OUIwqhgP-bO1t2WwYMCB5GjsJwoU';

export const REGISTER_PAGO_URL =
  'http://ec2-13-58-151-36.us-east-2.compute.amazonaws.com:8080/api/v1/registerPago';
