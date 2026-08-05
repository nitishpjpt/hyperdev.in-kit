import { SuccessResponse, ErrorResponse, PaginatedResponse } from './types';

/**
 * Standardized API response handler
 * Provides consistent response formatting for Express applications
 */
export class ResponseHandler {
  /**
   * Create a success response
   */
  static success<T>(
    data: T,
    message: string = 'Success',
    statusCode: number = 200
  ): SuccessResponse<T> {
    return {
      success: true,
      statusCode,
      message,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Create a created response (201)
   */
  static created<T>(
    data: T,
    message: string = 'Resource created successfully'
  ): SuccessResponse<T> {
    return this.success(data, message, 201);
  }

  /**
   * Create an updated response (200)
   */
  static updated<T>(
    data: T,
    message: string = 'Resource updated successfully'
  ): SuccessResponse<T> {
    return this.success(data, message, 200);
  }

  /**
   * Create a deleted response (200)
   */
  static deleted(
    message: string = 'Resource deleted successfully'
  ): SuccessResponse<null> {
    return this.success(null, message, 200);
  }

  /**
   * Create an error response
   */
  static error(
    message: string,
    statusCode: number = 500,
    error?: string
  ): ErrorResponse {
    return {
      success: false,
      statusCode,
      message,
      error: error || message,
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Create a bad request response (400)
   */
  static badRequest(message: string = 'Bad request'): ErrorResponse {
    return this.error(message, 400);
  }

  /**
   * Create an unauthorized response (401)
   */
  static unauthorized(message: string = 'Unauthorized'): ErrorResponse {
    return this.error(message, 401);
  }

  /**
   * Create a forbidden response (403)
   */
  static forbidden(message: string = 'Forbidden'): ErrorResponse {
    return this.error(message, 403);
  }

  /**
   * Create a not found response (404)
   */
  static notFound(message: string = 'Resource not found'): ErrorResponse {
    return this.error(message, 404);
  }

  /**
   * Create a conflict response (409)
   */
  static conflict(message: string = 'Resource conflict'): ErrorResponse {
    return this.error(message, 409);
  }

  /**
   * Create a server error response (500)
   */
  static serverError(message: string = 'Internal server error'): ErrorResponse {
    return this.error(message, 500);
  }

  /**
   * Create a paginated response
   */
  static paginated<T>(
    data: T[],
    total: number,
    page: number,
    limit: number,
    message: string = 'Success'
  ): PaginatedResponse<T> {
    const totalPages = Math.ceil(total / limit);
    
    return {
      success: true,
      statusCode: 200,
      message,
      data,
      timestamp: new Date().toISOString(),
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    };
  }
}

// Export convenience functions
export const success = ResponseHandler.success.bind(ResponseHandler);
export const created = ResponseHandler.created.bind(ResponseHandler);
export const updated = ResponseHandler.updated.bind(ResponseHandler);
export const deleted = ResponseHandler.deleted.bind(ResponseHandler);
export const badRequest = ResponseHandler.badRequest.bind(ResponseHandler);
export const unauthorized = ResponseHandler.unauthorized.bind(ResponseHandler);
export const forbidden = ResponseHandler.forbidden.bind(ResponseHandler);
export const notFound = ResponseHandler.notFound.bind(ResponseHandler);
export const conflict = ResponseHandler.conflict.bind(ResponseHandler);
export const serverError = ResponseHandler.serverError.bind(ResponseHandler);
export const paginated = ResponseHandler.paginated.bind(ResponseHandler);