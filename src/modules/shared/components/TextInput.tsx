import { InputHTMLAttributes } from 'react';

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function TextInput({ hasError, ...rest }: TextInputProps) {
  const baseClass = 'form-input';
  const errorClass = hasError ? ' form-input-error' : '';
  return <input className={baseClass + errorClass} {...rest} />;
}
