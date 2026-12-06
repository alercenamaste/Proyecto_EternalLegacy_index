import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PayPalScriptProvider } from '@paypal/react-paypal-js';
import { useCart } from './Sales/CartContext';
import { initialItems, PAYPAL_CLIENT_ID } from './Sales/salesData';
import { usePayPalCheckout } from './Sales/hooks/usePayPalCheckout';
import { ProductList } from './Sales/components/ProductList';
import { CartSummary } from './Sales/components/CartSummary';
import { PaymentModals } from './Sales/components/PaymentModals';
import { CartItem } from '../types';

export default function Sales() {
  const {
    items: cartItems,
    addItem,
    removeItem,
    updateQuantity,
    total,
  } = useCart();

  const {
    showSuccess,
    paymentProcessing,
    paymentError,
    transactionId,
    createOrder,
    onApprove,
    onCancel,
    onError,
    closeSuccessModal,
    closeErrorModal,
  } = usePayPalCheckout();

  const handleAddToCart = (item: CartItem) => {
    addItem(item);
    console.log('Producto agregado al carrito:', item);
  };

  return (
    <PayPalScriptProvider options={{ clientId: PAYPAL_CLIENT_ID }}>
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-6">
          <Link
            to="/catalog"
            className="inline-flex items-center space-x-2 px-4 py-2 bg-white text-[#374342] border border-[#a69cac] rounded-lg shadow-sm hover:bg-[#F2F2F2] hover:border-[#374342] transition-colors font-medium text-sm"
          >
            <ArrowLeft size={18} />
            <span>Ir al catálogo</span>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <ProductList
            items={initialItems}
            onAddToCart={handleAddToCart}
          />
          <CartSummary
            items={cartItems}
            total={total}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeItem}
            createOrder={createOrder}
            onApprove={onApprove}
            onCancel={onCancel}
            onError={onError}
          />
        </div>

        <PaymentModals
          showSuccess={showSuccess}
          transactionId={transactionId}
          paymentError={paymentError}
          paymentProcessing={paymentProcessing}
          onCloseSuccess={closeSuccessModal}
          onCloseError={closeErrorModal}
        />
      </div>
    </PayPalScriptProvider>
  );
}
