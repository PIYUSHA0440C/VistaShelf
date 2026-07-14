import { useState, useEffect, useCallback } from 'react';
import { api } from '../data/api';

/**
 * Hook to fetch details for a single product by ID
 */
export function useProduct(id) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProduct = useCallback(async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const product = await api.getProductById(id);
      setData(product);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {    
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  return { data, isLoading, error, retry: fetchProduct };
}

/**
 * Hook to fetch all products in the catalog
 */
export function useProducts() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const list = await api.getProducts();
      setData(list);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { data, isLoading, error, retry: fetchProducts };
}
