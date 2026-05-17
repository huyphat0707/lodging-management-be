import { Options as MulterOptions } from 'multer';

export const multerConfig: MulterOptions = {
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    cb(null, true);
  },
};
