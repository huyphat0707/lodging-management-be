import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { InvoicesService } from '../services/invoices.service';
import { CreateInvoiceDto, UpdateInvoiceDto, FilterInvoiceDto, UpdateMeterReadingDto } from '../dtos/invoice.dto';
import { CurrentOrg } from '../../../common/decorators/current-org.decorator';
import { PaginationService } from '../../../common/services/pagination.service';
import { InvoiceStatus } from '../entities/invoice.entity';

@ApiTags('Invoices')
@ApiBearerAuth()
@Controller('invoices')
export class InvoicesController {
  constructor(
    private readonly invoicesService: InvoicesService,
    private readonly paginationService: PaginationService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new invoice' })
  @ApiResponse({ status: 201, description: 'Hóa đơn đã được tạo' })
  @HttpCode(HttpStatus.CREATED)
  async create(
    @CurrentOrg() orgId: string,
    @Body() createDto: CreateInvoiceDto,
  ) {
    return this.invoicesService.create(orgId, createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all invoices for current organization' })
  @ApiResponse({ status: 200, description: 'Danh sách hóa đơn' })
  async findAll(
    @CurrentOrg() orgId: string,
    @Query() filters: FilterInvoiceDto,
  ) {
    const { data, total, page, limit } = await this.invoicesService.findAll(orgId, filters);
    return this.paginationService.paginate(data, total, page, limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get invoice by ID' })
  @ApiParam({ name: 'id', description: 'Invoice ID' })
  @ApiResponse({ status: 200, description: 'Chi tiết hóa đơn' })
  async findOne(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
  ) {
    return this.invoicesService.findById(id, orgId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update invoice' })
  @ApiParam({ name: 'id', description: 'Invoice ID' })
  @ApiResponse({ status: 200, description: 'Hóa đơn đã được cập nhật' })
  async update(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
    @Body() updateDto: UpdateInvoiceDto,
  ) {
    return this.invoicesService.update(id, orgId, updateDto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update invoice status manually' })
  @ApiParam({ name: 'id', description: 'Invoice ID' })
  @ApiResponse({ status: 200, description: 'Trạng thái hóa đơn đã được cập nhật' })
  async updateStatus(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
    @Body('status') status: InvoiceStatus,
  ) {
    return this.invoicesService.updateStatus(id, orgId, status);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete invoice' })
  @ApiParam({ name: 'id', description: 'Invoice ID' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
  ) {
    return this.invoicesService.delete(id, orgId);
  }

  @Post('generate')
  @ApiOperation({ summary: 'Generate invoices for a property and month' })
  @ApiResponse({ status: 201, description: 'Hóa đơn đã được khởi tạo' })
  async generateInvoices(
    @CurrentOrg() orgId: string,
    @Body('propertyId') propertyId: string,
    @Body('month') month: string,
  ) {
    const count = await this.invoicesService.generateMonthlyInvoices(orgId, propertyId, month);
    return { success: true, count };
  }

  @Patch(':id/meter-readings')
  @ApiOperation({ summary: 'Update meter readings and calculate total' })
  @ApiParam({ name: 'id', description: 'Invoice ID' })
  @ApiResponse({ status: 200, description: 'Chỉ số đã được cập nhật' })
  async updateMeterReadings(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
    @Body() readings: UpdateMeterReadingDto,
  ) {
    return this.invoicesService.updateMeterReadings(id, orgId, readings);
  }
}
