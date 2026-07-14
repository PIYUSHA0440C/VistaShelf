import products from './products.json';

// Simulated latency utility
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Custom API Simulation layer
 * Exposes methods to fetch products with randomized network delay and error simulation.
 */
export const api = {
  /**
   * Fetches all products
   */
  async getProducts() {
    await sleep(Math.random() * 500 + 400); // 400ms to 900ms delay
    
    // Check if error simulation is forced in localStorage or trigger randomly 10% of the time
    const forceError = localStorage.getItem('vistashelf_force_error') === 'true';
    const isRandomFailure = Math.random() < 0.1;
    
    if (forceError || isRandomFailure) {
      throw new Error("Unable to retrieve collection data. Server responded with status 503.");
    }
    
    return products;
  },

  /**
   * Fetches a single product by ID
   */
  async getProductById(id) {
    await sleep(Math.random() * 500 + 400); // 400ms to 900ms delay
    
    const forceError = localStorage.getItem('vistashelf_force_error') === 'true';
    const isRandomFailure = Math.random() < 0.1;
    
    if (forceError || isRandomFailure) {
      throw new Error(`Unable to fetch product details for '${id}'. Server connection timed out.`);
    }
    
    const product = products.find((p) => p.id === id);
    if (!product) {
      throw new Error(`Product with ID '${id}' was not found in our catalog.`);
    }
    
    return product;
  }
};
