import { Toaster } from 'react-hot-toast';

export default function ToastProvider() {
  return (
    <Toaster
      position="bottom-center"
      gutter={10}
      toastOptions={{
        duration: 3200,
        style: {
          background: '#1E241E',
          color: '#FAF8F5',
          borderRadius: '12px',
          padding: '12px 16px',
          fontSize: '14px',
          fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
          border: '1px solid rgba(250, 248, 245, 0.14)',
        },
        success: {
          iconTheme: {
            primary: '#D97757',
            secondary: '#FAF8F5',
          },
        },
      }}
    />
  );
}
