import React, { useState } from 'react';
import { PayPalButtons } from '@paypal/react-paypal-js';
import { useAuth } from '../../../context/AuthContext';
import { useCart } from '../CartContext';
import { formatCurrentDate, registerPayment } from '../services/paymentService';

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

export function usePayPalCheckout() {
  const { items: cartItems, clearCart, total } = useCart();
  const { email } = useAuth();

  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [transactionId, setTransactionId] = useState<string | null>(null);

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

    if (!email) {
      throw new Error('No se encontró el correo del usuario conectado.');
    }

    const fecha = formatCurrentDate();

    const bodyData = {
      email,
      transactionId: captureId,
      amount: captureAmount,
      fecha,
    };

    return await registerPayment(bodyData);
  };

  const createOrder: CreateOrderHandler = (_data, actions) => {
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
    createOrder,
    onApprove,
    onCancel,
    onError,
    closeSuccessModal,
    closeErrorModal,
  };
}
