import { createParamDecorator, ExecutionContext, ForbiddenException } from '@nestjs/common';

/**
 * Extracts the organizationId from the current authenticated user's JWT token.
 * Use this decorator in controllers to get the current user's organization scope.
 * 
 * Usage:
 *   @Get()
 *   findAll(@CurrentOrg() orgId: string) { ... }
 * 
 * If the user has no organization, throws ForbiddenException.
 * Use @CurrentOrg(false) to allow null organizationId (e.g., for admin endpoints).
 */
export const CurrentOrg = createParamDecorator(
  (requireOrg: boolean = true, ctx: ExecutionContext): string | null => {
    const request = ctx.switchToHttp().getRequest();
    const organizationId = request.user?.organizationId;

    if (requireOrg && !organizationId) {
      throw new ForbiddenException('Bạn chưa thuộc tổ chức nào. Vui lòng tạo hoặc tham gia tổ chức.');
    }

    return organizationId || null;
  },
);
