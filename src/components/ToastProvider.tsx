import { Toaster } from './ui/sonner';

export function ToastProvider() {
  return (
    <Toaster 
      position="top-center"
      toastOptions={{
        style: {
          background: 'white',
          color: 'black',
          border: '1px solid #e5e5e5',
        },
        className: 'rounded-2xl',
        duration: 3000,
      }}
    />
  );
}
