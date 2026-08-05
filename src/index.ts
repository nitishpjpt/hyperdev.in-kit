/**
 * @hyperdev/kit - Production-ready Node.js toolkit for Express applications
 * @module @hyperdev/kit
 * 
 * @example
 * ```ts
 * import { response, logger, validator, env } from '@hyperdev/kit';
 * ```
 */

export const VERSION = '1.0.0';

// Export all modules as namespaces
export * as response from './response';
export * as logger from './logger';
export * as validator from './validator';
export * as env from './env';

// Export Async Handler functions directly
export { asyncHandler, createAsyncHandler } from './asyncHandler';

// Export types
export type {
  ApiResponse,
  SuccessResponse,
  ErrorResponse,
  PaginatedResponse,
} from './response';

export type {
  LogLevel,
  LoggerConfig,
  LogEntry,
} from './logger';

export type {
  AsyncRequestHandler,
  AsyncHandlerOptions,
} from './asyncHandler';

export type {
  ValidatorOptions,
  EmailOptions,
  PasswordOptions,
  PhoneOptions,
} from './validator';

export type {
  EnvSchema,
  EnvConfig,
  EnvResult,
  EnvType,
} from './env';