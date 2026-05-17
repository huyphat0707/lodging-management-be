import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserStatus, UserRole } from '../entities/user.entity';
import { CreateUserDto, UpdateUserProfileDto, AdminGetUsersFilterDto } from '../dtos/user.dto';
import { assertFound } from '../../../common/utils/assert';
import { RolesService } from '../../access-control/services/roles.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly rolesService: RolesService,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const user = this.userRepository.create({
      ...createUserDto,
      status: UserStatus.ACTIVE,
      role: UserRole.USER,
      emailVerified: false,
      phoneVerified: false,
    });

    // Default role: USER
    const defaultRole = await this.rolesService.findRoleByName('USER');
    if (defaultRole) {
      user.roles = [defaultRole];
    }

    return this.userRepository.save(user);
  }

  async findById(id: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { id },
      relations: ['roles', 'roles.permissions'],
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email },
      relations: ['roles', 'roles.permissions'],
    });
  }

  async findByPhone(phone: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { phone },
    });
  }

  async findAll(
    filters: AdminGetUsersFilterDto = {},
  ) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const query = this.userRepository.createQueryBuilder('user');

    if (filters.search) {
      query.where(
        '(user.email ILIKE :search OR user.fullName ILIKE :search)',
        { search: `%${filters.search}%` },
      );
    }

    if (filters.status) {
      query.andWhere('user.status = :status', { status: filters.status });
    }

    if (filters.role) {
      query.andWhere('user.role = :role', { role: filters.role });
    }

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async updatePassword(userId: string, hashedPassword: string): Promise<void> {
    await this.userRepository.update(userId, {
      password: hashedPassword,
    });
  }

  async saveVerificationCode(email: string, code: string): Promise<void> {
    await this.userRepository.update(
      { email },
      {
        verificationCode: code,
      },
    );
  }

  async verifyEmail(userId: string): Promise<void> {
    await this.userRepository.update(userId, {
      emailVerified: true,
      verificationCode: null,
    } as any);
  }

  async verifyPhone(userId: string): Promise<void> {
    await this.userRepository.update(userId, {
      phoneVerified: true,
      verificationCode: null,
    } as any);
  }

  async updateLastLogin(userId: string, ip?: string): Promise<void> {
    await this.userRepository.update(userId, {
      lastLoginAt: new Date(),
      lastLoginIp: ip,
    });
  }

  async suspendUser(
    userId: string,
    reason: string,
    untilDate?: Date,
  ): Promise<void> {
    await this.userRepository.update(userId, {
      status: UserStatus.SUSPENDED,
      isSuspended: true,
      suspensionReason: reason,
      suspendedUntil: untilDate,
    });
  }

  async unsuspendUser(userId: string): Promise<void> {
    await this.userRepository.update(userId, {
      status: UserStatus.ACTIVE,
      isSuspended: false,
      suspensionReason: null,
      suspendedUntil: null,
    } as any);
  }

  async banUser(userId: string, reason: string): Promise<void> {
    await this.userRepository.update(userId, {
      status: UserStatus.BANNED,
      suspensionReason: reason,
    });
  }

  async updateProfile(userId: string, updateData: UpdateUserProfileDto | Partial<User>): Promise<User> {
    await this.userRepository.update(userId, updateData);
    const user = await this.findById(userId);
    return assertFound(user, 'Người dùng');
  }

  async deleteUser(userId: string): Promise<void> {
    await this.userRepository.delete(userId);
  }

  async setOrganization(userId: string, organizationId: string): Promise<void> {
    await this.userRepository.update(userId, { organizationId });
  }
}
