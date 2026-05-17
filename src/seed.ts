import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole, UserStatus, AuthMethod } from './modules/users/entities/user.entity';
import { Organization, OrganizationStatus } from './modules/organizations/entities/organization.entity';
import { RolesService } from './modules/access-control/services/roles.service';
import { LocationsSeeder } from './modules/locations/seeders/locations.seeder';
import { PropertiesSeeder } from './modules/properties/seeders/properties.seeder';
import * as bcrypt from 'bcrypt';

async function bootstrap() {
  const logger = new Logger('Seeder');
  logger.log('Seeding process started...');

  const appContext = await NestFactory.createApplicationContext(AppModule);
  
  try {
    // Roles & Permissions are auto-seeded via RolesService.onModuleInit()
    const rolesService = appContext.get(RolesService);
    const roles = await rolesService.findAllRoles();
    logger.log(`✅ ${roles.length} roles seeded`);

    // Seed demo admin user
    const userRepo = appContext.get<Repository<User>>(getRepositoryToken(User));
    const orgRepo = appContext.get<Repository<Organization>>(getRepositoryToken(Organization));

    const existingAdmin = await userRepo.findOne({ where: { email: 'admin@lodging.com' } });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      
      // Create admin user
      const adminUser = userRepo.create({
        email: 'admin@lodging.com',
        fullName: 'System Admin',
        password: hashedPassword,
        phone: '+84901234567',
        role: UserRole.ADMIN,
        status: UserStatus.ACTIVE,
        emailVerified: true,
        authMethod: AuthMethod.EMAIL,
      });
      
      const adminRole = await rolesService.findRoleByName('SUPER_ADMIN');
      if (adminRole) {
        adminUser.roles = [adminRole];
      }
      
      const savedAdmin = await userRepo.save(adminUser);

      // Create demo organization
      const demoOrg = orgRepo.create({
        name: 'Demo Property Management',
        address: '12 Nguyen Hue, Da Nang',
        phone: '+84901234567',
        email: 'admin@lodging.com',
        ownerId: savedAdmin.id,
        status: OrganizationStatus.ACTIVE,
      });
      const savedOrg = await orgRepo.save(demoOrg);

      // Link admin to organization
      await userRepo.update(savedAdmin.id, { organizationId: savedOrg.id });

      logger.log(`✅ Admin user created: admin@lodging.com / admin123`);
      logger.log(`✅ Demo organization created: ${savedOrg.name}`);
    } else {
      logger.log('ℹ️ Admin user already exists, skipping...');
    }

    // Seed Vietnamese locations (tỉnh thành & quận huyện)
    const locationsSeeder = appContext.get(LocationsSeeder);
    await locationsSeeder.seed();
    logger.log('✅ Vietnamese locations data seeded');

    // Seed sample properties and rooms
    const propertiesSeeder = appContext.get(PropertiesSeeder);
    await propertiesSeeder.seed();
    logger.log('✅ Sample properties and rooms seeded');

    logger.log('✨ Seeding process finished successfully!');
  } catch (error) {
    logger.error('Seeding process failed:', error);
    throw error;
  } finally {
    await appContext.close();
  }
}

bootstrap();
