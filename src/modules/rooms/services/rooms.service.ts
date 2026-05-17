import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Room, RoomStatus } from '../entities/room.entity';
import { CreateRoomDto, UpdateRoomDto, FilterRoomDto } from '../dtos/room.dto';
import { PropertiesService } from '../../properties/services/properties.service';

@Injectable()
export class RoomsService {
  constructor(
    @InjectRepository(Room)
    private readonly roomRepository: Repository<Room>,
    private readonly propertiesService: PropertiesService,
  ) {}

  async create(organizationId: string, createDto: CreateRoomDto): Promise<Room> {
    // Verify property belongs to organization
    await this.propertiesService.findById(createDto.propertyId, organizationId);

    const room = this.roomRepository.create({
      ...createDto,
      organizationId,
      status: createDto.status || RoomStatus.AVAILABLE,
    });
    return this.roomRepository.save(room);
  }

  async findAll(organizationId: string, filters: FilterRoomDto = {}) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const query = this.roomRepository.createQueryBuilder('room')
      .where('room.organizationId = :organizationId', { organizationId });

    if (filters.propertyId) {
      query.andWhere('room.propertyId = :propertyId', { propertyId: filters.propertyId });
    }

    if (filters.status) {
      query.andWhere('room.status = :status', { status: filters.status });
    }

    if (filters.search) {
      query.andWhere('room.roomNumber ILIKE :search', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('room.roomNumber', 'ASC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async findById(id: string, organizationId: string): Promise<Room> {
    const room = await this.roomRepository.findOne({
      where: { id, organizationId },
      relations: ['property'],
    });
    if (!room) {
      throw new NotFoundException('Phòng không tồn tại');
    }
    return room;
  }

  async update(id: string, organizationId: string, updateDto: UpdateRoomDto): Promise<Room> {
    await this.findById(id, organizationId);
    await this.roomRepository.update({ id, organizationId }, updateDto);
    return this.findById(id, organizationId);
  }

  async delete(id: string, organizationId: string): Promise<void> {
    await this.findById(id, organizationId);
    await this.roomRepository.delete({ id, organizationId });
  }

  async updateStatus(id: string, organizationId: string, status: RoomStatus): Promise<Room> {
    await this.findById(id, organizationId);
    await this.roomRepository.update({ id, organizationId }, { status });
    return this.findById(id, organizationId);
  }
}
