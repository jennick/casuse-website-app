import { SelectHTMLAttributes } from 'react';

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export function SelectInput({ hasError, children, ...rest }: SelectInputProps) {
  const baseClass = 'form-select';
  const errorClass = hasError ? ' form-select-error' : '';
  return (
    <select className={baseClass + errorClass} {...rest}>
      {children}
    </select>
  );
}
