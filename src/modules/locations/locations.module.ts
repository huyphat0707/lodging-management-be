import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Country } from './entities/country.entity';
import { Province } from './entities/province.entity';
import { District } from './entities/district.entity';
import { LocationsService } from './services/locations.service';
import { LocationsController } from './controllers/locations.controller';
import { LocationsSeeder } from './seeders/locations.seeder';

@Module({
  imports: [TypeOrmModule.forFeature([Country, Province, District])],
  controllers: [LocationsController],
  providers: [LocationsService, LocationsSeeder],
  exports: [LocationsService, LocationsSeeder],
})
export class LocationsModule {}
