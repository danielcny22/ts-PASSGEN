import { randomInt } from 'crypto';

/**
 * Options for password generation
 */
interface PasswordOptions {
  length: number;
  useUpper: boolean;
  useLower: boolean;
  useNumbers: boolean;
  useSymbols: boolean;
}

/**
 * Generates a random password based on the provided options
 * @param options - Configuration for password generation
 * @returns A randomly generated password string
 * @throws Error if validation fails
 */
export function generatePassword(options: PasswordOptions): string {
  const { length, useUpper, useLower, useNumbers, useSymbols } = options;

  // Validate length is between 4 and 64
  if (length < 4 || length > 64) {
    throw new Error('Password length must be between 4 and 64 characters');
  }

  // Validate that at least one character set is selected
  if (!useUpper && !useLower && !useNumbers && !useSymbols) {
    throw new Error('At least one character set must be selected');
  }

  // Build the character pool based on selected sets
  let characterPool = '';

  if (useUpper) {
    characterPool += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  }

  if (useLower) {
    characterPool += 'abcdefghijklmnopqrstuvwxyz';
  }

  if (useNumbers) {
    characterPool += '0123456789';
  }

  if (useSymbols) {
    characterPool += '!@#$%^&*()_+-=[]{}|;:,.<>?';
  }

  // Generate the password by randomly selecting characters from the pool
  let password = '';
  for (let i = 0; i < length; i++) {
    // randomInt(0, characterPool.length) generates a random index
    // between 0 (inclusive) and characterPool.length (exclusive)
    const randomIndex = randomInt(0, characterPool.length);
    password += characterPool[randomIndex];
  }

  return password;
}

