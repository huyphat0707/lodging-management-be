import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { IUploadService } from '../interfaces/file.interface';

@Injectable()
export class LocalUploadService implements IUploadService {
  async uploadFile(file: Express.Multer.File, folder: string): Promise<string> {
    const uploadDir = path.join(process.cwd(), 'uploads', folder);

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const fileName = `${Date.now()}-${file.originalname}`;
    const filePath = path.join(uploadDir, fileName);
    fs.writeFileSync(filePath, file.buffer);

    return `/uploads/${folder}/${fileName}`;
  }

  async deleteFile(url: string): Promise<void> {
    const filePath = path.join(process.cwd(), url);

    if (fs.existsSync(filePath)) fs.rmSync(filePath);
  }
}
