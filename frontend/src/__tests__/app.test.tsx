import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { api } from '../api/client';

const sampleProducts = [
  {
    id: 1,
    title: 'Test Watch',
    price: 99,
    description: 'Great watch',
    category: 'electronics',
    image: 'img.jpg',
    rating: { rate: 4.8, count: 12 },
  },
  {
    id: 2,
    title: 'Budget Cable',
    price: 12,
    description: 'USB cable',
    category: 'electronics',
    image: 'cable.jpg',
    rating: { rate: 3.9, count: 5 },
  },
];

describe('Product Catalogue Frontend', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    window.history.pushState({}, '', '/');
    vi.spyOn(api, 'getCategories').mockResolvedValue(['electronics']);
    vi.spyOn(api, 'getFeatured').mockResolvedValue(sampleProducts);
    vi.spyOn(api, 'getCategoryProducts').mockResolvedValue({
      topRated: [sampleProducts[0]],
      additional: [sampleProducts[1]],
    });
    vi.spyOn(api, 'searchProducts').mockResolvedValue([sampleProducts[0]]);
    vi.spyOn(api, 'getProduct').mockResolvedValue(sampleProducts[0]);
    vi.spyOn(api, 'submitEnquiry').mockResolvedValue({ message: 'Thank you for your enquiry.' });
  });

  afterEach(() => {
    cleanup();
  });

  it('renders category nav and featured products on Home page', async () => {
    render(<App />);
    expect(await screen.findByRole('link', { name: 'electronics' })).toBeInTheDocument();
    expect(await screen.findByText('Test Watch')).toBeInTheDocument();
  });

  it('renders Top Rated and Additional Products sections on Category page', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(await screen.findByRole('link', { name: 'electronics' }));
    expect(await screen.findByRole('heading', { name: 'Top Rated' })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Additional Products' })).toBeInTheDocument();
    expect(screen.getByText('Test Watch')).toBeInTheDocument();
    expect(screen.getByText('Budget Cable')).toBeInTheDocument();
  });

  it('searches and handles empty search results', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText('Search products'), 'Watch');
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(await screen.findByText('Search results for "Watch"')).toBeInTheDocument();
    expect(await screen.findByText('Test Watch')).toBeInTheDocument();

    vi.spyOn(api, 'searchProducts').mockResolvedValueOnce([]);
    const input = screen.getByLabelText('Search products');
    await user.clear(input);
    await user.type(input, 'NonExistent');
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(await screen.findByText('No matching products found for "NonExistent".')).toBeInTheDocument();
  });

  it('validates and submits an enquiry and shows Thank you message', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(await screen.findByText('Test Watch'));
    await user.click(await screen.findByRole('button', { name: 'Enquire' }));

    await user.type(screen.getByPlaceholderText('Name *'), 'Alice');
    await user.type(screen.getByPlaceholderText('Email *'), 'not-an-email');
    await user.type(screen.getByPlaceholderText('Message *'), 'Interested!');
    await user.click(screen.getByRole('button', { name: 'Submit Enquiry' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('valid email');
    expect(api.submitEnquiry).not.toHaveBeenCalled();

    const emailInput = screen.getByPlaceholderText('Email *');
    await user.clear(emailInput);
    await user.type(emailInput, 'alice@example.com');
    await user.click(screen.getByRole('button', { name: 'Submit Enquiry' }));

    await waitFor(() => {
      expect(screen.getByText('Thank you for your enquiry.')).toBeInTheDocument();
    });
    expect(api.submitEnquiry).toHaveBeenCalledWith({
      productId: 1,
      name: 'Alice',
      email: 'alice@example.com',
      phone: undefined,
      message: 'Interested!',
    });
  });
});
