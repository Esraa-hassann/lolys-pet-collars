import { Prisma, PrismaClient } from '@prisma/client';
import { BaseRepository } from './base.repository';

export type PaymentRepository = BaseRepository<
  Prisma.PaymentCreateInput,
  Prisma.PaymentUpdateInput,
  Prisma.PaymentGetPayload<{}>
>;

export class PrismaPaymentRepository implements PaymentRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: Prisma.PaymentCreateInput): Promise<Prisma.PaymentGetPayload<{}>> {
    return this.prisma.payment.create({ data });
  }

  async findAll(): Promise<Prisma.PaymentGetPayload<{}>[]> {
    return this.prisma.payment.findMany();
  }

  async findOne(id: string): Promise<Prisma.PaymentGetPayload<{}> | null> {
    return this.prisma.payment.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.PaymentUpdateInput): Promise<Prisma.PaymentGetPayload<{}>> {
    return this.prisma.payment.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.payment.delete({ where: { id } });
  }
}