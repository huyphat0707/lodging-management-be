import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking, BookingStatus } from '../entities/booking.entity';
import { CreateBookingDto, UpdateBookingDto, FilterBookingDto } from '../dtos/booking.dto';
import { RoomsService } from '../../rooms/services/rooms.service';
import { PropertiesService } from '../../properties/services/properties.service';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
    private readonly roomsService: RoomsService,
    private readonly propertiesService: PropertiesService,
  ) { }

  async create(organizationId: string, createDto: CreateBookingDto): Promise<Booking> {
    // Verify room and property belong to organization
    await this.propertiesService.findById(createDto.propertyId, organizationId);
    await this.roomsService.findById(createDto.roomId, organizationId);

    const booking = this.bookingRepository.create({
      ...createDto,
      organizationId,
      status: createDto.status || BookingStatus.PENDING,
    });
    return this.bookingRepository.save(booking);
  }

  async findAll(organizationId: string, filters: FilterBookingDto = {}) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const query = this.bookingRepository.createQueryBuilder('booking')
      .leftJoinAndSelect('booking.room', 'room')
      .leftJoinAndSelect('booking.property', 'property')
      .where('booking.organizationId = :organizationId', { organizationId });

    if (filters.propertyId) {
      query.andWhere('booking.propertyId = :propertyId', { propertyId: filters.propertyId });
    }

    if (filters.status) {
      query.andWhere('booking.status = :status', { status: filters.status });
    }

    if (filters.search) {
      query.andWhere('booking.guestName ILIKE :search', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('booking.createdAt', 'DESC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async findById(id: string, organizationId: string): Promise<Booking> {
    const booking = await this.bookingRepository.findOne({
      where: { id, organizationId },
      relations: ['room', 'property'],
    });
    if (!booking) {
      throw new NotFoundException('Đặt phòng không tồn tại');
    }
    return booking;
  }

  async update(id: string, organizationId: string, updateDto: UpdateBookingDto): Promise<Booking> {
    await this.findById(id, organizationId);
    await this.bookingRepository.update({ id, organizationId }, updateDto);
    return this.findById(id, organizationId);
  }

  async delete(id: string, organizationId: string): Promise<void> {
    await this.findById(id, organizationId);
    await this.bookingRepository.delete({ id, organizationId });
  }

  async updateStatus(id: string, organizationId: string, status: BookingStatus): Promise<Booking> {
    await this.findById(id, organizationId);
    await this.bookingRepository.update({ id, organizationId }, { status });
    return this.findById(id, organizationId);
  }
}
