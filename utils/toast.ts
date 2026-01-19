import { Alert, Platform } from 'react-native';

interface ToastOptions {
  title?: string;
  message: string;
  type?: 'success' | 'error' | 'info';
}

/**
 * Shows a toast notification using native Alert
 * Can be replaced with a more sophisticated toast library if needed
 */
export const showToast = ({ title, message, type = 'info' }: ToastOptions): void => {
  const defaultTitles = {
    success: 'Success',
    error: 'Error',
    info: 'Info',
  };

  Alert.alert(title || defaultTitles[type], message, [{ text: 'OK', style: 'default' }]);
};

export const showSuccessToast = (message: string, title?: string): void => {
  showToast({ title, message, type: 'success' });
};

export const showErrorToast = (message: string, title?: string): void => {
  showToast({ title, message, type: 'error' });
};

export const showInfoToast = (message: string, title?: string): void => {
  showToast({ title, message, type: 'info' });
};
