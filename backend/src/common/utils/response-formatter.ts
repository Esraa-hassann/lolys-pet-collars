import { format } from 'date-fns/format';

/**
 * Format a response according to the standardized format
 * @param success Whether the request was successful
 * @param message A message describing the result
 * @param data Optional data to return
 * @param errors Optional errors to return
 * @param userId Optional user ID for context
 * @param statusCode Optional HTTP status code
 * @param timestamp Optional timestamp for the response
 * @returns The formatted response
 */
export function formatResponse(
  success: boolean,
  message: string,
  data: any = null,
  errors: any = null,
  userId: string | null = null,
  statusCode: number = 200,
  timestamp: string = format(new Date(), 'yyyy-MM-dd HH:mm:ss')
): any {
  return {
    success,
    message,
    data,
    errors,
    timestamp,
    userId,
    statusCode
  };
}