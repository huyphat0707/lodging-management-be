import { IsString, IsOptional, IsInt, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import { Type } from 'class-transformer';

export class CreateCountryDto {
  @ApiProperty({ example: 'VN' })
  @IsString()
  code: string;

  @ApiProperty({ example: 'Việt Nam' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'Vietnam' })
  @IsOptional()
  @IsString()
  nameEn?: string;

  @ApiPropertyOptional({ example: 331688 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  area?: number;

  @ApiPropertyOptional({ example: 98000000 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  population?: number;
}

export class UpdateCountryDto {
  @ApiPropertyOptional({ example: 'Việt Nam' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: 'Vietnam' })
  @IsOptional()
  @IsString()
  nameEn?: string;

  @ApiPropertyOptional({ example: 331688 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  area?: number;

  @ApiPropertyOptional({ example: 98000000 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  population?: number;
}

export class FilterCountryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ example: 'Việt' })
  @IsOptional()
  @IsString()
  search?: string;
}
