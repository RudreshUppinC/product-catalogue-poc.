import { Product } from '../types/product';
import { AppError } from '../utils/app-error';
import { TtlCache } from '../utils/ttl-cache';
import { ProductProvider } from './product.provider';

export interface FakeStoreConfig {
  baseUrl: string;
  cacheTtlSeconds: number;
  timeoutMs?: number;
}

export class FakeStoreProductProvider implements ProductProvider {
  private readonly baseUrl: string;
  private readonly timeoutMs: number;
  private readonly cache: TtlCache<unknown>;

  constructor(config: FakeStoreConfig) {
    this.baseUrl = config.baseUrl.replace(/\/+$/, '');
    this.timeoutMs = config.timeoutMs ?? 10_000;
    this.cache = new TtlCache<unknown>(config.cacheTtlSeconds * 1000);
  }

  async getAllProducts(): Promise<Product[]> {
    return this.getCached('products:all', async () => {
      const data = await this.fetchJson<Product[]>('/products');
      return Array.isArray(data) ? data : [];
    });
  }

  async getProductById(id: number): Promise<Product | null> {
    return this.getCached(`products:id:${id}`, async () => {
      const product = await this.fetchJson<Product | null>(`/products/${id}`, true);
      if (!product || typeof product.id !== 'number') {
        return null;
      }
      return product;
    });
  }

  async getCategories(): Promise<string[]> {
    return this.getCached('categories:all', async () => {
      const data = await this.fetchJson<string[]>('/products/categories');
      return Array.isArray(data) ? data : [];
    });
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    const key = `categories:${category.toLowerCase()}:products`;
    return this.getCached(key, async () => {
      const encoded = encodeURIComponent(category);
      const data = await this.fetchJson<Product[]>(`/products/category/${encoded}`);
      return Array.isArray(data) ? data : [];
    });
  }

  private getCached<T>(key: string, loader: () => Promise<T>): Promise<T> {
    return this.cache.getOrSet(key, loader) as Promise<T>;
  }

  private async fetchJson<T>(path: string, allowEmpty = false): Promise<T | null> {
    let response: Response;
    try {
      response = await fetch(`${this.baseUrl}${path}`, {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(this.timeoutMs),
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown network error';
      throw AppError.badGateway(`Failed to reach FakeStore API: ${message}`);
    }

    if (response.status === 404 && allowEmpty) {
      return null;
    }

    if (!response.ok) {
      throw AppError.badGateway(`FakeStore API responded with status ${response.status}`);
    }

    const rawBody = await response.text();
    if (!rawBody.trim()) {
      if (allowEmpty) {
        return null;
      }
      throw AppError.badGateway('FakeStore API returned an empty response');
    }

    try {
      return JSON.parse(rawBody) as T;
    } catch {
      throw AppError.badGateway('FakeStore API returned invalid JSON');
    }
  }
}
