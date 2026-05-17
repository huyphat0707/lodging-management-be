import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from '../entities/service.entity';
import { CreateServiceDto, UpdateServiceDto, FilterServiceDto } from '../dtos/service.dto';
import { PropertiesService } from '../../properties/services/properties.service';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly serviceRepository: Repository<Service>,
    private readonly propertiesService: PropertiesService,
  ) {}

  async create(organizationId: string, createDto: CreateServiceDto): Promise<Service> {
    // Verify property belongs to organization
    await this.propertiesService.findById(createDto.propertyId, organizationId);

    const service = this.serviceRepository.create({
      ...createDto,
      organizationId,
    });
    return this.serviceRepository.save(service);
  }

  async findAll(organizationId: string, filters: FilterServiceDto = {}) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const query = this.serviceRepository.createQueryBuilder('service')
      .where('service.to_chuc_id = :organizationId', { organizationId });

    if (filters.propertyId) {
      query.andWhere('service.bat_dong_san_id = :propertyId', { propertyId: filters.propertyId });
    }

    if (filters.type) {
      query.andWhere('service.loai = :type', { type: filters.type });
    }

    if (filters.search) {
      query.andWhere('service.ten ILIKE :search', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('service.ngay_tao', 'DESC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async findById(id: string, organizationId: string): Promise<Service> {
    const service = await this.serviceRepository.findOne({
      where: { id, organizationId },
      relations: ['property'],
    });
    if (!service) {
      throw new NotFoundException('Dịch vụ không tồn tại');
    }
    return service;
  }

  async update(id: string, organizationId: string, updateDto: UpdateServiceDto): Promise<Service> {
    await this.findById(id, organizationId);
    await this.serviceRepository.update({ id, organizationId }, updateDto);
    return this.findById(id, organizationId);
  }

  async delete(id: string, organizationId: string): Promise<void> {
    await this.findById(id, organizationId);
    await this.serviceRepository.delete({ id, organizationId });
  }
}
