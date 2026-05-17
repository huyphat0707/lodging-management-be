import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';
import { Province } from './province.entity';

@Entity('quoc_gia')
@Index('idx_country_code', ['code'], { unique: true })
export class Country {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'ma', type: 'varchar', length: 10, unique: true, comment: 'Country code (e.g., VN, US)' })
  code: string;

  @Column({ name: 'ten', type: 'varchar', length: 255, comment: 'Country name' })
  name: string;

  @Column({ name: 'ten_tieng_anh', type: 'varchar', length: 255, nullable: true, comment: 'Country name in English' })
  nameEn: string;

  @Column({ name: 'dien_tich', type: 'int', nullable: true, comment: 'Area in km²' })
  area: number;

  @Column({ name: 'dan_so', type: 'bigint', nullable: true, comment: 'Population' })
  population: number;

  @CreateDateColumn({ name: 'ngay_tao', comment: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'ngay_cap_nhat', comment: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => Province, (province) => province.country, { cascade: true })
  provinces: Province[];
}
