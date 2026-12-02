import { Link } from 'react-router-dom';
import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <img src={product.image} alt={product.title} className="product-image" loading="lazy" />
      <strong className="product-title">{product.title}</strong>
      <div className="product-meta">
        <span className="product-price">${product.price.toFixed(2)}</span>
        <span>
          ★ {product.rating.rate} ({product.rating.count})
        </span>
      </div>
    </Link>
  );
}
