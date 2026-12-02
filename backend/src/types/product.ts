export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CategoryProductsResponse {
  topRated: Product[];
  additional: Product[];
}

export type CategorizedProducts = CategoryProductsResponse;
