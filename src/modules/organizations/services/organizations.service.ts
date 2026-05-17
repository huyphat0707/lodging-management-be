import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Organization, OrganizationStatus } from '../entities/organization.entity';
import { CreateOrganizationDto, UpdateOrganizationDto } from '../dtos/organization.dto';

@Injectable()
export class OrganizationsService {
  constructor(
    @InjectRepository(Organization)
    private readonly organizationRepository: Repository<Organization>,
  ) {}

  async create(ownerId: string, createDto: CreateOrganizationDto): Promise<Organization> {
    const organization = this.organizationRepository.create({
      ...createDto,
      ownerId,
      status: OrganizationStatus.ACTIVE,
    });
    return this.organizationRepository.save(organization);
  }

  async findById(id: string): Promise<Organization> {
    const org = await this.organizationRepository.findOne({ where: { id } });
    if (!org) {
      throw new NotFoundException('Tổ chức không tồn tại');
    }
    return org;
  }

  async findByOwner(ownerId: string): Promise<Organization[]> {
    return this.organizationRepository.find({ where: { ownerId } });
  }

  async update(id: string, userId: string, updateDto: UpdateOrganizationDto): Promise<Organization> {
    const org = await this.findById(id);
    if (org.ownerId !== userId) {
      throw new ForbiddenException('Bạn không có quyền cập nhật tổ chức này');
    }
    await this.organizationRepository.update(id, updateDto);
    return this.findById(id);
  }

  async delete(id: string, userId: string): Promise<void> {
    const org = await this.findById(id);
    if (org.ownerId !== userId) {
      throw new ForbiddenException('Bạn không có quyền xóa tổ chức này');
    }
    await this.organizationRepository.delete(id);
  }
}
