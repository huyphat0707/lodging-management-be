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
import { ContractsService } from '../services/contracts.service';
import { CreateContractDto, UpdateContractDto, FilterContractDto } from '../dtos/contract.dto';
import { CurrentOrg } from '../../../common/decorators/current-org.decorator';
import { PaginationService } from '../../../common/services/pagination.service';
import { ContractStatus } from '../entities/contract.entity';

@ApiTags('Contracts')
@ApiBearerAuth()
@Controller('contracts')
export class ContractsController {
  constructor(
    private readonly contractsService: ContractsService,
    private readonly paginationService: PaginationService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new contract' })
  @ApiResponse({ status: 201, description: 'Hợp đồng đã được tạo' })
  @HttpCode(HttpStatus.CREATED)
  async create(
    @CurrentOrg() orgId: string,
    @Body() createDto: CreateContractDto,
  ) {
    return this.contractsService.create(orgId, createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all contracts for current organization' })
  @ApiResponse({ status: 200, description: 'Danh sách hợp đồng' })
  async findAll(
    @CurrentOrg() orgId: string,
    @Query() filters: FilterContractDto,
  ) {
    const { data, total, page, limit } = await this.contractsService.findAll(orgId, filters);
    return this.paginationService.paginate(data, total, page, limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get contract by ID' })
  @ApiParam({ name: 'id', description: 'Contract ID' })
  @ApiResponse({ status: 200, description: 'Chi tiết hợp đồng' })
  async findOne(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
  ) {
    return this.contractsService.findById(id, orgId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update contract' })
  @ApiParam({ name: 'id', description: 'Contract ID' })
  @ApiResponse({ status: 200, description: 'Hợp đồng đã được cập nhật' })
  async update(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
    @Body() updateDto: UpdateContractDto,
  ) {
    return this.contractsService.update(id, orgId, updateDto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update contract status' })
  @ApiParam({ name: 'id', description: 'Contract ID' })
  @ApiResponse({ status: 200, description: 'Trạng thái hợp đồng đã được cập nhật' })
  async updateStatus(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
    @Body('status') status: ContractStatus,
  ) {
    return this.contractsService.updateStatus(id, orgId, status);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete contract' })
  @ApiParam({ name: 'id', description: 'Contract ID' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
  ) {
    return this.contractsService.delete(id, orgId);
  }
}
