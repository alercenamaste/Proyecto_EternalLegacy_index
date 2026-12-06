import React, { useState, useEffect } from 'react';
import { ShoppingCart, ArrowRight, Edit2, Truck, User, CheckCircle2, Mail } from 'lucide-react';
import { PayPalButtons } from '@paypal/react-paypal-js';
import { CartItem } from '../../../types';
import { CartItemList } from './CartItemList';
import { PayPalSection } from './PayPalSection';
import { CheckoutShippingForm } from './CheckoutShippingForm';
import { CheckoutFormData, requiresShipping } from '../types';

type PayPalButtonProps = React.ComponentProps<typeof PayPalButtons>;

interface CartSummaryProps {
  items: CartItem[];
  total: number;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  createOrder: PayPalButtonProps['createOrder'];
  onApprove: PayPalButtonProps['onApprove'];
  onCancel: PayPalButtonProps['onCancel'];
  onError: PayPalButtonProps['onError'];
  checkoutData?: CheckoutFormData | null;
  onCheckoutDataChange?: (data: CheckoutFormData) => void;
}

export const CartSummary: React.FC<CartSummaryProps> = ({
  items,
  total,
  onUpdateQuantity,
  onRemoveItem,
  createOrder,
  onApprove,
  onCancel,
  onError,
  checkoutData,
  onCheckoutDataChange,
}) => {
  const [step, setStep] = useState<'cart' | 'form' | 'payment'>('cart');
  const needsShipping = requiresShipping(items);

  // Si el carrito queda vacío, volver al paso 1
  useEffect(() => {
    if (items.length === 0 && step !== 'cart') {
      setStep('cart');
    }
  }, [items.length, step]);

  const handleFormSubmit = (data: CheckoutFormData) => {
    if (onCheckoutDataChange) {
      onCheckoutDataChange(data);
    }
    setStep('payment');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* ENCABEZADO CON PASOS */}
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <div>
          <h2 className="text-xl font-semibold text-[#374342]">
            {step === 'cart' && 'Carrito de Compras'}
            {step === 'form' && 'Datos de Contacto y Despacho'}
            {step === 'payment' && 'Confirmación y Pago'}
          </h2>
          {items.length > 0 && (
            <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
              <span className={step === 'cart' ? 'font-bold text-[#374342]' : ''}>
                1. Carrito
              </span>
              <span>→</span>
              <span className={step === 'form' ? 'font-bold text-[#374342]' : ''}>
                2. Datos de envío
              </span>
              <span>→</span>
              <span className={step === 'payment' ? 'font-bold text-[#374342]' : ''}>
                3. Pago seguro
              </span>
            </div>
          )}
        </div>
        <ShoppingCart className="h-6 w-6 text-[#374342]" />
      </div>

      {items.length === 0 ? (
        <p className="text-center text-[#899B9F] py-8">Tu carrito está vacío</p>
      ) : (
        <>
          {/* PASO 1: REVISIÓN DE PRODUCTOS */}
          {step === 'cart' && (
            <>
              <CartItemList
                items={items}
                onUpdateQuantity={onUpdateQuantity}
                onRemoveItem={onRemoveItem}
              />

              <div className="border-t pt-4 mt-4">
                <div className="flex justify-between items-center mb-4 text-lg">
                  <span className="font-semibold text-[#374342]">Total a pagar:</span>
                  <span className="font-bold text-[#374342] text-xl">
                    ${total.toFixed(2)} USD
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="w-full py-3 px-4 bg-[#374342] text-white font-medium rounded-lg shadow-md hover:bg-[#283231] transition-colors flex items-center justify-center space-x-2"
                >
                  <span>Continuar con el pedido</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </>
          )}

          {/* PASO 2: FORMULARIO DE DESPACHO Y CLIENTE */}
          {step === 'form' && (
            <CheckoutShippingForm
              items={items}
              initialValues={checkoutData || undefined}
              onBack={() => setStep('cart')}
              onSubmit={handleFormSubmit}
            />
          )}

          {/* PASO 3: CONFIRMACIÓN Y BOTONES PAYPAL */}
          {step === 'payment' && (
            <div className="space-y-6">
              {/* Tarjeta resumen de datos */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-sm space-y-3">
                <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                  <span className="font-semibold text-[#374342] flex items-center gap-1.5">
                    <CheckCircle2 size={16} className="text-green-600" />
                    Datos de la orden
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="text-xs font-semibold text-[#374342] hover:underline flex items-center gap-1"
                  >
                    <Edit2 size={12} /> Modificar
                  </button>
                </div>

                {/* Cliente */}
                <div className="flex items-start gap-2 text-gray-700">
                  <User size={15} className="mt-0.5 text-gray-400 flex-shrink-0" />
                  <div>
                    <span className="font-medium text-gray-900">
                      {checkoutData?.customerName || 'Cliente'}
                    </span>
                    {checkoutData?.customerPhone && (
                      <p className="text-xs text-gray-500">
                        Teléfono: {checkoutData.customerPhone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Correo Electrónico */}
                {checkoutData?.customerEmail && (
                  <div className="flex items-start gap-2 text-gray-700">
                    <Mail size={15} className="mt-0.5 text-gray-400 flex-shrink-0" />
                    <div>
                      <span className="text-xs text-gray-500 block">Comprobante y accesos a:</span>
                      <span className="font-medium text-gray-900 text-xs break-all">
                        {checkoutData.customerEmail}
                      </span>
                    </div>
                  </div>
                )}

                {/* Despacho a domicilio del QR físico conmemorativo */}
                <div className="flex items-start gap-2 text-gray-700 pt-2 border-t border-gray-200">
                  <Truck size={15} className="mt-0.5 text-gray-400 flex-shrink-0" />
                  <div>
                    <span className="font-medium text-gray-900">
                      Despacho de QR físico a:{' '}
                      {checkoutData?.recipientName || checkoutData?.customerName}
                    </span>
                    <p className="text-xs text-gray-600">
                      {checkoutData?.addressLine1}
                      {checkoutData?.addressLine2 ? `, ${checkoutData.addressLine2}` : ''}
                    </p>
                    <p className="text-xs text-gray-500">
                      {checkoutData?.commune}, {checkoutData?.city},{' '}
                      {checkoutData?.region} ({checkoutData?.country})
                    </p>
                    {checkoutData?.shippingPhone && (
                      <p className="text-xs text-gray-500">
                        Teléfono entrega: {checkoutData.shippingPhone}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Total y botón PayPal */}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold text-[#374342]">Total a pagar:</span>
                  <span className="font-bold text-[#374342] text-xl">
                    ${total.toFixed(2)} USD
                  </span>
                </div>

                <div className="mb-2 text-xs text-gray-500 text-center">
                  Completa tu compra de manera segura con PayPal:
                </div>

                <PayPalSection
                  createOrder={createOrder}
                  onApprove={onApprove}
                  onCancel={onCancel}
                  onError={onError}
                />
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
