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
import { TasksService } from '../services/tasks.service';
import { CreateTaskDto, UpdateTaskDto, FilterTaskDto } from '../dtos/task.dto';
import { CurrentOrg } from '../../../common/decorators/current-org.decorator';
import { PaginationService } from '../../../common/services/pagination.service';
import { TaskStatus } from '../entities/task.entity';

@ApiTags('Tasks')
@ApiBearerAuth()
@Controller('tasks')
export class TasksController {
  constructor(
    private readonly tasksService: TasksService,
    private readonly paginationService: PaginationService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new task' })
  @ApiResponse({ status: 201, description: 'Công việc đã được tạo' })
  @HttpCode(HttpStatus.CREATED)
  async create(
    @CurrentOrg() orgId: string,
    @Body() createDto: CreateTaskDto,
  ) {
    return this.tasksService.create(orgId, createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tasks for current organization' })
  @ApiResponse({ status: 200, description: 'Danh sách công việc' })
  async findAll(
    @CurrentOrg() orgId: string,
    @Query() filters: FilterTaskDto,
  ) {
    const { data, total, page, limit } = await this.tasksService.findAll(orgId, filters);
    return this.paginationService.paginate(data, total, page, limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get task by ID' })
  @ApiParam({ name: 'id', description: 'Task ID' })
  @ApiResponse({ status: 200, description: 'Chi tiết công việc' })
  async findOne(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
  ) {
    return this.tasksService.findById(id, orgId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update task' })
  @ApiParam({ name: 'id', description: 'Task ID' })
  @ApiResponse({ status: 200, description: 'Công việc đã được cập nhật' })
  async update(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
    @Body() updateDto: UpdateTaskDto,
  ) {
    return this.tasksService.update(id, orgId, updateDto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update task status' })
  @ApiParam({ name: 'id', description: 'Task ID' })
  @ApiResponse({ status: 200, description: 'Trạng thái công việc đã được cập nhật' })
  async updateStatus(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
    @Body('status') status: TaskStatus,
  ) {
    return this.tasksService.updateStatus(id, orgId, status);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete task' })
  @ApiParam({ name: 'id', description: 'Task ID' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(
    @CurrentOrg() orgId: string,
    @Param('id') id: string,
  ) {
    return this.tasksService.delete(id, orgId);
  }
}
