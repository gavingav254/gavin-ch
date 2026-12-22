export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  subject: { min: 3, max: 120 },
  message: { min: 20, max: 3000 },
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Shared by the browser and the server handler, so both reject exactly the same input. */
export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};

  const name = input.name?.trim() ?? '';
  if (name.length < CONTACT_LIMITS.name.min || name.length > CONTACT_LIMITS.name.max) {
    errors.name = `Please enter your name (${CONTACT_LIMITS.name.min}-${CONTACT_LIMITS.name.max} characters).`;
  }

  const email = input.email?.trim() ?? '';
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  const subject = input.subject?.trim() ?? '';
  if (subject.length < CONTACT_LIMITS.subject.min || subject.length > CONTACT_LIMITS.subject.max) {
    errors.subject = `Please enter a subject (${CONTACT_LIMITS.subject.min}-${CONTACT_LIMITS.subject.max} characters).`;
  }

  const message = input.message?.trim() ?? '';
  if (message.length < CONTACT_LIMITS.message.min || message.length > CONTACT_LIMITS.message.max) {
    errors.message = `Please write a message of at least ${CONTACT_LIMITS.message.min} characters.`;
  }

  return errors;
}

export function hasErrors(errors: ContactErrors): boolean {
  return Object.keys(errors).length > 0;
}
