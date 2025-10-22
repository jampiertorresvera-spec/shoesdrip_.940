
import React from 'react';
import type { Product } from '../types';

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
};

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group relative flex flex-col">
      <div className="aspect-[4/3] w-full bg-gray-100 rounded-md overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="mt-4 flex flex-col flex-grow">
        {product.isNew && <p className="text-orange-600 font-medium text-sm">Novedad</p>}
        <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
        <p className="mt-1 text-sm text-gray-500">{product.category}</p>
        <div className="mt-auto pt-4">
          <p className="text-lg font-bold text-gray-900">{product.price.toFixed(2)} €</p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
         <button 
          onClick={() => onAddToCart(product)}
          className="w-full bg-black text-white py-3 rounded-full font-bold hover:bg-gray-700 transition-colors duration-300">
          Añadir al carrito
        </button>
      </div>
    </div>
  );
};
