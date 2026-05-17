import { BadRequestException, Controller, HttpStatus, Post, Query, Req, UploadedFile, UseInterceptors } from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { ApiBody, ApiConsumes, ApiOperation, ApiQuery, ApiResponse, ApiTags } from "@nestjs/swagger";
import { UploadService } from "../services/upload.service";
import { FileType } from "../enums/file-type";
import { Public } from "../../../common/decorators/public.decorator";

@ApiTags('Files')
@Controller('files')
export class FileController {
  constructor(
    private readonly uploadService: UploadService,
  ) { }

  /**
   * Upload a file or image for any kind of object/entity.
   * Pass the object type via the query param (?type=PRODUCTS|USERS|...) to determine the target folder.
   * If the type is not provided, it defaults to "OTHER".
   */
  @Public()
  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 20 * 1024 * 1024 }, // 20MB limit
      fileFilter: (req, file, cb) => {
        cb(null, true);
      },
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload files or images for any type of entity/object' })
  @ApiQuery({
    name: 'type',
    required: false,
    description: "Type of entity the file belongs to (PRODUCTS/USERS/...)",
    enum: FileType,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    schema: {
      example: {
        url: 'uploads/thumb.jpg',
        filename: 'thumb.jpg',
        mimetype: 'image/jpeg',
        size: 102400,
      },
    },
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        }
      }
    }
  })
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Req() req,
    @Query('type') type: FileType = FileType.OTHER,
  ) {
    if (!file) {
      throw new BadRequestException('Tệp đính kèm là bắt buộc');
    }

    const ownerType = (type || 'OTHER').toUpperCase();

    const savedFileUrl = await this.uploadService.uploadFile(file, ownerType.toLowerCase(), {
      owner_id: req.user?.id || '',
      owner_type: ownerType,
    });

    return savedFileUrl;
  }
}