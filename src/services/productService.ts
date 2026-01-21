// Product Service - Ready for Express backend connection
// Currently uses mock data, switch to API calls when backend is ready

import { Product, Category, products, categories, getFeaturedProducts, getNewArrivals, getProductsByCategory, getProductById } from '@/data/products';
// import apiClient from './api';  // Uncomment when connecting to Express backend

// Use mock data for development
const USE_MOCK_DATA = true;

export const productService = {
  // Get all products
  async getAllProducts(): Promise<Product[]> {
    if (USE_MOCK_DATA) {
      return Promise.resolve(products);
    }
    // return apiClient.get<Product[]>('/products');
    return products;
  },

  // Get single product by ID
  async getProduct(id: string): Promise<Product | undefined> {
    if (USE_MOCK_DATA) {
      return Promise.resolve(getProductById(id));
    }
    // return apiClient.get<Product>(`/products/${id}`);
    return getProductById(id);
  },

  // Get products by category
  async getProductsByCategory(categorySlug: string): Promise<Product[]> {
    if (USE_MOCK_DATA) {
      return Promise.resolve(getProductsByCategory(categorySlug));
    }
    // return apiClient.get<Product[]>('/products', { category: categorySlug });
    return getProductsByCategory(categorySlug);
  },

  // Get featured products
  async getFeaturedProducts(): Promise<Product[]> {
    if (USE_MOCK_DATA) {
      return Promise.resolve(getFeaturedProducts());
    }
    // return apiClient.get<Product[]>('/products', { featured: 'true' });
    return getFeaturedProducts();
  },

  // Get new arrivals
  async getNewArrivals(): Promise<Product[]> {
    if (USE_MOCK_DATA) {
      return Promise.resolve(getNewArrivals());
    }
    // return apiClient.get<Product[]>('/products', { new: 'true' });
    return getNewArrivals();
  },
};

export const categoryService = {
  // Get all categories
  async getAllCategories(): Promise<Category[]> {
    if (USE_MOCK_DATA) {
      return Promise.resolve(categories);
    }
    // return apiClient.get<Category[]>('/categories');
    return categories;
  },

  // Get single category by slug
  async getCategory(slug: string): Promise<Category | undefined> {
    if (USE_MOCK_DATA) {
      return Promise.resolve(categories.find(c => c.slug === slug));
    }
    // return apiClient.get<Category>(`/categories/${slug}`);
    return categories.find(c => c.slug === slug);
  },
};

export default productService;
