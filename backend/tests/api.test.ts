import request from 'supertest';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { createApp } from '../src/app';
import { EmailProvider } from '../src/providers/email.provider';
import { ProductProvider } from '../src/providers/product.provider';
import { Product } from '../src/types/product';

const sampleProducts: Product[] = [
  {
    id: 1,
    title: 'Wireless Noise-Canceling Headphones',
    price: 199.99,
    description: 'Studio quality over-ear Bluetooth headphones',
    category: 'electronics',
    image: 'https://example.com/1.jpg',
    rating: { rate: 4.8, count: 210 },
  },
  {
    id: 2,
    title: 'Mechanical Keyboard',
    price: 129.5,
    description: 'Compact tactile keyboard for developers',
    category: 'electronics',
    image: 'https://example.com/2.jpg',
    rating: { rate: 4.5, count: 140 },
  },
  {
    id: 3,
    title: '4K USB-C Monitor',
    price: 399.0,
    description: 'Ultra sharp IPS display for productivity',
    category: 'electronics',
    image: 'https://example.com/3.jpg',
    rating: { rate: 4.9, count: 95 },
  },
  {
    id: 4,
    title: 'Ergonomic Mouse',
    price: 59.0,
    description: 'Precision wireless mouse with USB receiver',
    category: 'electronics',
    image: 'https://example.com/4.jpg',
    rating: { rate: 3.9, count: 60 },
  },
  {
    id: 5,
    title: 'Smart Desk Lamp',
    price: 45.0,
    description: 'Adjustable warm and cool LED lighting',
    category: 'electronics',
    image: 'https://example.com/5.jpg',
    rating: { rate: 4.2, count: 88 },
  },
  {
    id: 6,
    title: 'Silver Pendant Necklace',
    price: 89.0,
    description: 'Minimalist sterling silver jewelry piece',
    category: 'jewelery',
    image: 'https://example.com/6.jpg',
    rating: { rate: 4.7, count: 52 },
  },
  {
    id: 7,
    title: 'Canvas Everyday Backpack',
    price: 74.0,
    description: 'Durable water-resistant travel bag',
    category: "men's clothing",
    image: 'https://example.com/7.jpg',
    rating: { rate: 4.6, count: 300 },
  },
];

describe('Product Catalogue API', () => {
  let mockProductProvider: ProductProvider;
  let mockEmailProvider: EmailProvider;

  beforeEach(() => {
    mockProductProvider = {
      getAllProducts: vi.fn().mockResolvedValue(sampleProducts),
      getProductById: vi.fn().mockImplementation(async (id: number) => {
        return sampleProducts.find((p) => p.id === id) ?? null;
      }),
      getCategories: vi.fn().mockResolvedValue(['electronics', 'jewelery', "men's clothing"]),
      getProductsByCategory: vi.fn().mockImplementation(async (category: string) => {
        return sampleProducts.filter((p) => p.category.toLowerCase() === category.toLowerCase());
      }),
    };

    mockEmailProvider = {
      sendEmail: vi.fn().mockResolvedValue(undefined),
    };
  });

  function buildTestApp() {
    return createApp({
      productProvider: mockProductProvider,
      emailProvider: mockEmailProvider,
      salesInboxEmail: 'sales-team@example.com',
    });
  }

  it('GET /api/health returns ok status', async () => {
    const res = await request(buildTestApp()).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('GET /api/products/featured returns top 5 products sorted by rating.rate desc', async () => {
    const res = await request(buildTestApp()).get('/api/products/featured');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(5);
    expect(res.body.map((p: Product) => p.id)).toEqual([3, 1, 6, 7, 2]);
  });

  it('GET /api/categories returns category list', async () => {
    const res = await request(buildTestApp()).get('/api/categories');
    expect(res.status).toBe(200);
    expect(res.body).toEqual(['electronics', 'jewelery', "men's clothing"]);
  });

  it('GET /api/categories/:category/products splits top 3 rated and additional products', async () => {
    const res = await request(buildTestApp()).get('/api/categories/electronics/products');
    expect(res.status).toBe(200);
    expect(res.body.topRated).toHaveLength(3);
    expect(res.body.additional).toHaveLength(2);
    expect(res.body.topRated.map((p: Product) => p.id)).toEqual([3, 1, 2]);
    expect(res.body.additional.map((p: Product) => p.id)).toEqual([5, 4]);
  });

  it('GET /api/products/search matches title, description, and category case-insensitively', async () => {
    const app = buildTestApp();

    const byTitle = await request(app).get('/api/products/search?q=keyboard');
    expect(byTitle.status).toBe(200);
    expect(byTitle.body.map((p: Product) => p.id)).toEqual([2]);

    const byDescription = await request(app).get('/api/products/search?q=STERLING');
    expect(byDescription.status).toBe(200);
    expect(byDescription.body.map((p: Product) => p.id)).toEqual([6]);

    const byCategory = await request(app).get('/api/products/search?q=clothing');
    expect(byCategory.status).toBe(200);
    expect(byCategory.body.map((p: Product) => p.id)).toEqual([7]);

    const missingQuery = await request(app).get('/api/products/search');
    expect(missingQuery.status).toBe(400);
  });

  it('GET /api/products/:id returns product details or 404/400', async () => {
    const app = buildTestApp();

    const found = await request(app).get('/api/products/1');
    expect(found.status).toBe(200);
    expect(found.body.id).toBe(1);

    const notFound = await request(app).get('/api/products/999');
    expect(notFound.status).toBe(404);

    const invalid = await request(app).get('/api/products/abc');
    expect(invalid.status).toBe(400);
  });

  it('POST /api/enquiries validates body, verifies product exists, and dispatches email', async () => {
    const app = buildTestApp();

    const invalidPayload = await request(app).post('/api/enquiries').send({
      productId: 1,
      name: '',
      email: 'not-an-email',
      message: '',
    });
    expect(invalidPayload.status).toBe(400);
    expect(mockEmailProvider.sendEmail).not.toHaveBeenCalled();

    const missingProduct = await request(app).post('/api/enquiries').send({
      productId: 999,
      name: 'Alice',
      email: 'alice@example.com',
      message: 'Is this available in bulk?',
    });
    expect(missingProduct.status).toBe(404);
    expect(mockEmailProvider.sendEmail).not.toHaveBeenCalled();

    const valid = await request(app).post('/api/enquiries').send({
      productId: 1,
      name: 'Alice',
      email: 'alice@example.com',
      phone: '+1-555-0100',
      message: 'Please send bulk pricing.',
    });
    expect(valid.status).toBe(201);
    expect(valid.body).toEqual({ message: 'Thank you for your enquiry.' });
    expect(mockEmailProvider.sendEmail).toHaveBeenCalledTimes(1);
    expect(mockEmailProvider.sendEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'sales-team@example.com',
        replyTo: 'alice@example.com',
        subject: expect.stringContaining('Wireless Noise-Canceling Headphones'),
        text: expect.stringContaining('Please send bulk pricing.'),
      }),
    );
  });
});
