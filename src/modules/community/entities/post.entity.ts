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
import { User } from '../../users/entities/user.entity';
import { Organization } from '../../organizations/entities/organization.entity';

export enum PostType {
  RENTAL = 'Rental',
  DISCUSSION = 'Discussion',
  FINDING = 'Finding',
}

export enum PostStatus {
  ACTIVE = 'Active',
  DRAFT = 'Draft',
  CLOSED = 'Closed',
}

@Entity('bai_dang_cong_dong')
@Index('idx_post_type', ['type'])
@Index('idx_post_status', ['status'])
export class CommunityPost {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tieu_de', type: 'varchar', length: 255 })
  title: string;

  @Column({ name: 'noi_dung', type: 'text' })
  content: string;

  @Column({ name: 'loai', type: 'varchar', default: PostType.DISCUSSION })
  type: PostType;

  @Column({ name: 'hinh_anh', type: 'json', nullable: true })
  images: string[];

  @Column({ name: 'gia_cho_thue', type: 'decimal', precision: 12, scale: 2, nullable: true })
  price?: number;

  @Column({ name: 'dia_chi', type: 'text', nullable: true })
  address?: string;

  @Column({ name: 'trang_thai', type: 'varchar', default: PostStatus.ACTIVE })
  status: PostStatus;

  @Column({ name: 'tac_gia_id', type: 'uuid' })
  authorId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'tac_gia_id' })
  author: User;

  @Column({ name: 'to_chuc_id', type: 'uuid', nullable: true })
  organizationId: string;

  @ManyToOne(() => Organization)
  @JoinColumn({ name: 'to_chuc_id' })
  organization: Organization;

  @CreateDateColumn({ name: 'ngay_tao' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'ngay_cap_nhat' })
  updatedAt: Date;
}
