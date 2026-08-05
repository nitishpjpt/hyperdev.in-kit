import { ValidatorOptions, EmailOptions, PasswordOptions, PhoneOptions } from './types';

/**
 * Production-ready validation utilities
 */
export class Validator {
  /**
   * Validate email address
   */
  static isEmail(email: string, options: EmailOptions = {}): boolean {
    const trimmed = email.trim();
    
    // Basic email regex
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (!emailRegex.test(trimmed)) {
      return false;
    }

    // Check allowed domains if specified
    if (options.allowedDomains && options.allowedDomains.length > 0) {
      const domain = trimmed.split('@')[1];
      if (!domain || !options.allowedDomains.includes(domain)) {
        return false;
      }
    }

    return true;
  }

  /**
   * Validate URL
   */
  static isURL(url: string, strict: boolean = true): boolean {
    try {
      const parsed = new URL(url);
      return strict 
        ? ['http:', 'https:'].includes(parsed.protocol)
        : true;
    } catch {
      return false;
    }
  }

  /**
   * Validate phone number
   */
  static isPhone(phone: string, options: PhoneOptions = {}): boolean {
    const cleaned = phone.replace(/[\s\-()]/g, '');
    
    // Basic phone regex (international format)
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    
    if (!phoneRegex.test(cleaned)) {
      return false;
    }

    // Check country code if specified
    if (options.countryCode) {
      const code = options.countryCode.replace('+', '');
      if (!cleaned.startsWith(code)) {
        return false;
      }
    }

    return true;
  }

  /**
   * Validate strong password
   */
  static isStrongPassword(password: string, options: PasswordOptions = {}): boolean {
    const {
      minLength = 8,
      maxLength = 128,
      requireUppercase = true,
      requireLowercase = true,
      requireNumbers = true,
      requireSpecial = true,
    } = options;

    // Length check
    if (password.length < minLength || password.length > maxLength) {
      return false;
    }

    // Uppercase check
    if (requireUppercase && !/[A-Z]/.test(password)) {
      return false;
    }

    // Lowercase check
    if (requireLowercase && !/[a-z]/.test(password)) {
      return false;
    }

    // Numbers check
    if (requireNumbers && !/\d/.test(password)) {
      return false;
    }

    // Special characters check
    if (requireSpecial && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      return false;
    }

    return true;
  }

  /**
   * Validate UUID
   */
  static isUUID(uuid: string, version: 1 | 3 | 4 | 5 = 4): boolean {
    const patterns = {
      1: /^[0-9a-f]{8}-[0-9a-f]{4}-1[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      3: /^[0-9a-f]{8}-[0-9a-f]{4}-3[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      4: /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      5: /^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    };

    return patterns[version].test(uuid);
  }

  /**
   * Validate MongoDB ObjectId
   */
  static isMongoId(id: string): boolean {
    return /^[0-9a-fA-F]{24}$/.test(id);
  }

  /**
   * Validate IP address
   */
  static isIPAddress(ip: string): boolean {
    // IPv4
    const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    
    // IPv6 (simplified)
    const ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::1|::)$/;
    
    return ipv4Regex.test(ip) || ipv6Regex.test(ip);
  }

  /**
   * Validate slug
   */
  static isSlug(slug: string): boolean {
    return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
  }

  /**
   * Validate username (alphanumeric and underscores)
   */
  static isUsername(username: string, minLength: number = 3, maxLength: number = 30): boolean {
    if (username.length < minLength || username.length > maxLength) {
      return false;
    }
    return /^[a-zA-Z0-9_]+$/.test(username);
  }

  /**
   * Validate hex color
   */
  static isHexColor(color: string): boolean {
    return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(color);
  }

  /**
   * Validate credit card (Luhn algorithm)
   */
  static isCreditCard(number: string): boolean {
    const sanitized = number.replace(/\s/g, '');
    if (!/^\d+$/.test(sanitized)) return false;
    
    let sum = 0;
    let isEven = false;
    
    for (let i = sanitized.length - 1; i >= 0; i--) {
      let digit = parseInt(sanitized[i], 10);
      
      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }
      
      sum += digit;
      isEven = !isEven;
    }
    
    return sum % 10 === 0;
  }

  /**
   * Validate date string
   */
  static isDate(date: string): boolean {
    const parsed = Date.parse(date);
    return !isNaN(parsed);
  }
}

// Export convenience functions
export const isEmail = Validator.isEmail.bind(Validator);
export const isURL = Validator.isURL.bind(Validator);
export const isPhone = Validator.isPhone.bind(Validator);
export const isStrongPassword = Validator.isStrongPassword.bind(Validator);
export const isUUID = Validator.isUUID.bind(Validator);
export const isMongoId = Validator.isMongoId.bind(Validator);
export const isIPAddress = Validator.isIPAddress.bind(Validator);
export const isSlug = Validator.isSlug.bind(Validator);
export const isUsername = Validator.isUsername.bind(Validator);
export const isHexColor = Validator.isHexColor.bind(Validator);
export const isCreditCard = Validator.isCreditCard.bind(Validator);
export const isDate = Validator.isDate.bind(Validator);