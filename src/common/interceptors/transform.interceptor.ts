/**
 * Common Interceptors
 * Response transformation, standardized response format
 * - Converts camelCase to snake_case
 * - Adds pagination metadata for list responses
 */

import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// Helper function to convert camelCase to snake_case
function toSnakeCase(str: string): string {
  return str
    .replace(/([A-Z])/g, '_$1')
    .toLowerCase()
    .replace(/^_/, '');
}

// Helper function to recursively convert object keys to snake_case
function convertKeysToSnakeCase(obj: any): any {
  if (obj === null || obj === undefined) {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => convertKeysToSnakeCase(item));
  }

  if (obj instanceof Date || typeof obj !== 'object') {
    return obj;
  }

  const converted: any = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const snakeKey = toSnakeCase(key);
      converted[snakeKey] = convertKeysToSnakeCase(obj[key]);
    }
  }
  return converted;
}

export interface PaginatedResponse<T> {
  statusCode: number;
  message: string;
  data: T[];
  meta?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    has_next_page: boolean;
    has_prev_page: boolean;
  };
  timestamp: string;
}

export interface Response<T> {
  statusCode: number;
  message: string;
  data: T;
  timestamp: string;
}

@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, Response<T> | PaginatedResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Response<T> | PaginatedResponse<T>> {
    const now = new Date().toISOString();

    return next.handle().pipe(
      map((data) => {
        const statusCode = context.switchToHttp().getResponse().statusCode;

        // Convert all keys to snake_case
        const convertedData = convertKeysToSnakeCase(data);

        // Check if data is a paginated response (has data array and meta pagination)
        if (
          convertedData &&
          typeof convertedData === 'object' &&
          Array.isArray(convertedData.data) &&
          convertedData.meta &&
          typeof convertedData.meta === 'object'
        ) {
          const { data: items, meta } = convertedData;
          return {
            statusCode,
            message: 'Success',
            data: items,
            meta,
            timestamp: now,
          };
        }

        // Regular response
        return {
          statusCode,
          message: 'Success',
          data: convertedData,
          timestamp: now,
        };
      }),
    );
  }
}

