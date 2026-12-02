import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/client';
import { ProductCard } from '../components/ProductCard';
import { StatusView } from '../components/StatusView';
import type { CategoryProducts } from '../types/product';

export function CategoryPage() {
  const { name = '' } = useParams<{ name: string }>();

  const [data, setData] = useState<CategoryProducts | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadCategory = useCallback(() => {
    if (!name) {
      setData(null);
      setError('Category not specified.');
      setLoading(false);
      return () => {};
    }

    let active = true;
    setLoading(true);
    setError(null);
    setData(null);

    api
      .getCategoryProducts(name)
      .then((res) => {
        if (active) setData(res);
      })
      .catch((e) => {
        if (active) setError(e instanceof Error ? e.message : 'Failed to load category.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [name]);

  useEffect(() => {
    return loadCategory();
  }, [loadCategory]);

  const isAllEmpty =
    !loading &&
    !error &&
    data !== null &&
    data.topRated.length === 0 &&
    data.additional.length === 0;

  return (
    <main className="container main-content">
      <h1 className="page-title">{name}</h1>
      <StatusView
        loading={loading}
        error={error}
        empty={isAllEmpty}
        emptyText="No products found in this category."
        onRetry={loadCategory}
      />

      {!loading && !error && data && !isAllEmpty && (
        <>
          <section className="section">
            <h2 className="section-title">Top Rated</h2>
            {data.topRated.length > 0 ? (
              <div className="product-grid">
                {data.topRated.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <StatusView empty emptyText="No top-rated products in this category." />
            )}
          </section>

          <section className="section">
            <h2 className="section-title">Additional Products</h2>
            {data.additional.length > 0 ? (
              <div className="product-grid">
                {data.additional.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <StatusView empty emptyText="No additional products in this category." />
            )}
          </section>
        </>
      )}
    </main>
  );
}
