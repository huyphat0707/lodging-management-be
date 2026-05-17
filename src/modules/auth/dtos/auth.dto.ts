import { IsEmail, IsString, MinLength, IsOptional, IsPhoneNumber, IsIn } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { UserRole } from 'src/modules/users/entities/user.entity';

export class RegisterDto {
  @ApiProperty({ example: 'Nguyễn Văn A', description: 'Họ và tên người dùng' })
  @IsString()
  fullName: string;

  @ApiProperty({ example: 'user@example.com', description: 'Email address' })
  @IsEmail()
  email: string;

  @ApiPropertyOptional({ example: '+84901234567', description: 'Số điện thoại định dạng quốc tế' })
  @IsOptional()
  @IsPhoneNumber('VN')
  phone?: string;

  @ApiProperty({ example: 'password123', description: 'Mật khẩu (tối thiểu 8 ký tự)' })
  @IsString()
  @MinLength(8, { message: 'Mật khẩu phải có ít nhất 8 ký tự' })
  password: string;

  @ApiProperty({ example: 'password123', description: 'Xác nhận mật khẩu' })
  @IsString()
  confirmPassword: string;

  @ApiPropertyOptional({ example: 'Boarding', description: 'Loại cư trú ưu tiên: Boarding, Hotel, Homestay' })
  @IsOptional()
  @IsString()
  propertyType?: string;

  @ApiProperty({ example: 'user', description: 'Vai trò: user, admin, staff, property_owner, hoặc accountant' })
  @IsString()
  @IsIn([UserRole.USER, UserRole.ADMIN, UserRole.STAFF, UserRole.PROPERTY_OWNER, UserRole.ACCOUNTANT], { 
    message: 'Vai trò không hợp lệ.' 
  })
  role: string;
}

export class LoginDto {
  @ApiProperty({ example: 'user@example.com', description: 'Địa chỉ email' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123', description: 'User password' })
  @IsString()
  password: string;
}

export class VerifyEmailDto {
  @ApiProperty({ example: 'user@example.com', description: 'Email address' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '123456', description: '6-digit verification code' })
  @IsString()
  code: string;
}

export class VerifyPhoneDto {
  @ApiProperty({ example: '+84901234567', description: 'Phone number' })
  @IsPhoneNumber('VN')
  phone: string;

  @ApiProperty({ example: '123456', description: '6-digit verification code' })
  @IsString()
  code: string;
}

export class ResendVerificationCodeDto {
  @ApiPropertyOptional({ example: 'user@example.com' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ example: '+84901234567' })
  @IsOptional()
  @IsPhoneNumber('VN')
  phone?: string;
}

export class ResetPasswordDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string;
}

export class ConfirmResetPasswordDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '123456', description: 'Reset code from email' })
  @IsString()
  code: string;

  @ApiProperty({ example: 'newpassword123', description: 'New password' })
  @IsString()
  @MinLength(8, { message: 'Mật khẩu phải có ít nhất 8 ký tự' })
  newPassword: string;

  @ApiProperty({ example: 'newpassword123' })
  @IsString()
  confirmPassword: string;
}

export class RefreshTokenDto {
  @ApiProperty({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })
  @IsString()
  refreshToken: string;
}

export class ChangePasswordDto {
  @ApiProperty({ example: 'currentpassword123' })
  @IsString()
  @MinLength(8)
  currentPassword: string;

  @ApiProperty({ example: 'newpassword123' })
  @IsString()
  @MinLength(8)
  newPassword: string;

  @ApiProperty({ example: 'newpassword123' })
  @IsString()
  confirmPassword: string;
}

export class AuthResponseDto {
  @ApiProperty({ example: 'uuid-string' })
  id: string;

  @ApiProperty({ example: 'user@example.com' })
  email: string;

  @ApiProperty({ example: 'Nguyen Van A' })
  fullName: string;

  @ApiProperty({ example: 'eyJhbGci...' })
  accessToken: string;

  @ApiProperty({ example: 'eyJhbGci...' })
  refreshToken: string;

  @ApiProperty({ example: 3600, description: 'Expires in seconds' })
  expiresIn: number;
}

export class TokenPayloadDto {
  @ApiProperty({ example: 'uuid-string' })
  sub: string;

  @ApiProperty({ example: 'user@example.com' })
  email: string;

  @ApiProperty({ example: ['ADMIN', 'USER'] })
  roles: string[];

  @ApiProperty({ example: ['property.read', 'property.write'] })
  permissions: string[];

  @ApiPropertyOptional({ example: 'uuid-org-id' })
  organizationId?: string;

  @ApiPropertyOptional()
  iat?: number;

  @ApiPropertyOptional()
  exp?: number;
}
