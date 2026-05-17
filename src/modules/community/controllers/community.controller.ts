import { Controller, Get, Post, Body, Put, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CommunityService } from '../services/community.service';
import { CreatePostDto, UpdatePostDto, FilterPostDto } from '../dtos/post.dto';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { CurrentOrg } from '../../../common/decorators/current-org.decorator';

@ApiTags('Community')
@Controller('community')
export class CommunityController {
  constructor(private readonly communityService: CommunityService) {}

  @Get('posts')
  @ApiOperation({ summary: 'Lấy danh sách bài đăng cộng đồng' })
  async findAll(@Query() filters: FilterPostDto) {
    return this.communityService.findAll(filters);
  }

  @Get('posts/:id')
  @ApiOperation({ summary: 'Lấy chi tiết bài đăng' })
  async findOne(@Param('id') id: string) {
    return this.communityService.findById(id);
  }

  @Post('posts')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Tạo bài đăng mới' })
  async create(
    @CurrentUser() user: any,
    @CurrentOrg() orgId: string,
    @Body() createDto: CreatePostDto,
  ) {
    return this.communityService.create(user.id, orgId, createDto);
  }

  @Put('posts/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cập nhật bài đăng' })
  async update(
    @Param('id') id: string,
    @CurrentUser() user: any,
    @Body() updateDto: UpdatePostDto,
  ) {
    return this.communityService.update(id, user.id, updateDto);
  }

  @Delete('posts/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Xóa bài đăng' })
  async delete(@Param('id') id: string, @CurrentUser() user: any) {
    return this.communityService.delete(id, user.id);
  }

  @Get('my-posts')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Lấy danh sách bài đăng của tôi' })
  async findMyPosts(@CurrentUser() user: any) {
    return this.communityService.findMyPosts(user.id);
  }
}
