export function validatePasswordStrength(password: string): string | null {
  if (password.length < 8) {
    return 'Het wachtwoord moet minstens 8 tekens bevatten.';
  }

  if (!/[0-9]/.test(password)) {
    return 'Het wachtwoord moet minstens één cijfer bevatten.';
  }

  if (!/[!@#$%^&*()[\]{}\-_=+;:'",.<>/?\\|`~]/.test(password)) {
    return 'Het wachtwoord moet minstens één speciaal teken bevatten.';
  }

  return null;
}
