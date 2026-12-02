import { Request, Response } from 'express';
import { ProductService } from '../services/product.service';

export class ProductController {
  constructor(private readonly productService: ProductService) {}

  getFeatured = async (_req: Request, res: Response): Promise<void> => {
    const products = await this.productService.getFeaturedProducts();
    res.status(200).json(products);
  };

  search = async (req: Request, res: Response): Promise<void> => {
    const query = String(req.query.q ?? '');
    const products = await this.productService.searchProducts(query);
    res.status(200).json(products);
  };

  getById = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    const product = await this.productService.getProductById(id);
    res.status(200).json(product);
  };
}
