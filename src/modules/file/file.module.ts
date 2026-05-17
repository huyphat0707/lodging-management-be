import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UploadService } from './services/upload.service';
import { LocalUploadService } from './services/upload.local.service';
import { S3UploadService } from './services/upload.s3.service';
import { FileEntity } from './entities/file.entity';
import { FileController } from './controllers';

@Module({
  imports: [TypeOrmModule.forFeature([FileEntity])],
  controllers: [FileController],
  providers: [UploadService, LocalUploadService, S3UploadService],
  exports: [UploadService],
})
export class UploadModule {}