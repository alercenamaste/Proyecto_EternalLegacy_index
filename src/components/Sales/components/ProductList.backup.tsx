import React from 'react';
import { CartItem } from '../../../types';
import { SalesItemCard } from './SalesItemCard';

interface ProductListProps {
  items: CartItem[];
  onAddToCart: (item: CartItem) => void;
}

export const ProductList: React.FC<ProductListProps> = ({
  items,
  onAddToCart,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-[#374342] mb-4">
        Available Items
      </h2>

      <div className="space-y-4">
        {items.map((item) => (
          <SalesItemCard
            key={item.id}
            item={item}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
};
