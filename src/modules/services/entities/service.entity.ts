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

export enum ServiceType {
  WIFI = 'WiFi',
  CLEANING = 'Cleaning',
  LAUNDRY = 'Laundry',
  PARKING = 'Parking',
  SECURITY = 'Security',
  UTILITIES = 'Utilities',
  OTHER = 'Other',
}

@Entity('dich_vu')
@Index('idx_service_org', ['organizationId'])
@Index('idx_service_property', ['propertyId'])
@Index('idx_service_type', ['type'])
export class Service {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'ten', type: 'varchar', length: 255 })
  name: string;

  @Column({ name: 'loai', type: 'varchar', default: ServiceType.OTHER })
  type: ServiceType;

  @Column({ name: 'mo_ta', type: 'text', nullable: true })
  description: string;

  @Column({ name: 'gia', type: 'varchar', comment: 'Price description (e.g., 50k/month, 5k/kWh)' })
  price: string;

  @Column({ name: 'hoat_dong', type: 'boolean', default: true })
  isActive: boolean;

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
