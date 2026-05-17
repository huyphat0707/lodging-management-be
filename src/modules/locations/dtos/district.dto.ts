import { IsString, IsOptional, IsUUID, IsNumber, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import { Type } from 'class-transformer';

export class CreateDistrictDto {
  @ApiProperty({ example: 'a2f2c3d8-1234-5678-9abc-def012345678' })
  @IsUUID()
  provinceId: string;

  @ApiProperty({ example: '001' })
  @IsString()
  code: string;

  @ApiProperty({ example: 'Ba Đình' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'Ba Dinh' })
  @IsOptional()
  @IsString()
  nameEn?: string;

  @ApiPropertyOptional({ example: 'District' })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiPropertyOptional({ example: 21.0533 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  latitude?: number;

  @ApiPropertyOptional({ example: 105.8394 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  longitude?: number;
}

export class UpdateDistrictDto {
  @ApiPropertyOptional({ example: 'Ba Đình' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: 'Ba Dinh' })
  @IsOptional()
  @IsString()
  nameEn?: string;

  @ApiPropertyOptional({ example: 'District' })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiPropertyOptional({ example: 21.0533 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  latitude?: number;

  @ApiPropertyOptional({ example: 105.8394 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  longitude?: number;
}

export class FilterDistrictDto extends PaginationQueryDto {
  @ApiPropertyOptional({ example: 'a2f2c3d8-1234-5678-9abc-def012345678' })
  @IsOptional()
  @IsUUID()
  provinceId?: string;

  @ApiPropertyOptional({ example: 'Ba' })
  @IsOptional()
  @IsString()
  search?: string;
}
