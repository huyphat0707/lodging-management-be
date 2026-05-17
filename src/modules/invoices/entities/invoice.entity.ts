import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Tenant } from '../../tenants/entities/tenant.entity';
import { Room } from '../../rooms/entities/room.entity';
import { Property } from '../../properties/entities/property.entity';
import { InvoiceItem } from './invoice-item.entity';

export enum InvoiceStatus {
  UNPAID = 'Unpaid',
  PARTIALLY_PAID = 'PartiallyPaid',
  PAID = 'Paid',
  OVERDUE = 'Overdue',
  CANCELLED = 'Cancelled',
}

@Entity('hoa_don')
@Index('idx_invoice_org', ['organizationId'])
@Index('idx_invoice_property', ['propertyId'])
@Index('idx_invoice_room', ['roomId'])
@Index('idx_invoice_tenant', ['tenantId'])
@Index('idx_invoice_status', ['status'])
@Index('idx_invoice_number', ['invoiceNumber'])
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'ma_hoa_don', type: 'varchar', length: 50, unique: true })
  invoiceNumber: string;

  @Column({ name: 'nguoi_thue_id', type: 'uuid' })
  tenantId: string;

  @ManyToOne(() => Tenant)
  @JoinColumn({ name: 'nguoi_thue_id' })
  tenant: Tenant;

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

  @Column({ name: 'ngay_lap', type: 'date' })
  issueDate: Date;

  @Column({ name: 'han_thanh_toan', type: 'date' })
  dueDate: Date;

  @Column({ name: 'tong_tien', type: 'decimal', precision: 12, scale: 2 })
  totalAmount: number;

  @Column({ name: 'da_thanh_toan', type: 'decimal', precision: 12, scale: 2, default: 0 })
  paidAmount: number;

  @Column({ name: 'trang_thai', type: 'varchar', default: InvoiceStatus.UNPAID })
  status: InvoiceStatus;

  @Column({ name: 'chi_so_dien_cu', type: 'decimal', precision: 12, scale: 2, nullable: true })
  electricityOldIndex: number;

  @Column({ name: 'chi_so_dien_moi', type: 'decimal', precision: 12, scale: 2, nullable: true })
  electricityNewIndex: number;

  @Column({ name: 'chi_so_nuoc_cu', type: 'decimal', precision: 12, scale: 2, nullable: true })
  waterOldIndex: number;

  @Column({ name: 'chi_so_nuoc_moi', type: 'decimal', precision: 12, scale: 2, nullable: true })
  waterNewIndex: number;

  @OneToMany(() => InvoiceItem, (item) => item.invoice, { cascade: true })
  items: InvoiceItem[];

  @Column({ name: 'ghi_chu', type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'ngay_tao', comment: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'ngay_cap_nhat', comment: 'updated_at' })
  updatedAt: Date;
}
