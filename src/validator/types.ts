/**
 * Validator configuration and types
 */

export interface ValidatorOptions {
  /** Trim whitespace before validation */
  trim?: boolean;
  /** Case sensitive validation */
  caseSensitive?: boolean;
  /** Strict mode for validation */
  strict?: boolean;
}

export interface EmailOptions {
  /** Allow disposable email addresses */
  allowDisposable?: boolean;
  /** Require TLD */
  requireTld?: boolean;
  /** Allowed domains */
  allowedDomains?: string[];
}

export interface PasswordOptions {
  /** Minimum length */
  minLength?: number;
  /** Maximum length */
  maxLength?: number;
  /** Require uppercase letters */
  requireUppercase?: boolean;
  /** Require lowercase letters */
  requireLowercase?: boolean;
  /** Require numbers */
  requireNumbers?: boolean;
  /** Require special characters */
  requireSpecial?: boolean;
}

export interface PhoneOptions {
  /** Country code */
  countryCode?: string;
  /** Allow extensions */
  allowExtension?: boolean;
}