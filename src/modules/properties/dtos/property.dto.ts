import { IsString, IsOptional, IsEnum, IsNumber, IsInt, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PropertyType, PropertyStatus } from '../entities/property.entity';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import { Type } from 'class-transformer';

export class CreatePropertyDto {
  @ApiProperty({ example: 'Sunrise Boarding House' })
  @IsString()
  name: string;

  @ApiProperty({ example: '12 Nguyen Hue, Da Nang' })
  @IsString()
  address: string;

  @ApiPropertyOptional({ enum: PropertyType, example: PropertyType.BOARDING })
  @IsOptional()
  @IsEnum(PropertyType)
  type?: PropertyType;

  @ApiPropertyOptional({ example: 24 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  totalRooms?: number;

  @ApiPropertyOptional({ enum: PropertyStatus, example: PropertyStatus.ACTIVE })
  @IsOptional()
  @IsEnum(PropertyStatus)
  status?: PropertyStatus;

  @ApiPropertyOptional({ example: 3500, description: 'Electricity price per kWh (VND)' })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  electricityPrice?: number;

  @ApiPropertyOptional({ example: 15000, description: 'Water price per m³ (VND)' })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  waterPrice?: number;
}

export class UpdatePropertyDto {
  @ApiPropertyOptional({ example: 'Sunrise Boarding House v2' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: '15 Le Loi, Da Nang' })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiPropertyOptional({ enum: PropertyType })
  @IsOptional()
  @IsEnum(PropertyType)
  type?: PropertyType;

  @ApiPropertyOptional({ example: 30 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  totalRooms?: number;

  @ApiPropertyOptional({ enum: PropertyStatus })
  @IsOptional()
  @IsEnum(PropertyStatus)
  status?: PropertyStatus;

  @ApiPropertyOptional({ example: 4000 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  electricityPrice?: number;

  @ApiPropertyOptional({ example: 20000 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  waterPrice?: number;
}

export class FilterPropertyDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: PropertyType })
  @IsOptional()
  @IsEnum(PropertyType)
  type?: PropertyType;

  @ApiPropertyOptional({ enum: PropertyStatus })
  @IsOptional()
  @IsEnum(PropertyStatus)
  status?: PropertyStatus;

  @ApiPropertyOptional({ example: 'sunrise' })
  @IsOptional()
  @IsString()
  search?: string;
}
