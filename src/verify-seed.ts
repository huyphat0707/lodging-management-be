import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './modules/users/entities/user.entity';
import { Role } from './modules/access-control/entities/role.entity';
import { Permission } from './modules/access-control/entities/permission.entity';
import { Organization } from './modules/organizations/entities/organization.entity';
import { Repository } from 'typeorm';

async function verify() {
  const appContext = await NestFactory.createApplicationContext(AppModule);
  
  const userRepo = appContext.get<Repository<User>>(getRepositoryToken(User));
  const roleRepo = appContext.get<Repository<Role>>(getRepositoryToken(Role));
  const permRepo = appContext.get<Repository<Permission>>(getRepositoryToken(Permission));
  const orgRepo = appContext.get<Repository<Organization>>(getRepositoryToken(Organization));

  const users = await userRepo.find();
  console.log(`Total Users: ${users.length}`);
  users.forEach(u => console.log(`- ${u.email} (Role: ${u.role}, Org: ${u.organizationId || 'none'})`));

  const roles = await roleRepo.find({ relations: ['permissions'] });
  console.log(`\nTotal Roles: ${roles.length}`);
  roles.forEach(r => console.log(`- ${r.name}: ${r.permissions?.length || 0} permissions`));

  const permissions = await permRepo.count();
  console.log(`Total Permissions: ${permissions}`);

  const orgs = await orgRepo.find();
  console.log(`\nTotal Organizations: ${orgs.length}`);
  orgs.forEach(o => console.log(`- ${o.name} (Owner: ${o.ownerId})`));

  await appContext.close();
}

verify();
