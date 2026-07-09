import { Controller, Req, Res, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';
import { formatResponse } from 'src/common/utils/response-formatter';

/**
 * Base controller class for all controllers
 * Provides standardized response format and request context
 */
@Controller()
export class BaseController {
  /**
   * Standardized success response
   * @param res Express response object
   * @param data Data to return
   * @param message Success message
   * @param statusCode HTTP status code (default: 200)
   */
  protected success(res: Response, data: any = null, message: string = 'Success', statusCode: number = HttpStatus.OK) {
    return res.status(statusCode).json(formatResponse(true, message, data));
  }

  /**
   * Standardized created response
   * @param res Express response object
   * @param data Data to return
   * @param message Success message
   */
  protected created(res: Response, data: any = null, message: string = 'Resource created successfully') {
    return this.success(res, data, message, HttpStatus.CREATED);
  }

  /**
   * Standardized bad request response
   * @param res Express response object
   * @param errors Validation errors
   * @param message Error message
   */
  protected badRequest(res: Response, errors: any, message: string = 'Validation failed') {
    return res.status(HttpStatus.BAD_REQUEST).json(formatResponse(false, message, null, errors));
  }

  /**
   * Standardized unauthorized response
   * @param res Express response object
   * @param message Error message
   */
  protected unauthorized(res: Response, message: string = 'Unauthorized') {
    return res.status(HttpStatus.UNAUTHORIZED).json(formatResponse(false, message));
  }

  /**
   * Standardized forbidden response
   * @param res Express response object
   * @param message Error message
   */
  protected forbidden(res: Response, message: string = 'Forbidden') {
    return res.status(HttpStatus.FORBIDDEN).json(formatResponse(false, message));
  }

  /**
   * Standardized not found response
   * @param res Express response object
   * @param message Error message
   */
  protected notFound(res: Response, message: string = 'Not found') {
    return res.status(HttpStatus.NOT_FOUND).json(formatResponse(false, message));
  }

  /**
   * Standardized conflict response
   * @param res Express response object
   * @param message Error message
   */
  protected conflict(res: Response, message: string = 'Conflict') {
    return res.status(HttpStatus.CONFLICT).json(formatResponse(false, message));
  }

  /**
   * Standardized error response
   * @param res Express response object
   * @param error Error object
   * @param message Error message
   * @param statusCode HTTP status code (default: 500)
   */
  protected error(res: Response, error: any, message: string = 'Internal server error', statusCode: number = HttpStatus.INTERNAL_SERVER_ERROR) {
    return res.status(statusCode).json(formatResponse(false, message));
  }
}