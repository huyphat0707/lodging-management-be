import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

export enum PropertyType {
  BOARDING = 'Boarding',
  HOTEL = 'Hotel',
  HOMESTAY = 'Homestay',
}

export enum PropertyStatus {
  ACTIVE = 'Active',
  INACTIVE = 'Inactive',
  DRAFT = 'Draft',
}

@Entity('bat_dong_san')
@Index('idx_property_org', ['organizationId'])
@Index('idx_property_owner', ['ownerId'])
@Index('idx_property_type', ['type'])
@Index('idx_property_status', ['status'])
export class Property {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'ten', type: 'varchar', length: 255, comment: 'Property name' })
  name: string;

  @Column({ name: 'dia_chi', type: 'text', comment: 'Address' })
  address: string;

  @Column({ name: 'loai', type: 'varchar', default: PropertyType.BOARDING, comment: 'Type: Boarding | Hotel | Homestay' })
  type: PropertyType;

  @Column({ name: 'tong_so_phong', type: 'int', default: 0, comment: 'Total rooms' })
  totalRooms: number;

  @Column({ name: 'trang_thai', type: 'varchar', default: PropertyStatus.ACTIVE, comment: 'Status' })
  status: PropertyStatus;

  @Column({ name: 'gia_dien', type: 'decimal', precision: 10, scale: 2, nullable: true, comment: 'Electricity price per kWh' })
  electricityPrice: number;

  @Column({ name: 'gia_nuoc', type: 'decimal', precision: 10, scale: 2, nullable: true, comment: 'Water price per m³' })
  waterPrice: number;

  @Column({ name: 'chu_so_huu_id', type: 'uuid', comment: 'Owner user ID' })
  ownerId: string;

  @Column({ name: 'to_chuc_id', type: 'uuid', comment: 'Organization ID' })
  organizationId: string;

  @CreateDateColumn({ name: 'ngay_tao', comment: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'ngay_cap_nhat', comment: 'updated_at' })
  updatedAt: Date;
}
