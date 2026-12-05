import { AxiosResponse } from 'axios';

export function getFeatured(language: string): Promise<AxiosResponse<any>>;

export function getProducts(
  language: string,
  categoryId?: number | null,
  search?: string,
  orderBy?: string,
  featuredOnly?: boolean
): Promise<AxiosResponse<any>>;

export function getCategories(language: string): Promise<AxiosResponse<any>>;

export function getProductDetail(
  productId: number | string,
  language: string
): Promise<AxiosResponse<any>>;
