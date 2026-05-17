import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LocalUploadService } from './upload.local.service';
import { S3UploadService } from './upload.s3.service';
import { IUploadService } from '../interfaces/file.interface';
import { FileEntity } from '../entities/file.entity';

@Injectable()
export class UploadService implements IUploadService {
  private provider: IUploadService;

  constructor(
    private local: LocalUploadService,
    private s3: S3UploadService,
    @InjectRepository(FileEntity)
    private readonly fileRepo: Repository<FileEntity>,
  ) {
    this.provider = process.env.UPLOAD_DRIVER === 's3' ? this.s3 : this.local;
  }

  async uploadFile(
    file: Express.Multer.File,
    folder: string,
    ownerData?: { owner_id: string; owner_type: string },
  ): Promise<string> {
    const fileUrl = await this.provider.uploadFile(file, folder);

    try {
      await this.fileRepo.save({
        url: fileUrl,
        filename: file.originalname,
        mimetype: file.mimetype || 'application/octet-stream',
        size: file.size,
        owner_id: ownerData?.owner_id,
        owner_type: ownerData?.owner_type,
      });
    } catch (error) {
      console.error('Lỗi khi lưu metadata file vào database:', error);
    }

    return fileUrl;
  }

  async deleteFile(url: string): Promise<void> {
    return this.provider.deleteFile(url);
  }
}
