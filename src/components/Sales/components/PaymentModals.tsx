import React from 'react';
import { Check } from 'lucide-react';

interface PaymentModalsProps {
  showSuccess: boolean;
  transactionId: string | null;
  orderNumber?: string | null;
  emailSent?: boolean | null;
  paymentError: string | null;
  paymentProcessing: boolean;
  onCloseSuccess: () => void;
  onCloseError: () => void;
  onRetry?: () => void | Promise<void>;
  hasPendingRegistration?: boolean;
}

export const PaymentModals: React.FC<PaymentModalsProps> = ({
  showSuccess,
  transactionId,
  orderNumber,
  emailSent,
  paymentError,
  paymentProcessing,
  onCloseSuccess,
  onCloseError,
  onRetry,
  hasPendingRegistration,
}) => {
  return (
    <>
      {/* MODAL ÉXITO */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-center max-w-md mx-4">
            <Check className="h-16 w-16 text-green-500 mx-auto mb-5" />

            <h2 className="text-2xl font-semibold text-[#374342] mb-3">
              ¡Pago realizado correctamente!
            </h2>

            <p className="text-gray-600 mb-4">
              Tu compra ha sido registrada correctamente.
            </p>

            {orderNumber && (
              <div className="mb-2 p-2 bg-gray-50 rounded border border-gray-200">
                <span className="text-xs uppercase tracking-wide text-gray-500 block">
                  Número de Orden
                </span>
                <span className="text-base font-bold text-[#374342]">
                  {orderNumber}
                </span>
              </div>
            )}

            {transactionId && (
              <p className="text-xs text-gray-500 mb-4 break-all">
                ID Transacción PayPal: {transactionId}
              </p>
            )}

            {emailSent === false && (
              <div className="mb-5 p-3 bg-amber-50 border border-amber-200 rounded-lg text-left">
                <p className="text-xs text-amber-800">
                  <span className="font-semibold">Nota informativa:</span> Tu compra y orden fueron registradas con éxito. Hubo una demora temporal enviando el comprobante por correo, pero tus productos y códigos QR están asegurados en el sistema.
                </p>
              </div>
            )}

            <button
              onClick={onCloseSuccess}
              className="px-6 py-3 rounded-lg bg-[#374342] text-white hover:opacity-90 transition font-medium w-full"
            >
              Continuar
            </button>
          </div>
        </div>
      )}

      {/* MODAL ERROR */}
      {paymentError && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-center max-w-md mx-4">
            <div className="text-red-500 text-5xl font-bold mb-5">!</div>

            <h2 className="text-xl font-semibold text-[#374342] mb-3">
              No pudimos completar el procesamiento
            </h2>

            <p className="text-gray-600 mb-6">{paymentError}</p>

            {hasPendingRegistration && onRetry ? (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={onRetry}
                  className="w-full px-6 py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition"
                >
                  Reintentar registro de compra
                </button>
                <button
                  type="button"
                  onClick={onCloseError}
                  className="w-full px-6 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition text-sm"
                >
                  Cerrar
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onCloseError}
                className="px-6 py-3 rounded-lg bg-[#374342] text-white hover:opacity-90 transition"
              >
                Volver al carrito
              </button>
            )}
          </div>
        </div>
      )}

      {/* MODAL PROCESANDO */}
      {paymentProcessing && (
        <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-[#374342] mx-auto mb-5" />

            <h2 className="text-xl font-semibold text-[#374342]">
              Procesando tu pago...
            </h2>

            <p className="text-gray-500 mt-2">Estamos registrando tu compra.</p>
          </div>
        </div>
      )}
    </>
  );
};

