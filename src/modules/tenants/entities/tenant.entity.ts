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
import { Room } from '../../rooms/entities/room.entity';
import { Property } from '../../properties/entities/property.entity';

export enum TenantStatus {
  ACTIVE = 'Active',
  PENDING = 'Pending',
  INACTIVE = 'Inactive',
}

@Entity('nguoi_thue')
@Index('idx_tenant_org', ['organizationId'])
@Index('idx_tenant_property', ['propertyId'])
@Index('idx_tenant_room', ['roomId'])
@Index('idx_tenant_status', ['status'])
export class Tenant {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'ho_ten', type: 'varchar', length: 255 })
  name: string;

  @Column({ name: 'so_dien_thoai', type: 'varchar', length: 20 })
  phone: string;

  @Column({ name: 'email', type: 'varchar', length: 255, nullable: true })
  email: string;

  @Column({ name: 'trang_thai', type: 'varchar', default: TenantStatus.ACTIVE })
  status: TenantStatus;

  @Column({ name: 'ngay_vao', type: 'date', nullable: true })
  moveInDate: Date;

  @Column({ name: 'phong_id', type: 'uuid' })
  roomId: string;

  @ManyToOne(() => Room)
  @JoinColumn({ name: 'phong_id' })
  room: Room;

  @Column({ name: 'bat_dong_san_id', type: 'uuid' })
  propertyId: string;

  @ManyToOne(() => Property)
  @JoinColumn({ name: 'bat_dong_san_id' })
  property: Property;

  @Column({ name: 'to_chuc_id', type: 'uuid' })
  organizationId: string;

  @CreateDateColumn({ name: 'ngay_tao', comment: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'ngay_cap_nhat', comment: 'updated_at' })
  updatedAt: Date;
}
