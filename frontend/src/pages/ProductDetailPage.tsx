import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { EnquiryModal } from '../components/EnquiryModal';
import { StatusView } from '../components/StatusView';
import type { Product } from '../types/product';

export function ProductDetailPage() {
  const { id = '' } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showEnquiry, setShowEnquiry] = useState(false);

  const loadProduct = useCallback(() => {
    if (!id) {
      setProduct(null);
      setError('Product ID not specified.');
      setLoading(false);
      return () => {};
    }

    let active = true;
    setLoading(true);
    setError(null);
    setProduct(null);

    api
      .getProduct(id)
      .then((res) => {
        if (active) setProduct(res);
      })
      .catch((e) => {
        if (active) setError(e instanceof Error ? e.message : 'Failed to load product.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    return loadProduct();
  }, [loadProduct]);

  return (
    <main className="container main-content">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        {product && (
          <>
            <span>/</span>
            <Link to={`/category/${encodeURIComponent(product.category)}`}>{product.category}</Link>
          </>
        )}
      </nav>

      <StatusView loading={loading} error={error} onRetry={loadProduct} />

      {!loading && !error && product && (
        <div className="detail-layout">
          <img src={product.image} alt={product.title} className="detail-image" />
          <div className="detail-info">
            <span className="detail-category">{product.category}</span>
            <h1 className="detail-title">{product.title}</h1>
            <p className="detail-price">
              ${product.price.toFixed(2)} · ★ {product.rating.rate} ({product.rating.count} reviews)
            </p>
            <p className="detail-description">{product.description}</p>
            <button type="button" className="btn btn-primary" onClick={() => setShowEnquiry(true)}>
              Enquire
            </button>
          </div>
        </div>
      )}

      {showEnquiry && product && (
        <EnquiryModal
          productId={product.id}
          productTitle={product.title}
          onClose={() => setShowEnquiry(false)}
        />
      )}
    </main>
  );
}
