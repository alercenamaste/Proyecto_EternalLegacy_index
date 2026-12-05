import { PaymentRegisterPayload, PaymentResult } from '../types';
import { REGISTER_PAGO_URL } from '../salesData';

export const formatCurrentDate = (): string => {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  return `${day}-${month}-${year}`;
};

export const registerPayment = async (
  payload: PaymentRegisterPayload
): Promise<PaymentResult> => {
  console.log('Enviando registro de pago:', payload);

  const response = await fetch(REGISTER_PAGO_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const responseText = await response.text();

  console.log('Respuesta registerPago:', response.status, responseText);

  if (!response.ok) {
    let errorMessage = `Error registrando el pago. Servidor respondió ${response.status}`;
    try {
      const errorJson = JSON.parse(responseText);
      if (errorJson && errorJson.message) {
        errorMessage = errorJson.message;
      }
    } catch {
      // Usar mensaje predeterminado si no es JSON válido
    }
    throw new Error(errorMessage);
  }

  let responseData = null;

  try {
    responseData = JSON.parse(responseText);
  } catch {
    console.warn('La respuesta del backend no es JSON válido');
  }

  console.log('Pago registrado correctamente:', responseData);

  return {
    success: true,
    transactionId: payload.transactionId,
    amount: payload.amount,
    responseData,
  };
};

