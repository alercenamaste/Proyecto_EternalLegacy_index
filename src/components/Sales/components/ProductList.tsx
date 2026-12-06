import React from 'react';
import { CartItem } from '../../../types';
import { SalesItemCard } from './SalesItemCard';

interface ProductListProps {
  items: CartItem[];
  onAddToCart: (item: CartItem) => void;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

export const ProductList: React.FC<ProductListProps> = ({
  items,
  onAddToCart,
  loading = false,
  error = null,
  onRetry,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-[#374342] mb-4">
        Available Items
      </h2>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-12 text-[#899B9F]">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-200 border-t-[#374342] mb-4" />
          <p className="text-sm">Cargando productos...</p>
        </div>
      ) : error ? (
        <div className="text-center py-8">
          <p className="text-red-500 mb-4 text-sm">{error}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-4 py-2 bg-[#374342] text-white rounded-lg hover:bg-[#899B9F] transition-colors text-sm font-medium"
            >
              Reintentar
            </button>
          )}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-8 text-[#899B9F]">
          <p className="mb-4 text-sm">No hay productos disponibles en este momento.</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-4 py-2 bg-[#374342] text-white rounded-lg hover:bg-[#899B9F] transition-colors text-sm font-medium"
            >
              Recargar
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <SalesItemCard
              key={item.id}
              item={item}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
};
