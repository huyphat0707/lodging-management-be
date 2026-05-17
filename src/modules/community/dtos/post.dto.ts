import { IsString, IsEnum, IsOptional, IsArray, IsNumber, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PostType, PostStatus } from '../entities/post.entity';

export class CreatePostDto {
  @ApiProperty({ example: 'Cho thuê phòng trọ giá rẻ' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'Phòng rộng 20m2, đầy đủ tiện nghi...' })
  @IsString()
  content: string;

  @ApiProperty({ enum: PostType, example: PostType.RENTAL })
  @IsEnum(PostType)
  type: PostType;

  @ApiPropertyOptional({ example: ['https://image1.jpg'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];

  @ApiPropertyOptional({ example: 3500000 })
  @IsOptional()
  @IsNumber()
  price?: number;

  @ApiPropertyOptional({ example: '123 Đường ABC, Quận 1' })
  @IsOptional()
  @IsString()
  address?: string;
}

export class UpdatePostDto extends CreatePostDto {
  @ApiPropertyOptional({ enum: PostStatus })
  @IsOptional()
  @IsEnum(PostStatus)
  status?: PostStatus;
}

export class FilterPostDto {
  @IsOptional()
  @IsEnum(PostType)
  type?: PostType;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsNumber()
  page?: number;

  @IsOptional()
  @IsNumber()
  limit?: number;
}
