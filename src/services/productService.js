// Service layer abstraction — swap these for real API/fetch calls when a backend is available.
import { products, getProductById, getRelatedProducts } from '../data/products';

export const productService = {
  list: async () => products,
  getById: async (id) => getProductById(id),
  getRelated: async (product, count) => getRelatedProducts(product, count),
};
