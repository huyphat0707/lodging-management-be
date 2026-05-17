import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, In } from 'typeorm';
import { Property } from '../../properties/entities/property.entity';
import { Room, RoomStatus } from '../../rooms/entities/room.entity';
import { Tenant } from '../../tenants/entities/tenant.entity';
import { Invoice, InvoiceStatus } from '../../invoices/entities/invoice.entity';
import { OperationalTask, TaskStatus } from '../../tasks/entities/task.entity';
import { Booking } from '../../bookings/entities/booking.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Property)
    private readonly propertyRepository: Repository<Property>,
    @InjectRepository(Room)
    private readonly roomRepository: Repository<Room>,
    @InjectRepository(Tenant)
    private readonly tenantRepository: Repository<Tenant>,
    @InjectRepository(Invoice)
    private readonly invoiceRepository: Repository<Invoice>,
    @InjectRepository(OperationalTask)
    private readonly taskRepository: Repository<OperationalTask>,
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
  ) {}

  async getStats(organizationId: string, propertyType?: string) {
    const whereOrg: any = { organizationId };
    
    // Base property filter if propertyType is provided
    let propertyIds: string[] = [];
    if (propertyType) {
      const properties = await this.propertyRepository.find({
        where: { organizationId, type: propertyType as any },
        select: ['id'],
      });
      propertyIds = properties.map(p => p.id);
      
      // If no properties of this type, return zeros
      if (propertyIds.length === 0) {
        return {
          overview: { properties: 0, rooms: 0, tenants: 0, occupancyRate: 0 },
          revenue: { thisMonth: 0, currency: 'VND' },
          operations: { pendingTasks: 0, overdueInvoices: 0 },
        };
      }
    }

    const roomWhere: any = { organizationId };
    const tenantWhere: any = { organizationId };
    const taskWhere: any = { organizationId, status: TaskStatus.TODO };
    const invoiceWhere: any = { organizationId, status: InvoiceStatus.OVERDUE };

    if (propertyIds.length > 0) {
      roomWhere.propertyId = In(propertyIds);
      tenantWhere.propertyId = In(propertyIds);
      taskWhere.propertyId = In(propertyIds);
      invoiceWhere.propertyId = In(propertyIds);
    }

    const [
      propertyCount,
      roomStats,
      tenantCount,
      pendingTasks,
      overdueInvoices,
    ] = await Promise.all([
      this.propertyRepository.count({ where: propertyType ? { organizationId, type: propertyType as any } : { organizationId } }),
      this.roomRepository.find({ where: roomWhere }),
      this.tenantRepository.count({ where: tenantWhere }),
      this.taskRepository.count({ where: taskWhere }),
      this.invoiceRepository.count({ where: invoiceWhere }),
    ]);

    const totalRooms = roomStats.length;
    const occupiedRooms = roomStats.filter(r => r.status === RoomStatus.OCCUPIED).length;
    const occupancyRate = totalRooms > 0 ? (occupiedRooms / totalRooms) * 100 : 0;

    // Revenue this month
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const invoiceQueryWhere: any = {
      organizationId,
      status: InvoiceStatus.PAID,
      issueDate: Between(startOfMonth, endOfMonth),
    };
    if (propertyIds.length > 0) {
      invoiceQueryWhere.propertyId = In(propertyIds);
    }

    const paidInvoices = await this.invoiceRepository.find({
      where: invoiceQueryWhere,
    });

    const monthlyRevenue = paidInvoices.reduce((sum, inv) => sum + Number(inv.totalAmount), 0);

    return {
      overview: {
        properties: propertyCount,
        rooms: totalRooms,
        tenants: tenantCount,
        occupancyRate: Math.round(occupancyRate * 100) / 100,
      },
      revenue: {
        thisMonth: monthlyRevenue,
        currency: 'VND',
      },
      operations: {
        pendingTasks,
        overdueInvoices,
      },
    };
  }

  async getRevenueReport(organizationId: string, startDate: Date, endDate: Date) {
    const invoices = await this.invoiceRepository.find({
      where: {
        organizationId,
        status: InvoiceStatus.PAID,
        issueDate: Between(startDate, endDate),
      },
      relations: ['property'],
    });

    // Group by property
    const reportByProperty = invoices.reduce((acc, inv) => {
      const propId = inv.propertyId;
      const propName = inv.property?.name || 'Unknown';
      
      if (!acc[propId]) {
        acc[propId] = { propertyId: propId, propertyName: propName, total: 0, count: 0 };
      }
      
      acc[propId].total += Number(inv.totalAmount);
      acc[propId].count += 1;
      return acc;
    }, {});

    return {
      startDate,
      endDate,
      totalRevenue: invoices.reduce((sum, inv) => sum + Number(inv.totalAmount), 0),
      byProperty: Object.values(reportByProperty),
    };
  }
}
