import type { ShippingAddress } from '@/types';

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  return /^[+\d\s()-]{7,20}$/.test(phone.trim());
}

export type ShippingValidationErrors = Partial<Record<keyof ShippingAddress, string>>;

export function validateShippingAddress(address: ShippingAddress): ShippingValidationErrors {
  const errors: ShippingValidationErrors = {};

  if (!address.firstName.trim()) errors.firstName = 'First name is required';
  if (!address.lastName.trim()) errors.lastName = 'Last name is required';
  if (!address.email.trim()) {
    errors.email = 'Email address is required';
  } else if (!isValidEmail(address.email)) {
    errors.email = 'Enter a valid email address';
  }
  if (!address.phone.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!isValidPhone(address.phone)) {
    errors.phone = 'Enter a valid phone number';
  }
  if (!address.addressLine1.trim()) errors.addressLine1 = 'Street address is required';
  if (!address.city.trim()) errors.city = 'City is required';
  if (!address.state.trim()) errors.state = 'State / Region is required';
  if (!address.postalCode.trim()) errors.postalCode = 'Postal code is required';
  if (!address.country.trim()) errors.country = 'Country is required';

  return errors;
}

export function validatePassword(password: string): string | null {
  if (password.length < 8) {
    return 'Password must be at least 8 characters';
  }
  return null;
}
