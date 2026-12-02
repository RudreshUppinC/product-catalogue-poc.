"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TtlCache = void 0;
class TtlCache {
    defaultTtlMs;
    store = new Map();
    inFlight = new Map();
    constructor(defaultTtlMs) {
        this.defaultTtlMs = defaultTtlMs;
    }
    get(key) {
        const entry = this.store.get(key);
        if (!entry) {
            return undefined;
        }
        if (Date.now() >= entry.expiresAt) {
            this.store.delete(key);
            return undefined;
        }
        return entry.value;
    }
    set(key, value, ttlMs = this.defaultTtlMs) {
        if (ttlMs <= 0) {
            return;
        }
        this.store.set(key, {
            value,
            expiresAt: Date.now() + ttlMs,
        });
    }
    async getOrSet(key, loader, ttlMs = this.defaultTtlMs) {
        const cached = this.get(key);
        if (cached !== undefined) {
            return cached;
        }
        const pending = this.inFlight.get(key);
        if (pending) {
            return pending;
        }
        const promise = loader()
            .then((value) => {
            this.set(key, value, ttlMs);
            return value;
        })
            .finally(() => {
            this.inFlight.delete(key);
        });
        this.inFlight.set(key, promise);
        return promise;
    }
    clear() {
        this.store.clear();
        this.inFlight.clear();
    }
}
exports.TtlCache = TtlCache;
//# sourceMappingURL=ttl-cache.js.map