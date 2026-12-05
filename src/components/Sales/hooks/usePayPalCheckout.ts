import React, { useState } from 'react';
import { PayPalButtons } from '@paypal/react-paypal-js';
import { useAuth } from '../../../context/AuthContext';
import { useCart } from '../CartContext';
import { formatCurrentDate, registerPayment } from '../services/paymentService';
import {
  PaymentItemPayload,
  PaymentRegisterPayload,
  CheckoutFormData,
  requiresShipping,
} from '../types';

type PayPalButtonProps = React.ComponentProps<typeof PayPalButtons>;
type CreateOrderHandler = NonNullable<PayPalButtonProps['createOrder']>;
type OnApproveHandler = NonNullable<PayPalButtonProps['onApprove']>;
type OnCancelHandler = NonNullable<PayPalButtonProps['onCancel']>;
type OnErrorHandler = NonNullable<PayPalButtonProps['onError']>;

interface PayPalCapture {
  id?: string;
  status?: string;
  amount?: {
    value?: string;
  };
}

interface PayPalOrderDetails {
  id?: string;
  status?: string;
  purchase_units?: Array<{
    payments?: {
      captures?: PayPalCapture[];
    };
  }>;
}

export function usePayPalCheckout(checkoutData?: CheckoutFormData | null) {
  const { items: cartItems, clearCart, total } = useCart();
  const { email } = useAuth();

  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [transactionId, setTransactionId] = useState<string | null>(null);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState<boolean | null>(null);
  const [pendingPayload, setPendingPayload] = useState<PaymentRegisterPayload | null>(() => {
    try {
      const saved = sessionStorage.getItem('eternal_pending_payment');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const getEffectiveCheckoutData = (): CheckoutFormData | null => {
    if (checkoutData) return checkoutData;
    try {
      const saved = sessionStorage.getItem('eternal_checkout_data');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Error leyendo eternal_checkout_data en usePayPalCheckout:', e);
    }
    return null;
  };

  const handlePaymentSuccess = async (details: PayPalOrderDetails) => {
    console.log('=================================');
    console.log('PAYPAL PAYMENT DETAILS');
    console.log(details);
    console.log('=================================');

    // ID de la captura real de PayPal
    const capture = details?.purchase_units?.[0]?.payments?.captures?.[0];

    const captureId = capture?.id || details?.id;
    const captureStatus = capture?.status || details?.status;
    const captureAmount = capture?.amount?.value || total.toFixed(2);

    console.log('PayPal Order ID:', details?.id);
    console.log('PayPal Capture ID:', captureId);
    console.log('PayPal Capture Status:', captureStatus);
    console.log('PayPal Capture Amount:', captureAmount);

    // Verificamos que realmente haya quedado completado
    if (captureStatus !== 'COMPLETED') {
      throw new Error(
        `El pago de PayPal no quedó completado. Estado: ${captureStatus}`
      );
    }

    if (!captureId) {
      throw new Error('No se pudo obtener el identificador de la transacción.');
    }

    const effectiveData = getEffectiveCheckoutData();
    const resolvedEmail =
      effectiveData?.customerEmail?.trim() ||
      email?.trim() ||
      localStorage.getItem('email')?.trim() ||
      '';

    if (!resolvedEmail || resolvedEmail === 'null') {
      throw new Error(
        'El correo electrónico es obligatorio para registrar la compra. Por favor vuelve al paso anterior e ingrésalo.'
      );
    }

    // Validar y construir la lista de items requerida por el backend
    const items: PaymentItemPayload[] = cartItems
      .map((item) => {
        let productId = item.productId;
        if (!productId && typeof item.id === 'string') {
          if (item.id.startsWith('catalog-')) {
            const parsed = parseInt(item.id.replace('catalog-', ''), 10);
            if (!isNaN(parsed)) productId = parsed;
          } else if (item.id === 'sales-1') {
            productId = 4;
          } else if (item.id === 'sales-2') {
            productId = 5;
          } else if (item.id === 'sales-3') {
            productId = 6;
          } else {
            const parsed = parseInt(item.id, 10);
            if (!isNaN(parsed)) productId = parsed;
          }
        }
        return {
          productId: Number(productId),
          quantity: item.quantity,
        };
      })
      .filter(
        (it) =>
          typeof it.productId === 'number' &&
          !isNaN(it.productId) &&
          it.productId > 0 &&
          it.quantity > 0
      );

    if (items.length === 0) {
      throw new Error(
        'Debe existir al menos un producto válido en el carrito para registrar la compra.'
      );
    }

    const fecha = formatCurrentDate();
    const needsShipping = requiresShipping(cartItems);

    const bodyData: PaymentRegisterPayload = {
      email: resolvedEmail,
      transactionId: captureId,
      amount: captureAmount,
      currency: 'USD',
      fecha,
      items,
      customerName: effectiveData?.customerName?.trim() || undefined,
      customerPhone: effectiveData?.customerPhone?.trim() || undefined,
      ...(needsShipping && effectiveData
        ? {
            shipping: {
              recipientName:
                effectiveData.recipientName?.trim() ||
                effectiveData.customerName?.trim() ||
                '',
              addressLine1: effectiveData.addressLine1?.trim() || '',
              addressLine2: effectiveData.addressLine2?.trim() || undefined,
              commune: effectiveData.commune?.trim() || '',
              city: effectiveData.city?.trim() || '',
              region: effectiveData.region?.trim() || '',
              postalCode: effectiveData.postalCode?.trim() || undefined,
              country: effectiveData.country?.trim() || 'Chile',
              phone:
                effectiveData.shippingPhone?.trim() ||
                effectiveData.customerPhone?.trim() ||
                '',
            },
          }
        : {}),
    };

    try {
      const res = await registerPayment(bodyData);
      // Limpiar pendiente si existía
      setPendingPayload(null);
      sessionStorage.removeItem('eternal_pending_payment');
      return res;
    } catch (regError) {
      // Guardar bodyData para permitir reintento sin recargar PayPal
      console.error('Error registrando en backend tras captura exitosa de PayPal:', regError);
      setPendingPayload(bodyData);
      try {
        sessionStorage.setItem('eternal_pending_payment', JSON.stringify(bodyData));
      } catch (err) {
        console.warn('Error guardando eternal_pending_payment:', err);
      }
      throw regError;
    }
  };

  const retryRegisterPayment = async () => {
    if (!pendingPayload) return;
    try {
      setPaymentProcessing(true);
      setPaymentError(null);
      const result = await registerPayment(pendingPayload);
      if (result.success) {
        setTransactionId(result.transactionId);
        setOrderNumber(result.orderNumber || null);
        setEmailSent(result.emailSent ?? null);
        clearCart();
        setPendingPayload(null);
        sessionStorage.removeItem('eternal_pending_payment');
        setShowSuccess(true);
      }
    } catch (error) {
      console.error('Error reintentando registro de pago:', error);
      setPaymentError(
        error instanceof Error
          ? error.message
          : 'Error reintentando el registro del pago en el servidor.'
      );
    } finally {
      setPaymentProcessing(false);
    }
  };

  const createOrder: CreateOrderHandler = (_data, actions) => {
    if (!cartItems || cartItems.length === 0) {
      const msg = 'El carrito está vacío. Agrega al menos un producto antes de continuar.';
      setPaymentError(msg);
      return Promise.reject(new Error(msg));
    }
    return actions.order.create({
      intent: 'CAPTURE',
      purchase_units: [
        {
          amount: {
            currency_code: 'USD',
            value: total.toFixed(2),
            breakdown: {
              item_total: {
                currency_code: 'USD',
                value: total.toFixed(2),
              },
            },
          },
          items: cartItems.map((item) => ({
            name: item.name,
            unit_amount: {
              currency_code: 'USD',
              value: item.price.toFixed(2),
            },
            quantity: item.quantity.toString(),
          })),
        },
      ],
    });
  };

  const onApprove: OnApproveHandler = async (data, actions) => {
    try {
      setPaymentProcessing(true);
      setPaymentError(null);

      console.log('PayPal onApprove:', data);

      // 1. Capturamos el pago
      if (!actions.order) {
        throw new Error('No se encontró la instancia de actions.order en PayPal');
      }

      const details = (await actions.order.capture()) as PayPalOrderDetails;

      console.log('Pago PayPal capturado:', details);

      // 2. Registramos el pago en nuestro backend
      const result = await handlePaymentSuccess(details);

      // 3. Si todo salió correctamente
      if (result.success) {
        console.log('Pago procesado correctamente:', result);

        setTransactionId(result.transactionId);
        setOrderNumber(result.orderNumber || null);
        setEmailSent(result.emailSent ?? null);

        // IMPORTANTE:
        // El carrito se limpia solamente después
        // de confirmar el registro en nuestro backend.
        clearCart();

        // Mostramos confirmación
        setShowSuccess(true);
      }
    } catch (error) {
      console.error('ERROR COMPLETO PROCESANDO EL PAGO:', error);

      setPaymentError(
        error instanceof Error
          ? error.message
          : 'Ocurrió un error procesando el pago.'
      );
    } finally {
      setPaymentProcessing(false);
    }
  };

  const onCancel: OnCancelHandler = (data) => {
    console.log('Pago cancelado por el usuario:', data);

    setPaymentError('El pago fue cancelado. Tu carrito se mantiene intacto.');
  };

  const onError: OnErrorHandler = (error) => {
    console.error('Error informado por PayPal:', error);

    setPaymentError('PayPal informó un error. Tu carrito se mantiene intacto.');
  };

  const closeSuccessModal = () => setShowSuccess(false);
  const closeErrorModal = () => setPaymentError(null);

  return {
    showSuccess,
    paymentProcessing,
    paymentError,
    transactionId,
    orderNumber,
    emailSent,
    pendingPayload,
    hasPendingRegistration: Boolean(pendingPayload),
    retryRegisterPayment,
    createOrder,
    onApprove,
    onCancel,
    onError,
    closeSuccessModal,
    closeErrorModal,
  };
}
