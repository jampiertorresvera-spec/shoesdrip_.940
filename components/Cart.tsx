
import React from 'react';
import type { CartItem } from '../types';
import { Icon } from './Icon';

type CartProps = {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemove: (productId: number) => void;
  onUpdateQuantity: (productId: number, newQuantity: number) => void;
};

const CartItemRow: React.FC<{ item: CartItem, onRemove: (id: number) => void, onUpdateQuantity: (id: number, quantity: number) => void }> = ({ item, onRemove, onUpdateQuantity }) => (
  <div className="flex items-start space-x-4 py-4">
    <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-md"/>
    <div className="flex-1">
      <h3 className="font-semibold text-gray-800">{item.name}</h3>
      <p className="text-sm text-gray-500">{item.category}</p>
      <p className="text-md font-semibold text-gray-800 mt-1">{item.price.toFixed(2)} €</p>
      <div className="flex items-center mt-2">
        <label htmlFor={`quantity-${item.id}`} className="text-sm mr-2">Cant:</label>
        <select 
          id={`quantity-${item.id}`}
          value={item.quantity} 
          onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value))}
          className="border border-gray-300 rounded-md p-1 text-sm"
        >
          {Array.from({ length: 10 }, (_, i) => i + 1).map(q => <option key={q} value={q}>{q}</option>)}
        </select>
      </div>
    </div>
    <button onClick={() => onRemove(item.id)} className="p-1 text-gray-500 hover:text-red-600">
      <Icon name="trash" className="w-5 h-5" />
    </button>
  </div>
);

export const Cart: React.FC<CartProps> = ({ isOpen, onClose, cartItems, onRemove, onUpdateQuantity }) => {
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 0; // Free shipping
  const total = subtotal + shipping;
  
  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      ></div>

      {/* Cart Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b">
            <h2 className="text-xl font-bold">Carrito</h2>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
              <Icon name="close" className="w-6 h-6" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-grow overflow-y-auto px-6">
            {cartItems.length === 0 ? (
              <p className="text-center text-gray-500 py-10">Tu carrito está vacío.</p>
            ) : (
              <div className="divide-y divide-gray-200">
                {cartItems.map(item => (
                  <CartItemRow key={item.id} item={item} onRemove={onRemove} onUpdateQuantity={onUpdateQuantity} />
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t bg-gray-50">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-md">
                  <span>Subtotal</span>
                  <span>{subtotal.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-md">
                  <span>Envío</span>
                  <span>Gratis</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>{total.toFixed(2)} €</span>
                </div>
              </div>
              <button className="w-full bg-black text-white py-3 rounded-full font-bold hover:bg-gray-700 transition-colors duration-300">
                Finalizar compra
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
