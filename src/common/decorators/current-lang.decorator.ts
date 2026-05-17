import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * Extracts the language from the current request.
 * Language is set by the LanguageMiddleware from URL prefix or headers.
 * 
 * Usage:
 *   @Get()
 *   findAll(@CurrentLang() lang: string) { ... }
 */
export const CurrentLang = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return (request as any).language || 'en';
  },
);
