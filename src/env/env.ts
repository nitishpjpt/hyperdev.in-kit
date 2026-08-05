import { EnvSchema, EnvConfig, EnvResult, EnvType } from './types';
import * as logger from '../logger';

/**
 * Production-ready environment variable manager
 */
export class Environment {
  private config: Required<EnvConfig>;

  constructor(config: EnvConfig) {
    this.config = {
      schema: config.schema,
      throwOnMissing: config.throwOnMissing ?? true,
      warnOnMissing: config.warnOnMissing ?? true,
    };
  }

  /**
   * Parse environment variable based on type
   */
  private parseValue(value: string | undefined, type: EnvType, defaultValue?: any): any {
    if (value === undefined || value === '') {
      return defaultValue;
    }

    switch (type) {
      case 'string':
        return value;
      case 'number':
        const num = parseFloat(value);
        if (isNaN(num)) {
          throw new Error(`Invalid number: "${value}"`);
        }
        return num;
      case 'boolean':
        return value.toLowerCase() === 'true' || value === '1';
      case 'json':
        try {
          return JSON.parse(value);
        } catch {
          throw new Error(`Invalid JSON: "${value}"`);
        }
      default:
        return value;
    }
  }

  /**
   * Get an environment variable with validation
   */
  get<T = any>(name: string, defaultValue?: T): T {
    const value = process.env[name];
    
    // If value doesn't exist and default is provided, return default
    if (value === undefined && defaultValue !== undefined) {
      return defaultValue as T;
    }

    // If value doesn't exist and no default, return undefined
    if (value === undefined) {
      return undefined as T;
    }

    // Parse the value (try to auto-detect type)
    try {
      // Try JSON first
      if (value.startsWith('{') || value.startsWith('[')) {
        return JSON.parse(value) as T;
      }
      
      // Try number
      if (!isNaN(Number(value)) && value.trim() !== '') {
        return Number(value) as T;
      }
      
      // Try boolean
      if (value.toLowerCase() === 'true' || value.toLowerCase() === 'false') {
        return (value.toLowerCase() === 'true') as T;
      }
      
      // Default to string
      return value as T;
    } catch {
      return value as T;
    }
  }

  /**
   * Check all environment variables against schema
   */
  check(): EnvResult[] {
    const results: EnvResult[] = [];

    for (const schema of this.config.schema) {
      const raw = process.env[schema.name];
      const result: EnvResult = {
        value: undefined,
        raw: raw || '',
        found: raw !== undefined,
        errors: [],
      };

      try {
        const parsed = this.parseValue(raw, schema.type, schema.default);
        result.value = parsed;

        // Check if required and missing
        if (schema.required && !raw && schema.default === undefined) {
          result.errors?.push(`Missing required environment variable: ${schema.name}`);
          if (this.config.throwOnMissing) {
            throw new Error(`Missing required environment variable: ${schema.name}`);
          }
        }

        // Warn about optional missing
        if (!schema.required && !raw && this.config.warnOnMissing && schema.default === undefined) {
          logger.warn(`Optional environment variable not set: ${schema.name}`);
        }

      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'Unknown error';
        result.errors?.push(errorMsg);
        if (this.config.throwOnMissing) {
          throw error;
        }
      }

      results.push(result);
    }

    return results;
  }

  /**
   * Get all environment variables with validation
   */
  getAll(): Record<string, any> {
    const result: Record<string, any> = {};
    for (const schema of this.config.schema) {
      try {
        result[schema.name] = this.get(schema.name, schema.default);
      } catch {
        result[schema.name] = undefined;
      }
    }
    return result;
  }

  /**
   * Validate a single environment variable
   */
  validate(name: string, type: EnvType, required: boolean = false): any {
    const value = process.env[name];
    const parsed = this.parseValue(value, type, undefined);
    
    if (required && parsed === undefined) {
      throw new Error(`Missing required environment variable: ${name}`);
    }
    
    return parsed;
  }
}

/**
 * Create an environment instance with schema
 */
export function createEnv(config: EnvConfig): Environment {
  return new Environment(config);
}

/**
 * Quick check for environment variables
 */
export function checkEnv(schema: EnvSchema[]): EnvResult[] {
  const env = new Environment({ schema });
  return env.check();
}

/**
 * Quick get with validation
 */
export function getEnv<T = any>(name: string, defaultValue?: T): T {
  const env = new Environment({ schema: [] });
  return env.get(name, defaultValue);
}

// Export convenience functions
export const check = checkEnv;
export const get = getEnv;