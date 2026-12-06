import React from 'react';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { UploadProgressTask } from '../types';

interface UploadProgressListProps {
  tasks: UploadProgressTask[];
  onDismissTask?: (taskId: string) => void;
}

export const UploadProgressList: React.FC<UploadProgressListProps> = ({
  tasks,
}) => {
  if (tasks.length === 0) return null;

  return (
    <div className="mt-6 space-y-3">
      <h4 className="text-sm font-semibold text-[#374342] uppercase tracking-wider">
        Subiendo Archivos ({tasks.length})
      </h4>

      <div className="space-y-2.5">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white p-4 rounded-xl border border-[#a69cac]/30 shadow-sm transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                {task.status === 'uploading' && (
                  <Loader2 className="h-4 w-4 text-[#374342] animate-spin" />
                )}
                {task.status === 'completed' && (
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                )}
                {task.status === 'error' && (
                  <AlertCircle className="h-4 w-4 text-red-500" />
                )}

                <span className="font-semibold text-sm text-[#374342]">
                  {task.assignedName}
                </span>
                <span className="text-xs text-gray-400">({task.fileName})</span>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-[#374342]">
                  {task.status === 'uploading' && `${task.percent}%`}
                  {task.status === 'completed' && '100%'}
                  {task.status === 'error' && 'Error'}
                </span>
              </div>
            </div>

            {/* Barra de progreso */}
            <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-200 ${
                  task.status === 'error'
                    ? 'bg-red-500'
                    : task.status === 'completed'
                    ? 'bg-green-600'
                    : 'bg-[#374342]'
                }`}
                style={{ width: `${task.percent}%` }}
              />
            </div>

            {/* Subtítulo de estado */}
            <div className="mt-1.5 flex justify-between items-center text-xs">
              <span className="text-[#899B9F]">
                {task.status === 'uploading' && 'Subiendo a la nube...'}
                {task.status === 'completed' && (
                  <span className="text-green-600 font-medium">
                    ✓ Subido correctamente
                  </span>
                )}
                {task.status === 'error' && (
                  <span className="text-red-500 font-medium">
                    {task.errorMessage || 'Error en la subida'}
                  </span>
                )}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
