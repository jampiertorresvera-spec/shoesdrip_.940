
import React from 'react';
import { ProductCard } from './ProductCard';
import type { Product } from '../types';

type ProductGridProps = {
  products: Product[];
  onAddToCart: (product: Product) => void;
};

export const ProductGrid: React.FC<ProductGridProps> = ({ products, onAddToCart }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
};
