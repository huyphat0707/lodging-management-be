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
import { LocationsService } from '../services/locations.service';
import { CreateCountryDto, UpdateCountryDto, FilterCountryDto } from '../dtos/country.dto';
import { CreateProvinceDto, UpdateProvinceDto, FilterProvinceDto } from '../dtos/province.dto';
import { CreateDistrictDto, UpdateDistrictDto, FilterDistrictDto } from '../dtos/district.dto';
import { Public } from '../../../common/decorators/public.decorator';
import { PaginationService } from '../../../common/services/pagination.service';

@ApiTags('Locations')
@Controller('locations')
export class LocationsController {
  constructor(
    private readonly locationsService: LocationsService,
    private readonly paginationService: PaginationService,
  ) {}

  // ============ Countries ============

  @Post('countries')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new country' })
  @ApiResponse({ status: 201, description: 'Quốc gia đã được tạo' })
  @HttpCode(HttpStatus.CREATED)
  async createCountry(@Body() createDto: CreateCountryDto) {
    return this.locationsService.createCountry(createDto);
  }

  @Get('countries')
  @Public()
  @ApiOperation({ summary: 'Get all countries' })
  @ApiResponse({ status: 200, description: 'Danh sách quốc gia' })
  async findAllCountries(@Query() filters: FilterCountryDto) {
    const { data, total, page, limit } = await this.locationsService.findAllCountries(filters);
    return this.paginationService.paginate(data, total, page, limit);
  }

  @Get('countries/:id')
  @Public()
  @ApiOperation({ summary: 'Get country by ID' })
  @ApiParam({ name: 'id', description: 'Country ID' })
  @ApiResponse({ status: 200, description: 'Chi tiết quốc gia' })
  async findCountryById(@Param('id') id: string) {
    return this.locationsService.findCountryById(id);
  }

  @Patch('countries/:id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update country' })
  @ApiParam({ name: 'id', description: 'Country ID' })
  @ApiResponse({ status: 200, description: 'Quốc gia đã được cập nhật' })
  async updateCountry(@Param('id') id: string, @Body() updateDto: UpdateCountryDto) {
    return this.locationsService.updateCountry(id, updateDto);
  }

  @Delete('countries/:id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete country' })
  @ApiParam({ name: 'id', description: 'Country ID' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCountry(@Param('id') id: string) {
    return this.locationsService.deleteCountry(id);
  }

  // ============ Provinces ============

  @Post('provinces')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new province' })
  @ApiResponse({ status: 201, description: 'Tỉnh thành đã được tạo' })
  @HttpCode(HttpStatus.CREATED)
  async createProvince(@Body() createDto: CreateProvinceDto) {
    return this.locationsService.createProvince(createDto);
  }

  @Get('provinces')
  @Public()
  @ApiOperation({ summary: 'Get all provinces with optional country filter' })
  @ApiResponse({ status: 200, description: 'Danh sách tỉnh thành' })
  async findAllProvinces(@Query() filters: FilterProvinceDto) {
    const { data, total, page, limit } = await this.locationsService.findAllProvinces(filters);
    return this.paginationService.paginate(data, total, page, limit);
  }

  @Get('countries/:countryId/provinces')
  @Public()
  @ApiOperation({ summary: 'Get all provinces by country' })
  @ApiParam({ name: 'countryId', description: 'Country ID' })
  @ApiResponse({ status: 200, description: 'Danh sách tỉnh thành theo quốc gia' })
  async findProvincesByCountry(
    @Param('countryId') countryId: string,
    @Query() filters: FilterProvinceDto,
  ) {
    const { data, total, page, limit } = await this.locationsService.findProvincesByCountry(countryId, filters);
    return this.paginationService.paginate(data, total, page, limit);
  }

  @Get('provinces/:id')
  @Public()
  @ApiOperation({ summary: 'Get province by ID' })
  @ApiParam({ name: 'id', description: 'Province ID' })
  @ApiResponse({ status: 200, description: 'Chi tiết tỉnh thành' })
  async findProvinceById(@Param('id') id: string) {
    return this.locationsService.findProvinceById(id);
  }

  @Patch('provinces/:id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update province' })
  @ApiParam({ name: 'id', description: 'Province ID' })
  @ApiResponse({ status: 200, description: 'Tỉnh thành đã được cập nhật' })
  async updateProvince(@Param('id') id: string, @Body() updateDto: UpdateProvinceDto) {
    return this.locationsService.updateProvince(id, updateDto);
  }

  @Delete('provinces/:id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete province' })
  @ApiParam({ name: 'id', description: 'Province ID' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteProvince(@Param('id') id: string) {
    return this.locationsService.deleteProvince(id);
  }

  // ============ Districts ============

  @Post('districts')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new district' })
  @ApiResponse({ status: 201, description: 'Quận huyện đã được tạo' })
  @HttpCode(HttpStatus.CREATED)
  async createDistrict(@Body() createDto: CreateDistrictDto) {
    return this.locationsService.createDistrict(createDto);
  }

  @Get('districts')
  @Public()
  @ApiOperation({ summary: 'Get all districts with optional province filter' })
  @ApiResponse({ status: 200, description: 'Danh sách quận huyện' })
  async findAllDistricts(@Query() filters: FilterDistrictDto) {
    const { data, total, page, limit } = await this.locationsService.findAllDistricts(filters);
    return this.paginationService.paginate(data, total, page, limit);
  }

  @Get('provinces/:provinceId/districts')
  @Public()
  @ApiOperation({ summary: 'Get all districts by province' })
  @ApiParam({ name: 'provinceId', description: 'Province ID' })
  @ApiResponse({ status: 200, description: 'Danh sách quận huyện theo tỉnh thành' })
  async findDistrictsByProvince(
    @Param('provinceId') provinceId: string,
    @Query() filters: FilterDistrictDto,
  ) {
    const { data, total, page, limit } = await this.locationsService.findDistrictsByProvince(provinceId, filters);
    return this.paginationService.paginate(data, total, page, limit);
  }

  @Get('districts/:id')
  @Public()
  @ApiOperation({ summary: 'Get district by ID' })
  @ApiParam({ name: 'id', description: 'District ID' })
  @ApiResponse({ status: 200, description: 'Chi tiết quận huyện' })
  async findDistrictById(@Param('id') id: string) {
    return this.locationsService.findDistrictById(id);
  }

  @Patch('districts/:id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update district' })
  @ApiParam({ name: 'id', description: 'District ID' })
  @ApiResponse({ status: 200, description: 'Quận huyện đã được cập nhật' })
  async updateDistrict(@Param('id') id: string, @Body() updateDto: UpdateDistrictDto) {
    return this.locationsService.updateDistrict(id, updateDto);
  }

  @Delete('districts/:id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete district' })
  @ApiParam({ name: 'id', description: 'District ID' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteDistrict(@Param('id') id: string) {
    return this.locationsService.deleteDistrict(id);
  }
}
