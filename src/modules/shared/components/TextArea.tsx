import { TextareaHTMLAttributes } from 'react';

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function TextArea({ hasError, ...rest }: TextAreaProps) {
  const baseClass = 'form-textarea';
  const errorClass = hasError ? ' form-textarea-error' : '';
  return <textarea className={baseClass + errorClass} {...rest} />;
}
