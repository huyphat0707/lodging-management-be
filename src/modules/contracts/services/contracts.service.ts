import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contract, ContractStatus } from '../entities/contract.entity';
import { CreateContractDto, UpdateContractDto, FilterContractDto } from '../dtos/contract.dto';
import { TenantsService } from '../../tenants/services/tenants.service';
import { RoomsService } from '../../rooms/services/rooms.service';
import { PropertiesService } from '../../properties/services/properties.service';
import { RoomStatus } from '../../rooms/entities/room.entity';

@Injectable()
export class ContractsService {
  constructor(
    @InjectRepository(Contract)
    private readonly contractRepository: Repository<Contract>,
    private readonly tenantsService: TenantsService,
    private readonly roomsService: RoomsService,
    private readonly propertiesService: PropertiesService,
  ) { }

  async create(organizationId: string, createDto: CreateContractDto): Promise<Contract> {
    // Verify all related entities belong to the organization
    await this.tenantsService.findById(createDto.tenantId, organizationId);
    await this.roomsService.findById(createDto.roomId, organizationId);
    await this.propertiesService.findById(createDto.propertyId, organizationId);

    const contract = this.contractRepository.create({
      ...createDto,
      organizationId,
      status: createDto.status || ContractStatus.ACTIVE,
    });

    const savedContract = await this.contractRepository.save(contract);

    // If active, mark room as occupied
    if (savedContract.status === ContractStatus.ACTIVE) {
      await this.roomsService.updateStatus(savedContract.roomId, organizationId, RoomStatus.OCCUPIED);
    }

    return savedContract;
  }

  async findAll(organizationId: string, filters: FilterContractDto = {}) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const query = this.contractRepository.createQueryBuilder('contract')
      .leftJoinAndSelect('contract.tenant', 'tenant')
      .leftJoinAndSelect('contract.room', 'room')
      .leftJoinAndSelect('contract.property', 'property')
      .where('contract.organizationId = :organizationId', { organizationId });

    if (filters.propertyId) {
      query.andWhere('contract.propertyId = :propertyId', { propertyId: filters.propertyId });
    }

    if (filters.tenantId) {
      query.andWhere('contract.tenantId = :tenantId', { tenantId: filters.tenantId });
    }

    if (filters.status) {
      query.andWhere('contract.status = :status', { status: filters.status });
    }

    if (filters.search) {
      query.andWhere('(tenant.name ILIKE :search OR room.roomNumber ILIKE :search)', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('contract.createdAt', 'DESC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async findById(id: string, organizationId: string): Promise<Contract> {
    const contract = await this.contractRepository.findOne({
      where: { id, organizationId },
      relations: ['tenant', 'room', 'property'],
    });
    if (!contract) {
      throw new NotFoundException('Hợp đồng không tồn tại');
    }
    return contract;
  }

  async update(id: string, organizationId: string, updateDto: UpdateContractDto): Promise<Contract> {
    await this.findById(id, organizationId);
    await this.contractRepository.update({ id, organizationId }, updateDto);
    return this.findById(id, organizationId);
  }

  async delete(id: string, organizationId: string): Promise<void> {
    await this.findById(id, organizationId);
    await this.contractRepository.delete({ id, organizationId });
  }

  async updateStatus(id: string, organizationId: string, status: ContractStatus): Promise<Contract> {
    await this.findById(id, organizationId);
    await this.contractRepository.update({ id, organizationId }, { status });
    return this.findById(id, organizationId);
  }
}
