import { IsString, IsOptional, IsEnum, IsNumber, IsUUID, IsDateString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ContractStatus } from '../entities/contract.entity';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import { Type } from 'class-transformer';

export class CreateContractDto {
  @ApiProperty({ example: 'uuid-of-tenant' })
  @IsUUID()
  tenantId: string;

  @ApiProperty({ example: 'uuid-of-room' })
  @IsUUID()
  roomId: string;

  @ApiProperty({ example: 'uuid-of-property' })
  @IsUUID()
  propertyId: string;

  @ApiProperty({ example: '2024-03-24' })
  @IsDateString()
  startDate: string;

  @ApiPropertyOptional({ example: '2025-03-24' })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiProperty({ example: 4000000 })
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  monthlyRate: number;

  @ApiPropertyOptional({ example: 4000000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  depositAmount?: number;

  @ApiPropertyOptional({ enum: ContractStatus, example: ContractStatus.ACTIVE })
  @IsOptional()
  @IsEnum(ContractStatus)
  status?: ContractStatus;

  @ApiPropertyOptional({ example: '2024-03-24' })
  @IsOptional()
  @IsDateString()
  signedDate?: string;

  @ApiPropertyOptional({ example: 'Monthly rent includes water.' })
  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdateContractDto {
  @ApiPropertyOptional({ example: '2025-06-24' })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiPropertyOptional({ example: 4500000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  monthlyRate?: number;

  @ApiPropertyOptional({ example: 5000000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  depositAmount?: number;

  @ApiPropertyOptional({ enum: ContractStatus })
  @IsOptional()
  @IsEnum(ContractStatus)
  status?: ContractStatus;

  @ApiPropertyOptional({ example: 'Updated notes.' })
  @IsOptional()
  @IsString()
  notes?: string;
}

export class FilterContractDto extends PaginationQueryDto {
  @ApiPropertyOptional({ example: 'uuid-of-property' })
  @IsOptional()
  @IsUUID()
  propertyId?: string;

  @ApiPropertyOptional({ example: 'uuid-of-tenant' })
  @IsOptional()
  @IsUUID()
  tenantId?: string;

  @ApiPropertyOptional({ enum: ContractStatus })
  @IsOptional()
  @IsEnum(ContractStatus)
  status?: ContractStatus;

  @ApiPropertyOptional({ example: 'search' })
  @IsOptional()
  @IsString()
  search?: string;
}
