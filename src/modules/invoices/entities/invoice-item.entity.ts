import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Invoice } from './invoice.entity';

export enum InvoiceItemType {
  ROOM_RENT = 'RoomRent',
  ELECTRICITY = 'Electricity',
  WATER = 'Water',
  SERVICE = 'Service',
  OTHER = 'Other',
}

@Entity('chi_tiet_hoa_don')
export class InvoiceItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'hoa_don_id', type: 'uuid' })
  invoiceId: string;

  @ManyToOne(() => Invoice, (invoice) => invoice.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'hoa_don_id' })
  invoice: Invoice;

  @Column({ name: 'ten_loai', type: 'varchar', length: 100 })
  name: string;

  @Column({ name: 'loai', type: 'varchar', default: InvoiceItemType.OTHER })
  type: InvoiceItemType;

  @Column({ name: 'chi_so_cu', type: 'decimal', precision: 12, scale: 2, nullable: true })
  oldIndex: number;

  @Column({ name: 'chi_so_moi', type: 'decimal', precision: 12, scale: 2, nullable: true })
  newIndex: number;

  @Column({ name: 'so_luong', type: 'decimal', precision: 12, scale: 2, default: 1 })
  quantity: number;

  @Column({ name: 'don_gia', type: 'decimal', precision: 12, scale: 2 })
  unitPrice: number;

  @Column({ name: 'thanh_tien', type: 'decimal', precision: 12, scale: 2 })
  amount: number;

  @CreateDateColumn({ name: 'ngay_tao' })
  createdAt: Date;
}
