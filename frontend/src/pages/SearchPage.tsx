import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/client';
import { ProductCard } from '../components/ProductCard';
import { StatusView } from '../components/StatusView';
import type { Product } from '../types/product';

export function SearchPage() {
  const [params] = useSearchParams();
  const q = (params.get('q') ?? '').trim();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(Boolean(q));
  const [error, setError] = useState<string | null>(null);

  const runSearch = useCallback(() => {
    if (!q) {
      setProducts([]);
      setError(null);
      setLoading(false);
      return () => {};
    }

    let active = true;
    setLoading(true);
    setError(null);

    api
      .searchProducts(q)
      .then((res) => {
        if (active) setProducts(res);
      })
      .catch((e) => {
        if (active) setError(e instanceof Error ? e.message : 'Search failed.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [q]);

  useEffect(() => {
    return runSearch();
  }, [runSearch]);

  return (
    <main className="container main-content">
      <h1 className="page-title">{q ? `Search results for "${q}"` : 'Search products'}</h1>
      <StatusView
        loading={loading}
        error={error}
        empty={!loading && !error && products.length === 0}
        emptyText={
          q ? `No matching products found for "${q}".` : 'Enter a search term to find products.'
        }
        onRetry={q ? runSearch : undefined}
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
