import { Request, Response, NextFunction } from 'express';
import { AsyncRequestHandler, AsyncHandlerOptions } from './types';
import * as logger from '../logger';

/**
 * Wraps async route handlers with automatic error handling
 * 
 * @example
 * ```ts
 * router.get('/users', asyncHandler(async (req, res) => {
 *   const users = await User.find();
 *   res.json(response.success(users));
 * }));
 * ```
 */
export function asyncHandler(
  fn: AsyncRequestHandler,
  options: AsyncHandlerOptions = {}
) {
  const { logErrors = true, onError } = options;

  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await fn(req, res, next);
    } catch (error) {
      // Log error if enabled
      if (logErrors) {
        logger.error(`Async handler error: ${error instanceof Error ? error.message : 'Unknown error'}`, {
          error,
          path: req.path,
          method: req.method,
        });
      }

      // Call custom error handler if provided
      if (onError) {
        onError(error as Error, req, res);
        return;
      }

      // Pass to Express error handler
      next(error);
    }
  };
}

/**
 * Creates an async handler with default options
 * 
 * @example
 * ```ts
 * const handler = createAsyncHandler({
 *   logErrors: true,
 *   onError: (error, req, res) => {
 *     res.status(500).json({ error: error.message });
 *   }
 * });
 * 
 * router.get('/users', handler(async (req, res) => {
 *   const users = await User.find();
 *   res.json(response.success(users));
 * }));
 * ```
 */
export function createAsyncHandler(options: AsyncHandlerOptions = {}) {
  return (fn: AsyncRequestHandler) => asyncHandler(fn, options);
}