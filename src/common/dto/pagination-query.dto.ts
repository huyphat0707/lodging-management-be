import { IsOptional, IsNumber, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class PaginationQueryDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Page number (starting from 1)',
    default: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({
    example: 10,
    description: 'Items per page',
    default: 10,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number = 10;

  @ApiPropertyOptional({
    example: 'name',
    description: 'Field to sort by',
  })
  @IsOptional()
  sort_by?: string;

  @ApiPropertyOptional({
    example: 'ASC',
    description: 'Sort order: ASC or DESC',
    enum: ['ASC', 'DESC'],
  })
  @IsOptional()
  sort_order?: 'ASC' | 'DESC' = 'ASC';
}
