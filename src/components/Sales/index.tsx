/*import React, { useState } from 'react';
import { CartProvider } from './CartContext';
import { ProductList } from '../ProductList';
import { ShoppingCart } from './ShoppingCart';

export default function Sales() {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleCheckoutSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 2000);
  };

  return (
    <CartProvider>
      <div className="max-w-4xl mx-auto p-6">
        <div className="grid md:grid-cols-2 gap-6">
          <ProductList />
          <ShoppingCart onCheckoutSuccess={handleCheckoutSuccess} />
        </div>
        {showSuccess && (
          <CheckoutSuccess />
        )}
      </div>
    </CartProvider>
  );
}*/