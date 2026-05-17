import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardController } from './controllers/dashboard.controller';
import { DashboardService } from './services/dashboard.service';
import { Property } from '../properties/entities/property.entity';
import { Room } from '../rooms/entities/room.entity';
import { Tenant } from '../tenants/entities/tenant.entity';
import { Invoice } from '../invoices/entities/invoice.entity';
import { OperationalTask } from '../tasks/entities/task.entity';
import { Booking } from '../bookings/entities/booking.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Property,
      Room,
      Tenant,
      Invoice,
      OperationalTask,
      Booking,
    ]),
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class AnalyticsModule {}
