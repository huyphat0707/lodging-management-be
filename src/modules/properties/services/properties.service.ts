import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Property, PropertyStatus } from '../entities/property.entity';
import { CreatePropertyDto, UpdatePropertyDto, FilterPropertyDto } from '../dtos/property.dto';

@Injectable()
export class PropertiesService {
  constructor(
    @InjectRepository(Property)
    private readonly propertyRepository: Repository<Property>,
  ) { }

  async create(organizationId: string, ownerId: string, createDto: CreatePropertyDto): Promise<Property> {
    const property = this.propertyRepository.create({
      ...createDto,
      organizationId,
      ownerId,
      status: createDto.status || PropertyStatus.ACTIVE,
    });
    return this.propertyRepository.save(property);
  }

  async findAll(organizationId: string, filters: FilterPropertyDto = {}) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const query = this.propertyRepository.createQueryBuilder('property')
      .where('property.organizationId = :organizationId', { organizationId });

    if (filters.type) {
      query.andWhere('property.type = :type', { type: filters.type });
    }

    if (filters.status) {
      query.andWhere('property.status = :status', { status: filters.status });
    }

    if (filters.search) {
      query.andWhere('(property.name ILIKE :search OR property.address ILIKE :search)', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('property.createdAt', 'DESC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async findById(id: string, organizationId: string): Promise<Property> {
    const property = await this.propertyRepository.findOne({
      where: { id, organizationId },
    });
    if (!property) {
      throw new NotFoundException('Bất động sản không tồn tại');
    }
    return property;
  }

  async update(id: string, organizationId: string, updateDto: UpdatePropertyDto): Promise<Property> {
    await this.findById(id, organizationId);
    await this.propertyRepository.update({ id, organizationId }, updateDto);
    return this.findById(id, organizationId);
  }

  async delete(id: string, organizationId: string): Promise<void> {
    await this.findById(id, organizationId);
    await this.propertyRepository.delete({ id, organizationId });
  }
}
