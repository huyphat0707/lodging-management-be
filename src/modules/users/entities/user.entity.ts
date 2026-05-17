import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToMany,
  JoinTable,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Role } from '../../access-control/entities/role.entity';

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
  STAFF = 'staff',
  PROPERTY_OWNER = 'property_owner',
  ACCOUNTANT = 'accountant',
  SUPER_ADMIN = 'super_admin',
}

export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  BANNED = 'banned',
}

export enum AuthMethod {
  EMAIL = 'email',
  PHONE = 'phone',
}

@Entity('nguoi_dung')
@Index('idx_user_email', ['email'], { unique: true })
@Index('idx_user_phone', ['phone'])
@Index('idx_user_status', ['status'])
@Index('idx_user_organization', ['organizationId'])
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'ho_ten', type: 'varchar', length: 255 })
  fullName: string;

  @Column({ name: 'email', type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ name: 'so_dien_thoai', type: 'varchar', length: 20, nullable: true })
  phone: string;

  @Column({ name: 'mat_khau', type: 'varchar', length: 255 })
  password: string;

  // === PROFILE ===
  @Column({ name: 'anh_dai_dien', type: 'text', nullable: true })
  avatar: string;

  @Column({ name: 'gioi_thieu', type: 'text', nullable: true })
  bio: string;

  // === VERIFICATION ===
  @Column({ name: 'xac_thuc_email', type: 'boolean', default: false })
  emailVerified: boolean;

  @Column({ name: 'xac_thuc_sdt', type: 'boolean', default: false })
  phoneVerified: boolean;

  @Column({ name: 'ma_xac_thuc', type: 'varchar', nullable: true })
  verificationCode: string;

  @Column({ name: 'phuong_thuc_xac_thuc', type: 'varchar', default: AuthMethod.EMAIL })
  authMethod: AuthMethod;

  // === PERMISSIONS ===
  @Column({ name: 'quyen', type: 'varchar', default: UserRole.USER })
  role: UserRole;

  @Column({ name: 'trang_thai', type: 'varchar', default: UserStatus.ACTIVE })
  status: UserStatus;

  @Column({ name: 'bi_treo', type: 'boolean', default: false })
  isSuspended: boolean;

  @Column({ name: 'ly_do_treo', type: 'text', nullable: true })
  suspensionReason: string;

  @Column({ name: 'thoi_gian_treo_den', type: 'timestamp', nullable: true })
  suspendedUntil: Date;

  // === ORGANIZATION (Multi-tenancy) ===
  @Column({ name: 'to_chuc_id', type: 'uuid', nullable: true, comment: 'organizationId - liên kết nhân sự thuộc tổ chức' })
  organizationId: string;

  // === TIMESTAMPS ===
  @CreateDateColumn({ name: 'ngay_tao', comment: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'ngay_cap_nhat', comment: 'updated_at' })
  updatedAt: Date;

  @Column({ name: 'dang_nhap_lan_cuoi', type: 'timestamp', nullable: true })
  lastLoginAt: Date;

  @Column({ name: 'ip_dang_nhap_cuoi', type: 'varchar', nullable: true })
  lastLoginIp: string;

  @Column({ name: 'loai_cu_tru_uu_tien', type: 'varchar', nullable: true, comment: 'Preferred property type: Boarding, Hotel, Homestay' })
  preferredPropertyType: string;

  // === METADATA ===
  @Column({ name: 'du_lieu_them', type: 'json', nullable: true })
  metadata: Record<string, any>;

  @ManyToMany(() => Role, (role) => role.users)
  @JoinTable({
    name: 'nguoi_dung_vai_tro',
    joinColumn: { name: 'nguoi_dung_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'vai_tro_id', referencedColumnName: 'id' },
  })
  roles: Role[];
}
