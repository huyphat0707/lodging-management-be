import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CommunityPost, PostStatus } from '../entities/post.entity';
import { CreatePostDto, UpdatePostDto, FilterPostDto } from '../dtos/post.dto';

@Injectable()
export class CommunityService {
  constructor(
    @InjectRepository(CommunityPost)
    private readonly postRepository: Repository<CommunityPost>,
  ) {}

  async create(userId: string, organizationId: string, createDto: CreatePostDto): Promise<CommunityPost> {
    const post = this.postRepository.create({
      ...createDto,
      authorId: userId,
      organizationId,
      status: PostStatus.ACTIVE,
    });
    return this.postRepository.save(post);
  }

  async findAll(filters: FilterPostDto) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const query = this.postRepository.createQueryBuilder('post')
      .leftJoinAndSelect('post.author', 'author')
      .leftJoinAndSelect('post.organization', 'organization')
      .where('post.status = :status', { status: PostStatus.ACTIVE });

    if (filters.type) {
      query.andWhere('post.type = :type', { type: filters.type });
    }

    if (filters.search) {
      query.andWhere('(post.title ILIKE :search OR post.content ILIKE :search)', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('post.createdAt', 'DESC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async findById(id: string): Promise<CommunityPost> {
    const post = await this.postRepository.findOne({
      where: { id },
      relations: ['author', 'organization'],
    });
    if (!post) {
      throw new NotFoundException('Bài đăng không tồn tại');
    }
    return post;
  }

  async update(id: string, userId: string, updateDto: UpdatePostDto): Promise<CommunityPost> {
    const post = await this.findById(id);
    
    if (post.authorId !== userId) {
      throw new ForbiddenException('Bạn không có quyền chỉnh sửa bài đăng này');
    }

    await this.postRepository.update(id, updateDto);
    return this.findById(id);
  }

  async delete(id: string, userId: string): Promise<void> {
    const post = await this.findById(id);
    
    if (post.authorId !== userId) {
      throw new ForbiddenException('Bạn không có quyền xóa bài đăng này');
    }

    await this.postRepository.delete(id);
  }

  async findMyPosts(userId: string) {
    return this.postRepository.find({
      where: { authorId: userId },
      order: { createdAt: 'DESC' },
    });
  }
}
