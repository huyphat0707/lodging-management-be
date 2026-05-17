import { IsString, IsOptional, IsEnum, IsBoolean, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ServiceType } from '../entities/service.entity';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';

export class CreateServiceDto {
  @ApiProperty({ example: 'High Speed WiFi' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ enum: ServiceType, example: ServiceType.WIFI })
  @IsOptional()
  @IsEnum(ServiceType)
  type?: ServiceType;

  @ApiPropertyOptional({ example: '100Mbps shared connection' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: '100,000 VND/month' })
  @IsString()
  price: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiProperty({ example: 'uuid-of-property' })
  @IsUUID()
  propertyId: string;
}

export class UpdateServiceDto {
  @ApiPropertyOptional({ example: 'Premium WiFi' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ enum: ServiceType })
  @IsOptional()
  @IsEnum(ServiceType)
  type?: ServiceType;

  @ApiPropertyOptional({ example: 'Now with 200Mbps' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: '150,000 VND/month' })
  @IsOptional()
  @IsString()
  price?: string;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class FilterServiceDto extends PaginationQueryDto {
  @ApiPropertyOptional({ example: 'uuid-of-property' })
  @IsOptional()
  @IsUUID()
  propertyId?: string;

  @ApiPropertyOptional({ enum: ServiceType })
  @IsOptional()
  @IsEnum(ServiceType)
  type?: ServiceType;

  @ApiPropertyOptional({ example: 'wifi' })
  @IsOptional()
  @IsString()
  search?: string;
}
