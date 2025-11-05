import { ReactNode } from 'react';

interface FormFieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  helpText?: string;
  children: ReactNode;
}

export function FormField({
  label,
  htmlFor,
  required,
  error,
  helpText,
  children
}: FormFieldProps) {
  const errorId = error ? `${htmlFor}-error` : undefined;
  const helpId = helpText ? `${htmlFor}-help` : undefined;
  const describedBy = [errorId, helpId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="form-field">
      <label htmlFor={htmlFor} className="form-label">
        {label} {required && <span>*</span>}
      </label>
      <div aria-describedby={describedBy}>{children}</div>
      {helpText && (
        <div id={helpId} className="form-help">
          {helpText}
        </div>
      )}
      {error && (
        <div id={errorId} className="form-error">
          {error}
        </div>
      )}
    </div>
  );
}
