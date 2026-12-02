import type { CategoryProducts, EnquiryInput, EnquiryResponse, Product } from '../types/product';

const BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, '') ||
  'http://localhost:3000/api';

export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const message =
      (data && typeof data === 'object' && 'error' in data && typeof data.error === 'string'
        ? data.error
        : null) || `Request failed (${res.status})`;
    const details = data && typeof data === 'object' && 'details' in data ? data.details : undefined;
    throw new ApiError(message, res.status, details);
  }

  return data as T;
}

export const api = {
  getFeatured: () => request<Product[]>('/products/featured'),
  getCategories: () => request<string[]>('/categories'),
  getCategoryProducts: (name: string) =>
    request<CategoryProducts>(`/categories/${encodeURIComponent(name)}/products`),
  searchProducts: (q: string) =>
    request<Product[]>(`/products/search?q=${encodeURIComponent(q)}`),
  getProduct: (id: string | number) => request<Product>(`/products/${encodeURIComponent(String(id))}`),
  submitEnquiry: (payload: EnquiryInput) =>
    request<EnquiryResponse>('/enquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
