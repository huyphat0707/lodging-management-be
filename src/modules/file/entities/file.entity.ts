import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity({ name: 'tep_tin' })
export class FileEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'duong_dan', type: 'varchar', length: 255 })
  url!: string;

  @Column({ name: 'ten_tep', type: 'varchar', length: 255 })
  filename!: string;

  @Column({ name: 'kieu_mime', type: 'varchar', length: 100 })
  mimetype!: string;

  @Column({ name: 'kich_thuoc', type: 'int' })
  size!: number;

  @Column({ name: 'id_chu_so_huu', type: 'varchar', nullable: true })
  owner_id?: string | null;

  @Column({ name: 'loai_chu_so_huu', type: 'varchar', length: 100, nullable: true })
  owner_type?: string | null;

  @CreateDateColumn({
    name: 'tao_luc',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  created_at!: Date;
}
