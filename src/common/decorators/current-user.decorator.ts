import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * Extracts the user object from the current authenticated request.
 * 
 * Usage:
 *   @Get()
 *   getProfile(@CurrentUser() user: any) { ... }
 */
export const CurrentUser = createParamDecorator(
  (data: string, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    return data ? user?.[data] : user;
  },
);
