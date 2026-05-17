import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant, TenantStatus } from '../entities/tenant.entity';
import { CreateTenantDto, UpdateTenantDto, FilterTenantDto } from '../dtos/tenant.dto';
import { RoomsService } from '../../rooms/services/rooms.service';
import { PropertiesService } from '../../properties/services/properties.service';

@Injectable()
export class TenantsService {
  constructor(
    @InjectRepository(Tenant)
    private readonly tenantRepository: Repository<Tenant>,
    private readonly roomsService: RoomsService,
    private readonly propertiesService: PropertiesService,
  ) {}

  async create(organizationId: string, createDto: CreateTenantDto): Promise<Tenant> {
    // Verify room and property belong to organization
    await this.propertiesService.findById(createDto.propertyId, organizationId);
    await this.roomsService.findById(createDto.roomId, organizationId);

    const tenant = this.tenantRepository.create({
      ...createDto,
      organizationId,
      status: createDto.status || TenantStatus.ACTIVE,
    });
    return this.tenantRepository.save(tenant);
  }

  async findAll(organizationId: string, filters: FilterTenantDto = {}) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const query = this.tenantRepository.createQueryBuilder('tenant')
      .leftJoinAndSelect('tenant.room', 'room')
      .leftJoinAndSelect('tenant.property', 'property')
      .where('tenant.organizationId = :organizationId', { organizationId });

    if (filters.propertyId) {
      query.andWhere('tenant.propertyId = :propertyId', { propertyId: filters.propertyId });
    }

    if (filters.status) {
      query.andWhere('tenant.status = :status', { status: filters.status });
    }

    if (filters.search) {
      query.andWhere('(tenant.name ILIKE :search OR tenant.phone ILIKE :search)', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('tenant.createdAt', 'DESC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async findById(id: string, organizationId: string): Promise<Tenant> {
    const tenant = await this.tenantRepository.findOne({
      where: { id, organizationId },
      relations: ['room', 'property'],
    });
    if (!tenant) {
      throw new NotFoundException('Người thuê không tồn tại');
    }
    return tenant;
  }

  async update(id: string, organizationId: string, updateDto: UpdateTenantDto): Promise<Tenant> {
    await this.findById(id, organizationId);
    
    if (updateDto.roomId) {
      await this.roomsService.findById(updateDto.roomId, organizationId);
    }

    await this.tenantRepository.update({ id, organizationId }, updateDto);
    return this.findById(id, organizationId);
  }

  async delete(id: string, organizationId: string): Promise<void> {
    await this.findById(id, organizationId);
    await this.tenantRepository.delete({ id, organizationId });
  }
}
