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
import { TenantsService } from '../services/tenants.service';
import { CreateTenantDto, UpdateTenantDto, FilterTenantDto } from '../dtos/tenant.dto';
import { CurrentOrg } from '../../../common/decorators/current-org.decorator';
import { PaginationService } from '../../../common/services/pagination.service';

@ApiTags('Tenants')
@ApiBearerAuth()
@Controller('tenants')
export class TenantsController {
  constructor(
    private readonly tenantsService: TenantsService,
    private readonly paginationService: PaginationService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new tenant' })
  @ApiResponse({ status: 201, description: 'Người thuê đã được tạo' })
  @HttpCode(HttpStatus.CREATED)
  async create(
    @CurrentOrg() orgId: string,
    @Body() createDto: CreateTenantDto,
  ) {
    return this.tenantsService.create(orgId, createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tenants for current organization' })
  @ApiResponse({ status: 200, description: 'Danh sách người thuê' })
  async findAll(
    @CurrentOrg() orgId: string,
    @Query() filters: FilterTenantDto,
  ) {
    const { data, total, page, limit } = await this.tenantsService.findAll(orgId, filters);
    return this.paginationService.paginate(data, total, page, limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get tenant by ID' })
  @ApiParam({ name: 'id', description: 'Tenant ID' })
  @ApiResponse({ status: 200, description: 'Chi tiết người thuê' })
  async findOne(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
  ) {
    return this.tenantsService.findById(id, orgId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update tenant' })
  @ApiParam({ name: 'id', description: 'Tenant ID' })
  @ApiResponse({ status: 200, description: 'Người thuê đã được cập nhật' })
  async update(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
    @Body() updateDto: UpdateTenantDto,
  ) {
    return this.tenantsService.update(id, orgId, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete tenant' })
  @ApiParam({ name: 'id', description: 'Tenant ID' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
  ) {
    return this.tenantsService.delete(id, orgId);
  }
}
