import React, { useState, useEffect } from 'react';
import { User, Phone, Mail, MapPin, Truck, ArrowLeft, AlertCircle } from 'lucide-react';
import { CartItem } from '../../../types';
import { useAuth } from '../../../context/AuthContext';
import { CheckoutFormData, requiresShipping } from '../types';

export const CHECKOUT_STORAGE_KEY = 'eternal_checkout_data';

interface CheckoutShippingFormProps {
  items: CartItem[];
  onSubmit: (data: CheckoutFormData) => void;
  onBack: () => void;
  initialValues?: Partial<CheckoutFormData>;
}

export const CheckoutShippingForm: React.FC<CheckoutShippingFormProps> = ({
  items,
  onSubmit,
  onBack,
  initialValues,
}) => {
  const { email, setEmail } = useAuth();
  const sessionEmail = email?.trim() || localStorage.getItem('email')?.trim() || '';
  const isSessionEmailAvailable = Boolean(sessionEmail && sessionEmail !== 'null');

  // Cargar estado inicial desde sessionStorage o props
  const [formData, setFormData] = useState<CheckoutFormData>(() => {
    try {
      const saved = sessionStorage.getItem(CHECKOUT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          customerName: parsed.customerName || '',
          customerPhone: parsed.customerPhone || '',
          customerEmail: parsed.customerEmail || sessionEmail || '',
          recipientSameAsCustomer: parsed.recipientSameAsCustomer ?? true,
          recipientName: parsed.recipientName || '',
          addressLine1: parsed.addressLine1 || '',
          addressLine2: parsed.addressLine2 || '',
          commune: parsed.commune || '',
          city: parsed.city || '',
          region: parsed.region || '',
          postalCode: parsed.postalCode || '',
          country: parsed.country || 'Chile',
          shippingPhone: parsed.shippingPhone || '',
          ...initialValues,
        };
      }
    } catch (e) {
      console.warn('Error leyendo eternal_checkout_data de sessionStorage:', e);
    }

    return {
      customerName: '',
      customerPhone: '',
      customerEmail: sessionEmail || '',
      recipientSameAsCustomer: true,
      recipientName: '',
      addressLine1: '',
      addressLine2: '',
      commune: '',
      city: '',
      region: '',
      postalCode: '',
      country: 'Chile',
      shippingPhone: '',
      ...initialValues,
    };
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Persistir en sessionStorage ante cada cambio
  useEffect(() => {
    try {
      sessionStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(formData));
    } catch (e) {
      console.warn('Error guardando eternal_checkout_data en sessionStorage:', e);
    }
  }, [formData]);

  // Manejo de cambios en los inputs
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      };

      // Si "recipientSameAsCustomer" está activo o se acaba de activar
      if (name === 'recipientSameAsCustomer' && checked) {
        updated.recipientName = prev.customerName;
        updated.shippingPhone = prev.customerPhone;
      } else if (prev.recipientSameAsCustomer) {
        if (name === 'customerName') {
          updated.recipientName = value;
        }
        if (name === 'customerPhone') {
          updated.shippingPhone = value;
        }
      }

      return updated;
    });

    // Limpiar error del campo modificado
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'El nombre completo es requerido.';
    }
    if (!formData.customerPhone.trim()) {
      newErrors.customerPhone = 'El teléfono de contacto es requerido.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.customerEmail?.trim()) {
      newErrors.customerEmail = 'El correo electrónico es obligatorio para recibir tus comprobantes y accesos.';
    } else if (!emailRegex.test(formData.customerEmail.trim())) {
      newErrors.customerEmail = 'Por favor ingresa un correo electrónico válido (ejemplo: usuario@dominio.com).';
    }

    // Regla comercial obligatoria EternalLegacyQR:
    // Todos los pedidos contemplan el despacho de un QR físico a domicilio
    if (!formData.recipientName.trim()) {
      newErrors.recipientName = 'El nombre del destinatario es requerido.';
    }
    if (!formData.addressLine1.trim()) {
      newErrors.addressLine1 = 'La dirección (calle y número) es requerida.';
    }
    if (!formData.commune.trim()) {
      newErrors.commune = 'La comuna es requerida.';
    }
    if (!formData.city.trim()) {
      newErrors.city = 'La ciudad es requerida.';
    }
    if (!formData.region.trim()) {
      newErrors.region = 'La región es requerida.';
    }
    if (!formData.country.trim()) {
      newErrors.country = 'El país es requerido.';
    }
    if (!formData.shippingPhone.trim()) {
      newErrors.shippingPhone = 'El teléfono de entrega es requerido.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Botón volver */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center space-x-2 text-sm text-[#374342] hover:text-[#283231] font-medium transition-colors"
      >
        <ArrowLeft size={16} />
        <span>Volver a revisar el carrito</span>
      </button>

      {/* SECCIÓN 1: DATOS PERSONALES */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-4">
        <div className="flex items-center space-x-2 border-b border-gray-200 pb-2">
          <User className="h-5 w-5 text-[#374342]" />
          <h3 className="font-semibold text-[#374342] text-base">
            Datos Personales del Comprador
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Nombre completo */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Nombre Completo <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              placeholder="Ej. Juan Pérez"
              className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#374342] transition ${
                errors.customerName ? 'border-red-500 bg-red-50' : 'border-gray-300'
              }`}
            />
            {errors.customerName && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <AlertCircle size={12} /> {errors.customerName}
              </p>
            )}
          </div>

          {/* Teléfono */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Teléfono de Contacto <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Phone size={14} />
              </span>
              <input
                type="tel"
                name="customerPhone"
                value={formData.customerPhone}
                onChange={handleChange}
                placeholder="+56 9 1234 5678"
                className={`w-full pl-9 pr-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#374342] transition ${
                  errors.customerPhone ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
              />
            </div>
            {errors.customerPhone && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <AlertCircle size={12} /> {errors.customerPhone}
              </p>
            )}
          </div>

          {/* Email: Escenarios A, B, C */}
          <div className="md:col-span-2">
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Correo Electrónico <span className="text-red-500">*</span>
              </label>
              {isSessionEmailAvailable && (
                <span className="text-xs text-green-700 font-medium bg-green-50 px-2 py-0.5 rounded border border-green-200">
                  ✓ Verificado con tu cuenta
                </span>
              )}
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Mail size={14} />
              </span>
              <input
                type="email"
                name="customerEmail"
                value={formData.customerEmail}
                onChange={(e) => {
                  handleChange(e);
                  if (setEmail && !isSessionEmailAvailable) {
                    setEmail(e.target.value);
                  }
                }}
                disabled={isSessionEmailAvailable}
                placeholder="ejemplo@correo.com"
                className={`w-full pl-9 pr-3 py-2 border rounded-md text-sm focus:outline-none transition ${
                  isSessionEmailAvailable
                    ? 'border-gray-200 bg-gray-100 text-gray-700 cursor-not-allowed'
                    : errors.customerEmail
                    ? 'border-red-500 bg-red-50 focus:ring-2 focus:ring-red-400'
                    : 'border-gray-300 focus:ring-2 focus:ring-[#374342]'
                }`}
              />
            </div>
            {errors.customerEmail ? (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <AlertCircle size={12} /> {errors.customerEmail}
              </p>
            ) : (
              <p className="text-xs text-gray-500 mt-1">
                {isSessionEmailAvailable
                  ? 'A este correo asociado a tu cuenta enviaremos los comprobantes y códigos de tu compra.'
                  : 'Ingresa tu correo para recibir los comprobantes y códigos de acceso.'}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* SECCIÓN 2: DATOS DE ENVÍO Y DESPACHO (QR FÍSICO SIEMPRE INCLUIDO) */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-4">
        <div className="flex items-center space-x-2 border-b border-gray-200 pb-2">
          <Truck className="h-5 w-5 text-[#374342]" />
          <div>
            <h3 className="font-semibold text-[#374342] text-base">
              Datos de Envío y Despacho
            </h3>
            <p className="text-xs text-gray-500">
              Todos los pedidos contemplan la entrega de tu placa QR física conmemorativa enviada a domicilio.
            </p>
          </div>
        </div>

          {/* Checkbox: Destinatario es la misma persona */}
          <div className="flex items-center space-x-2 pt-1 pb-2">
            <input
              type="checkbox"
              id="recipientSameAsCustomer"
              name="recipientSameAsCustomer"
              checked={formData.recipientSameAsCustomer}
              onChange={handleChange}
              className="h-4 w-4 text-[#374342] focus:ring-[#374342] border-gray-300 rounded cursor-pointer"
            />
            <label
              htmlFor="recipientSameAsCustomer"
              className="text-sm font-medium text-gray-700 cursor-pointer"
            >
              El destinatario es la misma persona que compra
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Destinatario */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Nombre de Quien Recibe <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="recipientName"
                value={formData.recipientName}
                onChange={handleChange}
                disabled={formData.recipientSameAsCustomer}
                placeholder="Nombre del destinatario"
                className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#374342] transition ${
                  formData.recipientSameAsCustomer
                    ? 'bg-gray-100 text-gray-600 border-gray-200 cursor-not-allowed'
                    : errors.recipientName
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-300'
                }`}
              />
              {errors.recipientName && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.recipientName}
                </p>
              )}
            </div>

            {/* Teléfono de despacho */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Teléfono de Entrega <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="shippingPhone"
                value={formData.shippingPhone}
                onChange={handleChange}
                disabled={formData.recipientSameAsCustomer}
                placeholder="+56 9 1234 5678"
                className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#374342] transition ${
                  formData.recipientSameAsCustomer
                    ? 'bg-gray-100 text-gray-600 border-gray-200 cursor-not-allowed'
                    : errors.shippingPhone
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-300'
                }`}
              />
              {errors.shippingPhone && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.shippingPhone}
                </p>
              )}
            </div>

            {/* Dirección línea 1 */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Dirección (Calle, Número) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <MapPin size={14} />
                </span>
                <input
                  type="text"
                  name="addressLine1"
                  value={formData.addressLine1}
                  onChange={handleChange}
                  placeholder="Ej. Av. Providencia 1234"
                  className={`w-full pl-9 pr-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#374342] transition ${
                    errors.addressLine1 ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                />
              </div>
              {errors.addressLine1 && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.addressLine1}
                </p>
              )}
            </div>

            {/* Dirección línea 2 */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Depto / Oficina / Casa / Block (Opcional)
              </label>
              <input
                type="text"
                name="addressLine2"
                value={formData.addressLine2 || ''}
                onChange={handleChange}
                placeholder="Ej. Depto 402, Torre B"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#374342] transition"
              />
            </div>

            {/* Comuna */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Comuna <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="commune"
                value={formData.commune}
                onChange={handleChange}
                placeholder="Ej. Providencia"
                className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#374342] transition ${
                  errors.commune ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
              />
              {errors.commune && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.commune}
                </p>
              )}
            </div>

            {/* Ciudad */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Ciudad <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Ej. Santiago"
                className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#374342] transition ${
                  errors.city ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
              />
              {errors.city && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.city}
                </p>
              )}
            </div>

            {/* Región */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Región / Estado <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="region"
                value={formData.region}
                onChange={handleChange}
                placeholder="Ej. Región Metropolitana"
                className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#374342] transition ${
                  errors.region ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
              />
              {errors.region && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.region}
                </p>
              )}
            </div>

            {/* Código Postal */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Código Postal (Opcional)
              </label>
              <input
                type="text"
                name="postalCode"
                value={formData.postalCode || ''}
                onChange={handleChange}
                placeholder="Ej. 7500000"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#374342] transition"
              />
            </div>

            {/* País */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                País <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="Chile"
                className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#374342] transition ${
                  errors.country ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
              />
              {errors.country && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.country}
                </p>
              )}
            </div>
          </div>
        </div>

      {/* Botón enviar */}
      <button
        type="submit"
        className="w-full py-3 px-4 bg-[#374342] text-white font-medium rounded-lg shadow-md hover:bg-[#283231] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#374342] transition-colors"
      >
        Confirmar datos y continuar al pago
      </button>
    </form>
  );
};
