import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  Request,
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
import { PropertiesService } from '../services/properties.service';
import { CreatePropertyDto, UpdatePropertyDto, FilterPropertyDto } from '../dtos/property.dto';
import { CurrentOrg } from '../../../common/decorators/current-org.decorator';
import { PaginationService } from '../../../common/services/pagination.service';

@ApiTags('Properties')
@ApiBearerAuth()
@Controller('properties')
export class PropertiesController {
  constructor(
    private readonly propertiesService: PropertiesService,
    private readonly paginationService: PaginationService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new property' })
  @ApiResponse({ status: 201, description: 'Bất động sản đã được tạo' })
  @HttpCode(HttpStatus.CREATED)
  async create(
    @CurrentOrg() orgId: string,
    @Request() req,
    @Body() createDto: CreatePropertyDto,
  ) {
    return this.propertiesService.create(orgId, req.user.id, createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all properties for current organization' })
  @ApiResponse({ status: 200, description: 'Danh sách bất động sản' })
  async findAll(
    @CurrentOrg() orgId: string,
    @Query() filters: FilterPropertyDto,
  ) {
    const { data, total, page, limit } = await this.propertiesService.findAll(orgId, filters);
    return this.paginationService.paginate(data, total, page, limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get property by ID' })
  @ApiParam({ name: 'id', description: 'Property ID' })
  @ApiResponse({ status: 200, description: 'Chi tiết bất động sản' })
  async findOne(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
  ) {
    return this.propertiesService.findById(id, orgId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update property' })
  @ApiParam({ name: 'id', description: 'Property ID' })
  @ApiResponse({ status: 200, description: 'Bất động sản đã được cập nhật' })
  async update(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
    @Body() updateDto: UpdatePropertyDto,
  ) {
    return this.propertiesService.update(id, orgId, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete property' })
  @ApiParam({ name: 'id', description: 'Property ID' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
  ) {
    return this.propertiesService.delete(id, orgId);
  }
}
