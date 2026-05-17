import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Property } from '../../properties/entities/property.entity';
import { Room } from '../../rooms/entities/room.entity';
import { User } from '../../users/entities/user.entity';

export enum TaskPriority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  URGENT = 'Urgent',
}

export enum TaskStatus {
  TODO = 'Todo',
  IN_PROGRESS = 'InProgress',
  DONE = 'Done',
  CANCELLED = 'Cancelled',
}

@Entity('cong_viec')
@Index('idx_task_org', ['organizationId'])
@Index('idx_task_property', ['propertyId'])
@Index('idx_task_status', ['status'])
@Index('idx_task_assignee', ['assigneeId'])
export class OperationalTask {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tieu_de', type: 'varchar', length: 255 })
  title: string;

  @Column({ name: 'mo_ta', type: 'text', nullable: true })
  description: string;

  @Column({ name: 'uu_tien', type: 'varchar', default: TaskPriority.MEDIUM })
  priority: TaskPriority;

  @Column({ name: 'trang_thai', type: 'varchar', default: TaskStatus.TODO })
  status: TaskStatus;

  @Column({ name: 'han_chot', type: 'timestamp', nullable: true })
  dueDate: Date;

  @Column({ name: 'nguoi_thuc_hien_id', type: 'uuid', nullable: true })
  assigneeId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'nguoi_thuc_hien_id' })
  assignee: User;

  @Column({ name: 'bat_dong_san_id', type: 'uuid' })
  propertyId: string;

  @ManyToOne(() => Property)
  @JoinColumn({ name: 'bat_dong_san_id' })
  property: Property;

  @Column({ name: 'phong_id', type: 'uuid', nullable: true })
  roomId: string;

  @ManyToOne(() => Room)
  @JoinColumn({ name: 'phong_id' })
  room: Room;

  @Column({ name: 'to_chuc_id', type: 'uuid' })
  organizationId: string;

  @CreateDateColumn({ name: 'ngay_tao', comment: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'ngay_cap_nhat', comment: 'updated_at' })
  updatedAt: Date;
}
