import { Injectable, BadRequestException, UnauthorizedException, ConflictException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../../users/services/users.service';
import {
  RegisterDto,
  LoginDto,
  VerifyEmailDto,
  RefreshTokenDto,
  ChangePasswordDto,
  ConfirmResetPasswordDto,
} from '../dtos/auth.dto';
import * as bcrypt from 'bcrypt';
import { User, UserStatus, AuthMethod, UserRole } from '../../users/entities/user.entity';
import { OrganizationsService } from '../../organizations/services/organizations.service';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private usersService: UsersService,
    private configService: ConfigService,
    private organizationsService: OrganizationsService,
  ) { }

  async register(registerDto: RegisterDto) {
    const { email, password, confirmPassword, fullName, phone, propertyType, role } = registerDto;

    // Validate password match
    if (password !== confirmPassword) {
      throw new BadRequestException('Mật khẩu không khớp');
    }

    // Check if user exists
    const existingUser = await this.usersService.findByEmail(email);
    if (existingUser) {
      throw new ConflictException('Email đã được đăng ký');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await this.usersService.create({
      email,
      fullName,
      password: hashedPassword,
      phone,
      authMethod: phone ? AuthMethod.PHONE : AuthMethod.EMAIL,
    });

    // Create organization for the user
    const organization = await this.organizationsService.create(user.id, {
      name: `${fullName}'s Organization`,
      email: email,
      phone: phone,
    } as any);

    // Update user with organizationId and verified status and property type
    const updatedUser = await this.usersService.updateProfile(user.id, {
      organizationId: organization.id,
      emailVerified: true,
      preferredPropertyType: propertyType,
      role: (role as UserRole) || UserRole.USER,
    });

    // Generate tokens
    const tokens = this.generateTokens(updatedUser);

    return {
      message: 'Đăng ký thành công',
      ...tokens,
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        phone: updatedUser.phone,
        full_name: updatedUser.fullName,
        organization_id: updatedUser.organizationId,
        property_type: updatedUser.preferredPropertyType,
        roles: [updatedUser.role], // Keep as array for consistency
      },
    };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Find user
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Email hoặc mật khẩu không chính xác');
    }

    // Check status
    if (user.status === UserStatus.BANNED) {
      throw new UnauthorizedException('Tài khoản đã bị khóa');
    }

    if (user.status === UserStatus.SUSPENDED) {
      throw new UnauthorizedException(
        `Tài khoản bị khóa đến ${user.suspendedUntil}`,
      );
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Email hoặc mật khẩu không chính xác');
    }

    // Check if email verified (optional - based on your requirement)
    if (!user.emailVerified && !user.phoneVerified) {
      return {
        message: 'Vui lòng xác thực email trước',
        user: {
          id: user.id,
          email: user.email,
        },
        requiresVerification: true,
      };
    }

    // Generate tokens
    const tokens = this.generateTokens(user);

    // Update last login
    await this.usersService.updateLastLogin(user.id);

    return {
      ...tokens,
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        full_name: user.fullName,
        organization_id: user.organizationId,
        property_type: user.preferredPropertyType,
        roles: [user.role], // Keep as array for consistency
      },
    };
  }

  async verifyEmail(verifyEmailDto: VerifyEmailDto) {
    const { email, code } = verifyEmailDto;

    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // Verify code (in real app, check with Redis or DB)
    if (user.verificationCode !== code) {
      throw new BadRequestException('Mã xác thực không chính xác');
    }

    // Mark email as verified
    await this.usersService.verifyEmail(user.id);

    const tokens = this.generateTokens(user);

    return {
      ...tokens,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
      },
    };
  }

  async sendVerificationCode(email: string, phone?: string) {
    const code = this.generateVerificationCode();

    // Store code in Redis (implement this with your cache service)
    // For now, we'll store in DB
    await this.usersService.saveVerificationCode(email, code);

    // Send via email or SMS
    // TODO: Implement email/SMS service
    console.log(
      `Verification code for ${email || phone}: ${code}`,
    );

    return { message: 'Mã xác thực đã được gửi' };
  }

  async refreshToken(refreshTokenDto: RefreshTokenDto) {
    const { refreshToken } = refreshTokenDto;

    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      });

      const user = await this.usersService.findById(payload.sub);
      if (!user) {
        throw new UnauthorizedException('Người dùng không tồn tại');
      }

      return this.generateTokens(user);
    } catch (error) {
      throw new UnauthorizedException('Refresh token không hợp lệ');
    }
  }

  async changePassword(userId: string, changePasswordDto: ChangePasswordDto) {
    const { currentPassword, newPassword, confirmPassword } = changePasswordDto;

    if (newPassword !== confirmPassword) {
      throw new BadRequestException('Mật khẩu mới không khớp');
    }

    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new UnauthorizedException('Người dùng không tồn tại');
    }

    const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Mật khẩu hiện tại không chính xác');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await this.usersService.updatePassword(userId, hashedPassword);

    return { message: 'Đổi mật khẩu thành công' };
  }

  async resetPassword(email: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      // For security, don't reveal if email exists
      return { message: 'Nếu email tồn tại, mã đặt lại mật khẩu sẽ được gửi' };
    }

    const resetCode = this.generateVerificationCode();
    await this.usersService.saveVerificationCode(email, resetCode);

    // TODO: Send reset email
    console.log(`Password reset code for ${email}: ${resetCode}`);

    return { message: 'Mã đặt lại mật khẩu đã được gửi vào email' };
  }

  async confirmResetPassword(confirmResetPasswordDto: ConfirmResetPasswordDto) {
    const { email, code, newPassword, confirmPassword } = confirmResetPasswordDto;

    if (newPassword !== confirmPassword) {
      throw new BadRequestException('Mật khẩu không khớp');
    }

    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Người dùng không tồn tại');
    }

    if (user.verificationCode !== code) {
      throw new BadRequestException('Mã đặt lại mật khẩu không hợp lệ');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await this.usersService.updatePassword(user.id, hashedPassword);

    return { message: 'Đặt lại mật khẩu thành công' };
  }

  private generateTokens(user: User) {
    // Prepare roles and permissions for token
    const roles = user.roles?.map(r => r.name) || [];
    const permissions = Array.from(new Set(
      user.roles?.flatMap(r => r.permissions?.map(p => p.name) || []) || []
    ));

    const payload = {
      sub: user.id,
      email: user.email,
      roles,
      organizationId: user.organizationId,
    };

    const accessToken = this.jwtService.sign(payload, {
      secret: this.configService.get<string>('JWT_SECRET'),
      expiresIn: this.configService.get<any>('JWT_EXPIRATION', '1h'),
    });

    const refreshToken = this.jwtService.sign(payload, {
      secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      expiresIn: this.configService.get<any>('JWT_REFRESH_EXPIRATION', '7d'),
    });

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
      expires_in: 3600,
    };
  }

  private generateVerificationCode(): string {
    return Math.random().toString().substring(2, 8);
  }

  validateToken(token: string) {
    try {
      return this.jwtService.verify(token, {
        secret: this.configService.get<string>('JWT_SECRET'),
      });
    } catch (error) {
      throw new UnauthorizedException('Token không hợp lệ');
    }
  }
}
