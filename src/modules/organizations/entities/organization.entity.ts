import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';

export enum OrganizationStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
}

@Entity('to_chuc')
@Index('idx_org_owner', ['ownerId'])
@Index('idx_org_status', ['status'])
export class Organization {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'ten', type: 'varchar', length: 255, comment: 'Organization name' })
  name: string;

  @Column({ name: 'dia_chi', type: 'text', nullable: true, comment: 'Address' })
  address: string;

  @Column({ name: 'so_dien_thoai', type: 'varchar', length: 20, nullable: true, comment: 'Phone' })
  phone: string;

  @Column({ name: 'email', type: 'varchar', length: 255, nullable: true })
  email: string;

  @Column({ name: 'logo', type: 'text', nullable: true })
  logo: string;

  @Column({ name: 'chu_so_huu_id', type: 'uuid', comment: 'Owner user ID' })
  ownerId: string;

  @Column({ name: 'trang_thai', type: 'varchar', default: OrganizationStatus.ACTIVE })
  status: OrganizationStatus;

  @CreateDateColumn({ name: 'ngay_tao', comment: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'ngay_cap_nhat', comment: 'updated_at' })
  updatedAt: Date;
}
