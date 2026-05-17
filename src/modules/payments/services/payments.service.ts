import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Payment, PaymentStatus } from '../entities/payment.entity';
import { CreatePaymentDto, UpdatePaymentDto, FilterPaymentDto } from '../dtos/payment.dto';
import { InvoicesService } from '../../invoices/services/invoices.service';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepository: Repository<Payment>,
    private readonly invoicesService: InvoicesService,
    private readonly dataSource: DataSource,
  ) {}

  async create(organizationId: string, createDto: CreatePaymentDto): Promise<Payment> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Verify invoice belongs to organization
      const invoice = await this.invoicesService.findById(createDto.invoiceId, organizationId);

      const payment = this.paymentRepository.create({
        ...createDto,
        organizationId,
        status: createDto.status || PaymentStatus.COMPLETED,
      });

      const savedPayment = await queryRunner.manager.save(payment);

      // If payment is completed, update invoice's paidAmount
      if (savedPayment.status === PaymentStatus.COMPLETED) {
        const newPaidAmount = Number(invoice.paidAmount) + Number(savedPayment.amount);
        await this.invoicesService.update(invoice.id, organizationId, {
          paidAmount: newPaidAmount,
        });
      }

      await queryRunner.commitTransaction();
      return savedPayment;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async findAll(organizationId: string, filters: FilterPaymentDto = {}) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const query = this.paymentRepository.createQueryBuilder('payment')
      .leftJoinAndSelect('payment.invoice', 'invoice')
      .where('payment.to_chuc_id = :organizationId', { organizationId });

    if (filters.invoiceId) {
      query.andWhere('payment.hoa_don_id = :invoiceId', { invoiceId: filters.invoiceId });
    }

    if (filters.status) {
      query.andWhere('payment.trang_thai = :status', { status: filters.status });
    }

    if (filters.method) {
      query.andWhere('payment.phuong_thuc = :method', { method: filters.method });
    }

    if (filters.search) {
      query.andWhere('payment.ma_giao_dich ILIKE :search', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('payment.paymentDate', 'DESC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async findById(id: string, organizationId: string): Promise<Payment> {
    const payment = await this.paymentRepository.findOne({
      where: { id, organizationId },
      relations: ['invoice'],
    });
    if (!payment) {
      throw new NotFoundException('Giao dịch thanh toán không tồn tại');
    }
    return payment;
  }

  async update(id: string, organizationId: string, updateDto: UpdatePaymentDto): Promise<Payment> {
    const payment = await this.findById(id, organizationId);
    
    // Simplification: Not handling complex status reversal for now (e.g. Completed -> Failed)
    // In a prod app, we'd need to subtract from invoice paidAmount if reverting.
    
    await this.paymentRepository.update({ id, organizationId }, updateDto);
    return this.findById(id, organizationId);
  }

  async delete(id: string, organizationId: string): Promise<void> {
    const payment = await this.findById(id, organizationId);
    
    // If completed payment is deleted, subtract from invoice paidAmount
    if (payment.status === PaymentStatus.COMPLETED) {
      const invoice = await this.invoicesService.findById(payment.invoiceId, organizationId);
      const newPaidAmount = Math.max(0, Number(invoice.paidAmount) - Number(payment.amount));
      await this.invoicesService.update(invoice.id, organizationId, {
        paidAmount: newPaidAmount,
      });
    }

    await this.paymentRepository.delete({ id, organizationId });
  }
}
