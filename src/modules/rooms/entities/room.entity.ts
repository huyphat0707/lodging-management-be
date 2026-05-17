import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Property } from '../../properties/entities/property.entity';

export enum RoomStatus {
  AVAILABLE = 'Available',
  OCCUPIED = 'Occupied',
  MAINTENANCE = 'Maintenance',
}

@Entity('phong')
@Index('idx_room_org', ['organizationId'])
@Index('idx_room_property', ['propertyId'])
@Index('idx_room_status', ['status'])
export class Room {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'so_phong', type: 'varchar', length: 50, comment: 'Room number or name' })
  roomNumber: string;

  @Column({ name: 'loai_phong', type: 'varchar', length: 100, comment: 'Room type (e.g., Standard, VIP)' })
  type: string;

  @Column({ name: 'gia', type: 'decimal', precision: 12, scale: 2, comment: 'Rental price' })
  price: number;

  @Column({ name: 'trang_thai', type: 'varchar', default: RoomStatus.AVAILABLE, comment: 'Status' })
  status: RoomStatus;

  @Column({ name: 'bat_dong_san_id', type: 'uuid' })
  propertyId: string;

  @ManyToOne(() => Property, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'bat_dong_san_id' })
  property: Property;

  @Column({ name: 'gia_dien', type: 'decimal', precision: 10, scale: 2, nullable: true, comment: 'Override electricity price' })
  electricityPrice: number;

  @Column({ name: 'gia_nuoc', type: 'decimal', precision: 10, scale: 2, nullable: true, comment: 'Override water price' })
  waterPrice: number;

  @Column({ name: 'to_chuc_id', type: 'uuid' })
  organizationId: string;

  @CreateDateColumn({ name: 'ngay_tao', comment: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'ngay_cap_nhat', comment: 'updated_at' })
  updatedAt: Date;
}
