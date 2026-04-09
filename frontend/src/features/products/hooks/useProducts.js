import { useEffect, useState } from 'react';
import { getProducts } from '@/services/productService';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      try {
        const data = await getProducts();
        if (!ignore) {
          setProducts(data.results || data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Unable to load products.');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      ignore = true;
    };
  }, []);

  return { products, loading, error };
}
