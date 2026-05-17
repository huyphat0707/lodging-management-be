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
import { Tenant } from '../../tenants/entities/tenant.entity';
import { Room } from '../../rooms/entities/room.entity';
import { Property } from '../../properties/entities/property.entity';

export enum ContractStatus {
  DRAFT = 'Draft',
  ACTIVE = 'Active',
  EXPIRED = 'Expired',
  TERMINATED = 'Terminated',
}

@Entity('hop_dong')
@Index('idx_contract_org', ['organizationId'])
@Index('idx_contract_property', ['propertyId'])
@Index('idx_contract_room', ['roomId'])
@Index('idx_contract_tenant', ['tenantId'])
@Index('idx_contract_status', ['status'])
export class Contract {
  @PrimaryGeneratedColumn('uuid')
  id: string;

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

  @Column({ name: 'ngay_bat_dau', type: 'date' })
  startDate: Date;

  @Column({ name: 'ngay_ket_thuc', type: 'date', nullable: true })
  endDate: Date;

  @Column({ name: 'gia_thang', type: 'decimal', precision: 12, scale: 2 })
  monthlyRate: number;

  @Column({ name: 'tien_coc', type: 'decimal', precision: 12, scale: 2, default: 0 })
  depositAmount: number;

  @Column({ name: 'trang_thai', type: 'varchar', default: ContractStatus.DRAFT })
  status: ContractStatus;

  @Column({ name: 'ngay_ky', type: 'date', nullable: true })
  signedDate: Date;

  @Column({ name: 'ghi_chu', type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'ngay_tao', comment: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'ngay_cap_nhat', comment: 'updated_at' })
  updatedAt: Date;
}
