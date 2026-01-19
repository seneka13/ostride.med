import { Alert } from 'react-native';

interface ToastOptions {
  title?: string;
  message: string;
  type?: 'success' | 'error' | 'info';
}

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
