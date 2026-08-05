/**
 * Environment module types
 */

export type EnvType = 'string' | 'number' | 'boolean' | 'json';

export interface EnvSchema {
  /** Variable name */
  name: string;
  /** Expected type */
  type: EnvType;
  /** Is this variable required? */
  required?: boolean;
  /** Default value if not provided */
  default?: any;
  /** Description for error messages */
  description?: string;
}

export interface EnvConfig {
  /** Environment variables to validate */
  schema: EnvSchema[];
  /** Throw errors on missing required vars */
  throwOnMissing?: boolean;
  /** Log warnings for optional missing vars */
  warnOnMissing?: boolean;
}

export interface EnvResult<T = any> {
  /** Parsed environment variable */
  value: T;
  /** Original string value */
  raw: string;
  /** Was the variable found? */
  found: boolean;
  /** Validation errors */
  errors?: string[];
}