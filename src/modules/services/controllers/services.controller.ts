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
import { ServicesService } from '../services/services.service';
import { CreateServiceDto, UpdateServiceDto, FilterServiceDto } from '../dtos/service.dto';
import { CurrentOrg } from '../../../common/decorators/current-org.decorator';
import { PaginationService } from '../../../common/services/pagination.service';

@ApiTags('Services')
@ApiBearerAuth()
@Controller('services')
export class ServicesController {
  constructor(
    private readonly servicesService: ServicesService,
    private readonly paginationService: PaginationService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new service' })
  @ApiResponse({ status: 201, description: 'Dịch vụ đã được tạo' })
  @HttpCode(HttpStatus.CREATED)
  async create(
    @CurrentOrg() orgId: string,
    @Body() createDto: CreateServiceDto,
  ) {
    return this.servicesService.create(orgId, createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all services for current organization' })
  @ApiResponse({ status: 200, description: 'Danh sách dịch vụ' })
  async findAll(
    @CurrentOrg() orgId: string,
    @Query() filters: FilterServiceDto,
  ) {
    const { data, total, page, limit } = await this.servicesService.findAll(orgId, filters);
    return this.paginationService.paginate(data, total, page, limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get service by ID' })
  @ApiParam({ name: 'id', description: 'Service ID' })
  @ApiResponse({ status: 200, description: 'Chi tiết dịch vụ' })
  async findOne(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
  ) {
    return this.servicesService.findById(id, orgId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update service' })
  @ApiParam({ name: 'id', description: 'Service ID' })
  @ApiResponse({ status: 200, description: 'Dịch vụ đã được cập nhật' })
  async update(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
    @Body() updateDto: UpdateServiceDto,
  ) {
    return this.servicesService.update(id, orgId, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete service' })
  @ApiParam({ name: 'id', description: 'Service ID' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
  ) {
    return this.servicesService.delete(id, orgId);
  }
}
