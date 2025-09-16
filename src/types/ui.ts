export interface DialogConfig {
  title?: string;
  width?: string;
  height?: string;
  position?: "center" | "top" | "bottom";
  draggable?: boolean;
  resizable?: boolean;
}

export interface ButtonConfig {
  text: string;
  title?: string;
  style?: string;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export interface SelectOption {
  value: string;
  text: string;
  selected?: boolean;
}

export interface ToastConfig {
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  position?: 'top' | 'bottom' | 'center';
}

export interface CopyButtonState {
  isCopying: boolean;
  isSuccess: boolean;
  originalText: string;
  successText: string;
  errorText: string;
}