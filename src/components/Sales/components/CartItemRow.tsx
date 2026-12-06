import React from 'react';
import { Trash2 } from 'lucide-react';
import { CartItem } from '../../../types';

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({
  item,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  return (
    <div className="flex items-center justify-between p-4 border rounded-lg">
      <div>
        <h3 className="font-medium text-[#374342]">{item.name}</h3>

        <p className="text-[#899B9F]">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>

      {/* CANTIDAD */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            className="px-2 py-1 bg-[#F2F2F2] rounded"
          >
            -
          </button>

          <span>{item.quantity}</span>

          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            className="px-2 py-1 bg-[#F2F2F2] rounded"
          >
            +
          </button>
        </div>

        {/* ELIMINAR */}
        <button
          onClick={() => onRemoveItem(item.id)}
          className="text-red-500 hover:text-red-700"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

