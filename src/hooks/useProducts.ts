import { useEffect, useState } from 'react';
import { productService } from '@/services/productService';
import type { Product, ProductFilterParams } from '@/types';

export function useProducts(filters: ProductFilterParams) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const filterKey = JSON.stringify(filters);

  useEffect(() => {
    let active = true;
    setIsLoading(true);

    // Brief subtle async boundary mirroring future Supabase query latency
    const timer = setTimeout(async () => {
      const data = await productService.getProducts(filters);
      if (active) {
        setProducts(data);
        setIsLoading(false);
      }
    }, 120);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [filterKey]);

  return { products, isLoading };
}
