import { CartItem } from '../../types';

export const initialItems: CartItem[] = [
  {
    id: 'sales-1',
    name: 'Premium Photo Package',
    price: 29.99,
    quantity: 0,
    image:
      'https://contenedoreternallegacyqr.s3.us-east-2.amazonaws.com/contenedoreternallegacy_ventas/imagen1.webp',
    description:
      'A premium package of high-quality photos',
  },
  {
    id: 'sales-2',
    name: 'Video Editing Service',
    price: 49.99,
    quantity: 0,
    image:
      'https://contenedoreternallegacyqr.s3.us-east-2.amazonaws.com/contenedoreternallegacy_ventas/imagen2.webp',
    description:
      'Professional video editing services',
  },
  {
    id: 'sales-3',
    name: 'Audio Processing Pack',
    price: 19.99,
    quantity: 0,
    image:
      'https://contenedoreternallegacyqr.s3.us-east-2.amazonaws.com/contenedoreternallegacy_ventas/imagenQr3.webp',
    description:
      'High-quality audio processing tools',
  },
];

export const PAYPAL_CLIENT_ID =
  'ARAKDx6oVWIhR_giMnvPuOIL02NRxOuWVTWPJ3H4Q7VkwTies6c2OUIwqhgP-bO1t2WwYMCB5GjsJwoU';

export const REGISTER_PAGO_URL =
  'http://ec2-13-58-151-36.us-east-2.compute.amazonaws.com:8080/api/v1/registerPago';
