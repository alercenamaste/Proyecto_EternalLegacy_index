import React, { useState } from 'react';
import { CartItem } from '../../../types';

interface SalesItemCardProps {
  item: CartItem;
  onAddToCart: (item: CartItem) => void;
}

export const SalesItemCard: React.FC<SalesItemCardProps> = ({
  item,
  onAddToCart,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative flex flex-col items-center justify-between p-4 border rounded-lg hover:border-[#93BBBF] transition-colors">
      {/* IMAGEN */}
      <div
        className="relative w-full h-40"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover rounded-lg"
        />

        {isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <p className="text-white text-center">{item.description}</p>
          </div>
        )}
      </div>

      {/* NOMBRE */}
      <h3 className="font-medium text-[#374342] mt-2">{item.name}</h3>

      {/* PRECIO */}
      <p className="text-[#899B9F]">${item.price.toFixed(2)}</p>

      {/* AGREGAR */}
      <button
        onClick={() => onAddToCart(item)}
        className="px-4 py-2 bg-[#374342] text-white rounded-lg hover:bg-[#899B9F] transition-colors mt-2"
      >
        Add to Cart
      </button>
    </div>
  );
};

