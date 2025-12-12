import { createContext, useContext, useState, type ReactNode } from 'react';
import "../styles/snackbar.scss";

interface SnackbarState {
  message: string;
  type: 'success' | 'error';
  open: boolean;
}

interface SnackbarContextValue {
  showSnackbar: (message: string, type?: 'success' | 'error') => void;
}

const SnackbarContext = createContext<SnackbarContextValue | undefined>(undefined);

export const useSnackbar = () => {
  const ctx = useContext(SnackbarContext);
  if (!ctx) throw new Error('useSnackbar must be used inside SnackbarProvider');
  return ctx;
};

export const SnackbarProvider = ({ children }: { children: ReactNode }) => {
  const [snackbar, setSnackbar] = useState<SnackbarState>({
    message: '',
    type: 'success',
    open: false,
  });

  const showSnackbar = (message: string, type: 'success' | 'error' = 'success') => {
    setSnackbar({ message, type, open: true });
    setTimeout(() => setSnackbar(s => ({ ...s, open: false })), 2500);
  };

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      <div className={`snackbar ${snackbar.open ? 'visible' : ''} ${snackbar.type}`}>
        {snackbar.message}
      </div>
    </SnackbarContext.Provider>
  );
};
