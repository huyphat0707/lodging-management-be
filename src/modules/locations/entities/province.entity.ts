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
  ForeignKey,
} from 'typeorm';
import { Country } from './country.entity';
import { District } from './district.entity';

@Entity('tinh_thanh')
@Index('idx_province_country', ['countryId'])
@Index('idx_province_code', ['code'])
export class Province {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'quoc_gia_id', type: 'uuid', comment: 'Country ID' })
  countryId: string;

  @Column({ name: 'ma', type: 'varchar', length: 10, comment: 'Province code' })
  code: string;

  @Column({ name: 'ten', type: 'varchar', length: 255, comment: 'Province name' })
  name: string;

  @Column({ name: 'ten_tieng_anh', type: 'varchar', length: 255, nullable: true, comment: 'Province name in English' })
  nameEn: string;

  @Column({ name: 'loai', type: 'varchar', length: 50, nullable: true, comment: 'Type: Province, City, Special City, etc.' })
  type: string;

  @Column({ name: 'lat', type: 'decimal', precision: 10, scale: 7, nullable: true, comment: 'Latitude' })
  latitude: number;

  @Column({ name: 'lng', type: 'decimal', precision: 10, scale: 7, nullable: true, comment: 'Longitude' })
  longitude: number;

  @CreateDateColumn({ name: 'ngay_tao', comment: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'ngay_cap_nhat', comment: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => Country, (country) => country.provinces, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'quoc_gia_id' })
  country: Country;

  @OneToMany(() => District, (district) => district.province, { cascade: true })
  districts: District[];
}
