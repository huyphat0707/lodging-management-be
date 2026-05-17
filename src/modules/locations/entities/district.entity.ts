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
import { Province } from './province.entity';

@Entity('quan_huyen')
@Index('idx_district_province', ['provinceId'])
@Index('idx_district_code', ['code'])
export class District {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tinh_thanh_id', type: 'uuid', comment: 'Province ID' })
  provinceId: string;

  @Column({ name: 'ma', type: 'varchar', length: 10, comment: 'District code' })
  code: string;

  @Column({ name: 'ten', type: 'varchar', length: 255, comment: 'District name' })
  name: string;

  @Column({ name: 'ten_tieng_anh', type: 'varchar', length: 255, nullable: true, comment: 'District name in English' })
  nameEn: string;

  @Column({ name: 'loai', type: 'varchar', length: 50, nullable: true, comment: 'Type: District, Town, etc.' })
  type: string;

  @Column({ name: 'lat', type: 'decimal', precision: 10, scale: 7, nullable: true, comment: 'Latitude' })
  latitude: number;

  @Column({ name: 'lng', type: 'decimal', precision: 10, scale: 7, nullable: true, comment: 'Longitude' })
  longitude: number;

  @CreateDateColumn({ name: 'ngay_tao', comment: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'ngay_cap_nhat', comment: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => Province, (province) => province.districts, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tinh_thanh_id' })
  province: Province;
}
