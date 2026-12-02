import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client';
import { ProductCard } from '../components/ProductCard';
import { StatusView } from '../components/StatusView';
import type { Product } from '../types/product';

export function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadFeatured = useCallback(() => {
    let active = true;
    setLoading(true);
    setError(null);

    api
      .getFeatured()
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch((e) => {
        if (active) setError(e instanceof Error ? e.message : 'Failed to load products.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return loadFeatured();
  }, [loadFeatured]);

  return (
    <main className="container main-content">
      <h1 className="page-title">Featured Top-Rated Products</h1>
      <StatusView
        loading={loading}
        error={error}
        empty={!loading && !error && products.length === 0}
        emptyText="No featured products available."
        onRetry={loadFeatured}
      />
      {!loading && !error && products.length > 0 && (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
