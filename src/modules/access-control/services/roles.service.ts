import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from '../entities/role.entity';
import { Permission } from '../entities/permission.entity';

@Injectable()
export class RolesService implements OnModuleInit {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    @InjectRepository(Permission)
    private readonly permissionRepository: Repository<Permission>,
  ) {}

  async onModuleInit() {
    await this.seedPermissionsAndRoles();
  }

  async findAllRoles(): Promise<Role[]> {
    return this.roleRepository.find({ relations: ['permissions'] });
  }

  async findRoleByName(name: string): Promise<Role | null> {
    return this.roleRepository.findOne({ where: { name }, relations: ['permissions'] });
  }

  async findRolesByNames(names: string[]): Promise<Role[]> {
    return this.roleRepository.createQueryBuilder('role')
      .where('role.name IN (:...names)', { names })
      .getMany();
  }

  private async seedPermissionsAndRoles() {
    // 1. Seed Permissions — lodging management specific
    const permissions = [
      // User management
      { name: 'user.read', description: 'Xem thông tin người dùng' },
      { name: 'user.write', description: 'Chỉnh sửa thông tin người dùng' },
      // Organization
      { name: 'organization.manage', description: 'Quản lý tổ chức' },
      // Properties
      { name: 'property.create', description: 'Tạo bất động sản' },
      { name: 'property.read', description: 'Xem bất động sản' },
      { name: 'property.update', description: 'Cập nhật bất động sản' },
      { name: 'property.delete', description: 'Xóa bất động sản' },
      // Rooms
      { name: 'room.create', description: 'Tạo phòng' },
      { name: 'room.read', description: 'Xem phòng' },
      { name: 'room.update', description: 'Cập nhật phòng' },
      { name: 'room.delete', description: 'Xóa phòng' },
      // Tenants
      { name: 'tenant.create', description: 'Tạo người thuê' },
      { name: 'tenant.read', description: 'Xem người thuê' },
      { name: 'tenant.update', description: 'Cập nhật người thuê' },
      { name: 'tenant.delete', description: 'Xóa người thuê' },
      // Contracts
      { name: 'contract.create', description: 'Tạo hợp đồng' },
      { name: 'contract.read', description: 'Xem hợp đồng' },
      { name: 'contract.update', description: 'Cập nhật hợp đồng' },
      { name: 'contract.delete', description: 'Xóa hợp đồng' },
      // Bookings
      { name: 'booking.create', description: 'Tạo đặt phòng' },
      { name: 'booking.read', description: 'Xem đặt phòng' },
      { name: 'booking.update', description: 'Cập nhật đặt phòng' },
      { name: 'booking.delete', description: 'Xóa đặt phòng' },
      // Billing/Invoices
      { name: 'invoice.create', description: 'Tạo hóa đơn' },
      { name: 'invoice.read', description: 'Xem hóa đơn' },
      { name: 'invoice.update', description: 'Cập nhật hóa đơn' },
      { name: 'invoice.delete', description: 'Xóa hóa đơn' },
      // Payments
      { name: 'payment.create', description: 'Tạo thanh toán' },
      { name: 'payment.read', description: 'Xem thanh toán' },
      { name: 'payment.update', description: 'Cập nhật thanh toán' },
      // Services
      { name: 'service.create', description: 'Tạo dịch vụ' },
      { name: 'service.read', description: 'Xem dịch vụ' },
      { name: 'service.update', description: 'Cập nhật dịch vụ' },
      { name: 'service.delete', description: 'Xóa dịch vụ' },
      // Tasks
      { name: 'task.create', description: 'Tạo công việc' },
      { name: 'task.read', description: 'Xem công việc' },
      { name: 'task.update', description: 'Cập nhật công việc' },
      { name: 'task.delete', description: 'Xóa công việc' },
      // Reports & Dashboard
      { name: 'dashboard.read', description: 'Xem dashboard' },
      { name: 'report.read', description: 'Xem báo cáo' },
      // Admin
      { name: 'admin.full', description: 'Toàn quyền quản trị hệ thống' },
    ];

    for (const p of permissions) {
      const exists = await this.permissionRepository.findOne({ where: { name: p.name } });
      if (!exists) {
        await this.permissionRepository.save(this.permissionRepository.create(p));
      }
    }

    // 2. Seed Roles — lodging management specific
    const allPermissions = await this.permissionRepository.find();
    const getPerms = (names: string[]) => allPermissions.filter(p => names.includes(p.name));
    const allNonAdmin = allPermissions.filter(p => p.name !== 'admin.full');

    const roles = [
      {
        name: 'SUPER_ADMIN',
        description: 'Quản trị viên cấp cao hệ thống',
        permissions: allPermissions,
      },
      {
        name: 'ADMIN',
        description: 'Quản trị viên',
        permissions: allNonAdmin,
      },
      {
        name: 'PROPERTY_OWNER',
        description: 'Chủ cơ sở / Quản lý',
        permissions: allNonAdmin,
      },
      {
        name: 'STAFF',
        description: 'Nhân viên vận hành',
        permissions: getPerms([
          'property.read', 'room.read', 'room.update',
          'tenant.read', 'tenant.create', 'tenant.update',
          'contract.read', 'booking.read', 'booking.create', 'booking.update',
          'invoice.read', 'payment.read', 'payment.create',
          'service.read', 'task.read', 'task.create', 'task.update',
          'dashboard.read',
        ]),
      },
      {
        name: 'ACCOUNTANT',
        description: 'Kế toán',
        permissions: getPerms([
          'property.read', 'room.read', 'tenant.read', 'contract.read',
          'invoice.read', 'invoice.create', 'invoice.update',
          'payment.read', 'payment.create', 'payment.update',
          'service.read', 'dashboard.read', 'report.read',
        ]),
      },
      {
        name: 'USER',
        description: 'Người dùng thông thường',
        permissions: getPerms(['user.read', 'user.write']),
      },
    ];

    for (const r of roles) {
      const exists = await this.roleRepository.findOne({ where: { name: r.name } });
      if (!exists) {
        await this.roleRepository.save(this.roleRepository.create(r));
      }
    }

    console.log('🌱 Roles and Permissions seeded successfully (Lodging Management)');
  }
}
