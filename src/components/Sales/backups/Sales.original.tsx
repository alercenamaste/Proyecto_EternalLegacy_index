import React, { useState } from 'react';
import { ShoppingCart, Trash2, Check } from 'lucide-react';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { useAuth } from "../../../context/AuthContext";
import { CartItem } from '../../../types';
import { useCart } from "../../Sales/CartContext";


const initialItems: CartItem[] = [
  {
    id: 'sales-1',
    name: 'Premium Photo Package',
    price: 29.99,
    quantity: 0,
    image:
      'https://contenedoreternallegacyqr.s3.us-east-2.amazonaws.com/contenedoreternallegacy_ventas/imagen1.webp',
    description:
      'A premium package of high-quality photos',
  },
  {
    id: 'sales-2',
    name: 'Video Editing Service',
    price: 49.99,
    quantity: 0,
    image:
      'https://contenedoreternallegacyqr.s3.us-east-2.amazonaws.com/contenedoreternallegacy_ventas/imagen2.webp',
    description:
      'Professional video editing services',
  },
  {
    id: 'sales-3',
    name: 'Audio Processing Pack',
    price: 19.99,
    quantity: 0,
    image:
      'https://contenedoreternallegacyqr.s3.us-east-2.amazonaws.com/contenedoreternallegacy_ventas/imagenQr3.webp',
    description:
      'High-quality audio processing tools',
  },
];


export default function Sales() {

  /*
   * =====================================================
   * CARRITO GLOBAL
   * =====================================================
   *
   * Sales ya NO tiene su propio useState para el carrito.
   *
   * Ahora utiliza CartContext.
   *
   */

  const {
    items: cartItems,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    total
  } = useCart();


  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const [showSuccess, setShowSuccess] = useState(false);

  const [paymentProcessing, setPaymentProcessing] =
    useState(false);

  const [paymentError, setPaymentError] =
    useState<string | null>(null);

  const [transactionId, setTransactionId] =
    useState<string | null>(null);


  /*
   * =====================================================
   * AGREGAR PRODUCTO
   * =====================================================
   */

  const addToCart = (item: CartItem) => {

    addItem(item);

    console.log(
      "Producto agregado al carrito:",
      item
    );

  };


  /*
   * =====================================================
   * PAGO EXITOSO
   * =====================================================
   */

  const handlePaymentSuccess = async (details: any) => {
    console.log("=================================");
    console.log("PAYPAL PAYMENT DETAILS");
    console.log(details);
    console.log("=================================");

    // ID de la captura real de PayPal
    const capture =
      details?.purchase_units?.[0]?.payments?.captures?.[0];

    const captureId = capture?.id || details?.id;

    const captureStatus =
      capture?.status || details?.status;

    const captureAmount =
      capture?.amount?.value || total.toFixed(2);

    console.log("PayPal Order ID:", details?.id);
    console.log("PayPal Capture ID:", captureId);
    console.log("PayPal Capture Status:", captureStatus);
    console.log("PayPal Capture Amount:", captureAmount);

    // Verificamos que realmente haya quedado completado
    if (captureStatus !== "COMPLETED") {
      throw new Error(
        `El pago de PayPal no quedó completado. Estado: ${captureStatus}`
      );
    }

    const { email } = useAuth();

    if (!email) {
      throw new Error("No se encontró el correo del usuario conectado.");
    }

    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const fecha = `${day}-${month}-${year}`;

    const bodyData = {
      email: email,
      transactionId: captureId,
      amount: captureAmount,
      fecha: fecha
    };

    console.log("Enviando registro de pago:", bodyData);

    /*const bodyData = {
      email:
        localStorage.getItem("email") ||
        "eternallegacynqr@gmail.com",
    
      amount: captureAmount,
    
      transactionId: captureId
    };*/

    console.log("Enviando registro de pago:", bodyData);

    const response = await fetch(
      "http://ec2-13-58-151-36.us-east-2.compute.amazonaws.com:8080/api/v1/registerPago",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(bodyData)
      }
    );

    const responseText = await response.text();

    console.log(
      "Respuesta registerPago:", response.status, responseText );

    if (!response.ok) {
      throw new Error(
        `Error registrando el pago. Servidor respondió ${response.status}`
      );
    }
    
    /* * ================================================= * CONVERTIR RESPUESTA A JSON * ================================================= */

    let responseData = null;

    try {
      responseData = JSON.parse(responseText);
    } catch {
      console.warn("La respuesta del backend no es JSON válido");
    }

    console.log(
      "Pago registrado correctamente:",
      responseData
    );
   /* * ================================================= * RESULTADO * ================================================= */
    return {
      success: true,
      transactionId: captureId,
      amount: captureAmount,
      responseData
    };
  };


  return (

    <PayPalScriptProvider
      options={{
        clientId:
          "ARAKDx6oVWIhR_giMnvPuOIL02NRxOuWVTWPJ3H4Q7VkwTies6c2OUIwqhgP-bO1t2WwYMCB5GjsJwoU"
      }}
    >

      <div className="max-w-4xl mx-auto p-6">

        <div className="grid md:grid-cols-2 gap-6">


          {/* =====================================================
              PRODUCTOS
          ====================================================== */}

          <div className="bg-white rounded-lg shadow-md p-6">

            <h2 className="text-xl font-semibold text-[#374342] mb-4">

              Available Items

            </h2>


            <div className="space-y-4">

              {initialItems.map(item => (

                <div
                  key={item.id}
                  className="relative flex flex-col items-center justify-between p-4 border rounded-lg hover:border-[#93BBBF] transition-colors"
                >


                  {/* IMAGEN */}

                  <div
                    className="relative w-full h-40"

                    onMouseEnter={() =>
                      setHoveredItem(item.id)
                    }

                    onMouseLeave={() =>
                      setHoveredItem(null)
                    }
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover rounded-lg"
                    />


                    {hoveredItem === item.id && (

                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">

                        <p className="text-white text-center">

                          {item.description}

                        </p>

                      </div>

                    )}

                  </div>


                  {/* NOMBRE */}

                  <h3 className="font-medium text-[#374342] mt-2">

                    {item.name}

                  </h3>


                  {/* PRECIO */}

                  <p className="text-[#899B9F]">

                    ${item.price.toFixed(2)}

                  </p>


                  {/* AGREGAR */}

                  <button
                    onClick={() =>
                      addToCart(item)
                    }

                    className="px-4 py-2 bg-[#374342] text-white rounded-lg hover:bg-[#899B9F] transition-colors mt-2"
                  >

                    Add to Cart

                  </button>

                </div>

              ))}

            </div>

          </div>


          {/* =====================================================
              CARRITO
          ====================================================== */}

          <div className="bg-white rounded-lg shadow-md p-6">


            <div className="flex justify-between items-center mb-4">

              <h2 className="text-xl font-semibold text-[#374342]">

                Shopping Cart

              </h2>

              <ShoppingCart
                className="h-6 w-6 text-[#374342]"
              />

            </div>


            {cartItems.length === 0 ? (

              <p className="text-center text-[#899B9F] py-8">

                Your cart is empty

              </p>

            ) : (

              <>


                {/* ITEMS */}

                <div className="space-y-4 mb-6">

                  {cartItems.map(item => (

                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >


                      <div>

                        <h3 className="font-medium text-[#374342]">

                          {item.name}

                        </h3>


                        <p className="text-[#899B9F]">

                          $
                          {(
                            item.price *
                            item.quantity
                          ).toFixed(2)}

                        </p>

                      </div>


                      {/* CANTIDAD */}

                      <div className="flex items-center space-x-4">


                        <div className="flex items-center space-x-2">


                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity - 1
                              )
                            }

                            className="px-2 py-1 bg-[#F2F2F2] rounded"
                          >

                            -

                          </button>


                          <span>

                            {item.quantity}

                          </span>


                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity + 1
                              )
                            }

                            className="px-2 py-1 bg-[#F2F2F2] rounded"
                          >

                            +

                          </button>


                        </div>


                        {/* ELIMINAR */}

                        <button
                          onClick={() =>
                            removeItem(item.id)
                          }

                          className="text-red-500 hover:text-red-700"
                        >

                          <Trash2
                            className="h-5 w-5"
                          />

                        </button>


                      </div>

                    </div>

                  ))}

                </div>


                {/* =====================================================
                    TOTAL
                ====================================================== */}

                <div className="border-t pt-4">

                  <div className="flex justify-between mb-4">

                    <span className="font-semibold text-[#374342]">

                      Total:

                    </span>


                    <span className="font-semibold text-[#374342]">

                      $
                      {total.toFixed(2)}

                    </span>

                  </div>


                  {/* =====================================================
                      PAYPAL
                  ====================================================== */}

                  <PayPalButtons

                    style={{
                      layout: "horizontal"
                    }}


                    createOrder={(
                      data,
                      actions
                    ) => {

                      return actions.order.create({

                        intent: "CAPTURE",

                        purchase_units: [

                          {

                            amount: {

                              currency_code:
                                "USD",

                              value:
                                total.toFixed(2),

                              breakdown: {

                                item_total: {

                                  currency_code:
                                    "USD",

                                  value:
                                    total.toFixed(2)

                                }

                              }

                            },


                            items:

                              cartItems.map(
                                item => ({

                                  name:
                                    item.name,

                                  unit_amount: {

                                    currency_code:
                                      "USD",

                                    value:
                                      item.price.toFixed(2)

                                  },

                                  quantity:
                                    item.quantity.toString()

                                })
                              )

                          }

                        ]

                      });

                    }}


                    onApprove={async (data, actions) => {
                      try {
                        setPaymentProcessing(true);
                        setPaymentError(null);

                        console.log("PayPal onApprove:", data);

                        // 1. Capturamos el pago
                        const details = await actions.order!.capture();

                        console.log("Pago PayPal capturado:", details);

                        // 2. Registramos el pago en nuestro backend
                        const result = await handlePaymentSuccess(details);

                        // 3. Si todo salió correctamente
                        if (result.success) {

                          console.log(
                            "Pago procesado correctamente:",
                            result
                          );

                          setTransactionId(result.transactionId);

                          // IMPORTANTE:
                          // El carrito se limpia solamente después
                          // de confirmar el registro en nuestro backend.
                          clearCart();

                          // Mostramos confirmación
                          setShowSuccess(true);
                        }

                      } catch (error) {

                        console.error(
                          "ERROR COMPLETO PROCESANDO EL PAGO:",
                          error
                        );

                        setPaymentError(
                          error instanceof Error
                            ? error.message
                            : "Ocurrió un error procesando el pago."
                        );

                      } finally {

                        setPaymentProcessing(false);
                      }
                    }}

                    onCancel={(data) => {

                      console.log(
                        "Pago cancelado por el usuario:",
                        data
                      );

                      setPaymentError(
                        "El pago fue cancelado. Tu carrito se mantiene intacto."
                      );
                    }}

                    onError={(error) => {

                      console.error(
                        "Error informado por PayPal:",
                        error
                      );

                      setPaymentError(
                        "PayPal informó un error. Tu carrito se mantiene intacto."
                      );
                    }}


                  />

                </div>

              </>

            )}

          </div>

        </div>


        {/* =====================================================
            MENSAJE ÉXITO
        ====================================================== */}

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

              {transactionId && (
                <p className="text-sm text-gray-500 mb-6 break-all">
                  Transacción: {transactionId}
                </p>
              )}

              <button
                onClick={() => setShowSuccess(false)}
                className="px-6 py-3 rounded-lg bg-[#374342] text-white hover:opacity-90 transition"
              >
                Continuar
              </button>

            </div>

          </div>
        )}

        {paymentError && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center">

            <div className="bg-white rounded-2xl p-8 shadow-2xl text-center max-w-md mx-4">

              <div className="text-red-500 text-5xl font-bold mb-5">
                !
              </div>

              <h2 className="text-xl font-semibold text-[#374342] mb-3">
                No pudimos completar el procesamiento
              </h2>

              <p className="text-gray-600 mb-6">
                {paymentError}
              </p>

              <button
                onClick={() => setPaymentError(null)}
                className="px-6 py-3 rounded-lg bg-[#374342] text-white hover:opacity-90 transition"
              >
                Volver al carrito
              </button>

            </div>

          </div>
        )}

        {paymentProcessing && (
          <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center">

            <div className="bg-white rounded-2xl p-8 shadow-2xl text-center">

              <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-[#374342] mx-auto mb-5" />

              <h2 className="text-xl font-semibold text-[#374342]">
                Procesando tu pago...
              </h2>

              <p className="text-gray-500 mt-2">
                Estamos registrando tu compra.
              </p>

            </div>

          </div>
        )}
      </div>

    </PayPalScriptProvider>

  );

}