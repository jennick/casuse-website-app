import { ReactNode } from 'react';

interface AlertProps {
  type: 'info' | 'error' | 'success';
  children: ReactNode;
}

export function Alert({ type, children }: AlertProps) {
  const base = 'alert ';
  const variant =
    type === 'info'
      ? 'alert-info'
      : type === 'error'
      ? 'alert-error'
      : 'alert-success';

  return <div className={base + variant}>{children}</div>;
}
