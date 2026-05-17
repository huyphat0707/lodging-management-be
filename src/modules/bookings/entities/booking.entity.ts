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

export enum BookingStatus {
  PENDING = 'Pending',
  CONFIRMED = 'Confirmed',
  CHECKED_IN = 'CheckedIn',
  CHECKED_OUT = 'CheckedOut',
  CANCELLED = 'Cancelled',
}

@Entity('dat_phong')
@Index('idx_booking_org', ['organizationId'])
@Index('idx_booking_property', ['propertyId'])
@Index('idx_booking_room', ['roomId'])
@Index('idx_booking_status', ['status'])
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'ten_khach', type: 'varchar', length: 255 })
  guestName: string;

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

  @Column({ name: 'ngay_nhan', type: 'date' })
  checkIn: Date;

  @Column({ name: 'ngay_tra', type: 'date' })
  checkOut: Date;

  @Column({ name: 'trang_thai', type: 'varchar', default: BookingStatus.PENDING })
  status: BookingStatus;

  @Column({ name: 'so_tien', type: 'decimal', precision: 12, scale: 2, default: 0 })
  amount: number;

  @CreateDateColumn({ name: 'ngay_tao', comment: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'ngay_cap_nhat', comment: 'updated_at' })
  updatedAt: Date;
}
