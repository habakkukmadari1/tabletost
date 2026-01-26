import { useEffect, useState } from 'react';

type Toast = { id: string; message: string; type?: 'success'|'error'|'info' };

export default function ToastProvider() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const handler = (e: any) => {
      const { message, type } = e.detail || {};
      if (!message) return;
      const id = Math.random().toString(36).slice(2, 9);
      setToasts((t) => [...t, { id, message, type }]);
      // auto remove
      setTimeout(() => {
        setToasts((t) => t.filter((x) => x.id !== id));
      }, 3500);
    };

    window.addEventListener('show-toast', handler as EventListener);
    return () => window.removeEventListener('show-toast', handler as EventListener);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed right-6 bottom-6 z-50 flex flex-col gap-3">
      {toasts.map((t) => (
        <div key={t.id} className={`min-w-[220px] max-w-sm px-4 py-3 rounded-lg shadow-lg text-sm ${
          t.type === 'error' ? 'bg-red-50 border border-red-200 text-red-800' : 'bg-white border border-gray-100 text-gray-900'
        }`}>
          {t.message}
        </div>
      ))}
    </div>
  );
}
