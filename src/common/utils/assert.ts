import { NotFoundException } from '@nestjs/common';

/**
 * Assert that an entity was found, or throw NotFoundException.
 * Eliminates repetitive null-check boilerplate across services.
 */
export function assertFound<T>(entity: T | null | undefined, entityName: string): T {
  if (!entity) {
    throw new NotFoundException(`${entityName} không tồn tại`);
  }
  return entity;
}
