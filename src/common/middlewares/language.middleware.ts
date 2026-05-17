import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

/**
 * Language middleware that extracts language from URL path and stores it in request.
 * Frontend sends requests like: /api/v1/vi/auth/login or /api/v1/en/auth/login
 * This middleware extracts the language code for later use by the application.
 */
@Injectable()
export class LanguageMiddleware implements NestMiddleware {
  private static readonly SUPPORTED_LANGUAGES = ['en', 'vi'];
  private static readonly DEFAULT_LANGUAGE = 'vi';

  use(req: Request, res: Response, next: NextFunction) {
    // Use originalUrl to get the full URL before any rewriting
    const fullUrl = req.originalUrl || req.url;
    const [pathWithoutQuery] = fullUrl.split('?');
    const pathParts = pathWithoutQuery.split('/').filter(Boolean);

    // Expected structure after split: ['api', 'v1', 'lang', ...]
    // Check if we have at least 3 parts and the 3rd part is a language code
    if (pathParts.length >= 3 && LanguageMiddleware.SUPPORTED_LANGUAGES.includes(pathParts[2])) {
      // Extract and store language on request object
      (req as any).language = pathParts[2];
    } else {
      // Fallback: check Accept-Language header or X-Language header
      const headerLang = (req.headers['x-language'] || req.headers['accept-language'] || '')
        .toString()
        .substring(0, 2)
        .toLowerCase();
      (req as any).language = LanguageMiddleware.SUPPORTED_LANGUAGES.includes(headerLang)
        ? headerLang
        : LanguageMiddleware.DEFAULT_LANGUAGE;
    }

    next();
  }
}
