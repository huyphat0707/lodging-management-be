import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Raw } from 'typeorm';
import { Invoice, InvoiceStatus } from '../entities/invoice.entity';
import { InvoiceItem, InvoiceItemType } from '../entities/invoice-item.entity';
import { CreateInvoiceDto, UpdateInvoiceDto, FilterInvoiceDto } from '../dtos/invoice.dto';
import { TenantsService } from '../../tenants/services/tenants.service';
import { RoomsService } from '../../rooms/services/rooms.service';
import { PropertiesService } from '../../properties/services/properties.service';
import { ContractsService } from '../../contracts/services/contracts.service';
import { ContractStatus } from '../../contracts/entities/contract.entity';

@Injectable()
export class InvoicesService {
  constructor(
    @InjectRepository(Invoice)
    private readonly invoiceRepository: Repository<Invoice>,
    @InjectRepository(InvoiceItem)
    private readonly invoiceItemRepository: Repository<InvoiceItem>,
    private readonly tenantsService: TenantsService,
    private readonly roomsService: RoomsService,
    private readonly propertiesService: PropertiesService,
    private readonly contractsService: ContractsService,
  ) {}

  async create(organizationId: string, createDto: CreateInvoiceDto): Promise<Invoice> {
    // Verify all related entities belong to organization
    await this.propertiesService.findById(createDto.propertyId, organizationId);
    await this.roomsService.findById(createDto.roomId, organizationId);
    await this.tenantsService.findById(createDto.tenantId, organizationId);

    const invoice = this.invoiceRepository.create({
      ...createDto,
      organizationId,
      status: createDto.status || InvoiceStatus.UNPAID,
    });
    return this.invoiceRepository.save(invoice);
  }

  async findAll(organizationId: string, filters: FilterInvoiceDto = {}) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const query = this.invoiceRepository.createQueryBuilder('invoice')
      .leftJoinAndSelect('invoice.tenant', 'tenant')
      .leftJoinAndSelect('invoice.room', 'room')
      .leftJoinAndSelect('invoice.property', 'property')
      .where('invoice.organizationId = :organizationId', { organizationId });

    if (filters.propertyId) {
      query.andWhere('invoice.propertyId = :propertyId', { propertyId: filters.propertyId });
    }

    if (filters.status) {
      query.andWhere('invoice.status = :status', { status: filters.status });
    }

    if (filters.search) {
      query.andWhere('(invoice.invoiceNumber ILIKE :search OR tenant.name ILIKE :search)', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('invoice.issueDate', 'DESC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async findById(id: string, organizationId: string): Promise<Invoice> {
    const invoice = await this.invoiceRepository.findOne({
      where: { id, organizationId },
      relations: ['tenant', 'room', 'property', 'items'],
    });
    if (!invoice) {
      throw new NotFoundException('Hóa đơn không tồn tại');
    }
    return invoice;
  }

  async update(id: string, organizationId: string, updateDto: UpdateInvoiceDto): Promise<Invoice> {
    await this.findById(id, organizationId);
    
    // Auto-calculate status if paidAmount changes
    if (updateDto.paidAmount !== undefined || updateDto.totalAmount !== undefined) {
       const current = await this.findById(id, organizationId);
       const total = updateDto.totalAmount ?? Number(current.totalAmount);
       const paid = updateDto.paidAmount ?? Number(current.paidAmount);
       
       if (paid >= total) {
         updateDto.status = InvoiceStatus.PAID;
       } else if (paid > 0) {
         updateDto.status = InvoiceStatus.PARTIALLY_PAID;
       } else {
         updateDto.status = InvoiceStatus.UNPAID;
       }
    }

    await this.invoiceRepository.update({ id, organizationId }, updateDto);
    return this.findById(id, organizationId);
  }

  async delete(id: string, organizationId: string): Promise<void> {
    await this.findById(id, organizationId);
    await this.invoiceRepository.delete({ id, organizationId });
  }

  async updateStatus(id: string, organizationId: string, status: InvoiceStatus): Promise<Invoice> {
    await this.findById(id, organizationId);
    await this.invoiceRepository.update({ id, organizationId }, { status });
    return this.findById(id, organizationId);
  }

  async generateMonthlyInvoices(organizationId: string, propertyId: string, month: string): Promise<number> {
    // month format: YYYY-MM
    // 1. Get all active contracts for this property
    const { data: contracts } = await this.contractsService.findAll(organizationId, {
      propertyId,
      status: ContractStatus.ACTIVE,
      limit: 1000,
    });

    let count = 0;
    for (const contract of contracts) {
      // 2. Check if invoice already exists for this tenant/room/month
      const existing = await this.invoiceRepository.findOne({
        where: {
          organizationId,
          tenantId: contract.tenantId,
          roomId: contract.roomId,
          issueDate: Raw((alias) => `TO_CHAR(${alias}, 'YYYY-MM') = :month`, { month }),
        },
      });

      if (!existing) {
        // 3. Create Draft Invoice
        const invoiceNumber = `INV-${Date.now()}-${contract.room.roomNumber}`;
        const invoice = this.invoiceRepository.create({
          invoiceNumber,
          organizationId,
          tenantId: contract.tenantId,
          roomId: contract.roomId,
          propertyId,
          issueDate: new Date(),
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days later
          totalAmount: Number(contract.monthlyRate),
          status: InvoiceStatus.UNPAID,
          items: [
            {
              name: 'Tiền phòng',
              type: InvoiceItemType.ROOM_RENT,
              quantity: 1,
              unitPrice: contract.monthlyRate,
              amount: contract.monthlyRate,
            },
          ],
        });
        await this.invoiceRepository.save(invoice);
        count++;
      }
    }
    return count;
  }

  async updateMeterReadings(
    id: string,
    organizationId: string,
    readings: { 
      elecOld: number; elecNew: number; 
      waterOld: number; waterNew: number;
    },
  ): Promise<Invoice> {
    const invoice = await this.findById(id, organizationId);
    const room = await this.roomsService.findById(invoice.roomId, organizationId);

    const electricityPrice = room.electricityPrice || 0;
    const waterPrice = room.waterPrice || 0;

    const electricityQty = readings.elecNew - readings.elecOld;
    const waterQty = readings.waterNew - readings.waterOld;

    const electricityAmount = electricityQty * electricityPrice;
    const waterAmount = waterQty * waterPrice;

    // Update main invoice fields
    invoice.electricityOldIndex = readings.elecOld;
    invoice.electricityNewIndex = readings.elecNew;
    invoice.waterOldIndex = readings.waterOld;
    invoice.waterNewIndex = readings.waterNew;

    // Update items
    const items: Partial<InvoiceItem>[] = [
      ...invoice.items.filter(i => ![InvoiceItemType.ELECTRICITY, InvoiceItemType.WATER].includes(i.type)),
    ];

    if (electricityAmount > 0) {
      items.push({
        name: `Tiền điện (${readings.elecOld} -> ${readings.elecNew})`,
        type: InvoiceItemType.ELECTRICITY,
        oldIndex: readings.elecOld,
        newIndex: readings.elecNew,
        quantity: electricityQty,
        unitPrice: electricityPrice,
        amount: electricityAmount,
      });
    }

    if (waterAmount > 0) {
      items.push({
        name: `Tiền nước (${readings.waterOld} -> ${readings.waterNew})`,
        type: InvoiceItemType.WATER,
        oldIndex: readings.waterOld,
        newIndex: readings.waterNew,
        quantity: waterQty,
        unitPrice: waterPrice,
        amount: waterAmount,
      });
    }

    // Recalculate total
    const roomItem = invoice.items.find(i => i.type === InvoiceItemType.ROOM_RENT);
    const roomAmount = roomItem ? Number(roomItem.amount) : 0;
    invoice.totalAmount = roomAmount + electricityAmount + waterAmount;
    invoice.items = items as InvoiceItem[];

    return this.invoiceRepository.save(invoice);
  }
}
