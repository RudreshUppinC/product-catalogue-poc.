"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FakeStoreProductProvider = void 0;
const app_error_1 = require("../utils/app-error");
const ttl_cache_1 = require("../utils/ttl-cache");
class FakeStoreProductProvider {
    baseUrl;
    timeoutMs;
    cache;
    constructor(config) {
        this.baseUrl = config.baseUrl.replace(/\/+$/, '');
        this.timeoutMs = config.timeoutMs ?? 10_000;
        this.cache = new ttl_cache_1.TtlCache(config.cacheTtlSeconds * 1000);
    }
    async getAllProducts() {
        return this.getCached('products:all', async () => {
            const data = await this.fetchJson('/products');
            return Array.isArray(data) ? data : [];
        });
    }
    async getProductById(id) {
        return this.getCached(`products:id:${id}`, async () => {
            const product = await this.fetchJson(`/products/${id}`, true);
            if (!product || typeof product.id !== 'number') {
                return null;
            }
            return product;
        });
    }
    async getCategories() {
        return this.getCached('categories:all', async () => {
            const data = await this.fetchJson('/products/categories');
            return Array.isArray(data) ? data : [];
        });
    }
    async getProductsByCategory(category) {
        const key = `categories:${category.toLowerCase()}:products`;
        return this.getCached(key, async () => {
            const encoded = encodeURIComponent(category);
            const data = await this.fetchJson(`/products/category/${encoded}`);
            return Array.isArray(data) ? data : [];
        });
    }
    getCached(key, loader) {
        return this.cache.getOrSet(key, loader);
    }
    async fetchJson(path, allowEmpty = false) {
        let response;
        try {
            response = await fetch(`${this.baseUrl}${path}`, {
                headers: { Accept: 'application/json' },
                signal: AbortSignal.timeout(this.timeoutMs),
            });
        }
        catch (error) {
            const message = error instanceof Error ? error.message : 'Unknown network error';
            throw app_error_1.AppError.badGateway(`Failed to reach FakeStore API: ${message}`);
        }
        if (response.status === 404 && allowEmpty) {
            return null;
        }
        if (!response.ok) {
            throw app_error_1.AppError.badGateway(`FakeStore API responded with status ${response.status}`);
        }
        const rawBody = await response.text();
        if (!rawBody.trim()) {
            if (allowEmpty) {
                return null;
            }
            throw app_error_1.AppError.badGateway('FakeStore API returned an empty response');
        }
        try {
            return JSON.parse(rawBody);
        }
        catch {
            throw app_error_1.AppError.badGateway('FakeStore API returned invalid JSON');
        }
    }
}
exports.FakeStoreProductProvider = FakeStoreProductProvider;
//# sourceMappingURL=fakestore.provider.js.map