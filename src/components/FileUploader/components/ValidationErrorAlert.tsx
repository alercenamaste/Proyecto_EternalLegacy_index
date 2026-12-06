import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { ValidationErrorItem } from '../types';

interface ValidationErrorAlertProps {
  errors: ValidationErrorItem[];
  onDismiss: () => void;
}

export const ValidationErrorAlert: React.FC<ValidationErrorAlertProps> = ({
  errors,
  onDismiss,
}) => {
  if (errors.length === 0) return null;

  return (
    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start justify-between shadow-sm animate-in fade-in duration-200">
      <div className="flex items-start space-x-3">
        <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-bold text-red-800">
            No se pudieron agregar {errors.length} archivo(s):
          </h4>
          <ul className="mt-1.5 space-y-1 text-xs text-red-700 list-disc list-inside">
            {errors.map((err, idx) => (
              <li key={idx}>
                <span className="font-semibold">{err.fileName}:</span>{' '}
                {err.reason}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        onClick={onDismiss}
        className="p-1 text-red-400 hover:text-red-700 rounded-lg transition-colors ml-4"
        title="Cerrar advertencia"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};
