import React from 'react';

interface ToastMessageProps {
  message: string | null;
  tone?: 'success' | 'info';
  onClose: () => void;
}

export default function ToastMessage({ message, tone = 'success', onClose }: ToastMessageProps) {
  if (!message) return null;

  const toneClasses = tone === 'success'
    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
    : 'border-sky-200 bg-sky-50 text-sky-900';

  return (
    <div className={`sticky top-24 z-[80] rounded-2xl border px-4 py-3 shadow-lg ${toneClasses}`}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium leading-6">{message}</p>
        <button onClick={onClose} className="text-xs uppercase tracking-[0.2em] opacity-70 hover:opacity-100">
          Fechar
        </button>
      </div>
    </div>
  );
}
