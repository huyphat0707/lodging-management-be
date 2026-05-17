import { IsString, IsOptional, IsUUID, IsNumber, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import { Type } from 'class-transformer';

export class CreateProvinceDto {
  @ApiProperty({ example: 'a2f2c3d8-1234-5678-9abc-def012345678' })
  @IsUUID()
  countryId: string;

  @ApiProperty({ example: '01' })
  @IsString()
  code: string;

  @ApiProperty({ example: 'Hà Nội' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'Ha Noi' })
  @IsOptional()
  @IsString()
  nameEn?: string;

  @ApiPropertyOptional({ example: 'City' })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiPropertyOptional({ example: 21.0285 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  latitude?: number;

  @ApiPropertyOptional({ example: 105.8542 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  longitude?: number;
}

export class UpdateProvinceDto {
  @ApiPropertyOptional({ example: 'Hà Nội' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: 'Ha Noi' })
  @IsOptional()
  @IsString()
  nameEn?: string;

  @ApiPropertyOptional({ example: 'City' })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiPropertyOptional({ example: 21.0285 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  latitude?: number;

  @ApiPropertyOptional({ example: 105.8542 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  longitude?: number;
}

export class FilterProvinceDto extends PaginationQueryDto {
  @ApiPropertyOptional({ example: 'a2f2c3d8-1234-5678-9abc-def012345678' })
  @IsOptional()
  @IsUUID()
  countryId?: string;

  @ApiPropertyOptional({ example: 'Hà' })
  @IsOptional()
  @IsString()
  search?: string;
}
