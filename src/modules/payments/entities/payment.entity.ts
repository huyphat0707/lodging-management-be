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
import { Invoice } from '../../invoices/entities/invoice.entity';

export enum PaymentMethod {
  CASH = 'Cash',
  BANK_TRANSFER = 'BankTransfer',
  MOMO = 'MoMo',
  VN_PAY = 'VNPay',
  OTHER = 'Other',
}

export enum PaymentStatus {
  PENDING = 'Pending',
  COMPLETED = 'Completed',
  FAILED = 'Failed',
  REFUNDED = 'Refunded',
}

@Entity('thanh_toan')
@Index('idx_payment_org', ['organizationId'])
@Index('idx_payment_invoice', ['invoiceId'])
@Index('idx_payment_status', ['status'])
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'ma_giao_dich', type: 'varchar', length: 100, nullable: true })
  transactionId: string;

  @Column({ name: 'hoa_don_id', type: 'uuid' })
  invoiceId: string;

  @ManyToOne(() => Invoice)
  @JoinColumn({ name: 'hoa_don_id' })
  invoice: Invoice;

  @Column({ name: 'to_chuc_id', type: 'uuid' })
  organizationId: string;

  @Column({ name: 'ngay_thanh_toan', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  paymentDate: Date;

  @Column({ name: 'so_tien', type: 'decimal', precision: 12, scale: 2 })
  amount: number;

  @Column({ name: 'phuong_thuc', type: 'varchar', default: PaymentMethod.CASH })
  method: PaymentMethod;

  @Column({ name: 'trang_thai', type: 'varchar', default: PaymentStatus.COMPLETED })
  status: PaymentStatus;

  @Column({ name: 'ghi_chu', type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'ngay_tao', comment: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'ngay_cap_nhat', comment: 'updated_at' })
  updatedAt: Date;
}
