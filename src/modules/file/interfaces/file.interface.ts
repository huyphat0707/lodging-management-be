export interface IUploadService {
  uploadFile(
    file: Express.Multer.File,
    path: string,
    ownerData?: { owner_id: string; owner_type: string },
  ): Promise<string>;
  deleteFile(fileUrl: string): Promise<void>;
}