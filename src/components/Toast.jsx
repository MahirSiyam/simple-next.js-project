'use client';
import { createContext, useContext, useState } from 'react';

const ToastContext = createContext(undefined);

export function ToastProvider({ children }) {
  const [message, setMessage] = useState('');
  const [type, setType] = useState('success');
  const [isVisible, setIsVisible] = useState(false);

  const showToast = (msg, toastType) => {
    setMessage(msg);
    setType(toastType);
    setIsVisible(true);
    setTimeout(() => setIsVisible(false), 3000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {isVisible && (
        <div
          className={`fixed bottom-4 left-4 p-4 rounded shadow-md text-white ${
            type === 'success' ? 'bg-green-500' : 'bg-red-500'
          }`}
        >
          {message}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}