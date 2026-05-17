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
import { PaymentsService } from '../services/payments.service';
import { CreatePaymentDto, UpdatePaymentDto, FilterPaymentDto } from '../dtos/payment.dto';
import { CurrentOrg } from '../../../common/decorators/current-org.decorator';
import { PaginationService } from '../../../common/services/pagination.service';

@ApiTags('Payments')
@ApiBearerAuth()
@Controller('payments')
export class PaymentsController {
  constructor(
    private readonly paymentsService: PaymentsService,
    private readonly paginationService: PaginationService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Record a new payment' })
  @ApiResponse({ status: 201, description: 'Giao dịch thanh toán đã được ghi nhận' })
  @HttpCode(HttpStatus.CREATED)
  async create(
    @CurrentOrg() orgId: string,
    @Body() createDto: CreatePaymentDto,
  ) {
    return this.paymentsService.create(orgId, createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all payments for current organization' })
  @ApiResponse({ status: 200, description: 'Danh sách giao dịch thanh toán' })
  async findAll(
    @CurrentOrg() orgId: string,
    @Query() filters: FilterPaymentDto,
  ) {
    const { data, total, page, limit } = await this.paymentsService.findAll(orgId, filters);
    return this.paginationService.paginate(data, total, page, limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get payment by ID' })
  @ApiParam({ name: 'id', description: 'Payment ID' })
  @ApiResponse({ status: 200, description: 'Chi tiết giao dịch thanh toán' })
  async findOne(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
  ) {
    return this.paymentsService.findById(id, orgId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update payment (status/notes only)' })
  @ApiParam({ name: 'id', description: 'Payment ID' })
  @ApiResponse({ status: 200, description: 'Giao dịch thanh toán đã được cập nhật' })
  async update(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
    @Body() updateDto: UpdatePaymentDto,
  ) {
    return this.paymentsService.update(id, orgId, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete payment record' })
  @ApiParam({ name: 'id', description: 'Payment ID' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
  ) {
    return this.paymentsService.delete(id, orgId);
  }
}
