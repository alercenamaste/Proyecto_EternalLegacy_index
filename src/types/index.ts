export interface User {
  username: string;
  password: string;
}

export interface FileItem {
  id: string;
  name: string;
  type: 'image' | 'video' | 'audio';
  url: string;
  preview?: string;
  size?: number;
  extension?: string;
  duration?: number;
  resolution?: string;
  dimensions?: string;
  uploadDate?: string;
}

export type ProductType = 'PHYSICAL' | 'DIGITAL';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  description?: string;
  productId?: number;
  productCode?: string;
  sku?: string;
  format?: string;
  currency?: string;
  productType?: ProductType;
}