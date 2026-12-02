import { ProductProvider } from '../providers/product.provider';
import { CategorizedProducts, Product } from '../types/product';
import { AppError } from '../utils/app-error';

export class ProductService {
  constructor(private readonly productProvider: ProductProvider) {}

  async getFeaturedProducts(limit = 5): Promise<Product[]> {
    const products = await this.productProvider.getAllProducts();
    return this.sortByRatingDesc(products).slice(0, limit);
  }

  async getCategories(): Promise<string[]> {
    return this.productProvider.getCategories();
  }

  async getCategoryProducts(category: string): Promise<CategorizedProducts> {
    const products = await this.productProvider.getProductsByCategory(category);
    const sorted = this.sortByRatingDesc(products);
    return {
      topRated: sorted.slice(0, 3),
      additional: sorted.slice(3),
    };
  }

  async searchProducts(query: string): Promise<Product[]> {
    const term = query.trim().toLowerCase();
    if (!term) {
      return [];
    }

    const products = await this.productProvider.getAllProducts();
    return products.filter(
      (product) =>
        product.title.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term),
    );
  }

  async getProductById(id: number): Promise<Product> {
    const product = await this.productProvider.getProductById(id);
    if (!product) {
      throw AppError.notFound(`Product with id ${id} not found`);
    }
    return product;
  }

  private sortByRatingDesc(products: Product[]): Product[] {
    return [...products].sort((a, b) => {
      const rateDiff = (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0);
      if (rateDiff !== 0) {
        return rateDiff;
      }
      return (b.rating?.count ?? 0) - (a.rating?.count ?? 0);
    });
  }
}
