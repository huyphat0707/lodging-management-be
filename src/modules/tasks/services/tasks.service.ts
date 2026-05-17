import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OperationalTask, TaskStatus } from '../entities/task.entity';
import { CreateTaskDto, UpdateTaskDto, FilterTaskDto } from '../dtos/task.dto';
import { PropertiesService } from '../../properties/services/properties.service';
import { RoomsService } from '../../rooms/services/rooms.service';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(OperationalTask)
    private readonly taskRepository: Repository<OperationalTask>,
    private readonly propertiesService: PropertiesService,
    private readonly roomsService: RoomsService,
  ) { }

  async create(organizationId: string, createDto: CreateTaskDto): Promise<OperationalTask> {
    // Verify property and room belong to organization
    await this.propertiesService.findById(createDto.propertyId, organizationId);
    if (createDto.roomId) {
      await this.roomsService.findById(createDto.roomId, organizationId);
    }

    const task = this.taskRepository.create({
      ...createDto,
      organizationId,
      status: createDto.status || TaskStatus.TODO,
    });
    return this.taskRepository.save(task);
  }

  async findAll(organizationId: string, filters: FilterTaskDto = {}) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const query = this.taskRepository.createQueryBuilder('task')
      .leftJoinAndSelect('task.assignee', 'assignee')
      .leftJoinAndSelect('task.property', 'property')
      .leftJoinAndSelect('task.room', 'room')
      .where('task.organizationId = :organizationId', { organizationId });

    if (filters.propertyId) {
      query.andWhere('task.propertyId = :propertyId', { propertyId: filters.propertyId });
    }

    if (filters.status) {
      query.andWhere('task.status = :status', { status: filters.status });
    }

    if (filters.priority) {
      query.andWhere('task.priority = :priority', { priority: filters.priority });
    }

    if (filters.assigneeId) {
      query.andWhere('task.assigneeId = :assigneeId', { assigneeId: filters.assigneeId });
    }

    if (filters.search) {
      query.andWhere('(task.title ILIKE :search OR task.description ILIKE :search)', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('task.createdAt', 'DESC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async findById(id: string, organizationId: string): Promise<OperationalTask> {
    const task = await this.taskRepository.findOne({
      where: { id, organizationId },
      relations: ['assignee', 'property', 'room'],
    });
    if (!task) {
      throw new NotFoundException('Công việc không tồn tại');
    }
    return task;
  }

  async update(id: string, organizationId: string, updateDto: UpdateTaskDto): Promise<OperationalTask> {
    await this.findById(id, organizationId);
    await this.taskRepository.update({ id, organizationId }, updateDto);
    return this.findById(id, organizationId);
  }

  async delete(id: string, organizationId: string): Promise<void> {
    await this.findById(id, organizationId);
    await this.taskRepository.delete({ id, organizationId });
  }

  async updateStatus(id: string, organizationId: string, status: TaskStatus): Promise<OperationalTask> {
    await this.findById(id, organizationId);
    await this.taskRepository.update({ id, organizationId }, { status });
    return this.findById(id, organizationId);
  }
}
