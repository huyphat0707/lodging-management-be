import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Property } from './entities/property.entity';
import { PropertiesService } from './services/properties.service';
import { PropertiesController } from './controllers/properties.controller';
import { PropertiesSeeder } from './seeders/properties.seeder';
import { Room } from '../rooms/entities/room.entity';
import { User } from '../users/entities/user.entity';
import { Organization } from '../organizations/entities/organization.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Property, Room, User, Organization])],
  controllers: [PropertiesController],
  providers: [PropertiesService, PropertiesSeeder],
  exports: [PropertiesService, PropertiesSeeder],
})
export class PropertiesModule {}
