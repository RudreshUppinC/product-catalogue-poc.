import { Request, Response } from 'express';
import { ProductService } from '../services/product.service';

export class CategoryController {
  constructor(private readonly productService: ProductService) {}

  getAll = async (_req: Request, res: Response): Promise<void> => {
    const categories = await this.productService.getCategories();
    res.status(200).json(categories);
  };

  getProducts = async (req: Request, res: Response): Promise<void> => {
    const category = String(req.params.category ?? '');
    const result = await this.productService.getCategoryProducts(category);
    res.status(200).json(result);
  };
}
