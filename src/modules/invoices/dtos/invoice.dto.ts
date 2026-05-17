import { IsString, IsOptional, IsEnum, IsNumber, IsUUID, IsDateString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { InvoiceStatus } from '../entities/invoice.entity';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import { Type } from 'class-transformer';

export class UpdateMeterReadingDto {
  @ApiProperty({ example: 100 })
  @IsNumber()
  @Type(() => Number)
  elecOld: number;

  @ApiProperty({ example: 150 })
  @IsNumber()
  @Type(() => Number)
  elecNew: number;

  @ApiProperty({ example: 10 })
  @IsNumber()
  @Type(() => Number)
  waterOld: number;

  @ApiProperty({ example: 15 })
  @IsNumber()
  @Type(() => Number)
  waterNew: number;
}

export class CreateInvoiceDto {
  @ApiProperty({ example: 'INV-20240324-001' })
  @IsString()
  invoiceNumber: string;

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
  issueDate: string;

  @ApiProperty({ example: '2024-03-31' })
  @IsDateString()
  dueDate: string;

  @ApiProperty({ example: 4500000 })
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  totalAmount: number;

  @ApiPropertyOptional({ example: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  paidAmount?: number;

  @ApiPropertyOptional({ enum: InvoiceStatus, example: InvoiceStatus.UNPAID })
  @IsOptional()
  @IsEnum(InvoiceStatus)
  status?: InvoiceStatus;

  @ApiPropertyOptional({ example: 'March 2024 Rent' })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ example: 100 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  elecOld?: number;

  @ApiPropertyOptional({ example: 150 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  elecNew?: number;

  @ApiPropertyOptional({ example: 10 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  waterOld?: number;

  @ApiPropertyOptional({ example: 15 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  waterNew?: number;

  @ApiPropertyOptional({ example: '05' })
  @IsOptional()
  @IsString()
  month?: string;

  @ApiPropertyOptional({ example: '2026' })
  @IsOptional()
  @IsString()
  year?: string;
}

export class UpdateInvoiceDto {
  @ApiPropertyOptional({ example: '2024-04-05' })
  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @ApiPropertyOptional({ example: 5000000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  totalAmount?: number;

  @ApiPropertyOptional({ example: 2000000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  paidAmount?: number;

  @ApiPropertyOptional({ enum: InvoiceStatus })
  @IsOptional()
  @IsEnum(InvoiceStatus)
  status?: InvoiceStatus;

  @ApiPropertyOptional({ example: 'Updated notes.' })
  @IsOptional()
  @IsString()
  notes?: string;
}

export class FilterInvoiceDto extends PaginationQueryDto {
  @ApiPropertyOptional({ example: 'uuid-of-property' })
  @IsOptional()
  @IsUUID()
  propertyId?: string;

  @ApiPropertyOptional({ enum: InvoiceStatus })
  @IsOptional()
  @IsEnum(InvoiceStatus)
  status?: InvoiceStatus;

  @ApiPropertyOptional({ example: 'INV-2024' })
  @IsOptional()
  @IsString()
  search?: string;
}
