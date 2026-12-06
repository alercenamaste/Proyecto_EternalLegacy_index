import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PayPalScriptProvider } from '@paypal/react-paypal-js';
import { useCart } from './Sales/CartContext';
import { PAYPAL_CLIENT_ID } from './Sales/salesData';
import { usePayPalCheckout } from './Sales/hooks/usePayPalCheckout';
import { ProductList } from './Sales/components/ProductList';
import { CartSummary } from './Sales/components/CartSummary';
import { PaymentModals } from './Sales/components/PaymentModals';
import { CartItem } from '../types';
import { CheckoutFormData } from './Sales/types';
import { normalizeToCartItem } from './Sales/utils/productNormalizer';
import * as catalogService from './catalog/services/catalogService';

export default function Sales() {
  const {
    items: cartItems,
    addItem,
    removeItem,
    updateQuantity,
    total,
  } = useCart();

  const [checkoutData, setCheckoutData] = useState<CheckoutFormData | null>(() => {
    try {
      const saved = sessionStorage.getItem('eternal_checkout_data');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const {
    showSuccess,
    paymentProcessing,
    paymentError,
    transactionId,
    orderNumber,
    emailSent,
    hasPendingRegistration,
    retryRegisterPayment,
    createOrder,
    onApprove,
    onCancel,
    onError,
    closeSuccessModal,
    closeErrorModal,
  } = usePayPalCheckout(checkoutData);

  const [products, setProducts] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<string>(
    () => localStorage.getItem('language') || 'en'
  );

  // Escuchar cambios de idioma globales
  useEffect(() => {
    const handleLanguageChange = () => {
      const currentLanguage = localStorage.getItem('language') || 'en';
      setLanguage(currentLanguage);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange);
    };
  }, []);

  // Cargar productos dinámicamente desde el backend (/catalogFeatured)
  const fetchProducts = useCallback(async (lang: string) => {
    try {
      setLoading(true);
      setError(null);

      const response = await catalogService.getFeatured(lang);
      const data = Array.isArray(response.data) ? response.data : [];

      // Mapear respuesta del catálogo a CartItem normalizado (siempre PHYSICAL por regla comercial)
      const mappedItems: CartItem[] = data.map((prod: any) => normalizeToCartItem(prod));

      // Filtrar preferentemente los productos de la sección Sales (SALES001, SALES002, SALES003 / IDs 4, 5, 6)
      const salesItems = mappedItems.filter(
        (p) =>
          p.productCode?.toUpperCase().startsWith('SALES') ||
          p.productId === 4 ||
          p.productId === 5 ||
          p.productId === 6
      );

      // Si se encontraron productos específicos de Sales, ordenarlos por ID; sino mostrar los disponibles
      const finalProducts =
        salesItems.length > 0
          ? salesItems.sort((a, b) => (a.productId || 0) - (b.productId || 0))
          : mappedItems;

      setProducts(finalProducts);
    } catch (err) {
      console.error('Error cargando productos de Sales:', err);
      setError('No se pudieron cargar los productos. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts(language);
  }, [language, fetchProducts]);

  const handleAddToCart = (item: CartItem) => {
    addItem(item);
    console.log('Producto agregado al carrito:', item);
  };

  return (
    <PayPalScriptProvider options={{ clientId: PAYPAL_CLIENT_ID }}>
      <div className="max-w-4xl mx-auto p-6" dir={language === 'ar' ? 'rtl' : 'ltr'}>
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
            items={products}
            onAddToCart={handleAddToCart}
            loading={loading}
            error={error}
            onRetry={() => fetchProducts(language)}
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
            checkoutData={checkoutData}
            onCheckoutDataChange={setCheckoutData}
          />
        </div>

        <PaymentModals
          showSuccess={showSuccess}
          transactionId={transactionId}
          orderNumber={orderNumber}
          emailSent={emailSent}
          paymentError={paymentError}
          paymentProcessing={paymentProcessing}
          onCloseSuccess={closeSuccessModal}
          onCloseError={closeErrorModal}
          onRetry={retryRegisterPayment}
          hasPendingRegistration={hasPendingRegistration}
        />
      </div>
    </PayPalScriptProvider>
  );
}